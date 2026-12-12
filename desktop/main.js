const { app, BrowserWindow, dialog, net, session, safeStorage, Menu, shell, ipcMain, Notification, nativeTheme, nativeImage, screen } = require('electron');
const path = require('path'), fs = require('fs');
const HOME = 'https://www.nodeseek.com/', MAC = process.platform === 'darwin';
const own = u => { try { const x = new URL(u); return x.protocol === 'https:' && /^((www\.)?(nodeseek|nodeimage)\.com|([\w-]+\.)?seek\.li)$/.test(x.hostname); } catch { return false; } };
const isMail = u => { try { return /(^|\.)seek\.li$/.test(new URL(u).hostname); } catch { return true; } };
const external = u => { try { if (['https:', 'http:', 'mailto:'].includes(new URL(u).protocol)) shell.openExternal(u); } catch { } };
let win, quitting = false;
if (!app.requestSingleInstanceLock()) app.quit();
/* 去掉 UA 里的 Electron/应用名：seek.li 的 WAF 会把它当机器人反复验证，导致登录失败 */
app.userAgentFallback = app.userAgentFallback.replace(/\s(Electron|NodeSeek|nodeseek-desktop)\/\S+/gi, '');

/* NodeSeek Connect 授权保护：官方每天只给 10 次，网页登录出错时可能在后台反复跳授权页把额度耗光。
   窗口不可见时一律拦截；10 分钟内第 3 次起必须用户确认。 */
const isConnect = u => { try { const x = new URL(u); return /^(www\.)?nodeseek\.com$/.test(x.hostname) && /^\/connect(\/|$)/.test(x.pathname); } catch { return false; } };
let connectLog = [], connectAsking = false;
function guardConnect(e, wc, url, again = () => wc.loadURL(url)) {
  if (!isConnect(url) || isConnect(wc.getURL())) return; // 授权页内部的跳转不算新的授权
  const bw = BrowserWindow.fromWebContents(wc), now = Date.now();
  connectLog = connectLog.filter(t => now - t < 10 * 60e3);
  if (bw && bw.isVisible() && !bw.isMinimized() && connectLog.length < 2) { connectLog.push(now); return; }
  e.preventDefault();
  const stop = () => { if (!wc.isDestroyed() && wc === win?.webContents) wc.loadURL(HOME); }; // 回首页，打断邮箱页的重试循环
  if (!bw || !bw.isVisible() || bw.isMinimized()) return void (bw && !wc.isDestroyed() && (wc === win?.webContents ? stop() : bw.close()));
  if (connectAsking || wc.isDestroyed()) return;
  connectAsking = true;
  dialog.showMessageBox(bw, {
    type: 'warning', buttons: ['取消', '继续授权'], defaultId: 0, cancelId: 0,
    message: '短时间内反复请求 NodeSeek 授权',
    detail: 'NodeSeek Connect 每天只能授权 10 次。10 分钟内已经授权了 ' + connectLog.length + ' 次，可能是登录出错在自动重试。\n如果一直登录不上，请先停止，改用浏览器登录论坛邮箱。'
  }).then(r => {
    connectAsking = false;
    if (r.response === 1 && !wc.isDestroyed()) { connectLog = [Date.now()]; again(); }
    else if (!wc.isDestroyed()) { if (wc === win?.webContents) stop(); else BrowserWindow.fromWebContents(wc)?.close(); }
  }, () => { connectAsking = false; });
}
app.on('web-contents-created', (_, wc) => {
  wc.on('will-navigate', (e, url) => guardConnect(e, wc, url));
  wc.on('will-redirect', (e, url, inPlace, main) => { if (main) guardConnect(e, wc, url); });
});
app.setAppUserModelId('app.nodeseek.client.desktop');
const stateFile = () => path.join(app.getPath('userData'), 'window.json');
/* 界面缩放：Ctrl/⌘ +、-、0，Ctrl+滚轮，或设置里选；重启后保留 */
const zoomFile = () => path.join(app.getPath('userData'), 'zoom.txt'), ZS = [0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];
let zoom = 1; try { const z = Number(fs.readFileSync(zoomFile(), 'utf8')); if (z >= 0.5 && z <= 3) zoom = z; } catch { }
function setZoom(z) { if (!(z >= 0.5 && z <= 3)) return; zoom = z; if (win) { win.webContents.setZoomFactor(z); win.webContents.send('nsx-cmd', 'zoom', z); } try { fs.writeFileSync(zoomFile(), String(z)); } catch { } }
const zoomStep = d => setZoom(d === 0 ? 1 : d > 0 ? ZS.find(x => x > zoom + 0.001) || zoom : [...ZS].reverse().find(x => x < zoom - 0.001) || zoom);
const cmd = c => { if (!win) create(); win.show(); win.webContents.send('nsx-cmd', c); };

