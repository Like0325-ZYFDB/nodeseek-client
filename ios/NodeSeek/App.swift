import UIKit
import WebKit
import UserNotifications

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ app: UIApplication, configurationForConnecting s: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let c = UISceneConfiguration(name: nil, sessionRole: s.role); c.delegateClass = SceneDelegate.self; return c
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let ws = scene as? UIWindowScene else { return }
        let w = UIWindow(windowScene: ws); w.rootViewController = WebController(); w.makeKeyAndVisible(); window = w
    }
}

final class WebController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var web: WKWebView!
    private let cover = UIView(), status = UILabel(), retry = UIButton(type: .system), spinner = UIActivityIndicatorView(style: .large), skeleton = SkeletonView()
    private var isDark = false, askedBadge = false, crashes = 0, slowTimer: Timer?
    /// App 里选的外观（跟随系统 / 浅色 / 深色），启动画面按它画，避免启动时颜色一闪
    private var launchDark: Bool { let m = UserDefaults.standard.string(forKey: "nsx.theme") ?? "auto"; return m == "dark" || (m != "light" && traitCollection.userInterfaceStyle == .dark) }
    private let home = URL(string: "https://www.nodeseek.com/")!
    private var bg: UIColor { launchDark ? UIColor(red: 0.094, green: 0.114, blue: 0.098, alpha: 1) : .white }

    override var preferredStatusBarStyle: UIStatusBarStyle { isDark ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        isDark = launchDark; view.backgroundColor = bg
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        if let url = Bundle.main.url(forResource: "app", withExtension: "js"), let js = try? String(contentsOf: url, encoding: .utf8) {
            cfg.userContentController.addUserScript(WKUserScript(source: "window.__NSX_PLATFORM='ios';\n" + js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        cfg.userContentController.add(Weak(self), name: "nsx")
        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self; web.uiDelegate = self
        web.allowsBackForwardNavigationGestures = true
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.isOpaque = false; web.backgroundColor = bg; web.scrollView.backgroundColor = bg
        #if DEBUG
        web.isInspectable = true
        #endif
        status.textAlignment = .center; status.numberOfLines = 0; status.textColor = .secondaryLabel; status.font = .preferredFont(forTextStyle: .callout)
        retry.setTitle("重试", for: .normal); retry.titleLabel?.font = .boldSystemFont(ofSize: 17); retry.tintColor = UIColor(red: 0.11, green: 0.56, blue: 0.31, alpha: 1)
        retry.addAction(UIAction { [weak self] _ in self?.start() }, for: .touchUpInside)
        cover.backgroundColor = bg
        skeleton.translatesAutoresizingMaskIntoConstraints = false; cover.addSubview(skeleton)
        let stack = UIStackView(arrangedSubviews: [spinner, status, retry]); stack.axis = .vertical; stack.spacing = 16; stack.alignment = .center
        for v in [web!, cover] { v.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(v) }
        stack.translatesAutoresizingMaskIntoConstraints = false; cover.addSubview(stack)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor), web.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            cover.topAnchor.constraint(equalTo: view.topAnchor), cover.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            cover.leadingAnchor.constraint(equalTo: view.leadingAnchor), cover.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            stack.centerXAnchor.constraint(equalTo: cover.centerXAnchor), stack.centerYAnchor.constraint(equalTo: cover.centerYAnchor),
            stack.widthAnchor.constraint(lessThanOrEqualTo: cover.widthAnchor, multiplier: 0.8),
            skeleton.topAnchor.constraint(equalTo: cover.topAnchor), skeleton.bottomAnchor.constraint(equalTo: cover.bottomAnchor),
            skeleton.leadingAnchor.constraint(equalTo: cover.leadingAnchor), skeleton.trailingAnchor.constraint(equalTo: cover.trailingAnchor)
        ])
        // 自己的界面铺满整屏；官网与邮箱页避开左右安全区（折叠屏状态列、横屏刘海）
        edgeFull = [web.leadingAnchor.constraint(equalTo: view.leadingAnchor), web.trailingAnchor.constraint(equalTo: view.trailingAnchor)]
        edgeSafe = [web.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor), web.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor)]
        setFull(true)
        if #available(iOS 27.1, *) { view.addInteraction(UIHingeInteraction { [weak self] _, _ in self?.sendRegions() }) }
        start()
    }

    private var edgeFull: [NSLayoutConstraint] = [], edgeSafe: [NSLayoutConstraint] = []
    private func setFull(_ on: Bool) {
        NSLayoutConstraint.deactivate(on ? edgeSafe : edgeFull); NSLayoutConstraint.activate(on ? edgeFull : edgeSafe)
    }
    func webView(_ w: WKWebView, didCommit n: WKNavigation!) {
        guard w === web else { return }
        let h = w.url?.host ?? ""
        if !h.isEmpty, !h.hasSuffix("nodeseek.com") { setFull(false) }
        // seek.li 点「NodeSeek 登录」后先请求后台再 window.open，已不算用户手势；iOS 默认会静默吞掉这个弹窗，
        // 页面看起来没反应，但每点一次都可能已经消耗一次 Connect 授权。只在邮箱/图床页放开自动弹窗。
        w.configuration.preferences.javaScriptCanOpenWindowsAutomatically = Self.opensAuth(h)
    }
    private var lastRegions = ""
    override func viewDidLayoutSubviews() { super.viewDidLayoutSubviews(); sendRegions() }
    /// 折叠屏（iPhone Duo）：把遮挡区与折痕区交给界面避让
    private func sendRegions(force: Bool = false) {
        guard #available(iOS 27.1, *) else { return }
        func j(_ rs: [UIView.ReservedRegion]) -> String { "[" + rs.map { "{\"x\":\($0.frame.minX),\"y\":\($0.frame.minY),\"w\":\($0.frame.width),\"h\":\($0.frame.height)}" }.joined(separator: ",") + "]" }
        let s = "{occ:" + j(web.reservedRegions(kind: .occlusion)) + ",div:" + j(web.reservedRegions(kind: .division, options: .includeInactive)) + "}"
        guard force || s != lastRegions else { return }
        lastRegions = s
        web.evaluateJavaScript("window.__nsx && window.__nsx.regions && window.__nsx.regions(" + s + ")")
        #if DEBUG
        NSLog("NSX regions %@ safe %@", s, NSCoder.string(for: view.safeAreaInsets))
        #endif
    }

    private func start() {
        retry.isHidden = true; status.text = nil; spinner.stopAnimating(); skeleton.dark = launchDark; skeleton.isHidden = false; skeleton.showSlowHint(false)
        cover.layer.removeAllAnimations(); cover.alpha = 1; cover.isHidden = false; web.load(URLRequest(url: home))
        slowTimer?.invalidate(); slowTimer = Timer.scheduledTimer(withTimeInterval: 8, repeats: false) { [weak self] _ in MainActor.assumeIsolated { guard let self, !self.cover.isHidden, !self.skeleton.isHidden else { return }; self.skeleton.showSlowHint(true) } }
    }
    /// 启动画面淡出：下面的网页骨架和它像素一致，数据已经到了的话帖子会同时逐行淡入
    private func hideCover() {
        slowTimer?.invalidate(); guard !cover.isHidden, cover.alpha == 1 else { return }
        UIView.animate(withDuration: 0.24, delay: 0, options: [.curveEaseOut, .allowUserInteraction]) { self.cover.alpha = 0 } completion: { _ in
            guard self.cover.alpha == 0 else { return }; self.cover.isHidden = true; self.cover.alpha = 1 }
    }
    private func fail(_ error: Error) {
        let e = error as NSError
        if e.code == NSURLErrorCancelled || e.code == 102 { return }
        slowTimer?.invalidate(); cover.layer.removeAllAnimations(); cover.alpha = 1; skeleton.isHidden = true
        spinner.stopAnimating(); status.text = "无法连接 NodeSeek\n" + e.localizedDescription; retry.isHidden = false; cover.isHidden = false
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard m.frameInfo.isMainFrame, Self.trusted(m.frameInfo.securityOrigin.host), m.webView === web, let d = m.body as? [String: Any], let type = d["type"] as? String else { return }
        switch type {
        case "ready": sendRegions(force: true); hideCover()
        case "full": setFull(d["v"] as? Bool ?? true)
        case "theme":
            isDark = d["dark"] as? Bool ?? false; skeleton.dark = isDark
            if let m = d["mode"] as? String, ["auto", "light", "dark"].contains(m) { UserDefaults.standard.set(m, forKey: "nsx.theme") }
            let c = isDark ? UIColor(red: 0.094, green: 0.114, blue: 0.098, alpha: 1) : .white
            view.backgroundColor = c; web.backgroundColor = c; web.scrollView.backgroundColor = c; cover.backgroundColor = c
            setNeedsStatusBarAppearanceUpdate()
        case "unread":
            let n = d["count"] as? Int ?? 0, center = UNUserNotificationCenter.current()
            if n > 0, !askedBadge { askedBadge = true; center.requestAuthorization(options: [.badge]) { ok, _ in if ok { center.setBadgeCount(n) } } } else { center.setBadgeCount(n) }
        case "open": if let s = d["url"] as? String, let u = URL(string: s), u.scheme == "https" { UIApplication.shared.open(u) }
        case "img.key", "img.status", "img.upload", "img.list", "img.forget":
            let id = d["id"] as? Int ?? 0
            Task { @MainActor in
                do { self.reply(id, true, try await ImageHost.handle(type, d)) }
                catch { self.reply(id, false, error.localizedDescription) }
            }
        default: break
        }
    }
    private static func trusted(_ h: String) -> Bool { ["nodeseek.com", "www.nodeseek.com", "nodeimage.com", "www.nodeimage.com"].contains(h) }
    /// 论坛邮箱：可以在应用内打开，但不能使用原生桥
    private static func isMail(_ h: String) -> Bool { h == "seek.li" || h.hasSuffix(".seek.li") }
    /// 会用弹窗做 NodeSeek 授权的页面
    static func opensAuth(_ h: String) -> Bool { h.hasSuffix("nodeimage.com") || isMail(h) }
    /// 授权弹窗里允许打开的地址：论坛、图床、邮箱自身（授权回调）
    static func authHost(_ h: String) -> Bool { trusted(h) || isMail(h) }
    private func reply(_ id: Int, _ ok: Bool, _ value: Any) {
        web.callAsyncJavaScript("window.__nsx && window.__nsx.reply(id, ok, v)", arguments: ["id": id, "ok": ok, "v": value], in: nil, in: .page, completionHandler: nil)
    }
    /// 授权弹窗（图床 nodeimage.com、论坛邮箱 seek.li → nodeseek.com/connect）
    private var popup: UIViewController?
    func webViewDidClose(_ w: WKWebView) { if w !== web { popup?.dismiss(animated: true); popup = nil } }

    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url, a.targetFrame?.isMainFrame ?? false else { return decisionHandler(.allow) }
        if ConnectGuard.isConnect(u), !ConnectGuard.isConnect(w.url), !ConnectGuard.allow() {
            decisionHandler(.cancel); if w === web { askConnect(u) }; return
        }
        let h = u.host ?? "", own = Self.trusted(h) || Self.isMail(h)
        if !own, a.navigationType == .linkActivated || !["http", "https", "about"].contains(u.scheme ?? "") { UIApplication.shared.open(u); return decisionHandler(.cancel) }
        decisionHandler(.allow)
    }
    /// 授权被拦截：在前台就问用户，在后台直接回首页打断重试
    private var askingConnect = false
    /// 弹窗里的授权被拦截：关掉弹窗，再按主窗口的规则询问
    func popupBlocked(_ u: URL) { popup?.dismiss(animated: true) { [weak self] in self?.askConnect(u, popup: true) }; popup = nil }
    fileprivate func askConnect(_ u: URL, popup: Bool = false) {
        guard UIApplication.shared.applicationState == .active else { web.load(URLRequest(url: home)); return }
        guard !askingConnect, presentedViewController == nil else { return }
        askingConnect = true
        let a = UIAlertController(title: "短时间内反复请求 NodeSeek 授权", message: "NodeSeek Connect 每天只能授权 10 次。10 分钟内已经授权了 \(ConnectGuard.recent) 次，可能是登录出错在自动重试。\n如果一直登录不上，请先停止，改用浏览器登录论坛邮箱。", preferredStyle: .alert)
        a.addAction(.init(title: "取消", style: .cancel) { [weak self] _ in guard let self else { return }; self.askingConnect = false; self.web.load(URLRequest(url: self.home)) })
        a.addAction(.init(title: "继续授权", style: .default) { [weak self] _ in
            self?.askingConnect = false
            if popup { ConnectGuard.reset() } else { ConnectGuard.confirmed(); self?.web.load(URLRequest(url: u)) } // 弹窗授权：放开后请用户再点一次登录
        })
        present(a, animated: true)
    }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) { if w === web { crashes = 0; DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { [weak self] in self?.hideCover() } } } // 以网页的 ready 为准（那时已画出骨架），这里只兜底
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { fail(e) }
    func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { fail(e) }
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { crashes += 1; if crashes < 4 { w.reload() } }

    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures f: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url ?? URL(string: "about:blank"), let s = u.scheme, ["http", "https", "about"].contains(s) {
            // 授权弹窗：图床和论坛邮箱都靠弹窗把授权结果传回原页面，不能改成主窗口跳转
            let from = w.url?.host ?? ""
            if Self.opensAuth(from), Self.authHost(u.host ?? "") || u.absoluteString == "about:blank" {
                if ConnectGuard.isConnect(u), !ConnectGuard.wouldAllow() { askConnect(u, popup: true); return nil }
                // 弹窗可能先开 about:blank 或 seek.li 中转页，再跳 nodeseek.com/connect：都要留在弹窗里
                let child = WKWebView(frame: .zero, configuration: c); child.uiDelegate = self; PopupNav.shared.owner = self; child.navigationDelegate = PopupNav.shared
                let vc = UIViewController(); vc.view = child; vc.title = "NodeSeek 授权"
                vc.navigationItem.leftBarButtonItem = UIBarButtonItem(systemItem: .close, primaryAction: UIAction { [weak vc] _ in vc?.dismiss(animated: true) })
                popup = vc; present(UINavigationController(rootViewController: vc), animated: true); return child
            }
            if s == "about" { return nil }
            if Self.trusted(u.host ?? "") || Self.isMail(u.host ?? "") { w.load(a.request) } else { UIApplication.shared.open(u) }
        }
        return nil
    }
    func webView(_ w: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping @MainActor () -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert); a.addAction(.init(title: "好", style: .default) { _ in done() }); topmost.present(a, animated: true)
    }
    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping @MainActor (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(.init(title: "取消", style: .cancel) { _ in done(false) }); a.addAction(.init(title: "确定", style: .default) { _ in done(true) }); topmost.present(a, animated: true)
    }
    /// 授权弹窗开着时它里面的页面也会弹 alert/confirm：要从最上层弹出，否则 present 失败、回调永远不被调用，页面卡住
    private var topmost: UIViewController { var t: UIViewController = self; while let p = t.presentedViewController, !p.isBeingDismissed { t = p }; return t }
}

