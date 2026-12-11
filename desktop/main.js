const { app, BrowserWindow, safeStorage, Menu, shell, ipcMain, Notification, nativeTheme, nativeImage } = require('electron');
const path = require('path'), fs = require('fs');
const HOME = 'https://www.nodeseek.com/', MAC = process.platform === 'darwin';
const own = u => { try { const x = new URL(u); return x.protocol === 'https:' && /^((www\.)?(nodeseek|nodeimage)\.com|([\w-]+\.)?seek\.li)$/.test(x.hostname); } catch { return false; } };
const isMail = u => { try { return /(^|\.)seek\.li$/.test(new URL(u).hostname); } catch { return true; } };
const external = u => { try { if (['https:', 'http:', 'mailto:'].includes(new URL(u).protocol)) shell.openExternal(u); } catch { } };
let win, quitting = false;
if (!app.requestSingleInstanceLock()) app.quit();
app.setAppUserModelId('app.nodeseek.client.desktop');
const stateFile = () => path.join(app.getPath('userData'), 'window.json');
const cmd = c => { if (!win) create(); win.show(); win.webContents.send('nsx-cmd', c); };

function create() {
  let st = {}; try { st = JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch { }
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
  wc.setWindowOpenHandler(({ url }) => {
    // 图床授权弹窗：nodeimage.com → nodeseek.com/connect
    if (/^https:\/\/(www\.)?nodeimage\.com\//.test(wc.getURL()) && own(url)) return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 640, parent: win, titleBarStyle: 'default', autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } } };
    if (own(url)) win.loadURL(url); else external(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, url) => { if (!own(url)) { e.preventDefault(); external(url); } });
  wc.on('will-redirect', (e, url, inPlace, main) => { if (main && !own(url)) { e.preventDefault(); external(url); } });
  wc.on('did-fail-load', (_, code, desc, url, main) => {
    if (!main || code === -3) return;
    const html = `<meta charset=utf-8><body style="font:16px -apple-system,'Microsoft YaHei UI',sans-serif;display:grid;place-content:center;height:100vh;margin:0;text-align:center;background:#f3f5f2;color:#1b211d"><h2>无法连接 NodeSeek</h2><p style="color:#6d766f">请检查网络或代理设置（${desc}）</p><a href="${HOME}" style="background:#1d8f50;color:#fff;text-decoration:none;border-radius:12px;padding:10px;font-weight:600">重试</a>`;
    win?.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  });
  wc.on('render-process-gone', (_, d) => { if (d.reason !== 'clean-exit') win?.reload(); });
  wc.on('context-menu', (_, p) => {
    const t = [];
    if (p.isEditable) t.push({ role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' }, { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' });
    else if (p.selectionText) t.push({ role: 'copy', label: '复制' });
    if (p.linkURL) t.push({ label: '用浏览器打开链接', click: () => external(p.linkURL) });
    if (p.mediaType === 'image') t.push({ label: '复制图片', click: () => wc.copyImageAt(p.x, p.y) }, { label: '用浏览器打开图片', click: () => external(p.srcURL) });
    if (t.length) Menu.buildFromTemplate(t).popup();
  });
  win.loadURL(HOME);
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
  if (m.type === 'img.upload') { url = 'https://api.nodeimage.com/api/upload'; const f = new FormData(); f.append('image', new Blob([Buffer.from(String(m.data), 'base64')], { type: /^image\/[\w.+-]+$/.test(m.mime) ? m.mime : 'image/jpeg' }), /^[\w.-]+$/.test(m.name) ? m.name : 'image.jpg'); o = { ...o, method: 'POST', body: f }; }
  const r = await fetch(url, o); return { status: r.status, body: await r.text() };
}
ipcMain.on('nsx', (e, m) => {
  if (!win || e.sender !== win.webContents || e.senderFrame !== win.webContents.mainFrame || !own(e.senderFrame.url) || isMail(e.senderFrame.url)) return;
  if (/^img\./.test(m.type)) { const s = e.sender; imageHost(m).then(v => !s.isDestroyed() && s.send('nsx-reply', m.id, true, v), x => !s.isDestroyed() && s.send('nsx-reply', m.id, false, x.message)); return; }
  if (m.type === 'unread') { const n = Number(m.count) || 0; if (MAC) app.setBadgeCount(n); win.setTitle(n ? `(${n}) NodeSeek` : 'NodeSeek'); }
  if (m.type === 'notify' && !win.isFocused()) { const n = new Notification({ title: String(m.title), body: String(m.body) }); n.on('click', () => { win.show(); win.focus(); }); n.show(); if (!MAC) win.flashFrame(true); }
  if (m.type === 'open') external(m.url);
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
app.on('before-quit', () => { quitting = true; });
app.on('activate', () => { if (win) win.show(); else create(); });
app.on('window-all-closed', () => { if (!MAC) app.quit(); });
app.whenReady().then(() => {
  const M = (label, accelerator, c) => ({ label, accelerator, click: () => cmd(c) });
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(MAC ? [{ label: 'NodeSeek', submenu: [{ role: 'about', label: '关于 NodeSeek' }, { type: 'separator' }, M('设置…', 'Cmd+,', 'settings'), { type: 'separator' }, { role: 'hide', label: '隐藏' }, { role: 'hideOthers', label: '隐藏其他' }, { type: 'separator' }, { role: 'quit', label: '退出 NodeSeek' }] }] : []),
    { label: '文件', submenu: [M('发帖', 'CmdOrCtrl+N', 'compose'), M('搜索', 'CmdOrCtrl+K', 'search'), ...(MAC ? [] : [M('设置', 'Ctrl+,', 'settings'), { role: 'quit', label: '退出' }])] },
    { label: '编辑', submenu: [{ role: 'undo', label: '撤销' }, { role: 'redo', label: '重做' }, { type: 'separator' }, { role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' }, { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' }] },
    { label: '显示', submenu: [M('刷新列表', 'CmdOrCtrl+R', 'refresh'), M('返回', 'CmdOrCtrl+[', 'back'), { label: '回到首页', accelerator: 'CmdOrCtrl+Shift+H', click: () => win?.loadURL(HOME) }, { role: 'forceReload', label: '重新载入' }, { type: 'separator' }, { role: 'zoomIn', label: '放大' }, { role: 'zoomOut', label: '缩小' }, { role: 'resetZoom', label: '实际大小' }, { role: 'togglefullscreen', label: '全屏' }] },
    { label: '窗口', submenu: [{ role: 'minimize', label: '最小化' }, { role: 'close', label: '关闭' }] }
  ]));
  create();
});
