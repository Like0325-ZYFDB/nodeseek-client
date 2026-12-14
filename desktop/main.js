const { app, BrowserWindow, net, session, safeStorage, Menu, shell, ipcMain, Notification, nativeTheme, nativeImage, screen, Tray } = require('electron');
const path = require('path'), fs = require('fs');
const HOME = 'https://www.nodeseek.com/', MAC = process.platform === 'darwin';
const own = u => { try { const x = new URL(u); return x.protocol === 'https:' && /^(([\w-]+\.)?(nodeseek|nodeimage)\.com|([\w-]+\.)?seek\.li)$/.test(x.hostname); } catch { return false; } };
const isMail = u => { try { return /(^|\.)seek\.li$/.test(new URL(u).hostname); } catch { return true; } };
const external = u => { try { if (['https:', 'http:', 'mailto:'].includes(new URL(u).protocol)) shell.openExternal(u); } catch { } };
let win, tray = null, quitting = false;
const activeNotifs = new Set();
if (!app.requestSingleInstanceLock()) app.quit();
app.setAppUserModelId('app.nodeseek.client.desktop');
const stateFile = () => path.join(app.getPath('userData'), 'window.json');
/* 界面缩放：Ctrl/⌘ +、-、0，Ctrl+滚轮，或设置里选；重启后保留 */
const zoomFile = () => path.join(app.getPath('userData'), 'zoom.txt'), ZS = [0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];
let zoom = 1; try { const z = Number(fs.readFileSync(zoomFile(), 'utf8')); if (z >= 0.5 && z <= 3) zoom = z; } catch { }
function setZoom(z) { if (!(z >= 0.5 && z <= 3)) return; zoom = z; if (win) { win.webContents.setZoomFactor(z); win.webContents.send('nsx-cmd', 'zoom', z); } try { fs.writeFileSync(zoomFile(), String(z)); } catch { } }
const zoomStep = d => setZoom(d === 0 ? 1 : d > 0 ? ZS.find(x => x > zoom + 0.001) || zoom : [...ZS].reverse().find(x => x < zoom - 0.001) || zoom);
const showWin = () => { if (!win) create(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); };
const cmd = c => { showWin(); win.webContents.send('nsx-cmd', c); };
function createTray() {
  if (MAC || tray) return;
  const icon = nativeImage.createFromPath(path.join(__dirname, 'build/icon.png')).resize({ width: 16, height: 16 });
  tray = new Tray(icon);
  tray.setToolTip('NodeSeek');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: '显示主窗口', click: showWin },
    { label: '查看消息', click: () => cmd('msgs') },
    { label: '发帖', click: () => cmd('compose') },
    { type: 'separator' },
    { label: '设置', click: () => cmd('settings') },
    { type: 'separator' },
    { label: '退出 NodeSeek', click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on('click', showWin);
}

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
let netWin, cfWin = null, cfRevealNow = null;
function openChallengeWin(targetPath, manual = false) {
  if (cfWin && !cfWin.isDestroyed()) {
    if (manual && cfRevealNow) cfRevealNow();
    else if (cfWin.isVisible()) {
      if (cfWin.isMinimized()) cfWin.restore();
      cfWin.focus();
    }
    return;
  }
  const safePath = (typeof targetPath === 'string' && targetPath.startsWith('/') && !targetPath.startsWith('//')) ? targetPath : '/';
  const targetUrl = new URL(safePath, HOME).href;
  const opts = {
    width: 540,
    height: 640,
    minWidth: 420,
    minHeight: 520,
    show: Boolean(manual),
    title: '安全验证 · NodeSeek',
    parent: MAC ? undefined : win || undefined,
    autoHideMenuBar: true,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#101411' : '#f3f5f2',
    ...(MAC ? {} : { icon: path.join(__dirname, 'build/icon.png') }),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false, spellcheck: false }
  };
  if (win && !win.isDestroyed()) {
    const b = win.getBounds();
    opts.x = Math.round(b.x + (b.width - opts.width) / 2);
    opts.y = Math.round(b.y + (b.height - opts.height) / 2);
  }
  cfWin = new BrowserWindow(opts);
  let verified = false, checking = false, revealed = Boolean(manual);
  const reveal = () => {
    if (verified || !cfWin || cfWin.isDestroyed()) return;
    clearTimeout(revealTimer);
    if (!revealed) {
      revealed = true;
      if (win && !win.isDestroyed()) {
        const b = win.getBounds();
        cfWin.setPosition(Math.round(b.x + (b.width - opts.width) / 2), Math.round(b.y + (b.height - opts.height) / 2));
      }
      cfWin.show();
      cfWin.focus();
      if (win && !win.isDestroyed()) win.webContents.send('nsx-cmd', 'cfRevealed');
    } else {
      if (cfWin.isMinimized()) cfWin.restore();
      cfWin.show();
      cfWin.focus();
    }
  };
  cfRevealNow = reveal;
  const revealTimer = manual ? null : setTimeout(reveal, 10000);
  const checkPass = async () => {
    if (verified || checking || !cfWin || cfWin.isDestroyed()) return;
    checking = true;
    try {
      const u = cfWin.webContents.getURL();
      if (/^https:\/\/(www\.)?nodeseek\.com\//.test(u)) {
        const ok = await cfWin.webContents.executeJavaScript('Boolean(document.querySelector("#nsk-body"))', true);
        if (ok) {
          verified = true;
          clearTimeout(revealTimer);
          clearInterval(pollTimer);
          cfRevealNow = null;
          const wasSilent = !revealed;
          const w = cfWin;
          cfWin = null;
          if (w && !w.isDestroyed()) w.close();
          if (win && !win.isDestroyed()) win.webContents.send('nsx-cmd', 'cfVerified', wasSilent);
        }
      }
    } catch { }
    finally { checking = false; }
  };
  const pollTimer = setInterval(checkPass, 700);
  cfWin.webContents.on('did-finish-load', checkPass);
  cfWin.webContents.on('did-navigate', checkPass);
  cfWin.webContents.setWindowOpenHandler(({ url }) => {
    if (url && /^https:\/\/([\w-]+\.)?(nodeseek\.com|cloudflare\.com)\//.test(url)) return { action: 'allow' };
    return { action: 'deny' };
  });
  cfWin.on('closed', () => {
    clearTimeout(revealTimer);
    clearInterval(pollTimer);
    cfRevealNow = null;
    cfWin = null;
    if (!verified && win && !win.isDestroyed()) win.webContents.send('nsx-cmd', 'cfClosed');
  });
  cfWin.loadURL(targetUrl);
}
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
  win.on('close', e => { save(); if (!quitting) { e.preventDefault(); win.hide(); } });
  win.on('closed', () => { win = null; });
  const wc = win.webContents;
  wc.setWindowOpenHandler(({ url }) => {
    // 授权弹窗放行：nodeimage.com 图床 与 seek.li 论坛邮箱 → nodeseek.com/connect（保留 window.opener 回调）
    if (/^https:\/\/([\w-]+\.)?(nodeimage\.com|seek\.li)\//.test(wc.getURL()) && (!url || url === 'about:blank' || own(url))) {
      return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 660, parent: win, titleBarStyle: 'default', autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } } };
    }
    if (own(url)) win.loadURL(url); else external(url); return { action: 'deny' }; });
  wc.on('did-finish-load', () => { if (own(wc.getURL())) { wc.setZoomFactor(zoom); wc.send('nsx-cmd', 'zoom', zoom); } });
  wc.on('zoom-changed', (_, d) => zoomStep(d === 'in' ? 1 : -1));
  wc.on('before-input-event', (e, i) => { if (i.type !== 'keyDown' || !(MAC ? i.meta : i.control) || i.alt) return; const d = { '=': 1, '+': 1, '-': -1, '_': -1, '0': 0 }[i.key]; if (d !== undefined && !(i.key === '0' && i.shift)) { e.preventDefault(); zoomStep(d); } });
  wc.on('will-navigate', (e, url) => { if (url === 'nsx://network') { e.preventDefault(); return openNet(); } if (!own(url)) { e.preventDefault(); external(url); } });
  wc.on('will-redirect', (e, url, inPlace, main) => { if (main && !own(url)) { e.preventDefault(); external(url); } });
  wc.on('did-fail-load', (_, code, desc, url, main) => {
    if (!main || code === -3) return;
    const html = `<meta charset=utf-8><body style="font:16px -apple-system,'Microsoft YaHei UI',sans-serif;display:grid;place-content:center;height:100vh;margin:0;text-align:center;background:#f3f5f2;color:#1b211d"><h2>无法连接 NodeSeek</h2><p style="color:#6d766f">请检查网络或代理设置（${desc}）</p><a href="${HOME}" style="background:#1d8f50;color:#fff;text-decoration:none;border-radius:12px;padding:10px;font-weight:600">重试</a><a href="nsx://network" style="margin-top:12px;color:#1d8f50;padding:8px">网络设置</a>`;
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
  if (m.type === 'img.upload') { url = 'https://api.nodeimage.com/api/upload'; const bd = 'nsx' + Date.now() + Math.random().toString(36).slice(2), head = `--${bd}\r\nContent-Disposition: form-data; name="image"; filename="${/^[\w.-]+$/.test(m.name) ? m.name : 'image.jpg'}"\r\nContent-Type: ${/^image\/[\w.+-]+$/.test(m.mime) ? m.mime : 'image/jpeg'}\r\n\r\n`; o = { ...o, method: 'POST', headers: { ...o.headers, 'Content-Type': 'multipart/form-data; boundary=' + bd }, body: Buffer.concat([Buffer.from(head), Buffer.from(String(m.data), 'base64'), Buffer.from(`\r\n--${bd}--\r\n`)]) }; }
  const r = await net.fetch(url, { ...o, credentials: 'omit' }); return { status: r.status, body: await r.text() };
}
ipcMain.on('nsx', (e, m) => {
  if (!win || e.sender !== win.webContents || e.senderFrame !== win.webContents.mainFrame || !own(e.senderFrame.url) || isMail(e.senderFrame.url)) return;
  if (/^img\./.test(m.type)) { const s = e.sender; imageHost(m).then(v => !s.isDestroyed() && s.send('nsx-reply', m.id, true, v), x => !s.isDestroyed() && s.send('nsx-reply', m.id, false, x.message)); return; }
  if (m.type === 'unread') { const n = Number(m.count) || 0; if (MAC) app.setBadgeCount(n); win.setTitle(n ? `(${n}) NodeSeek` : 'NodeSeek'); if (tray && !tray.isDestroyed()) tray.setToolTip(n ? `NodeSeek · ${n} 条未读消息` : 'NodeSeek'); }
  if (m.type === 'notify' && (m.force || !(m.inMsgs && win.isFocused() && win.isVisible()))) {
    if (Notification.isSupported()) {
      const n = new Notification({
        title: String(m.title || 'NodeSeek'),
        body: String(m.body || ''),
        icon: path.join(__dirname, 'build/icon.png'),
        silent: false
      });
      activeNotifs.add(n);
      const drop = () => activeNotifs.delete(n);
      n.on('close', drop);
      n.on('click', () => {
        drop();
        showWin();
        if (Number.isSafeInteger(m.post)) win.webContents.send('nsx-cmd', 'open', m.post);
        else if (m.openMsgs) win.webContents.send('nsx-cmd', 'msgs', typeof m.openMsgs === 'string' ? m.openMsgs : '');
      });
      n.show();
    }
    if (!MAC && (!win.isFocused() || !win.isVisible())) win.flashFrame(true);
  }
  if (m.type === 'open') external(m.url);
  if (m.type === 'network') openNet();
  if (m.type === 'cf-verify') openChallengeWin(m.path, Boolean(m.manual));
  if (m.type === 'zoom') setZoom(ZS.includes(Number(m.v)) ? Number(m.v) : 1);
  if (m.type === 'cflog') {
    try {
      const logFile = path.join(app.getPath('userData'), 'cf-log.jsonl');
      const entry = {
        ts: new Date().toISOString(),
        local: new Date().toLocaleString('sv-SE'),
        event: String(m.event || '').slice(0, 32),
        path: String(m.path || '').split('?')[0].slice(0, 120),
        status: m.status != null ? Number(m.status) : null,
        mitigated: m.mitigated ? String(m.mitigated).slice(0, 32) : '',
        hidden: Boolean(m.hidden),
        winVisible: win ? win.isVisible() : false,
        winFocused: win ? win.isFocused() : false,
        sinceOkSec: m.sinceOkSec != null ? Number(m.sinceOkSec) : null,
      };
      if (fs.existsSync(logFile) && fs.statSync(logFile).size > 512 * 1024) {
        const lines = fs.readFileSync(logFile, 'utf8').trim().split('\n');
        fs.writeFileSync(logFile, lines.slice(-300).join('\n') + '\n', 'utf8');
      }
      fs.appendFileSync(logFile, JSON.stringify(entry) + '\n', 'utf8');
    } catch { }
  }
});
app.on('second-instance', showWin);
app.on('before-quit', () => { quitting = true; if (cfWin && !cfWin.isDestroyed()) cfWin.destroy(); if (tray && !tray.isDestroyed()) tray.destroy(); });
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
  createTray();
  create();
});