/// WKUserContentController 会强引用 handler，用弱代理避免循环引用
private final class Weak: NSObject, WKScriptMessageHandler {
    weak var t: WKScriptMessageHandler?
    init(_ t: WKScriptMessageHandler) { self.t = t }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { t?.userContentController(c, didReceive: m) }
}

final class PopupNav: NSObject, WKNavigationDelegate {
    static let shared = PopupNav()
    weak var owner: WebController?
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        guard a.targetFrame?.isMainFrame ?? false, let u = a.request.url else { return decisionHandler(.allow) }
        if ConnectGuard.isConnect(u), !ConnectGuard.isConnect(w.url), !ConnectGuard.allow() { decisionHandler(.cancel); owner?.popupBlocked(u); return }
        // 授权弹窗只走论坛、图床、邮箱自身，其他地址交给系统浏览器
        if ["http", "https"].contains(u.scheme ?? ""), !WebController.authHost(u.host ?? "") { UIApplication.shared.open(u); return decisionHandler(.cancel) }
        decisionHandler(.allow)
    }
}

/// NodeSeek Connect 授权保护：官方每天只给 10 次，网页登录出错时可能在后台反复跳授权页把额度耗光。
/// 应用不在前台时一律拦截；10 分钟内第 3 次起必须用户确认。
@MainActor enum ConnectGuard {
    private static var log: [Date] = []
    static var recent: Int { log.count }
    static func isConnect(_ u: URL?) -> Bool {
        guard let u else { return false }
        let h = u.host ?? ""; return (h == "nodeseek.com" || h == "www.nodeseek.com") && (u.path == "/connect" || u.path.hasPrefix("/connect/"))
    }
    static func wouldAllow() -> Bool {
        let now = Date(); log = log.filter { now.timeIntervalSince($0) < 600 }
        return UIApplication.shared.applicationState == .active && log.count < 2
    }
    static func allow() -> Bool { guard wouldAllow() else { return false }; log.append(Date()); return true }
    static func confirmed() { log = [Date()] }
    static func reset() { log = [] }
}