/* 加密直连（实验）：DoH + ECH，默认关闭。开关放在本地窗口里，网站打不开时也能进 */
const netFile = () => path.join(app.getPath('userData'), 'network.json');
const readNet = () => { try { const c = JSON.parse(fs.readFileSync(netFile(), 'utf8')); return { on: c.on === true && !!cleanDoh(c.doh), doh: cleanDoh(c.doh) || '' }; } catch { return { on: false, doh: '' }; } };
function cleanDoh(u) { try { const x = new URL(String(u)); return x.protocol === 'https:' && !x.username && !x.password && String(u).length < 300 ? x.href : null; } catch { return null; } }
async function applyNet(c) {
  app.configureHostResolver(c.on ? { secureDnsMode: 'secure', secureDnsServers: [c.doh] } : { secureDnsMode: 'automatic', secureDnsServers: [] });
  const s = session.defaultSession; await s.setProxy({ mode: c.on ? 'direct' : 'system' }); await s.clearHostResolverCache(); await s.closeAllConnections();
}
async function testNet(c) {
  try {
    const r = await session.defaultSession.fetch('https://www.nodeseek.com/cdn-cgi/trace', { signal: AbortSignal.timeout(15000), cache: 'no-store', credentials: 'omit' });
    const sni = ((await r.text()).match(/^sni=(\w+)/m) || [])[1];
    if (!c.on) return '已关闭加密直连，网络恢复为跟随系统。连接正常。';
    return sni === 'encrypted' ? '✓ 连接成功，域名已加密（ECH 生效）。' : '连接成功，但 ECH 没有生效：这个 DoH 服务没有提供 NodeSeek 的 ECH 配置。';
  } catch (e) { return (c.on ? '✗ 连接失败。请检查 DoH 地址，或关闭加密直连。' : '已关闭加密直连，但当前网络仍无法连接 NodeSeek。') + '\n' + e.message; }
}
let netWin;
function openNet() {
  if (netWin) return netWin.focus();
  netWin = new BrowserWindow({ width: 520, height: 500, resizable: false, minimizable: false, maximizable: false, title: '网络设置', parent: MAC ? undefined : win || undefined, autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'network-preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false } });
  netWin.on('closed', () => { netWin = null; }); netWin.webContents.on('will-navigate', e => e.preventDefault()); netWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  netWin.loadFile(path.join(__dirname, 'network.html'));
}
const fromNet = e => { if (!netWin || e.sender !== netWin.webContents) throw new Error('拒绝访问'); };
ipcMain.handle('net-get', e => { fromNet(e); return readNet(); });
ipcMain.handle('net-set', async (e, c) => {
  fromNet(e); const doh = cleanDoh(c.doh); if (c.on && !doh) throw new Error('请填写正确的 DoH 地址，以 https:// 开头');
  const v = { on: !!c.on, doh: doh || '' }; fs.writeFileSync(netFile(), JSON.stringify(v)); await applyNet(v);
  const msg = await testNet(v); if (win && /^(✓|连接成功|已关闭加密直连，网络)/.test(msg) && !own(win.webContents.getURL())) win.loadURL(HOME); return msg;
});

/* 授权弹窗：图床（nodeimage.com）和论坛邮箱（seek.li）都用弹窗打开 nodeseek.com/connect，
   授权结果靠弹窗传回原页面，必须保留成真正的弹窗，改成主窗口跳转会导致登录失败、反复授权 */
function authPopup(wc, url) {
  if (!((/^https:\/\/(www\.)?nodeimage\.com\//.test(wc.getURL()) || isMail(wc.getURL())) && own(url) && !isMail(url))) return null;
  let denied = false; guardConnect({ preventDefault: () => { denied = true; } }, wc, url, () => { connectLog = []; }); // 弹窗被拦：确认后请用户再点一次登录
  if (denied) return { action: 'deny' };
  return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 680, parent: BrowserWindow.fromWebContents(wc) || win, titleBarStyle: 'default', autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } } };
}
/* 论坛邮箱用独立窗口（普通标题栏）：主窗口的标题栏是隐藏的，红绿灯会挡住邮箱左上角的按钮 */
let mailWin;
function openMail(url) {
  if (mailWin) { if (!isMail(mailWin.webContents.getURL())) mailWin.loadURL(url); mailWin.show(); return mailWin.focus(); }
  mailWin = new BrowserWindow({
    width: 1180, height: 800, minWidth: 420, minHeight: 560, title: '论坛邮箱', autoHideMenuBar: true, show: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#101411' : '#f3f5f2', ...(MAC ? {} : { icon: path.join(__dirname, 'build/icon.png') }),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  const wc = mailWin.webContents;
  mailWin.once('ready-to-show', () => mailWin?.show());
  mailWin.on('closed', () => { mailWin = null; });
  // 回论坛（页面右侧的「‹ 论坛」按钮、论坛链接）：关掉邮箱窗口，回到主窗口
  const toForum = url => { if (!win) create(); if (new URL(url).pathname !== '/') win.loadURL(url); win.show(); win.focus(); mailWin?.close(); };
  wc.setWindowOpenHandler(({ url }) => authPopup(wc, url) || (isMail(url) ? wc.loadURL(url) : own(url) ? toForum(url) : external(url), { action: 'deny' }));
  wc.on('will-navigate', (e, url) => { if (isMail(url) || isConnect(url)) return; e.preventDefault(); own(url) ? toForum(url) : external(url); });
  wc.on('will-redirect', (e, url, inPlace, main) => { if (main && !own(url)) { e.preventDefault(); external(url); } });
  wc.on('context-menu', (_, p) => contextMenu(wc, p));
  mailWin.loadURL(url);
}

function create() {
  let st = {}; try { st = JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch { }
  if (st.x != null && !screen.getAllDisplays().some(d => { const a = d.workArea; return st.x < a.x + a.width - 80 && st.x + (st.width || 0) > a.x + 80 && st.y >= a.y - 20 && st.y < a.y + a.height - 80; })) { delete st.x; delete st.y; }
  if (st.width || st.height) { const a = screen.getPrimaryDisplay().workAreaSize; st.width = Math.min(st.width || 1280, a.width); st.height = Math.min(st.height || 820, a.height); }
  win = new BrowserWindow({
    width: st.width || 1280, height: st.height || 820, x: st.x, y: st.y, minWidth: 420, minHeight: 560, title: 'NodeSeek', autoHideMenuBar: true,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#101411' : '#f3f5f2',
    ...(MAC ? { titleBarStyle: 'hiddenInset', trafficLightPosition: { x: 16, y: 16 } } : { icon: path.join(__dirname, 'build/icon.png') }),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, spellcheck: false }
  });
  if (st.max) win.maximize();
  const save = () => { try { if (!win.isMinimized()) fs.writeFileSync(stateFile(), JSON.stringify({ ...win.getNormalBounds(), max: win.isMaximized() })); } catch { } };
  win.on('close', e => { save(); if (MAC && !quitting) { e.preventDefault(); win.hide(); } });
  win.on('closed', () => { win = null; });
  const wc = win.webContents;
  wc.setWindowOpenHandler(({ url }) => authPopup(wc, url) || (isMail(url) ? openMail(url) : own(url) ? win.loadURL(url) : external(url), { action: 'deny' }));
  wc.on('did-finish-load', () => { if (own(wc.getURL())) { wc.setZoomFactor(zoom); wc.send('nsx-cmd', 'zoom', zoom); } });
  wc.on('zoom-changed', (_, d) => zoomStep(d === 'in' ? 1 : -1));
  wc.on('before-input-event', (e, i) => { if (i.type !== 'keyDown' || !(MAC ? i.meta : i.control) || i.alt) return; const d = { '=': 1, '+': 1, '-': -1, '_': -1, '0': 0 }[i.key]; if (d !== undefined && !(i.key === '0' && i.shift)) { e.preventDefault(); zoomStep(d); } });
  wc.on('will-navigate', (e, url) => { if (url === 'nsx://network') { e.preventDefault(); return openNet(); } if (isMail(url)) { e.preventDefault(); return openMail(url); } if (!own(url)) { e.preventDefault(); external(url); } });
  wc.on('will-redirect', (e, url, inPlace, main) => { if (main && !own(url)) { e.preventDefault(); external(url); } });
  wc.on('did-fail-load', (_, code, desc, url, main) => {
    if (!main || code === -3) return;
    const html = `<meta charset=utf-8><body style="font:16px -apple-system,'Microsoft YaHei UI',sans-serif;display:grid;place-content:center;height:100vh;margin:0;text-align:center;background:#f3f5f2;color:#1b211d"><h2>无法连接 NodeSeek</h2><p style="color:#6d766f">请检查网络或代理设置（${desc}）</p><a href="${HOME}" style="background:#1d8f50;color:#fff;text-decoration:none;border-radius:12px;padding:10px;font-weight:600">重试</a><a href="nsx://network" style="margin-top:12px;color:#1d8f50;padding:8px">网络设置</a>`;
    win?.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  });
  wc.on('render-process-gone', (_, d) => { if (d.reason !== 'clean-exit') win?.reload(); });
  wc.on('context-menu', (_, p) => contextMenu(wc, p));
  win.loadURL(HOME);
}
function contextMenu(wc, p) {
    const t = [];
    if (p.isEditable) t.push({ role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' }, { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' });
    else if (p.selectionText) t.push({ role: 'copy', label: '复制' });
    if (p.linkURL) t.push({ label: '用浏览器打开链接', click: () => external(p.linkURL) });
    if (p.mediaType === 'image') t.push({ label: '复制图片', click: () => wc.copyImageAt(p.x, p.y) }, { label: '用浏览器打开图片', click: () => external(p.srcURL) });
    if (t.length) Menu.buildFromTemplate(t).popup();
}

/* NodeImage 图床：密钥只保存在主进程 */
const keyFile = () => path.join(app.getPath('userData'), 'nodeimage.key');
const readKey = () => { try { const b = fs.readFileSync(keyFile()); return MAC ? b.toString() : safeStorage.decryptString(b); } catch { return null; } };
async function imageHost(m) {
  if (m.type === 'img.status') return { connected: !!readKey() };
  if (m.type === 'img.forget') { fs.rmSync(keyFile(), { force: true }); return true; }
  if (m.type === 'img.key') { if (!/^[a-f0-9]{32,128}$/i.test(m.key || '')) throw new Error('API Key 格式不正确'); fs.writeFileSync(keyFile(), MAC ? m.key : safeStorage.encryptString(m.key), { mode: 0o600 }); return true; }
  const k = readKey(); if (!k) throw new Error('请先连接图床');
  let o = { headers: { 'X-API-Key': k }, signal: AbortSignal.timeout(120000) }, url = 'https://api.nodeimage.com/api/v1/images';
  if (m.type === 'img.upload') { url = 'https://api.nodeimage.com/api/upload'; const bd = 'nsx' + Date.now() + Math.random().toString(36).slice(2), head = `--${bd}\r\nContent-Disposition: form-data; name="image"; filename="${/^[\w.-]+$/.test(m.name) ? m.name : 'image.jpg'}"\r\nContent-Type: ${/^image\/[\w.+-]+$/.test(m.mime) ? m.mime : 'image/jpeg'}\r\n\r\n`; o = { ...o, method: 'POST', headers: { ...o.headers, 'Content-Type': 'multipart/form-data; boundary=' + bd }, body: Buffer.concat([Buffer.from(head), Buffer.from(String(m.data), 'base64'), Buffer.from(`\r\n--${bd}--\r\n`)]) }; }
  const r = await net.fetch(url, { ...o, credentials: 'omit' }); return { status: r.status, body: await r.text() };
}
let notes = []; // 留住通知对象的引用：被回收后点通知不会触发 click，打不开对应帖子
ipcMain.on('nsx', (e, m) => {
  if (!win || e.sender !== win.webContents || e.senderFrame !== win.webContents.mainFrame || !own(e.senderFrame.url) || isMail(e.senderFrame.url)) return;
  if (/^img\./.test(m.type)) { const s = e.sender; imageHost(m).then(v => !s.isDestroyed() && s.send('nsx-reply', m.id, true, v), x => !s.isDestroyed() && s.send('nsx-reply', m.id, false, x.message)); return; }
  if (m.type === 'unread') { const n = Number(m.count) || 0; if (MAC) app.setBadgeCount(n); win.setTitle(n ? `(${n}) NodeSeek` : 'NodeSeek'); }
  if (m.type === 'notify' && !win.isFocused()) { const n = new Notification({ title: String(m.title), body: String(m.body) }); notes = [...notes.slice(-19), n]; n.on('click', () => { if (!win) return; win.show(); win.focus(); if (Number.isSafeInteger(m.post)) win.webContents.send('nsx-cmd', 'open', m.post); }); n.show(); if (!MAC) win.flashFrame(true); }
  if (m.type === 'open') external(m.url);
  if (m.type === 'network') openNet();
  if (m.type === 'zoom') setZoom(ZS.includes(Number(m.v)) ? Number(m.v) : 1);
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
app.on('before-quit', () => { quitting = true; });
app.on('activate', () => { if (win) win.show(); else create(); });
app.on('window-all-closed', () => { if (!MAC) app.quit(); });
app.whenReady().then(async () => {
  try { const c = readNet(); if (c.on) await applyNet(c); } catch { }
  const M = (label, accelerator, c) => ({ label, accelerator, click: () => cmd(c) });
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(MAC ? [{ label: 'NodeSeek', submenu: [{ role: 'about', label: '关于 NodeSeek' }, { type: 'separator' }, M('设置…', 'Cmd+,', 'settings'), { type: 'separator' }, { role: 'hide', label: '隐藏' }, { role: 'hideOthers', label: '隐藏其他' }, { type: 'separator' }, { role: 'quit', label: '退出 NodeSeek' }] }] : []),
    { label: '文件', submenu: [M('发帖', 'CmdOrCtrl+N', 'compose'), M('搜索', 'CmdOrCtrl+K', 'search'), { label: '网络设置…', click: openNet }, ...(MAC ? [] : [M('设置', 'Ctrl+,', 'settings'), { role: 'quit', label: '退出' }])] },
    { label: '编辑', submenu: [{ role: 'undo', label: '撤销' }, { role: 'redo', label: '重做' }, { type: 'separator' }, { role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' }, { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' }] },
    { label: '显示', submenu: [M('刷新列表', 'CmdOrCtrl+R', 'refresh'), M('返回', 'CmdOrCtrl+[', 'back'), { label: '回到首页', accelerator: 'CmdOrCtrl+Shift+H', click: () => win?.loadURL(HOME) }, { role: 'forceReload', label: '重新载入' }, { type: 'separator' }, { label: '放大', accelerator: 'CmdOrCtrl+Plus', click: () => zoomStep(1) }, { label: '缩小', accelerator: 'CmdOrCtrl+-', click: () => zoomStep(-1) }, { label: '实际大小', accelerator: 'CmdOrCtrl+0', click: () => zoomStep(0) }, { role: 'togglefullscreen', label: '全屏' }] },
    { label: '窗口', submenu: [{ role: 'minimize', label: '最小化' }, { role: 'close', label: '关闭' }] }
  ]));
  create();
});
