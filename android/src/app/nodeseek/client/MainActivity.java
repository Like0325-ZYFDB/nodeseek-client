package app.nodeseek.client;

import android.annotation.SuppressLint;
import android.app.*;
import android.content.*;
import android.graphics.Color;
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
    private FrameLayout root; private LinearLayout cover; private TextView status; private ProgressBar spin; private Button retry;
    private WebView web; private String js = ""; private ValueCallback<Uri[]> chooser; private Dialog popup; private volatile String currentHost = "";
    private final Handler main = new Handler(Looper.getMainLooper());

    /** 论坛邮箱：可以在应用内打开，但不能使用原生桥 */
    static boolean page(String host) { return own(host) || host != null && (host.equals("seek.li") || host.endsWith(".seek.li")); }
    static boolean own(String host) { return host != null && (host.equals("nodeseek.com") || host.equals("www.nodeseek.com") || host.equals("nodeimage.com") || host.equals("www.nodeimage.com")); }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        js = "window.__NSX_PLATFORM='android';\n" + asset("app.js");
        boolean dark = (getResources().getConfiguration().uiMode & 48) == 32;
        int bg = dark ? 0xFF181D19 : Color.WHITE;
        root = new FrameLayout(this); root.setBackgroundColor(bg);
        web = new WebView(this); setup(web); web.setBackgroundColor(bg); web.addJavascriptInterface(new Bridge(), "NSXNative");
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        cover = new LinearLayout(this); cover.setOrientation(LinearLayout.VERTICAL); cover.setGravity(Gravity.CENTER); cover.setBackgroundColor(bg); cover.setClickable(true);
        spin = new ProgressBar(this); status = new TextView(this); status.setGravity(Gravity.CENTER); status.setPadding(60, 30, 60, 30); retry = new Button(this); retry.setText("重试"); retry.setOnClickListener(v -> load(HOME));
        cover.addView(spin, new LinearLayout.LayoutParams(-2, -2)); cover.addView(status, new LinearLayout.LayoutParams(-2, -2)); cover.addView(retry, new LinearLayout.LayoutParams(-2, -2));
        root.addView(cover, new FrameLayout.LayoutParams(-1, -1)); setContentView(root);
        load(deep(getIntent()));
    }
    private String deep(Intent i) { Uri u = i == null ? null : i.getData(); return u != null && "https".equals(u.getScheme()) && "www.nodeseek.com".equals(u.getHost()) ? u.toString() : HOME; }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); if (i.getData() != null) load(deep(i)); }
    private void load(String u) { retry.setVisibility(View.GONE); status.setText(""); spin.setVisibility(View.VISIBLE); cover.setVisibility(View.VISIBLE); web.loadUrl(u); }
    private void ready() { cover.setVisibility(View.GONE); }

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
            spin.setVisibility(View.GONE); status.setText("无法连接 NodeSeek\n" + e.getDescription()); retry.setVisibility(View.VISIBLE); cover.setVisibility(View.VISIBLE);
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
            boolean d = m.optBoolean("dark"); int c = d ? 0xFF181D19 : Color.WHITE; Window w = getWindow(); w.setStatusBarColor(c); w.setNavigationBarColor(c); root.setBackgroundColor(c);
            w.getDecorView().setSystemUiVisibility(d ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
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