/// NodeImage 图床：密钥只保存在钥匙串，网页拿不到
enum ImageHost {
    private struct Fail: LocalizedError { let errorDescription: String? }
    private static let q: [CFString: Any] = [kSecClass: kSecClassGenericPassword, kSecAttrService: "nodeimage", kSecAttrAccount: "api-key"]
    private static var key: String? {
        var out: AnyObject?; let r = SecItemCopyMatching(q.merging([kSecReturnData: true]) { $1 } as CFDictionary, &out)
        return r == errSecSuccess ? (out as? Data).flatMap { String(data: $0, encoding: .utf8) } : nil
    }
    private static func save(_ k: String) throws {
        SecItemDelete(q as CFDictionary)
        guard SecItemAdd(q.merging([kSecValueData: Data(k.utf8), kSecAttrAccessible: kSecAttrAccessibleAfterFirstUnlock]) { $1 } as CFDictionary, nil) == errSecSuccess else { throw Fail(errorDescription: "无法保存图床密钥") }
    }
    static func handle(_ type: String, _ d: [String: Any]) async throws -> Any {
        switch type {
        case "img.status": return ["connected": key != nil]
        case "img.forget": SecItemDelete(q as CFDictionary); return true
        case "img.key":
            guard let k = d["key"] as? String, k.range(of: "^[a-fA-F0-9]{32,128}$", options: .regularExpression) != nil else { throw Fail(errorDescription: "API Key 格式不正确") }
            try save(k); return true
        default: break
        }
        guard let k = key else { throw Fail(errorDescription: "请先连接图床") }
        var req = URLRequest(url: URL(string: "https://api.nodeimage.com/api/" + (type == "img.upload" ? "upload" : "v1/images"))!, timeoutInterval: 120)
        req.setValue(k, forHTTPHeaderField: "X-API-Key")
        if type == "img.upload" {
            guard let b64 = d["data"] as? String, let bytes = Data(base64Encoded: b64) else { throw Fail(errorDescription: "图片读取失败") }
            let mime = (d["mime"] as? String ?? "").hasPrefix("image/") ? (d["mime"] as! String).filter { $0.isLetter || "/+-.".contains($0) } : "image/jpeg"
            let ext = mime.hasSuffix("png") ? "png" : mime.hasSuffix("gif") ? "gif" : mime.hasSuffix("webp") ? "webp" : "jpg", b = "nsx" + UUID().uuidString
            req.httpMethod = "POST"; req.setValue("multipart/form-data; boundary=" + b, forHTTPHeaderField: "Content-Type")
            req.httpBody = Data("--\(b)\r\nContent-Disposition: form-data; name=\"image\"; filename=\"image.\(ext)\"\r\nContent-Type: \(mime)\r\n\r\n".utf8) + bytes + Data("\r\n--\(b)--\r\n".utf8)
        }
        let (data, res) = try await URLSession.shared.data(for: req)
        return ["status": (res as? HTTPURLResponse)?.statusCode ?? 0, "body": String(data: data, encoding: .utf8) ?? ""]
    }
}

