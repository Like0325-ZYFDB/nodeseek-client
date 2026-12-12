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
    private let cover = UIView(), status = UILabel(), retry = UIButton(type: .system), spinner = UIActivityIndicatorView(style: .large)
    private var isDark = false, askedBadge = false, crashes = 0
    private let home = URL(string: "https://www.nodeseek.com/")!
    private let bg = UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.094, green: 0.114, blue: 0.098, alpha: 1) : .white }

    override var preferredStatusBarStyle: UIStatusBarStyle { isDark ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = bg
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
        let stack = UIStackView(arrangedSubviews: [spinner, status, retry]); stack.axis = .vertical; stack.spacing = 16; stack.alignment = .center
        for v in [web!, cover] { v.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(v) }
        stack.translatesAutoresizingMaskIntoConstraints = false; cover.addSubview(stack)
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor), web.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            cover.topAnchor.constraint(equalTo: view.topAnchor), cover.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            cover.leadingAnchor.constraint(equalTo: view.leadingAnchor), cover.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            stack.centerXAnchor.constraint(equalTo: cover.centerXAnchor), stack.centerYAnchor.constraint(equalTo: cover.centerYAnchor),
            stack.widthAnchor.constraint(lessThanOrEqualTo: cover.widthAnchor, multiplier: 0.8)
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

    private func start() { retry.isHidden = true; status.text = nil; spinner.startAnimating(); cover.isHidden = false; web.load(URLRequest(url: home)) }
    private func fail(_ error: Error) {
        let e = error as NSError
        if e.code == NSURLErrorCancelled || e.code == 102 { return }
        spinner.stopAnimating(); status.text = "无法连接 NodeSeek\n" + e.localizedDescription; retry.isHidden = false; cover.isHidden = false
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard m.frameInfo.isMainFrame, Self.trusted(m.frameInfo.securityOrigin.host), m.webView === web, let d = m.body as? [String: Any], let type = d["type"] as? String else { return }
        switch type {
        case "ready": sendRegions(force: true); spinner.stopAnimating(); cover.isHidden = true
        case "full": setFull(d["v"] as? Bool ?? true)
        case "theme":
            isDark = d["dark"] as? Bool ?? false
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
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) { crashes = 0; spinner.stopAnimating(); cover.isHidden = true }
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
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert); a.addAction(.init(title: "好", style: .default) { _ in done() }); present(a, animated: true)
    }
    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping @MainActor (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(.init(title: "取消", style: .cancel) { _ in done(false) }); a.addAction(.init(title: "确定", style: .default) { _ in done(true) }); present(a, animated: true)
    }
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
