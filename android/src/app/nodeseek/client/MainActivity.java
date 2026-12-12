package app.nodeseek.client;

import android.annotation.SuppressLint;
import android.app.*;
import android.content.*;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.net.Uri;
import android.os.*;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.webkit.CookieManager;
import android.widget.*;
import org.json.JSONObject;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final String HOME = "https://www.nodeseek.com/";
    private FrameLayout root; private LinearLayout cover; private TextView status; private ProgressBar spin; private Button retry; private Skeleton sk;
    private WebView web; private String js = ""; private ValueCallback<Uri[]> chooser; private Dialog popup; private volatile String currentHost = "";
    private final Handler main = new Handler(Looper.getMainLooper());

    /** 论坛邮箱：可以在应用内打开，但不能使用原生桥 */
    static boolean page(String host) { return own(host) || host != null && (host.equals("seek.li") || host.endsWith(".seek.li")); }
    static boolean own(String host) { return host != null && (host.equals("nodeseek.com") || host.equals("www.nodeseek.com") || host.equals("nodeimage.com") || host.equals("www.nodeimage.com")); }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        js = "window.__NSX_PLATFORM='android';\n" + asset("app.js");
        boolean dark = launchDark();
        int bg = dark ? 0xFF181D19 : Color.WHITE; statusBar(dark);
        root = new FrameLayout(this); root.setBackgroundColor(bg);
        web = new WebView(this); setup(web); web.setBackgroundColor(bg); web.addJavascriptInterface(new Bridge(), "NSXNative");
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        cover = new LinearLayout(this); cover.setOrientation(LinearLayout.VERTICAL); cover.setGravity(Gravity.CENTER); cover.setBackgroundColor(bg); cover.setClickable(true);
        spin = new ProgressBar(this); status = new TextView(this); status.setGravity(Gravity.CENTER); status.setPadding(60, 30, 60, 30); retry = new Button(this); retry.setText("重试"); retry.setOnClickListener(v -> load(HOME));
        cover.addView(spin, new LinearLayout.LayoutParams(-2, -2)); cover.addView(status, new LinearLayout.LayoutParams(-2, -2)); cover.addView(retry, new LinearLayout.LayoutParams(-2, -2));
        spin.setVisibility(View.GONE); cover.setVisibility(View.GONE);
        sk = new Skeleton(this); sk.dark = dark; sk.setClickable(true); root.addView(sk, new FrameLayout.LayoutParams(-1, -1));
        root.addView(cover, new FrameLayout.LayoutParams(-1, -1)); setContentView(root);
        load(deep(getIntent()));
    }
    private String deep(Intent i) { Uri u = i == null ? null : i.getData(); return u != null && "https".equals(u.getScheme()) && "www.nodeseek.com".equals(u.getHost()) ? u.toString() : HOME; }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); if (i.getData() != null) load(deep(i)); }
    private final Runnable slow = () -> { if (sk.getVisibility() == View.VISIBLE) sk.setSlow(true); };
    private void load(String u) {
        retry.setVisibility(View.GONE); status.setText(""); cover.setVisibility(View.GONE);
        sk.animate().cancel(); sk.setAlpha(1); sk.dark = launchDark(); sk.setSlow(false); sk.setVisibility(View.VISIBLE); sk.invalidate();
        main.removeCallbacks(slow); main.postDelayed(slow, 8000); web.loadUrl(u);
    }
    /** 启动画面淡出：下面的网页骨架和它尺寸一致，接上后数据一到就换成帖子 */
    private void ready() {
        main.removeCallbacks(slow);
        if (sk.getVisibility() != View.VISIBLE || sk.getAlpha() < 1) return;
        sk.animate().alpha(0).setDuration(240).withEndAction(() -> { sk.setVisibility(View.GONE); sk.setAlpha(1); }).start();
    }
    /** App 里选的外观（跟随系统 / 浅色 / 深色），启动画面按它画 */
    private boolean launchDark() { String m = getSharedPreferences("ui", MODE_PRIVATE).getString("theme", "auto"); return "dark".equals(m) || !"light".equals(m) && (getResources().getConfiguration().uiMode & 48) == 32; }
    private void statusBar(boolean d) { int c = d ? 0xFF181D19 : Color.WHITE; Window w = getWindow(); w.setStatusBarColor(c); w.setNavigationBarColor(c); w.getDecorView().setSystemUiVisibility(d ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR); }

    @SuppressLint("SetJavaScriptEnabled")
    private void setup(WebView w) {
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setSupportMultipleWindows(true); s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100);
        CookieManager.getInstance().setAcceptCookie(true); CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        w.setWebViewClient(new Client()); w.setWebChromeClient(new Chrome());
    }

    private class Client extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (r.isForMainFrame() && isConnect(u) && !(w.getUrl() != null && isConnect(Uri.parse(w.getUrl()))) && !allowConnect()) { if (w == web) askConnect(u); else main.post(() -> { if (popup != null) { popup.dismiss(); popup = null; } }); return true; }
            if (!r.isForMainFrame() || page(u.getHost()) && "https".equals(u.getScheme())) return false;
            external(u); return true;
        }
        @Override public void onPageStarted(WebView w, String url, android.graphics.Bitmap f) { if (w == web) { String h = Uri.parse(url).getHost(); currentHost = h == null ? "" : h; inject(w); } }
        @Override public void onPageCommitVisible(WebView w, String url) { if (w == web) inject(w); }
        @Override public void onPageFinished(WebView w, String url) { if (w != web) return; inject(w); main.postDelayed(() -> { if (retry.getVisibility() != View.VISIBLE) ready(); }, 1500); CookieManager.getInstance().flush(); }
        @Override public void onReceivedError(WebView w, WebResourceRequest r, WebResourceError e) {
            if (w != web || !r.isForMainFrame()) return;
            main.removeCallbacks(slow); sk.animate().cancel(); sk.setVisibility(View.GONE); spin.setVisibility(View.GONE); status.setText("无法连接 NodeSeek\n" + e.getDescription()); retry.setVisibility(View.VISIBLE); cover.setVisibility(View.VISIBLE);
        }
        @Override public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) { recreate(); return true; }
    }
    /* NodeSeek Connect 授权保护：官方每天只给 10 次，网页登录出错时可能在后台反复跳授权页把额度耗光。
       应用不在前台时一律拦截；10 分钟内第 3 次起必须用户确认。 */
    private final java.util.ArrayList<Long> connectLog = new java.util.ArrayList<>(); private boolean resumed, askingConnect;
    static boolean isConnect(Uri u) { String h = u.getHost(), p = u.getPath(); return ("nodeseek.com".equals(h) || "www.nodeseek.com".equals(h)) && p != null && (p.equals("/connect") || p.startsWith("/connect/")); }
    private boolean allowConnect() {
        long now = SystemClock.elapsedRealtime(); connectLog.removeIf(t -> now - t >= 600_000);
        if (!resumed || connectLog.size() >= 2) return false; connectLog.add(now); return true;
    }
    private void askConnect(Uri u) {
        if (!resumed) { web.loadUrl(HOME); return; }
        if (askingConnect) return; askingConnect = true;
        new AlertDialog.Builder(this).setTitle("短时间内反复请求 NodeSeek 授权")
            .setMessage("NodeSeek Connect 每天只能授权 10 次。10 分钟内已经授权了 " + connectLog.size() + " 次，可能是登录出错在自动重试。\n如果一直登录不上，请先停止，改用浏览器登录论坛邮箱。")
            .setNegativeButton("取消", (d, i) -> web.loadUrl(HOME))
            .setPositiveButton("继续授权", (d, i) -> { connectLog.clear(); connectLog.add(SystemClock.elapsedRealtime()); web.loadUrl(u.toString()); })
            .setOnDismissListener(d -> askingConnect = false).setCancelable(false).show();
    }
    private void inject(WebView w) { if (page(currentHost)) w.evaluateJavascript(js, null); }
    private void external(Uri u) { String s = u.getScheme(); if (!"https".equals(s) && !"http".equals(s) && !"mailto".equals(s)) return; try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (ActivityNotFoundException ignored) { Toast.makeText(this, "没有可以打开链接的应用", Toast.LENGTH_SHORT).show(); } }

    private class Chrome extends WebChromeClient {
        @Override public boolean onCreateWindow(WebView w, boolean dialog, boolean gesture, Message msg) {
            // 授权弹窗：图床和论坛邮箱都靠弹窗把授权结果传回原页面，不能改成主窗口跳转
            boolean img = currentHost.endsWith("nodeimage.com") || currentHost.equals("seek.li") || currentHost.endsWith(".seek.li");
            WebView c = new WebView(MainActivity.this); setup(c);
            if (img) { // 图床授权弹窗
                popup = new Dialog(MainActivity.this, android.R.style.Theme_DeviceDefault_Light_NoActionBar); popup.setContentView(popupView(c)); popup.setOnDismissListener(x -> c.destroy()); popup.show();
            } else c.setWebViewClient(new WebViewClient() { // 普通新窗口：交给系统浏览器
                @Override public boolean shouldOverrideUrlLoading(WebView x, WebResourceRequest r) { Uri u = r.getUrl(); if (page(u.getHost())) web.loadUrl(u.toString()); else external(u); main.post(x::destroy); return true; }
            });
            ((WebView.WebViewTransport) msg.obj).setWebView(c); msg.sendToTarget(); return true;
        }
        /** 授权弹窗：顶部标题栏带关闭按钮，和 iOS、电脑版一致 */
        private View popupView(WebView c) {
            float dp = getResources().getDisplayMetrics().density;
            LinearLayout box = new LinearLayout(MainActivity.this); box.setOrientation(LinearLayout.VERTICAL); box.setBackgroundColor(Color.WHITE); box.setFitsSystemWindows(true);
            FrameLayout bar = new FrameLayout(MainActivity.this); bar.setBackgroundColor(0xFFF3F5F2);
            Button close = new Button(MainActivity.this, null, android.R.attr.borderlessButtonStyle); close.setText("关闭"); close.setTextColor(0xFF1D8F50); close.setOnClickListener(v -> { if (popup != null) { popup.dismiss(); popup = null; } });
            TextView title = new TextView(MainActivity.this); title.setText("NodeSeek 授权"); title.setTextColor(0xFF1B211D); title.setTextSize(17); title.setGravity(Gravity.CENTER);
            bar.addView(title, new FrameLayout.LayoutParams(-1, -1)); bar.addView(close, new FrameLayout.LayoutParams(-2, -1, Gravity.START | Gravity.CENTER_VERTICAL));
            box.addView(bar, new LinearLayout.LayoutParams(-1, (int) (52 * dp))); box.addView(c, new LinearLayout.LayoutParams(-1, 0, 1));
            return box;
        }
        @Override public void onCloseWindow(WebView w) { if (popup != null) { popup.dismiss(); popup = null; } }
        @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (chooser != null) chooser.onReceiveValue(null); chooser = cb;
            Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
            try { startActivityForResult(Intent.createChooser(i, "选择图片"), 7); } catch (ActivityNotFoundException e) { chooser = null; return false; }
            return true;
        }
    }
    @Override protected void onActivityResult(int q, int r, Intent d) {
        if (q != 7 || chooser == null) return; Uri[] out = null;
        if (r == RESULT_OK && d != null) {
            if (d.getClipData() != null) { ClipData c = d.getClipData(); out = new Uri[c.getItemCount()]; for (int i = 0; i < out.length; i++) out[i] = c.getItemAt(i).getUri(); }
            else if (d.getData() != null) out = new Uri[]{d.getData()};
        }
        chooser.onReceiveValue(out); chooser = null;
    }
    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        web.evaluateJavascript("!!(window.__nsx&&window.__nsx.back&&window.__nsx.back())", v -> { if ("true".equals(v)) return; String cur = web.getUrl(); Uri cu = cur == null ? null : Uri.parse(cur); if (web.canGoBack() && !(cu != null && own(cu.getHost()) && "/".equals(cu.getPath()))) web.goBack(); else moveTaskToBack(true); });
    }
    @Override protected void onPause() { super.onPause(); resumed = false; web.onPause(); CookieManager.getInstance().flush(); }
    @Override protected void onResume() { super.onResume(); resumed = true; web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    /** 启动骨架屏：按 App 首页的真实布局画（标题栏、分类、置顶、底栏、发帖按钮都在网页里的同一位置），
        帖子位置是灰色占位条，光带按系统时钟对齐，和网页里同款骨架（core/app.js 的 SK）接得上。尺寸改动要和 app.js / App.swift 一起改。 */
    static final class Skeleton extends View {
        static final long PERIOD = 1400;
        static final int[] LINES = {2, 1, 1, 2, 1, 2, 1, 1, 2}; static final float[] T1 = {.94f, .72f, .84f, .97f, .62f, .9f, .78f, .68f, .92f}, T2 = {.46f, 0, 0, .58f, 0, .4f, 0, 0, .52f}, AU = {52, 44, 60, 48, 56, 40, 52, 46, 58};
        static final String[] CATS = {"全部", "日常", "技术", "情报", "测评", "交易", "拼车", "推广", "生活", "Dev", "贴图", "曝光", "沙盒"};
        static final java.util.Map<String, String> ICONS = new java.util.HashMap<>(); static final java.util.Map<String, android.graphics.Path> PATHS = new java.util.HashMap<>();
        static { ICONS.put("home", "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6"); ICONS.put("grid", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z");
            ICONS.put("bell", "M6 9a6 6 0 0112 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2 2 0 004 0"); ICONS.put("user", "M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0");
            ICONS.put("refresh", "M20 11a8 8 0 10-2 6.3M20 5v6h-6"); ICONS.put("search", "M11 18a7 7 0 100-14 7 7 0 000 14M20.5 20.5L16 16");
            ICONS.put("pin", "M9 3h6l-1 7 4 4H6l4-4zM12 14v7"); ICONS.put("plus", "M12 5v14M5 12h14"); ICONS.put("chat", "M4 5h16v11H10l-5 4v-4H4z");
            ICONS.put("award", "M12 14a6 6 0 100-12 6 6 0 000 12M8 13l-2 9 6-3 6 3-2-9"); ICONS.put("mail", "M3 5h18v14H3zM3 7l9 6 9-6"); ICONS.put("bolt", "M13 2L4 14h7l-1 8 9-12h-7z");
            ICONS.put("smile", "M12 21a9 9 0 100-18 9 9 0 000 18M8.500 14.500s1 2 3.500 2 3.500-2 3.500-2M9 9.500h.01M15 9.500h.01"); ICONS.put("code", "M8 7l-5 5 5 5M16 7l5 5-5 5");
            ICONS.put("clock", "M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l3 2"); ICONS.put("link", "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1");
            ICONS.put("star", "M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4l-5.5 2.9 1-6.2L3 9.7l6.2-.9z"); ICONS.put("gear", "M4 7h10M18 7h2M4 17h2M10 17h10M16 9a2 2 0 100-4 2 2 0 000 4M8 19a2 2 0 100-4 2 2 0 000 4");
            ICONS.put("img", "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01"); ICONS.put("eye", "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 100-6 3 3 0 000 6"); }
        /** 侧栏：全部 搜索 推荐阅读 消息 论坛邮箱 我的，然后是各版块（和 app.js 的 navRefresh / CATICON 一致） */
        static final String[][] NAV = {{"home", "全部"}, {"search", "搜索"}, {"award", "推荐阅读"}, {"bell", "消息"}, {"mail", "论坛邮箱"}, {"user", "我的"},
            {"smile", "日常"}, {"code", "技术"}, {"bolt", "情报"}, {"clock", "测评"}, {"link", "交易"}, {"user", "拼车"}, {"award", "推广"}, {"star", "生活"}, {"gear", "Dev"}, {"img", "贴图"}, {"eye", "曝光"}, {"grid", "沙盒"}};
        boolean dark; private boolean slow;
        private final float dp; private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG), stroke = new Paint(Paint.ANTI_ALIAS_FLAG), txt = new Paint(Paint.ANTI_ALIAS_FLAG), shine = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final android.graphics.Path bars = new android.graphics.Path();
        Skeleton(Context c) { super(c); dp = c.getResources().getDisplayMetrics().density; stroke.setStyle(Paint.Style.STROKE); stroke.setStrokeCap(Paint.Cap.ROUND); stroke.setStrokeJoin(Paint.Join.ROUND); }
        void setSlow(boolean s) { slow = s; invalidate(); }
        private int bg() { return dark ? 0xFF101411 : 0xFFF3F5F2; } private int card() { return dark ? 0xFF181D19 : 0xFFFFFFFF; } private int ink() { return dark ? 0xFFE6EBE7 : 0xFF1B211D; }
        private int sub() { return dark ? 0xFF939D96 : 0xFF6D766F; } private int faint() { return dark ? 0xFF646E67 : 0xFFA2AAA4; } private int line() { return dark ? 0xFF272E29 : 0xFFE4E8E3; }
        private int hover() { return dark ? 0xFF202722 : 0xFFEDF1EC; } private int hi() { return dark ? 0xFF2B332D : 0xFFF9FBF8; } private int ac() { return dark ? 0xFF4FC388 : 0xFF1D8F50; } private int on() { return dark ? 0xFF08150D : 0xFFFFFFFF; }
        private Canvas cv;
        private void rect(float x, float y, float w, float h, int col, float r) { fill.setColor(col); fill.setShader(null); if (r > 0) cv.drawRoundRect(x * dp, y * dp, (x + w) * dp, (y + h) * dp, r * dp, r * dp, fill); else cv.drawRect(x * dp, y * dp, (x + w) * dp, (y + h) * dp, fill); }
        private void bar(float x, float y, float w, float h, float r) { bars.addRoundRect(x * dp, y * dp, (x + w) * dp, (y + h) * dp, r * dp, r * dp, android.graphics.Path.Direction.CW); }
        private android.graphics.Typeface face(int weight) { return Build.VERSION.SDK_INT >= 28 ? android.graphics.Typeface.create(android.graphics.Typeface.DEFAULT, weight, false) : weight >= 600 ? android.graphics.Typeface.DEFAULT_BOLD : android.graphics.Typeface.DEFAULT; }
        /** 纯中文按「字数 × 字号」算（网页用的 Noto CJK 每个字正好 1em），避免和网页的宽度一点点累积出偏差 */
        private float width(String s, float size, int weight) { if (s.matches("[\\u4e00-\\u9fff]+")) return s.length() * size; txt.setTextSize(size * dp); txt.setTypeface(face(weight)); return txt.measureText(s) / dp; }
        /** 在 (x, 中线 midY) 画字；center 为真时 x 是中心 */
        private float text(String s, float size, int weight, int col, float x, float midY, boolean center) {
            txt.setTextSize(size * dp); txt.setTypeface(face(weight)); txt.setColor(col); Paint.FontMetrics f = txt.getFontMetrics(); float w = txt.measureText(s);
            cv.drawText(s, center ? x * dp - w / 2 : x * dp, midY * dp - (f.ascent + f.descent) / 2, txt); return w / dp;
        }
        private void icon(String name, float size, int col, float x, float y) { icon(name, size, col, x, y, false); }
        private void icon(String name, float size, int col, float x, float y, boolean filled) {
            android.graphics.Path p = PATHS.get(name); if (p == null) PATHS.put(name, p = svg(ICONS.get(name))); stroke.setColor(col);
            cv.save(); cv.translate(x * dp, y * dp); cv.scale(size / 24 * dp, size / 24 * dp); stroke.setStrokeWidth(1.8f);
            if (filled) { fill.setShader(null); fill.setColor(col); cv.drawPath(p, fill); } cv.drawPath(p, stroke); cv.restore();
        }
        /** 和网页 .row.sk 一样的占位行 */
        private void rows(float x0, float x1, float y, float yMax) {
            int k = 0;
            while (y < yMax) {
                int i = k % LINES.length; float n = LINES[i], h = 51 + 23 * n, tx = x0 + 66, tw = x1 - 16 - tx;
                rect(x0, y, x1 - x0, h - 1, card(), 0); rect(x0, y + h - 1, x1 - x0, 1, line(), 0);
                bar(x0 + 16, y + 13, 38, 38, 11); bar(tx, y + 18, tw * T1[i], 13, 6.5f); if (n > 1) bar(tx, y + 41, tw * T2[i], 13, 6.5f);
                float my = y + 18 + 23 * n, mx = tx; float[][] m = {{30, 17}, {AU[i], 11}, {34, 11}, {64, 11}};
                for (float[] b : m) { bar(mx, my + (19 - b[1]) / 2, b[0], b[1], b[1] == 17 ? 6 : 5.5f); mx += b[0] + 10; }
                y += h; k++;
            }
        }
        /** 标题栏：首页 + 新评论/新帖子 + 刷新（+ 手机上的搜索） */
        private void head(float x0, float x1, float h, boolean search) {
            rect(x0, 0, x1 - x0, h - 1, card(), 0); rect(x0, h - 1, x1 - x0, 1, line(), 0); float mid = (h - 1) / 2;
            text("首页", 18, 700, ink(), x0 + 16, mid, false);
            float r = x1 - 10; if (search) { r -= 40; icon("search", 20, sub(), r + 10, mid - 10); r -= 4; } r -= 40; icon("refresh", 20, sub(), r + 10, mid - 10); r -= 4;
            float w1 = width("新评论", 13.5f, 600) + 24, w2 = width("新帖子", 13.5f, 400) + 24, sx = r - (w1 + w2 + 6);
            rect(sx, mid - 18, w1 + w2 + 6, 36, hover(), 11); rect(sx + 3, mid - 15, w1, 30, card(), 9);
            text("新评论", 13.5f, 600, ink(), sx + 3 + w1 / 2, mid, true); text("新帖子", 13.5f, 400, sub(), sx + 3 + w1 + w2 / 2, mid, true);
        }
        private void pinRow(float x0, float x1, float y) {
            rect(x0, y, x1 - x0, 43, card(), 0); rect(x0, y + 43, x1 - x0, 1, line(), 0); icon("pin", 16, sub(), x0 + 16, y + 14); text("置顶与公告", 13.5f, 400, sub(), x0 + 40, y + 22, false); bar(x1 - 25, y + 16, 9, 12, 3);
        }
        private void shimmer(float W) {
            fill.setShader(null); fill.setColor(hover()); cv.drawPath(bars, fill);
            long now = System.currentTimeMillis(); float ph = (now % PERIOD) / (float) PERIOD, gl = (-W + 2 * W * ph) * dp;
            shine.setShader(new android.graphics.LinearGradient(gl, 0, gl + 2 * W * dp, 0, new int[]{hover(), hover(), hi(), hover(), hover()}, new float[]{0, .35f, .5f, .65f, 1}, android.graphics.Shader.TileMode.CLAMP));
            cv.drawPath(bars, shine);
        }
        /** 平板（宽 ≥860dp）：侧栏 + 列表 + 阅读区，和网页的宽屏布局一致 */
        private void wide(float W, float H) {
            boolean label = W >= 1080; float sw = label ? 212 : 64, aw = label ? Math.min(420, Math.max(320, W * .31f)) : 320, ax = sw, bx = ax + aw, px = label ? 10 : 8, iw = sw - 2 * px;
            rect(0, 0, sw, H, bg(), 0); rect(sw - 1, 0, 1, H, line(), 0); rect(ax, 0, aw, H, bg(), 0); rect(bx - 1, 0, 1, H, line(), 0); rect(bx, 0, W - bx, H, bg(), 0);
            rect(px + 10, 16, 26, 26, ac(), 8); icon("bolt", 16, on(), px + 15, 21, true); if (label) text("NodeSeek", 17, 800, ink(), px + 45, 29, false);
            rect(px, 56, iw, 38, ac(), 12);
            if (label) { float w = 18 + 6 + width("发帖", 14.5f, 600), sx = px + (iw - w) / 2; icon("plus", 18, on(), sx, 66); text("发帖", 14.5f, 600, on(), sx + 24, 75, false); } else icon("plus", 18, on(), sw / 2 - 9, 66);
            float ny = 106;
            for (int k = 0; k < NAV.length && ny < H; k++) {
                if (label && k == 6) { text("版块", 12, 400, faint(), px + 10, ny + 23.5f, false); ny += 38; }
                if (k == 0) rect(px, ny, iw, 38, dark ? 0xFF1B3527 : 0xFFE2F3E9, 11);
                int col = k == 0 ? ac() : sub();
                if (label) { icon(NAV[k][0], 19, col, px + 10, ny + 9.5f); text(NAV[k][1], 14.5f, k == 0 ? 600 : 400, col, px + 40, ny + 19, false); } else icon(NAV[k][0], 19, col, sw / 2 - 9.5f, ny + 9.5f);
                ny += 38;
            }
            head(ax, bx - 1, 56, false); pinRow(ax, bx - 1, 56); rows(ax, bx - 1, 100, H); shimmer(W);
            float cx = (bx + W) / 2, cy = H / 2; icon("chat", 44, faint(), cx - 22, cy - 39.5f); text("选择一个帖子开始阅读", 15, 400, faint(), cx, cy + 28, true);
            if (slow) text("网络较慢，正在连接 NodeSeek…", 13, 400, sub(), ax + aw / 2, H - 30, true);
        }
        @Override protected void onDraw(Canvas c) {
            cv = c; bars.reset(); float W = getWidth() / dp, H = getHeight() / dp; c.drawColor(card());
            if (W >= 860) { wide(W, H); cv = null; if (getVisibility() == VISIBLE) postInvalidateOnAnimation(); return; }
            float tabsTop = H - 54;
            rect(0, 0, W, tabsTop - 1, bg(), 0);
            head(0, W, 52, true);
            // 分类
            rect(0, 52, W, 48, card(), 0); rect(0, 100, W, 1, line(), 0); float cx = 12;
            for (int k = 0; k < CATS.length && cx < W; k++) { int wt = k == 0 ? 600 : 400; float w = width(CATS[k], 14, wt) + 26; rect(cx, 60, w, 32, k == 0 ? ac() : hover(), 16); text(CATS[k], 14, wt, k == 0 ? on() : sub(), cx + w / 2, 76, true); cx += w + 6; }
            pinRow(0, W, 101);
            rows(0, W, 145, tabsTop - 1);
            shimmer(W);
            // 底栏 + 发帖按钮（底栏上边线在 54 高的标签之外）
            rect(0, tabsTop - 1, W, 1, line(), 0); rect(0, tabsTop, W, H - tabsTop, card(), 0);
            String[][] tabs = {{"home", "首页"}, {"grid", "版块"}, {"bell", "消息"}, {"user", "我的"}};
            for (int t = 0; t < 4; t++) { float tx = W / 4 * (t + .5f); int col = t == 0 ? ac() : faint(); icon(tabs[t][0], 22, col, tx - 11, tabsTop + 6.5f); text(tabs[t][1], 11, 400, col, tx, tabsTop + 39, true); }
            float fx = W - 18 - 54, fy = tabsTop - 1 - 18 - 54;
            fill.setColor(0x26000000); fill.setShadowLayer(14 * dp, 0, 6 * dp, dark ? 0x99000000 : 0x330A1F12); rect(fx, fy, 54, 54, ac(), 18); fill.clearShadowLayer();
            icon("plus", 26, on(), fx + 14, fy + 14);
            if (slow) text("网络较慢，正在连接 NodeSeek…", 13, 400, sub(), W / 2, fy - 24, true);
            cv = null;
            if (getVisibility() == VISIBLE) postInvalidateOnAnimation(); // 光带动画
        }
        /** 极简 SVG path 解析：只支持图标里用到的 M L H V C S A Z（大小写），弧线只处理圆弧 */
        static android.graphics.Path svg(String d) {
            android.graphics.Path p = new android.graphics.Path(); int[] i = {0}; char cmd = 'M'; float cx = 0, cy = 0, sx = 0, sy = 0; Float lx = null, ly = null; int n = d.length();
            while (true) {
                while (i[0] < n && (d.charAt(i[0]) == ' ' || d.charAt(i[0]) == ',')) i[0]++;
                if (i[0] >= n) break;
                if (Character.isLetter(d.charAt(i[0]))) cmd = d.charAt(i[0]++);
                boolean rel = Character.isLowerCase(cmd); float ox = rel ? cx : 0, oy = rel ? cy : 0;
                switch (Character.toUpperCase(cmd)) {
                    case 'M': cx = ox + num(d, i); cy = oy + num(d, i); sx = cx; sy = cy; p.moveTo(cx, cy); cmd = rel ? 'l' : 'L'; lx = null; break;
                    case 'L': cx = ox + num(d, i); cy = oy + num(d, i); p.lineTo(cx, cy); lx = null; break;
                    case 'H': cx = ox + num(d, i); p.lineTo(cx, cy); lx = null; break;
                    case 'V': cy = oy + num(d, i); p.lineTo(cx, cy); lx = null; break;
                    case 'C': { float x1 = ox + num(d, i), y1 = oy + num(d, i), x2 = ox + num(d, i), y2 = oy + num(d, i); cx = ox + num(d, i); cy = oy + num(d, i); p.cubicTo(x1, y1, x2, y2, cx, cy); lx = x2; ly = y2; break; }
                    case 'S': { float x1 = lx == null ? cx : 2 * cx - lx, y1 = ly == null ? cy : 2 * cy - ly, x2 = ox + num(d, i), y2 = oy + num(d, i); cx = ox + num(d, i); cy = oy + num(d, i); p.cubicTo(x1, y1, x2, y2, cx, cy); lx = x2; ly = y2; break; }
                    case 'A': {
                        float r = num(d, i); num(d, i); num(d, i); boolean fa = flag(d, i), fs = flag(d, i); float ex = ox + num(d, i), ey = oy + num(d, i);
                        float hx = (cx - ex) / 2, hy = (cy - ey) / 2, lam = (hx * hx + hy * hy) / (r * r); if (lam > 1) r *= (float) Math.sqrt(lam);
                        float co = (float) Math.sqrt(Math.max(0, (r * r - hx * hx - hy * hy) / (hx * hx + hy * hy))) * (fa == fs ? -1 : 1);
                        float cxp = co * hy, cyp = -co * hx, ccx = cxp + (cx + ex) / 2, ccy = cyp + (cy + ey) / 2;
                        double t1 = Math.atan2((hy - cyp) / r, (hx - cxp) / r), dt = Math.atan2((-hy - cyp) / r, (-hx - cxp) / r) - t1;
                        if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
                        p.arcTo(new android.graphics.RectF(ccx - r, ccy - r, ccx + r, ccy + r), (float) Math.toDegrees(t1), (float) Math.toDegrees(dt), false); cx = ex; cy = ey; lx = null; break;
                    }
                    case 'Z': p.close(); cx = sx; cy = sy; lx = null; break;
                    default: i[0]++;
                }
            }
            return p;
        }
        private static float num(String d, int[] i) {
            while (i[0] < d.length() && (d.charAt(i[0]) == ' ' || d.charAt(i[0]) == ',')) i[0]++;
            int j = i[0]; if (j < d.length() && (d.charAt(j) == '-' || d.charAt(j) == '+')) j++; boolean dot = false;
            while (j < d.length() && (Character.isDigit(d.charAt(j)) || d.charAt(j) == '.' && !dot)) { if (d.charAt(j) == '.') dot = true; j++; }
            float v = Float.parseFloat(d.substring(i[0], j)); i[0] = j; return v;
        }
        private static boolean flag(String d, int[] i) { while (d.charAt(i[0]) == ' ' || d.charAt(i[0]) == ',') i[0]++; return d.charAt(i[0]++) == '1'; }
    }

    private class Bridge {
        @JavascriptInterface public void post(String raw) {
            if (!own(currentHost)) return;
            main.post(() -> { try { handle(new JSONObject(raw)); } catch (Exception ignored) { } });
        }
    }
    private void handle(JSONObject m) throws Exception {
        String t = m.optString("type");
        if (t.equals("ready")) ready();
        else if (t.equals("open")) external(Uri.parse(m.optString("url")));
        else if (t.equals("theme")) {
            boolean d = m.optBoolean("dark"); int c = d ? 0xFF181D19 : Color.WHITE; statusBar(d); root.setBackgroundColor(c); cover.setBackgroundColor(c); sk.dark = d; sk.invalidate();
            String mode = m.optString("mode"); if (mode.matches("auto|light|dark")) getSharedPreferences("ui", MODE_PRIVATE).edit().putString("theme", mode).apply();
        } else if (t.startsWith("img.")) new Thread(() -> {
            String r; boolean ok = true; try { r = image(t, m); } catch (Exception e) { ok = false; r = JSONObject.quote(e.getMessage() == null ? "操作失败" : e.getMessage()); }
            String call = "window.__nsx&&window.__nsx.reply(" + m.optInt("id") + "," + ok + "," + r + ")"; main.post(() -> web.evaluateJavascript(call, null));
        }).start();
    }
    /** NodeImage 图床：密钥只保存在应用私有存储 */
    private String image(String t, JSONObject m) throws Exception {
        SharedPreferences sp = getSharedPreferences("nodeimage", MODE_PRIVATE); String key = sp.getString("key", null);
        if (t.equals("img.status")) return "{\"connected\":" + (key != null) + "}";
        if (t.equals("img.forget")) { sp.edit().clear().apply(); return "true"; }
        if (t.equals("img.key")) { String k = m.optString("key"); if (!k.matches("[a-fA-F0-9]{32,128}")) throw new IOException("API Key 格式不正确"); sp.edit().putString("key", k).apply(); return "true"; }
        if (key == null) throw new IOException("请先连接图床");
        boolean up = t.equals("img.upload");
        HttpURLConnection c = (HttpURLConnection) new URL("https://api.nodeimage.com/api/" + (up ? "upload" : "v1/images")).openConnection();
        c.setConnectTimeout(20000); c.setReadTimeout(120000); c.setRequestProperty("X-API-Key", key);
        try {
            if (up) {
                String mime = m.optString("mime").matches("image/[\\w.+-]+") ? m.optString("mime") : "image/jpeg", name = m.optString("name").matches("[\\w.-]+") ? m.optString("name") : "image.jpg", bd = "nsx" + System.nanoTime();
                byte[] head = ("--" + bd + "\r\nContent-Disposition: form-data; name=\"image\"; filename=\"" + name + "\"\r\nContent-Type: " + mime + "\r\n\r\n").getBytes(StandardCharsets.UTF_8), tail = ("\r\n--" + bd + "--\r\n").getBytes(StandardCharsets.UTF_8), body = Base64.decode(m.getString("data"), Base64.DEFAULT);
                c.setRequestMethod("POST"); c.setDoOutput(true); c.setRequestProperty("Content-Type", "multipart/form-data; boundary=" + bd); c.setFixedLengthStreamingMode(head.length + body.length + tail.length);
                try (OutputStream o = c.getOutputStream()) { o.write(head); o.write(body); o.write(tail); }
            }
            int code = c.getResponseCode(); InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
            return new JSONObject().put("status", code).put("body", in == null ? "" : read(in)).toString();
        } catch (SocketTimeoutException | UnknownHostException e) { throw new IOException("图床连接失败，请检查网络"); } finally { c.disconnect(); }
    }
    private static String read(InputStream in) throws IOException { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); return o.toString("UTF-8"); }
    private String asset(String n) { try (InputStream i = getAssets().open(n)) { return read(i); } catch (IOException e) { return ""; } }
}