/// 启动骨架屏：按 App 首页的真实布局画（标题栏、分类、置顶、底栏、发帖按钮都在网页里的同一位置），
/// 帖子位置是灰色占位条。网页加载好后它淡出，下面是网页里同款的骨架（core/app.js 的 SK），
/// 光带按系统时钟对齐，数据到了再逐行淡入。尺寸改动要和 app.js / app.css 一起改。
final class SkeletonView: UIView {
    static let period: CFTimeInterval = 1.4
    private static let lines = [2, 1, 1, 2, 1, 2, 1, 1, 2], t1: [CGFloat] = [0.94, 0.72, 0.84, 0.97, 0.62, 0.9, 0.78, 0.68, 0.92],
                       t2: [CGFloat] = [0.46, 0, 0, 0.58, 0, 0.4, 0, 0, 0.52], au: [CGFloat] = [52, 44, 60, 48, 56, 40, 52, 46, 58]
    private static let cats = ["全部", "日常", "技术", "情报", "测评", "交易", "拼车", "推广", "生活", "Dev", "贴图", "曝光", "沙盒"]
    private static let icons = [
        "home": "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6", "grid": "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
        "bell": "M6 9a6 6 0 0112 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2 2 0 004 0", "user": "M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0",
        "refresh": "M20 11a8 8 0 10-2 6.3M20 5v6h-6", "search": "M11 18a7 7 0 100-14 7 7 0 000 14M20.5 20.5L16 16",
        "pin": "M9 3h6l-1 7 4 4H6l4-4zM12 14v7", "plus": "M12 5v14M5 12h14", "chat": "M4 5h16v11H10l-5 4v-4H4z",
        "award": "M12 14a6 6 0 100-12 6 6 0 000 12M8 13l-2 9 6-3 6 3-2-9", "mail": "M3 5h18v14H3zM3 7l9 6 9-6", "bolt": "M13 2L4 14h7l-1 8 9-12h-7z",
        "smile": "M12 21a9 9 0 100-18 9 9 0 000 18M8.500 14.500s1 2 3.500 2 3.500-2 3.500-2M9 9.500h.01M15 9.500h.01", "code": "M8 7l-5 5 5 5M16 7l5 5-5 5",
        "clock": "M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l3 2", "link": "M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1",
        "star": "M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4l-5.5 2.9 1-6.2L3 9.7l6.2-.9z", "gear": "M4 7h10M18 7h2M4 17h2M10 17h10M16 9a2 2 0 100-4 2 2 0 000 4M8 19a2 2 0 100-4 2 2 0 000 4",
        "img": "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01", "eye": "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 100-6 3 3 0 000 6"]
    /// 侧栏：全部 搜索 推荐阅读 消息 论坛邮箱 我的，然后是各版块（和 app.js 的 navRefresh / CATICON 一致）
    private static let nav: [(String, String)] = [("home", "全部"), ("search", "搜索"), ("award", "推荐阅读"), ("bell", "消息"), ("mail", "论坛邮箱"), ("user", "我的")]
    private static let catIcons = ["smile", "code", "bolt", "clock", "link", "user", "award", "star", "gear", "img", "eye", "grid"]
    var dark = false { didSet { if dark != oldValue { setNeedsLayout() } } }
    private var box = UIView()
    private let hint = UILabel()
    private var built = CGSize.zero, builtInsets = UIEdgeInsets.zero, builtDark = false, builtRegions = ""

    private struct Pal { let bg, card, ink, sub, faint, line, hover, hi, ac, acs, on: UIColor }
    private static func c(_ hex: UInt32) -> UIColor { UIColor(red: CGFloat(hex >> 16 & 255) / 255, green: CGFloat(hex >> 8 & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: 1) }
    private var pal: Pal {
        dark ? Pal(bg: Self.c(0x101411), card: Self.c(0x181d19), ink: Self.c(0xe6ebe7), sub: Self.c(0x939d96), faint: Self.c(0x646e67), line: Self.c(0x272e29), hover: Self.c(0x202722), hi: Self.c(0x2b332d), ac: Self.c(0x4fc388), acs: Self.c(0x1b3527), on: Self.c(0x08150d))
             : Pal(bg: Self.c(0xf3f5f2), card: .white, ink: Self.c(0x1b211d), sub: Self.c(0x6d766f), faint: Self.c(0xa2aaa4), line: Self.c(0xe4e8e3), hover: Self.c(0xedf1ec), hi: Self.c(0xf9fbf8), ac: Self.c(0x1d8f50), acs: Self.c(0xe2f3e9), on: .white)
    }

    /// 网络慢时在底部提示一句，让人知道不是卡死了
    func showSlowHint(_ on: Bool) { UIView.animate(withDuration: 0.25) { self.hint.alpha = on ? 1 : 0 } }

    override func layoutSubviews() {
        super.layoutSubviews()
        // 折叠屏（iPhone Duo）：遮挡区、折痕区，筛选规则和 app.js 的 fitRegions 一致（坐标换成网页的，网页从安全区顶部开始）
        let top = safeAreaInsets.top, Wv = bounds.width, Hw = bounds.height - top
        var occR: CGRect?, div: CGRect?
        if #available(iOS 27.1, *) {
            let os = reservedRegions(kind: .occlusion).map { $0.frame.offsetBy(dx: 0, dy: -top) }.filter { $0.minY < 200 && $0.maxX > Wv - 60 && $0.width < Wv / 2 }
            if let ox = os.map(\.minX).min(), let oh = os.map(\.maxY).max() { occR = CGRect(x: ox, y: 0, width: Wv - ox, height: oh) }
            div = reservedRegions(kind: .division, options: .includeInactive).map { $0.frame.offsetBy(dx: 0, dy: -top) }.first { $0.height > Hw * 0.6 && $0.minX > 300 && $0.minX < Wv - 300 }
        }
        let sig = "\(occR.map { "\($0)" } ?? "-")|\(div.map { "\($0)" } ?? "-")"
        guard bounds.size != built || safeAreaInsets != builtInsets || dark != builtDark || sig != builtRegions else { return }
        built = bounds.size; builtInsets = safeAreaInsets; builtDark = dark; builtRegions = sig
        box.removeFromSuperview(); box = UIView(frame: bounds); box.isUserInteractionEnabled = false; insertSubview(box, at: 0)
        let p = pal, W = bounds.width, H = bounds.height, ins = safeAreaInsets
        backgroundColor = p.card // 网页 .app 的底色；各栏自己铺 bg
        let bars = UIBezierPath(); var later: [() -> Void] = [] // 底栏、发帖按钮要盖在占位条上面
        func rect(_ r: CGRect, _ col: UIColor, _ rad: CGFloat = 0) { let l = CALayer(); l.frame = r; l.backgroundColor = col.cgColor; l.cornerRadius = rad; l.cornerCurve = .continuous; box.layer.addSublayer(l) }
        func line(_ y: CGFloat, _ x0: CGFloat = 0, _ x1: CGFloat? = nil) { rect(CGRect(x: x0, y: y, width: (x1 ?? W) - x0, height: 1), p.line) }
        func font(_ size: CGFloat, _ w: UIFont.Weight) -> UIFont { .systemFont(ofSize: size, weight: w) }
        func width(_ s: String, _ f: UIFont) -> CGFloat { (s as NSString).size(withAttributes: [.font: f]).width }
        @discardableResult func text(_ s: String, _ f: UIFont, _ col: UIColor, x: CGFloat, midY: CGFloat, centerX: Bool = false) -> CGFloat {
            let l = UILabel(); l.text = s; l.font = f; l.textColor = col; l.sizeToFit()
            l.frame.origin = CGPoint(x: centerX ? x - l.frame.width / 2 : x, y: midY - l.frame.height / 2); box.addSubview(l); return l.frame.width
        }
        func icon(_ name: String, _ size: CGFloat, _ col: UIColor, at o: CGPoint, fill: Bool = false) {
            let s = CAShapeLayer(); s.frame = CGRect(origin: o, size: CGSize(width: size, height: size))
            s.path = Self.svg(Self.icons[name] ?? "", scale: size / 24).cgPath; s.fillColor = fill ? col.cgColor : nil; s.strokeColor = col.cgColor
            s.lineWidth = (name == "plus" ? 1.8 : 1.8) * size / 24; s.lineCap = .round; s.lineJoin = .round; box.layer.addSublayer(s)
        }
        func bar(_ r: CGRect, _ rad: CGFloat) { bars.append(UIBezierPath(roundedRect: r, cornerRadius: rad)) }
        /// 和网页 .row.sk 一样的占位行，返回下一行的 y
        func rows(x0: CGFloat, x1: CGFloat, from y0: CGFloat, to yMax: CGFloat) {
            var y = y0, k = 0
            while y < yMax {
                let i = k % Self.lines.count, n = CGFloat(Self.lines[i]), h = 51 + 23 * n, tx = x0 + 66, tw = x1 - 16 - tx
                rect(CGRect(x: x0, y: y, width: x1 - x0, height: h - 1), p.card); line(y + h - 1, x0, x1)
                bar(CGRect(x: x0 + 16, y: y + 13, width: 38, height: 38), 11)
                bar(CGRect(x: tx, y: y + 18, width: tw * Self.t1[i], height: 13), 6.5)
                if n > 1 { bar(CGRect(x: tx, y: y + 41, width: tw * Self.t2[i], height: 13), 6.5) }
                let my = y + 18 + 23 * n; var mx = tx
                for (w, hh) in [(30, 17), (Self.au[i], 11), (34, 11), (64, 11)] as [(CGFloat, CGFloat)] { bar(CGRect(x: mx, y: my + (19 - hh) / 2, width: w, height: hh), hh == 17 ? 6 : 5.5); mx += w + 10 }
                y += h; k += 1
            }
        }
        /// 标题栏：首页 + 新评论/新帖子 + 刷新（+ 手机上的搜索）
        func head(x0: CGFloat, x1: CGFloat, y: CGFloat, h: CGFloat, search: Bool) {
            rect(CGRect(x: x0, y: y, width: x1 - x0, height: h - 1), p.card); line(y + h - 1, x0, x1)
            let mid = y + (h - 1) / 2
            text("首页", font(18, .bold), p.ink, x: x0 + 16, midY: mid)
            var r = x1 - 10
            if search { r -= 40; icon("search", 20, p.sub, at: CGPoint(x: r + 10, y: mid - 10)); r -= 4 }
            r -= 40; icon("refresh", 20, p.sub, at: CGPoint(x: r + 10, y: mid - 10)); r -= 4
            let f1 = font(13.5, .semibold), f2 = font(13.5, .regular), w1 = width("新评论", f1) + 24, w2 = width("新帖子", f2) + 24, sx = r - (w1 + w2 + 6)
            rect(CGRect(x: sx, y: mid - 18, width: w1 + w2 + 6, height: 36), p.hover, 11)
            let on = CALayer(); on.frame = CGRect(x: sx + 3, y: mid - 15, width: w1, height: 30); on.backgroundColor = p.card.cgColor; on.cornerRadius = 9
            on.shadowColor = UIColor.black.cgColor; on.shadowOpacity = 0.13; on.shadowRadius = 1.5; on.shadowOffset = CGSize(width: 0, height: 1); box.layer.addSublayer(on)
            text("新评论", f1, p.ink, x: sx + 3 + w1 / 2, midY: mid, centerX: true); text("新帖子", f2, p.sub, x: sx + 3 + w1 + w2 / 2, midY: mid, centerX: true)
        }
        func pinRow(x0: CGFloat, x1: CGFloat, y: CGFloat) {
            rect(CGRect(x: x0, y: y, width: x1 - x0, height: 43), p.card); line(y + 43, x0, x1)
            icon("pin", 16, p.sub, at: CGPoint(x: x0 + 16, y: y + 14)); text("置顶与公告", font(13.5, .regular), p.sub, x: x0 + 40, midY: y + 22)
            bar(CGRect(x: x1 - 16 - 9, y: y + 16, width: 9, height: 12), 3)
        }

        let x0 = ins.left, x1 = W - ins.right, cw = x1 - x0
        if W >= 860 {
            // 宽屏（iPad、iPhone Duo 展开）：侧栏 + 列表 + 阅读区；有折痕时按折痕分栏（.app.split）
            let sw: CGFloat = div != nil || W < 1080 ? 64 : 212, ax = x0 + sw
            let aw: CGFloat = div.map { $0.minX - 64 - ins.left } ?? (W >= 1080 ? min(420, max(320, W * 0.31)) : 320), bx = ax + aw, b0 = div.map { $0.maxX } ?? bx
            rect(CGRect(x: x0, y: top, width: sw, height: H - top), p.bg); rect(CGRect(x: ax - 1, y: top, width: 1, height: H - top), p.line)
            rect(CGRect(x: ax, y: top, width: aw, height: H - top), p.bg); rect(CGRect(x: bx - 1, y: top, width: 1, height: H - top), p.line)
            rect(CGRect(x: b0, y: top, width: x1 - b0, height: H - top), p.bg)
            // 侧栏：品牌、发帖、导航、版块（窄侧栏只有图标）
            let label = sw >= 212, px: CGFloat = label ? 10 : 8, iw = sw - 2 * px
            rect(CGRect(x: x0 + px + 10, y: top + 16, width: 26, height: 26), p.ac, 8); icon("bolt", 16, p.on, at: CGPoint(x: x0 + px + 15, y: top + 21), fill: true)
            if label { text("NodeSeek", font(17, .heavy), p.ink, x: x0 + px + 45, midY: top + 29) }
            rect(CGRect(x: x0 + px, y: top + 56, width: iw, height: 38), p.ac, 12)
            if label { let f = font(14.5, .semibold), w = 18 + 6 + width("发帖", f), sx = x0 + px + (iw - w) / 2; icon("plus", 18, p.on, at: CGPoint(x: sx, y: top + 66)); text("发帖", f, p.on, x: sx + 24, midY: top + 75) }
            else { icon("plus", 18, p.on, at: CGPoint(x: x0 + sw / 2 - 9, y: top + 66)) }
            var ny = top + 106
            let items = Self.nav + Self.catIcons.enumerated().map { (k, ic) in (ic, Self.cats[k + 1]) }
            for (k, (ic, name)) in items.enumerated() where ny < H {
                if label && k == Self.nav.count { text("版块", font(12, .regular), p.faint, x: x0 + px + 10, midY: ny + 14 + 9.5); ny += 38 }
                if k == 0 { rect(CGRect(x: x0 + px, y: ny, width: iw, height: 38), p.acs, 11) }
                let col = k == 0 ? p.ac : p.sub
                if label { icon(ic, 19, col, at: CGPoint(x: x0 + px + 10, y: ny + 9.5)); text(name, font(14.5, k == 0 ? .semibold : .regular), col, x: x0 + px + 40, midY: ny + 19) }
                else { icon(ic, 19, col, at: CGPoint(x: x0 + sw / 2 - 9.5, y: ny + 9.5)) }
                ny += 38
            }
            head(x0: ax, x1: bx - 1, y: top, h: 56, search: false)
            pinRow(x0: ax, x1: bx - 1, y: top + 56)
            rows(x0: ax, x1: bx - 1, from: top + 100, to: H)
            let cx = (b0 + x1) / 2, cy = (top + H) / 2
            icon("chat", 44, p.faint, at: CGPoint(x: cx - 22, y: cy - 39.5)); text("选择一个帖子开始阅读", font(15, .regular), p.faint, x: cx, midY: cy + 28, centerX: true) // 网页 .blank：图标 44 + 间距 12 + 一行字，整体居中
            hint.frame = CGRect(x: ax, y: H - ins.bottom - 40, width: aw, height: 20)
        } else {
            // 手机：标题栏、分类、列表；底栏在底部，iPhone Duo 合上时改成右侧竖排（.app.rail）
            let rail = occR != nil && ins.right >= 56, bottom = rail ? H : H - ins.bottom - 55
            rect(CGRect(x: x0, y: top, width: cw, height: bottom - top), p.bg)
            head(x0: x0, x1: x1, y: top, h: 52, search: true)
            let cy = top + 52
            rect(CGRect(x: x0, y: cy, width: cw, height: 48), p.card); line(cy + 48, x0, x1)
            var cx = x0 + 12
            for (k, name) in Self.cats.enumerated() where cx < x1 {
                let f = font(14, k == 0 ? .semibold : .regular), w = width(name, f) + 26
                rect(CGRect(x: cx, y: cy + 8, width: w, height: 32), k == 0 ? p.ac : p.hover, 16)
                text(name, f, k == 0 ? p.on : p.sub, x: cx + w / 2, midY: cy + 24, centerX: true); cx += w + 6
            }
            pinRow(x0: x0, x1: x1, y: cy + 49)
            rows(x0: x0, x1: x1, from: cy + 93, to: bottom)
            let tabs = [("home", "首页"), ("grid", "版块"), ("bell", "消息"), ("user", "我的")], fabY = bottom - 18 - 54
            later.append {
                if rail {
                    rect(CGRect(x: x1 - 1, y: top, width: 1, height: H - top), p.line)
                    let t0 = top + max(occR?.height ?? 0, 156) + 14
                    for (k, (ic, label)) in tabs.enumerated() {
                        let ty = t0 + CGFloat(k) * 68, mx = x1 + ins.right / 2, col = k == 0 ? p.ac : p.faint
                        icon(ic, 22, col, at: CGPoint(x: mx - 11, y: ty + 13.5)); text(label, font(11, .regular), col, x: mx, midY: ty + 46, centerX: true)
                    }
                } else {
                    rect(CGRect(x: 0, y: bottom, width: W, height: H - bottom), p.card); line(bottom) // 网页底栏的上边线在 54 高的标签之外
                    for (k, (ic, label)) in tabs.enumerated() {
                        let mx = x0 + cw / 4 * (CGFloat(k) + 0.5), col = k == 0 ? p.ac : p.faint
                        icon(ic, 22, col, at: CGPoint(x: mx - 11, y: bottom + 7.5)); text(label, font(11, .regular), col, x: mx, midY: bottom + 40, centerX: true)
                    }
                }
                let fab = CALayer(); fab.frame = CGRect(x: x1 - 18 - 54, y: fabY, width: 54, height: 54); fab.backgroundColor = p.ac.cgColor; fab.cornerRadius = 18; fab.cornerCurve = .continuous
                fab.shadowColor = UIColor(red: 0.04, green: 0.12, blue: 0.07, alpha: 1).cgColor; fab.shadowOpacity = self.dark ? 0.6 : 0.15; fab.shadowRadius = 20; fab.shadowOffset = CGSize(width: 0, height: 10); self.box.layer.addSublayer(fab)
                icon("plus", 26, p.on, at: CGPoint(x: fab.frame.midX - 13, y: fab.frame.midY - 13))
            }
            hint.frame = CGRect(x: x0, y: fabY - 34, width: cw, height: 20)
        }
        // 占位条 + 扫过的光带（光带按系统时钟对齐，和网页里的骨架同步）
        let base = CAShapeLayer(); base.path = bars.cgPath; base.fillColor = p.hover.cgColor; box.layer.addSublayer(base)
        let holder = CALayer(); holder.frame = bounds; let mask = CAShapeLayer(); mask.path = bars.cgPath; holder.mask = mask
        let g = CAGradientLayer(); g.colors = [p.hover.cgColor, p.hi.cgColor, p.hover.cgColor].map { $0 }; g.locations = [0.35, 0.5, 0.65]
        g.startPoint = CGPoint(x: 0, y: 0.5); g.endPoint = CGPoint(x: 1, y: 0.5); g.frame = CGRect(x: -W, y: 0, width: 2 * W, height: H)
        let a = CABasicAnimation(keyPath: "position.x"); a.fromValue = 0; a.toValue = 2 * W; a.duration = Self.period; a.repeatCount = .infinity
        a.timeOffset = Date().timeIntervalSince1970.truncatingRemainder(dividingBy: Self.period)
        if !UIAccessibility.isReduceMotionEnabled { g.add(a, forKey: "sk") }
        holder.addSublayer(g); box.layer.addSublayer(holder)
        later.forEach { $0() }
        hint.text = "网络较慢，正在连接 NodeSeek…"; hint.font = font(13, .regular); hint.textColor = p.sub; hint.textAlignment = .center
        if hint.superview == nil { hint.alpha = 0; addSubview(hint) }
    }

    /// 极简 SVG path 解析：只支持图标里用到的 M L H V C S A Z（大小写），弧线只处理圆弧
    static func svg(_ d: String, scale k: CGFloat) -> UIBezierPath {
        let p = UIBezierPath(); let cs = Array(d); var i = 0, cmd: Character = "M"
        var cur = CGPoint.zero, start = CGPoint.zero, lastCtrl: CGPoint? = nil
        func skip() { while i < cs.count, cs[i] == " " || cs[i] == "," { i += 1 } }
        func num() -> CGFloat {
            skip(); var j = i; if j < cs.count, cs[j] == "-" || cs[j] == "+" { j += 1 }
            var dot = false; while j < cs.count, cs[j].isNumber || (cs[j] == "." && !dot) { if cs[j] == "." { dot = true }; j += 1 }
            let v = Double(String(cs[i..<j])) ?? 0; i = j; return CGFloat(v)
        }
        func flag() -> Bool { skip(); let f = cs[i] == "1"; i += 1; return f }
        func pt(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: x * k, y: y * k) }
        while true {
            skip(); if i >= cs.count { break }
            if cs[i].isLetter { cmd = cs[i]; i += 1 }
            let rel = cmd.isLowercase, o = rel ? cur : .zero
            switch cmd.uppercased() {
            case "M": cur = CGPoint(x: o.x + num(), y: o.y + num()); start = cur; p.move(to: pt(cur.x, cur.y)); cmd = rel ? "l" : "L"; lastCtrl = nil
            case "L": cur = CGPoint(x: o.x + num(), y: o.y + num()); p.addLine(to: pt(cur.x, cur.y)); lastCtrl = nil
            case "H": cur.x = o.x + num(); p.addLine(to: pt(cur.x, cur.y)); lastCtrl = nil
            case "V": cur.y = (rel ? cur.y : 0) + num(); p.addLine(to: pt(cur.x, cur.y)); lastCtrl = nil
            case "C":
                let c1 = CGPoint(x: o.x + num(), y: o.y + num()), c2 = CGPoint(x: o.x + num(), y: o.y + num()); cur = CGPoint(x: o.x + num(), y: o.y + num())
                p.addCurve(to: pt(cur.x, cur.y), controlPoint1: pt(c1.x, c1.y), controlPoint2: pt(c2.x, c2.y)); lastCtrl = c2
            case "S":
                let c1 = lastCtrl.map { CGPoint(x: 2 * cur.x - $0.x, y: 2 * cur.y - $0.y) } ?? cur
                let c2 = CGPoint(x: o.x + num(), y: o.y + num()); cur = CGPoint(x: o.x + num(), y: o.y + num())
                p.addCurve(to: pt(cur.x, cur.y), controlPoint1: pt(c1.x, c1.y), controlPoint2: pt(c2.x, c2.y)); lastCtrl = c2
            case "A":
                var r = num(); _ = num(); _ = num(); let fa = flag(), fs = flag(); let end = CGPoint(x: o.x + num(), y: o.y + num())
                let hx = (cur.x - end.x) / 2, hy = (cur.y - end.y) / 2, lam = (hx * hx + hy * hy) / (r * r); if lam > 1 { r *= sqrt(lam) }
                let co = sqrt(max(0, (r * r - hx * hx - hy * hy) / (hx * hx + hy * hy))) * (fa == fs ? -1 : 1)
                let cxp = co * hy, cyp = -co * hx, cx = cxp + (cur.x + end.x) / 2, cy = cyp + (cur.y + end.y) / 2
                let t1 = atan2((hy - cyp) / r, (hx - cxp) / r); var dt = atan2((-hy - cyp) / r, (-hx - cxp) / r) - t1
                if !fs && dt > 0 { dt -= 2 * .pi } else if fs && dt < 0 { dt += 2 * .pi }
                p.addArc(withCenter: pt(cx, cy), radius: r * k, startAngle: t1, endAngle: t1 + dt, clockwise: dt > 0); cur = end; lastCtrl = nil
            case "Z": p.close(); cur = start; lastCtrl = nil
            default: i += 1
            }
        }
        return p
    }
}
