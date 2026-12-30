(function () {
'use strict';
if (window.top !== window || window.__nsx || !/^((www\.)?(nodeseek|nodeimage)\.com|([\w-]+\.)?seek\.li)$/.test(location.hostname)) return;
window.__nsx = { v: '1.3.0' };
let ZOOM = 1; window.__nsx.zoom = z => { ZOOM = +z || 1; };
const ON_IMG = /nodeimage\.com$/.test(location.hostname);
const calls = new Map(); let callId = 0;
window.__nsx.reply = (id, ok, val) => { const c = calls.get(id); if (!c) return; calls.delete(id); clearTimeout(c.t); if (ok) c.res(val); else c.rej(new Error(val || '操作失败')); };
const native = (type, data = {}) => new Promise((res, rej) => { const id = ++callId; calls.set(id, { res, rej, t: setTimeout(() => { calls.delete(id); rej(new Error('请求超时，请重试')); }, 150000) }); post({ type, id, ...data }); });
const PLATFORM = window.__NSX_PLATFORM || 'web';
const CSS = /*__CSS__*/'';
const REPO = 'Like0325-ZYFDB/nodeseek-client'; // 用于检查更新

/* ───────── 工具 ───────── */
const SVGNS = 'http://www.w3.org/2000/svg';
const I = {
  home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  bell: 'M6 9a6 6 0 0112 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2 2 0 004 0', user: 'M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14M20.5 20.5L16 16', back: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14',
  refresh: 'M20 11a8 8 0 10-2 6.3M20 5v6h-6', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 15a3 3 0 100-6 3 3 0 000 6',
  chat: 'M4 5h16v11H10l-5 4v-4H4z', star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4l-5.5 2.9 1-6.2L3 9.7l6.2-.9z',
  up: 'M7 11l4-8c1.5 0 2.5 1 2.5 2.5V9H19a2 2 0 012 2.3l-1.2 7A2 2 0 0117.8 20H7zM3 11h4v9H3z', down: 'M17 13l-4 8c-1.5 0-2.5-1-2.5-2.5V15H5a2 2 0 01-2-2.3l1.2-7A2 2 0 016.200 4H17zM21 4h-4v9h4z',
  leg: 'M14 3c4 0 7 3 7 6.500 0 4-3 6-6.500 6-1.500 0-2.500 0-3.500 1l-3 3a2 2 0 11-2.500-2.500l-.5.5a2 2 0 112-3l3-3c1-1 .5-2 .5-3C10.500 5.500 11 3 14 3z',
  quote: 'M5 7h5v6c0 3-2 4-4 4M14 7h5v6c0 3-2 4-4 4', edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', more: 'M5 12h.01M12 12h.01M19 12h.01',
  pin: 'M9 3h6l-1 7 4 4H6l4-4zM12 14v7', lock: 'M6 11h12v10H6zM8 11V8a4 4 0 018 0v3', link: 'M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1',
  img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5', list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  smile: 'M12 21a9 9 0 100-18 9 9 0 000 18M8.500 14.500s1 2 3.500 2 3.500-2 3.500-2M9 9.500h.01M15 9.500h.01', cal: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 9a2 2 0 100-4 2 2 0 000 4M8 19a2 2 0 100-4 2 2 0 000 4', clock: 'M12 21a9 9 0 100-18 9 9 0 000 18M12 7v5l3 2',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', chev: 'M9 5l7 7-7 7', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', ban: 'M12 21a9 9 0 100-18 9 9 0 000 18M6 6l12 12', trash: 'M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5', mail: 'M3 5h18v14H3zM3 7l9 6 9-6', award: 'M12 14a6 6 0 100-12 6 6 0 000 12M8 13l-2 9 6-3 6 3-2-9', bold: 'M7 4h6a4 4 0 010 8H7zM7 12h7a4 4 0 010 8H7z', globe: 'M12 21a9 9 0 100-18 9 9 0 000 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', hash: 'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18'
};
function add(e, c) { for (const x of c.flat(9)) if (x != null && x !== false) e.append(x); return e; }
function h(tag, p, ...c) {
  const e = document.createElement(tag);
  for (const k in p || {}) { const v = p[k]; if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); }
  return add(e, c);
}
function ico(n, s = 20, fill) {
  const e = document.createElementNS(SVGNS, 'svg'), p = document.createElementNS(SVGNS, 'path');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: s, height: s, fill: fill ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': n === 'more' ? 3 : 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) e.setAttribute(k, v);
  p.setAttribute('d', I[n] || ''); e.append(p); return e;
}
const ib = (n, label, fn, cls = '') => h('button', { class: 'ib ' + cls, title: label, 'aria-label': label, onclick: fn }, ico(n));
const btn = (t, fn, cls = '') => h('button', { class: 'btn ' + cls, onclick: fn }, t);
const num = v => parseInt(String(v ?? '').replace(/[^\d-]/g, ''), 10) || 0;
const short = n => n >= 10000 ? (n / 10000).toFixed(n >= 1e5 ? 0 : 1) + '万' : String(n);
const txt = e => e ? e.textContent.trim() : '';
const avatar = (uid, cls = '') => h('img', { class: 'av ' + cls, src: '/avatar/' + uid + '.png', loading: 'lazy', alt: '', onerror() { this.style.visibility = 'hidden'; } });
function ago(v) {
  const t = new Date(v); if (isNaN(t)) return String(v || '');
  const s = (Date.now() - t) / 1000;
  if (s < 60) return '刚刚'; if (s < 3600) return (s / 60 | 0) + ' 分钟前'; if (s < 86400) return (s / 3600 | 0) + ' 小时前'; if (s < 86400 * 30) return (s / 86400 | 0) + ' 天前';
  const p = n => String(n).padStart(2, '0'); return (t.getFullYear() === new Date().getFullYear() ? '' : t.getFullYear() + '-') + p(t.getMonth() + 1) + '-' + p(t.getDate());
}
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('nsx:' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nsx:' + k, JSON.stringify(v)); } catch { } }
};
const S = Object.assign({ theme: 'auto', fs: 16, sort: 'replyTime', words: '', users: '', notify: true, pins: false, hl: '', watch: '', quick: '', hideLock: false, compress: true, lv: true, dense: false, notes: {} }, store.get('settings', {}));
const saveS = () => store.set('settings', S);
/* 首页：官网的 / 就是「新评论」排序，而且有约 20 秒缓存，比带参数的地址快 1 秒左右 */
const homePath = () => S.sort === 'replyTime' ? '/' : '/?sortBy=' + S.sort;
const reads = new Map(store.get('reads', []));          // 帖子 → 看过时的回复数
const places = new Map(store.get('places', []));        // 帖子 → 读到的楼层
const replied = new Map(store.get('replied', []));     // 回过的帖子
let history_ = store.get('history', []);
function remember(map, key, id, v, cap = 1500) { map.delete(id); map.set(id, v); while (map.size > cap) map.delete(map.keys().next().value); store.set(key, [...map]); }
function post(msg) {
  try {
    if (window.__nsxPost) return window.__nsxPost(msg);
    if (window.webkit?.messageHandlers?.nsx) return window.webkit.messageHandlers.nsx.postMessage(msg);
    if (window.NSXNative) return window.NSXNative.post(JSON.stringify(msg));
  } catch { }
}

if (ON_IMG) return void imageConnect();
if (/(^|\.)seek\.li$/.test(location.hostname)) return void mailPage();
/* 论坛邮箱（官方 seek.li）：右侧边缘放一个可拖动的返回按钮 */
function mailPage() {
  const show = () => {
    const holder = document.createElement('div'), r = holder.attachShadow({ mode: 'closed' }), b = document.createElement('button');
    b.textContent = '‹ 论坛'; b.title = '返回论坛，可上下拖动'; b.setAttribute('aria-label', '返回论坛');
    b.style.cssText = 'all:initial;position:fixed;right:env(safe-area-inset-right,0px);top:80%;z-index:2147483647;font:600 13px -apple-system,"PingFang SC","Microsoft YaHei UI",sans-serif;color:#fff;background:#1d8f50e6;padding:10px 10px 10px 13px;border-radius:18px 0 0 18px;box-shadow:0 3px 14px #0004;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none';
    let y = null, moved = false;
    b.addEventListener('pointerdown', e => { y = e.clientY - b.getBoundingClientRect().top; moved = false; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', e => { if (y == null) return; const t = e.clientY - y; if (!moved && Math.abs(t - b.getBoundingClientRect().top) < 5) return; moved = true; b.style.top = Math.max(8, Math.min(innerHeight - 50, t)) + 'px'; });
    b.addEventListener('pointerup', () => { y = null; }); b.addEventListener('pointercancel', () => { y = null; });
    b.addEventListener('click', () => { if (!moved) location.assign('https://www.nodeseek.com' + homePath()); });
    r.append(b); document.documentElement.append(holder);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
}
function imageConnect() {
  const bar = document.createElement('div'); bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483647;display:flex;gap:12px;align-items:center;justify-content:space-between;background:#1d8f50;color:#fff;border-radius:16px;padding:12px 16px;font:600 14px -apple-system,"PingFang SC","Microsoft YaHei UI",sans-serif;box-shadow:0 8px 30px #0005';
  const msg = document.createElement('span'), b = document.createElement('button'); msg.textContent = '请用 NodeSeek 账号登录图床，登录后会自动连接并返回'; b.textContent = '返回'; b.style.cssText = 'color:#1d8f50;background:#fff;border:0;border-radius:10px;padding:8px 14px;font:inherit;cursor:pointer;white-space:nowrap'; b.onclick = () => location.assign('https://www.nodeseek.com/'); bar.append(msg, b);
  const show = () => { document.documentElement.append(bar); post({ type: 'ready' }); check(); };
  async function check() {
    try { const r = await fetch('https://api.nodeimage.com/api/user/api-key', { credentials: 'include', cache: 'no-store' }); if (r.ok) { const j = await r.json(); if (/^[a-f0-9]{32,128}$/i.test(j.api_key || '')) { await native('img.key', { key: j.api_key }); msg.textContent = '连接成功，正在返回…'; return location.replace('https://www.nodeseek.com/'); } } } catch { }
    setTimeout(check, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
}

/* ───────── 根节点 ───────── */
const APP_ROUTE = /^\/($|page-\d+$|categories\/[\w-]+|post-\d+|space\/\d+|search$|award|notification|member$)/;
const official = !APP_ROUTE.test(location.pathname) || /official/.test(location.hash);
const host = document.createElement('nsx-app');
const root = host.attachShadow({ mode: 'open' });
function sheetOf(css) { const s = new CSSStyleSheet(); s.replaceSync(css); return s; }
function useCSS(target, css) { try { target.adoptedStyleSheets = [...target.adoptedStyleSheets, sheetOf(css)]; } catch { const s = document.createElement('style'); s.textContent = css; (target.head || target).append(s); } }
const dark = matchMedia('(prefers-color-scheme: dark)');
function theme() {
  const d = S.theme === 'dark' || (S.theme === 'auto' && dark.matches);
  host.toggleAttribute('dark', d); host.toggleAttribute('dense', S.dense); host.toggleAttribute('nolv', !S.lv); host.style.setProperty('--fs', S.fs + 'px'); post({ type: 'theme', dark: d, mode: S.theme });
  document.documentElement?.style.setProperty('background', d ? '#101411' : '#f3f5f2', 'important');
}
dark.addEventListener('change', theme);
function viewportMeta() {
  let m = document.querySelector('meta[name=viewport]');
  if (!m && document.head) { m = document.createElement('meta'); m.name = 'viewport'; document.head.append(m); }
  if (m) m.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
}
function attach() { document.documentElement.append(host); theme(); requestAnimationFrame(() => requestAnimationFrame(() => post({ type: 'ready' }))); }

/* 官网页面（登录、设置、抽奖、星辰等）：只加一个返回按钮 */
function officialMode() {
  post({ type: 'full', v: false });
  useCSS(root, ':host{all:initial;position:fixed;left:14px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:2147483000}button{font:600 14px -apple-system,"PingFang SC","Microsoft YaHei UI",sans-serif;background:#1d8f50;color:#fff;border:0;border-radius:22px;height:44px;padding:0 18px;box-shadow:0 6px 24px #0004;cursor:pointer}');
  root.append(h('button', { onclick: () => location.assign(homePath()) }, '← 返回 App'));
  if (location.pathname !== '/connect') attach(); else post({ type: 'ready' });
}
if (official) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', officialMode); else officialMode(); return; }
const openMail = () => location.assign('https://seek.li/');
const openOfficial = p => location.assign(p.includes('#') ? p : p + (APP_ROUTE.test(new URL(p, location.origin).pathname) ? '#official' : ''));

/* ───────── 网络 ───────── */
class Err extends Error { constructor(m, o) { super(m); Object.assign(this, o); } }
let me = null, cats = [
  ['daily', '日常'], ['tech', '技术'], ['info', '情报'], ['review', '测评'], ['trade', '交易'], ['carpool', '拼车'], ['promotion', '推广'], ['life', '生活'], ['dev', 'Dev'], ['photo-share', '贴图'], ['expose', '曝光'], ['sandbox', '沙盒']
].map(([key, cn_text]) => ({ key, cn_text }));
let unread = { all: 0, atMe: 0, reply: 0, message: 0 };
async function raw(path, o = {}) {
  let r;
  try { r = await fetch(path, { credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(25000), ...o }); }
  catch { throw new Err(navigator.onLine === false ? '当前没有网络连接' : '连接失败，请检查网络后重试', { net: true }); }
  if (r.headers.get('cf-mitigated') === 'challenge') throw new Err('需要先完成安全验证', { challenge: true });
  return r;
}
async function page(path) {
  const r = await raw(path);
  return readPage(new DOMParser().parseFromString(await r.text(), 'text/html'), r.status, r.ok);
}
/* 启动时打开的就是首页列表：直接用这份文档，不再重复下载 */
const bootPath = location.pathname + location.search;
let bootDocUsed = false, bootCfg = '';
// 官网脚本读完页面配置（登录状态、置顶等）就会把 script#temp-script 删掉，要在它插入时先抓下来
{ const grab = () => { const e = document.querySelector('script#temp-script'); if (e?.textContent) bootCfg = e.textContent; return !!bootCfg; };
  const mo = new MutationObserver(() => { if (grab()) mo.disconnect(); }); if (!grab()) { mo.observe(document, { childList: true, subtree: true }); document.addEventListener('DOMContentLoaded', () => { grab(); mo.disconnect(); }, { once: true }); } }
async function bootPage(path) {
  const norm = p => p === '/' ? '/?sortBy=replyTime' : p;
  if (bootDocUsed || norm(path) !== norm(bootPath)) return null; bootDocUsed = true;
  if (document.readyState === 'loading') await new Promise(r => document.addEventListener('DOMContentLoaded', r, { once: true }));
  if (!document.querySelector('#nsk-body')) return null;
  if (!bootCfg) return null; // 拿不到配置就不知道登录状态，老实重新请求
  try { return readPage(document, 200, true, bootCfg); } catch { return null; }
}
const parseCfg = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))));
function applyCfg(cfg) { if (cfg && 'user' in cfg) setMe(cfg.user); if (cfg?.allCategory?.length) cats = cfg.allCategory.filter(c => !c.adminOnly); }
function readPage(d, status, ok, cfgText) {
  let cfg = null;
  try { const s = cfgText || txt(d.querySelector('script#temp-script')); if (s) cfg = parseCfg(s); } catch { }
  applyCfg(cfg);
  if (!d.querySelector('#nsk-body')) {
    if (status === 403 || status === 503) throw new Err('需要先完成安全验证', { challenge: true });
    if (status === 429) throw new Err('访问太频繁，请稍等一会儿再试');
    throw new Err(ok ? '页面内容无法识别' : '页面打开失败（' + status + '）');
  }
  return { d, cfg, status };
}
async function api(path, body) {
  const r = await raw(path, body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json', ...(path.startsWith('/api/content/') ? { 'csrf-token': [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('') } : {}) }, body: JSON.stringify(body) });
  let j; try { j = await r.json(); } catch { throw new Err('服务器没有返回数据（' + r.status + '）', { challenge: r.status === 403 }); }
  if (!r.ok || j.success === false) throw new Err(j.message === 'USER NOT FOUND' ? (me ? '没有找到这位用户' : '请先登录') : j.message || '请求失败（' + r.status + '）', { login: r.status === 401 });
  return j;
}
function setMe(u) {
  const was = me?.id, n = u && num(u.member_id) ? { id: num(u.member_id), name: u.member_name, coin: num(u.coin), stardust: num(u.stardust), rank: num(u.rank), posts: num(u.nPost), comments: num(u.nComment), favs: num(u.collectionCount) } : null;
  me = n; if (u?.unViewedCount) setUnread(u.unViewedCount); else if (!n) setUnread({}); // 退出登录后清掉 Dock / 图标上残留的未读数
  if (n && was !== n.id) { refreshImg(); }
  if (was !== n?.id) { navRefresh(); for (const k of ['me', 'msgs']) if (roots[k]) { roots[k] = null; if (cur === k) go(k); } }
}
function setUnread(c) {
  const n = { all: num(c.all), atMe: num(c.atMe), reply: num(c.reply), message: num(c.message) };
  if (n.all > unread.all && S.notify) post({ type: 'notify', title: 'NodeSeek', body: n.message > unread.message ? '收到新的私信' : '你有 ' + n.all + ' 条未读消息' });
  unread = n; navRefresh(); postUnread(); roots.msgs?.onunread?.();
}
/* iOS 的 App 在后台不运行脚本，提醒只能是图标上的未读数，由「新消息提醒」开关控制 */
const postUnread = () => post({ type: 'unread', count: PLATFORM === 'ios' && !S.notify ? 0 : unread.all });
async function poll() { if (me && (!document.hidden || PLATFORM === 'mac' || PLATFORM === 'windows')) try { const j = await api('/api/notification/unread-count'); if (j.unreadCount) setUnread(j.unreadCount); } catch { } }
setInterval(poll, 90000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
/* 图床 */
let imgOn = false;
async function refreshImg() { try { imgOn = !!(await native('img.status')).connected; } catch { imgOn = false; } }
function connectImg(resume) {
  const go_ = () => { if (resume) store.set('resume', { ...resume, at: Date.now() }); location.assign('https://www.nodeimage.com/'); };
  const k = h('input', { class: 'in', placeholder: '粘贴 NodeImage API Key', autocomplete: 'off', type: 'password' });
  const ov = sheet('连接 NodeImage 图床', h('div', { style: 'display:grid;gap:12px' }, h('p', { class: 'hint', style: 'margin:0' }, 'NodeSeek 的图片存放在 NodeImage。用论坛账号登录一次，之后就能直接选图、粘贴或拖拽上传。'), btn('用 NodeSeek 账号连接', go_, 'big'), h('div', { class: 'hint' }, '已有 API Key？'), k, btn('保存 API Key', async () => { const v = k.value.trim(); if (!/^[a-f0-9]{32,128}$/i.test(v)) return toast('API Key 格式不正确'); try { await native('img.key', { key: v }); imgOn = true; ov.close(); toast('图床已连接'); } catch (e) { oops(e); } }, 'g big')));
}
async function shrink(file) {
  if (!S.compress || !/^image\/(jpeg|png|webp|bmp|heic|heif)$/.test(file.type)) return file;
  try {
    const u = URL.createObjectURL(file), im = new Image(); im.src = u; await im.decode(); const k = Math.min(1, 2560 / Math.max(im.naturalWidth, im.naturalHeight));
    if (k === 1 && file.type === 'image/png' && file.size < 2e6) { URL.revokeObjectURL(u); return file; }
    const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)); return b && (b.size < file.size || file.type === 'image/jpeg' || /hei[cf]/.test(file.type)) ? b : file;
  } catch { return file; }
}
async function uploadImg(file) {
  const f = await shrink(file); if (f.size > 20e6) throw new Error('图片超过 20 MB');
  const data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
  const ext = { 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp' }[f.type] || 'jpg';
  const r = await native('img.upload', { name: 'image.' + ext, mime: f.type || 'image/jpeg', data }); let j = {}; try { j = JSON.parse(r.body); } catch { }
  if (r.status === 401) { imgOn = false; throw new Error('图床授权已失效，请重新连接'); }
  const u = safeUrl(j.links?.direct || j.url || '', true); if (r.status >= 300 || j.success === false || !u) throw new Error(j.message || j.error || '上传失败（' + r.status + '）');
  return u.href;
}
async function imgHistory(pick) {
  const g = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px' }, spin()), ov = sheet('我的图床', g);
  try { const r = await native('img.list'); const j = JSON.parse(r.body); if (r.status >= 300) throw new Error(j.error || j.message || '读取失败'); const a = j.images || []; let n = 0; const more = btn('加载更多', () => draw(), 'g'); const draw = () => { more.remove(); g.append(...a.slice(n, n += 60).map(x => { const u = safeUrl(x.links?.direct || x.url || '', true); return u ? h('button', { onclick: () => { ov.close(); pick ? pick(u.href) : copy('![image](' + u.href + ')'); } }, h('img', { src: u.href, loading: 'lazy', alt: x.filename || '', style: 'width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px' })) : ''; })); if (n < a.length) g.append(more); }; g.replaceChildren(); if (a.length) draw(); else g.append(h('p', { class: 'hint' }, '还没有上传过图片')); } catch (e) { g.replaceChildren(h('p', { class: 'hint' }, e.message)); }
}
const login = () => { store.set('return', { p: location.pathname, at: Date.now() }); location.assign('/signIn.html'); };
function need() { if (me) return true; sheet('登录后继续', h('div', {}, h('p', { class: 'hint' }, '登录会打开 NodeSeek 官方登录页，账号密码只提交给官网。'), btn('前往登录', login, 'big'))); return false; }

/* ───────── 组件 ───────── */
let toastEl;
function toast(m, act, fn) { toastEl?.remove(); const t = toastEl = h('div', { class: 'toast', role: 'status' }, h('span', {}, m), act && h('button', { onclick: () => { t.remove(); fn(); } }, act)); app.append(t); setTimeout(() => t.remove(), act ? 6000 : 2600); }
const oops = e => { if (e.challenge) return toast('需要完成安全验证', '去验证', () => openOfficial(location.pathname)); if (e.login) return need(); toast(e.message || '操作失败'); };
function overlay(el, cls = '', canClose) {
  const o = h('div', { class: 'ov ' + cls, onclick: e => e.target === o && o.close() }, ...[el].flat());
  o.close = async force => { if (!force && canClose && await canClose() === false) return; o.remove(); };
  app.append(o); return o;
}
function sheet(title, body, o = {}) {
  let ov; const el = h('div', { class: 'sheet ' + (o.cls || ''), role: 'dialog', 'aria-label': title }, h('div', { class: 'sh' }, h('h3', {}, title), o.extra, ib('x', '关闭', () => ov.close())), o.raw ? body : h('div', { class: 'sb' }, body));
  ov = overlay(el, '', o.canClose); return ov;
}
const ask = (title, text, ok = '确定') => new Promise(res => {
  const ov = sheet(title, h('div', {}, h('p', { class: 'hint' }, text), h('div', { style: 'display:flex;gap:10px' }, btn('取消', () => { res(false); ov.close(true); }, 'g big'), btn(ok, () => { res(true); ov.close(true); }, 'big'))), { canClose: () => { res(false); } });
});
const menu = (title, items) => { const ov = sheet(title, h('div', { class: 'card f', style: 'margin:0' }, items.filter(Boolean).map(([i, t, fn]) => h('button', { class: 'li', onclick: () => { ov.close(); fn(); } }, ico(i), t)))); };
async function copy(t) { try { await navigator.clipboard.writeText(t); } catch { const a = h('textarea', { value: t, style: 'position:fixed;opacity:0' }); root.append(a); a.select(); document.execCommand('copy'); a.remove(); } toast('已复制'); }
const spin = () => h('div', { class: 'spin', role: 'status', 'aria-label': '加载中' });
/* 骨架屏：和 iOS / 安卓启动画面（App.swift、MainActivity.java 的 Skeleton）同一套尺寸和样式，
   光带按系统时钟对齐，原生启动画面淡出时接得上。改尺寸要三处一起改 */
const SK = { lines: [2, 1, 1, 2, 1, 2, 1, 1, 2], t1: [.94, .72, .84, .97, .62, .9, .78, .68, .92], t2: [.46, 0, 0, .58, 0, .4, 0, 0, .52], au: [52, 44, 60, 48, 56, 40, 52, 46, 58], period: 1400 };
const bar = (w, ht, r, extra = '') => h('i', { class: 'b', style: 'width:' + w + ';height:' + ht + 'px;border-radius:' + r + 'px;' + extra });
function skWrap(...kids) {
  const w = h('div', { class: 'skw', 'aria-hidden': 'true', style: 'animation-delay:-' + (Date.now() % SK.period) + 'ms' }, ...kids);
  requestAnimationFrame(() => { for (const b of w.querySelectorAll('.b')) b.style.setProperty('--x', b.getBoundingClientRect().left + 'px'); });
  return w;
}
function skRows(n = 9) {
  return Array.from({ length: n }, (_, k) => { const i = k % SK.lines.length;
    return h('div', { class: 'row sk' }, bar('38px', 38, 11, 'flex:none'), h('div', { class: 'grow' },
      bar(SK.t1[i] * 100 + '%', 13, 6.5, 'display:block;margin:5px 0'), SK.lines[i] > 1 && bar(SK.t2[i] * 100 + '%', 13, 6.5, 'display:block;margin:5px 0'),
      h('div', { style: 'display:flex;align-items:center;gap:10px;height:19px;margin-top:5px' }, bar('30px', 17, 6), bar(SK.au[i] + 'px', 11, 5.5), bar('34px', 11, 5.5), bar('64px', 11, 5.5)))); });
}
const skel = n => skWrap(...skRows(n));
const skPin = () => skWrap(h('div', { class: 'pin' }, ico('pin', 16), '置顶与公告', bar('9px', 12, 3, 'margin-left:auto')));

function errBox(e, retry) { return h('div', { class: 'err' }, h('div', {}, e.message || '出错了'), e.challenge ? btn('去完成验证', () => openOfficial(location.pathname), 's') : e.login ? btn('登录', login, 's') : null, retry && btn('重试', retry, e.challenge ? 'g' : 's'), e.net && (PLATFORM === 'mac' || PLATFORM === 'windows') && btn('网络设置', () => post({ type: 'network' }), 'g')); }
function seg(opts, val, fn) { const el = h('div', { class: 'seg' }); const draw = () => el.replaceChildren(...opts.map(([k, t]) => h('button', { class: k === val ? 'on' : '', 'aria-pressed': String(k === val), onclick: () => { val = k; draw(); fn(k); } }, t))); draw(); return el; }
function infinite(box, load, empty = '这里还没有内容') {
  const list = h('div', { style: 'position:relative' }), foot = h('div', { class: 'foot' }); let n = 1, busy = false, done = false, bad = false, gen = 0;
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) next(); }, { root: box, rootMargin: '700px' });
  async function next() {
    if (busy || done || bad) return; busy = true; const g = gen, p = n;
    const first = p === 1 && !list.querySelector('.row:not(.sk)'); if (first && !list.querySelector('.skw')) list.replaceChildren(skel()); foot.replaceChildren(first ? '' : spin());
    try { const r = await load(p); if (g !== gen) return;
      if (p === 1) list.replaceChildren(); list.append(...r.items); n++; done = !r.more; foot.replaceChildren(done ? (list.childElementCount ? '没有更多了' : empty) : ''); }
    catch (e) { if (g !== gen) return; bad = true; if (p === 1) list.replaceChildren(); foot.replaceChildren(errBox(e, () => { bad = false; busy = false; next(); })); }
    finally { if (g === gen) { busy = false; if (!done && !bad) { io.unobserve(foot); io.observe(foot); } } }
  }
  io.observe(foot); queueMicrotask(next);
  return { els: [list, foot], list, reset() { gen++; n = 1; busy = done = bad = false; return next(); } };
}
function pull(box, fn) {
  const p = h('div', { class: 'ptr' }, '下拉刷新'); let y0 = null, d = 0; box.prepend(p);
  box.addEventListener('touchstart', e => { if (!p.isConnected) box.prepend(p); y0 = box.scrollTop <= 0 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  box.addEventListener('touchmove', e => { if (y0 == null) return; d = Math.max(0, (e.touches[0].clientY - y0) * .45); if (box.scrollTop > 0) d = 0; p.style.height = Math.min(d, 72) + 'px'; p.textContent = d > 54 ? '松开刷新' : '下拉刷新'; }, { passive: true });
  const end = async () => { if (y0 == null) return; y0 = null; if (d > 54) { p.style.height = '44px'; p.replaceChildren(spin()); try { await fn(); } catch { } } p.style.height = 0; d = 0; };
  box.addEventListener('touchend', end); box.addEventListener('touchcancel', end);
}
const isWide = () => innerWidth >= 860;

/* 正文：只接受白名单标签和属性 */
const OK = new Set('A,B,STRONG,I,EM,DEL,S,U,P,BR,HR,H1,H2,H3,H4,H5,H6,UL,OL,LI,BLOCKQUOTE,PRE,CODE,IMG,TABLE,THEAD,TBODY,TR,TH,TD,SPAN,DIV,SUP,SUB,DETAILS,SUMMARY,KBD,MARK,VIDEO,SOURCE'.split(','));
const DROP = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'OBJECT', 'EMBED', 'FORM', 'SVG', 'svg', 'MATH', 'math']);
function safeUrl(u, img) { try { const x = new URL(u, location.origin); return /^https?:$/.test(x.protocol) || (!img && x.protocol === 'mailto:') ? x : null; } catch { return null; } }
function clean(node) {
  if (node.nodeType === 3) return document.createTextNode(node.data);
  if (node.nodeType !== 1 || DROP.has(node.tagName)) return null;
  const out = h(OK.has(node.tagName) ? node.tagName.toLowerCase() : node.tagName === 'IFRAME' ? 'a' : 'span');
  const t = node.tagName;
  if (t === 'A') {
    const cf = node.dataset.cfemail; let u = safeUrl(node.getAttribute('href') || '');
    if (u && u.origin === location.origin && u.pathname === '/jump' && u.searchParams.get('to')) u = safeUrl(u.searchParams.get('to'));
    if (cf) { const k = parseInt(cf.slice(0, 2), 16); let s = ''; for (let i = 2; i < cf.length; i += 2) s += String.fromCharCode(parseInt(cf.slice(i, i + 2), 16) ^ k); out.textContent = s; return out; }
    if (u) { for (const k of [...u.searchParams.keys()]) if (/^(utm_\w+|fbclid|gclid|spm)$/.test(k)) u.searchParams.delete(k); out.href = u.href; out.title = u.hostname === location.hostname ? '' : u.href; }
  } else if (t === 'IMG') {
    const u = safeUrl(node.getAttribute('src') || node.dataset.src || '', true); if (!u) return null;
    const st = node.classList.contains('sticker') || /\/sticker\//.test(u.pathname);
    out.src = u.href; out.alt = node.alt || ''; out.loading = 'lazy'; if (st) out.className = 'sticker'; else { out.addEventListener('click', e => { if (!e.target.closest('a')) { e.stopPropagation(); lightbox(u.href, out); } }); out.addEventListener('error', () => out.replaceWith(h('a', { href: u.href }, '[图片加载失败，点击打开]')), { once: true }); }
  } else if (t === 'VIDEO' || t === 'SOURCE') { const u = safeUrl(node.getAttribute('src') || '', true); if (u) out.src = u.href; if (t === 'VIDEO') { if (/sticker/.test(node.className + u)) { out.autoplay = out.loop = out.muted = out.playsInline = true; out.style.height = '48px'; } else out.controls = true; } }
  else if (t === 'IFRAME') { const u = safeUrl(node.getAttribute('src') || ''); if (!u) return null; out.href = u.href; out.textContent = '▶ 打开嵌入内容：' + u.hostname; return out; }
  else if (t === 'DETAILS') out.open = node.open;
  for (const c of node.childNodes) { const x = clean(c); if (x) out.append(x); }
  if (t === 'PRE') out.append(h('button', { class: 'cp', onclick: () => copy(txt(out.querySelector('code')) || node.textContent) }, '复制'));
  if (t === 'TABLE') return h('div', { class: 'tw' }, out);
  return out;
}
function content(el) { const d = h('div', { class: 'pc' }); for (const c of el?.childNodes || []) { const x = clean(c); if (x) d.append(x); } return callouts(d); }
const CO = { note: '笔记', tip: '提示', info: '信息', warning: '警告', caution: '注意', danger: '危险', important: '重要', success: '成功', question: '问题', quote: '引用' };
function callouts(d) { for (const q of d.querySelectorAll('blockquote')) { const w = document.createTreeWalker(q, 4); let t; while ((t = w.nextNode()) && !t.data.trim()); const m = t?.data.match(/^\s*\[!(\w+)\][+-]?[ \t]*(.*)/); if (!m || !CO[m[1].toLowerCase()]) continue; t.data = t.data.slice(m[0].length).replace(/^\n/, ''); if (t.nextSibling?.tagName === 'BR') t.nextSibling.remove(); q.className = 'co ' + m[1].toLowerCase(); q.prepend(h('div', { class: 'cot' }, m[2] || CO[m[1].toLowerCase()])); } return d; }
function lightbox(u, from) {
  const all = from ? [...(from.closest('.thread') || from.closest('.pc')).querySelectorAll('.pc img:not(.sticker)')].map(x => x.src) : [u]; let i = Math.max(0, all.indexOf(u)); const im = h('img', { src: u, alt: '', draggable: 'false' }), n = h('span', { class: 'lbn' });
  // 缩放：双指捏合 / 双击 / 滚轮；放大后单指或鼠标拖动，未放大时左右滑切换
  let z = 1, tx = 0, ty = 0, g = null, moved = false, lastTap = 0, tz = 0, ct = 0;
  const apply = () => { im.style.transform = z > 1 ? `translate(${tx}px,${ty}px) scale(${z})` : ''; im.style.cursor = z > 1 ? 'grab' : ''; };
  const zoomAt = (nz, cx, cy) => { nz = Math.min(6, Math.max(1, nz)); const r = o.getBoundingClientRect(), ox = cx - r.left - r.width / 2, oy = cy - r.top - r.height / 2; tx = ox - (ox - tx) * nz / z; ty = oy - (oy - ty) * nz / z; z = nz; if (z === 1) tx = ty = 0; apply(); };
  const show = d => { i = (i + d + all.length) % all.length; im.src = all[i]; n.textContent = all.length > 1 ? i + 1 + ' / ' + all.length : ''; z = 1; tx = ty = 0; apply(); };
  const o = overlay([im, n, h('div', { class: 'lbt' }, all.length > 1 && ib('back', '上一张', () => show(-1)), all.length > 1 && ib('chev', '下一张', () => show(1)), ib('ext', '在浏览器打开', () => window.open(all[i], '_blank', 'noopener')), ib('x', '关闭', () => o.close()))], 'lb'); show(0);
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY), mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  o.addEventListener('touchstart', e => { const t = e.touches; if (t.length === 2) g = { pinch: dist(t), z, m: mid(t) }; else if (t.length === 1) { g = { x: t[0].clientX, y: t[0].clientY, tx, ty }; moved = false; } }, { passive: true });
  o.addEventListener('touchmove', e => { const t = e.touches; if (!g || e.target.closest('.lbt')) return; e.preventDefault(); if (t.length === 2 && g.pinch) { const [mx, my] = mid(t); zoomAt(g.z * dist(t) / g.pinch, mx, my); moved = true; } else if (t.length === 1 && g.x != null) { const dx = t[0].clientX - g.x, dy = t[0].clientY - g.y; if (Math.abs(dx) + Math.abs(dy) > 8) moved = true; if (z > 1) { tx = g.tx + dx; ty = g.ty + dy; apply(); } } }, { passive: false });
  o.addEventListener('touchend', e => { if (!g) return; if (g.x != null && !moved && e.target === im) { const now = Date.now(); if (now - lastTap < 300) { const c = e.changedTouches[0]; zoomAt(z > 1 ? 1 : 2.5, c.clientX, c.clientY); lastTap = 0; tz = now; clearTimeout(ct); } else lastTap = now; } else if (g.x != null && moved && z === 1 && all.length > 1) { const d = e.changedTouches[0].clientX - g.x; if (Math.abs(d) > 50) show(d < 0 ? 1 : -1); } if (!e.touches.length) g = null; else if (e.touches.length === 1) g = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty }; });
  o.addEventListener('wheel', e => { e.preventDefault(); zoomAt(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
  let md = null; im.addEventListener('mousedown', e => { moved = false; if (z > 1) { md = { x: e.clientX, y: e.clientY, tx, ty }; moved = false; e.preventDefault(); } });
  o.addEventListener('mousemove', e => { if (!md) return; const dx = e.clientX - md.x, dy = e.clientY - md.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; tx = md.tx + dx; ty = md.ty + dy; apply(); });
  o.addEventListener('mouseup', () => { md = null; });
  im.addEventListener('dblclick', e => { clearTimeout(ct); if (Date.now() - tz > 400) zoomAt(z > 1 ? 1 : 2.5, e.clientX, e.clientY); });
  // 单击图片：未放大时关闭（等双击判定结束再关）
  im.addEventListener('click', () => { if (moved || z > 1 || Date.now() - tz < 400) return; clearTimeout(ct); ct = setTimeout(() => { if (z === 1 && Date.now() - tz > 300) o.close(); }, 300); });
  o.next = show;
}

/* 编辑预览用的轻量 Markdown */
function inline(s, out) {
  const re = /(`[^`]+`)|!\[([^\]]*)\]\(([^)\s]+)[^)]*\)|\[([^\]]*)\]\(([^)\s]+)[^)]*\)|\*\*(.+?)\*\*|~~(.+?)~~|\*([^*\s][^*]*)\*|:((?:ac|yct|xhj)\d+):|(https?:\/\/[^\s<>()]+)|@([\w一-龥-]+)/g; let i = 0, m;
  while ((m = re.exec(s))) {
    out.append(s.slice(i, m.index)); i = re.lastIndex;
    if (m[1]) out.append(h('code', {}, m[1].slice(1, -1))); else if (m[3]) { const u = safeUrl(m[3], true); out.append(u ? h('img', { src: u.href, alt: m[2] }) : m[0]); }
    else if (m[5]) { const u = safeUrl(m[5]); const a = h('a', u ? { href: u.href } : {}); inline(m[4], a); out.append(a); }
    else if (m[6]) { const b = h('strong'); inline(m[6], b); out.append(b); } else if (m[7]) out.append(h('del', {}, m[7])); else if (m[8]) out.append(h('em', {}, m[8]));
    else if (m[9]) out.append(h('img', { class: 'sticker', src: stickerUrl(m[9]), alt: m[9] })); else if (m[10]) out.append(h('a', { href: m[10] }, m[10])); else out.append(h('a', { href: '/member?t=' + encodeURIComponent(m[11]) }, '@' + m[11]));
  }
  out.append(s.slice(i)); return out;
}
function markdown(src) {
  const d = h('div', { class: 'pc' }), L = String(src || '').replace(/\r/g, '').split('\n');
  for (let i = 0; i < L.length;) {
    let m; const l = L[i];
    if ((m = l.match(/^\s*(```|~~~)/))) { const b = []; i++; while (i < L.length && !L[i].trim().startsWith(m[1])) b.push(L[i++]); i++; d.append(h('pre', {}, h('code', {}, b.join('\n')))); }
    else if ((m = l.match(/^(#{1,6})\s+(.*)/))) { d.append(inline(m[2], h('h' + m[1].length))); i++; }
    else if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { d.append(h('hr')); i++; }
    else if (/^\s*>/.test(l)) { const b = []; while (i < L.length && /^\s*>/.test(L[i])) b.push(L[i++].replace(/^\s*> ?/, '')); const q = h('blockquote'); q.append(...markdown(b.join('\n')).childNodes); d.append(q); }
    else if ((m = l.match(/^\s*([-*+]|\d+[.)])\s+/))) { const o = /\d/.test(m[1]), u = h(o ? 'ol' : 'ul'); while (i < L.length && (m = L[i].match(/^\s*(?:[-*+]|\d+[.)])\s+(.*)/))) { u.append(inline(m[1], h('li'))); i++; } d.append(u); }
    else if (!l.trim()) i++;
    else { const p = h('p'); let first = true; do { if (!first) p.append(h('br')); inline(L[i++], p); first = false; } while (i < L.length && L[i].trim() && !/^(\s*(```|~~~|>|[-*+]\s|\d+[.)]\s)|#{1,6}\s)/.test(L[i])); d.append(p); }
  }
  return d;
}
const XP = new Set([1, 2, 3, 5, 6, 7, 11, 22, 24, 25, 31, 32]), range = (a, b, w) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(w, '0'));
const STICK = { ac: [...range(1, 54, 2), ...range(1001, 1040, 4), ...range(2001, 2055, 4)], yct: range(1, 22, 3), xhj: range(1, 32, 3) };
function stickerUrl(c) { const m = c.match(/^(ac|yct|xhj)(\d+)$/); return '/static/image/sticker/' + m[1] + '/' + m[2] + (m[1] === 'yct' || (m[1] === 'xhj' && !XP.has(+m[2])) ? '.gif' : '.png'); }

/* ───────── 路由 ───────── */
let app, paneA, paneB, side, tabs, cur = 'feed', stack = [], seq = 0;
const roots = {}, views = new Map(), feedState = { cat: '' };
function makeView(o) { const v = { ...o, id: ++seq }; v.node = h('div', { class: 'view' }, o.head, o.body); return v; }
function head(title, right, isRoot) { return h('div', { class: 'head' }, !isRoot && ib('back', '返回', back), title instanceof Node ? title : h('h1', {}, title), right); }
function showB() {
  const top = stack.at(-1);
  for (const c of [...paneB.children]) if (c !== top?.node) { c._st = c.querySelector('.scroll')?.scrollTop; c.remove(); }
  if (top) { if (!top.node.isConnected) { paneB.append(top.node); const s = top.node.querySelector('.scroll'); if (s && top.node._st) s.scrollTop = top.node._st; } }
  else paneB.append(h('div', { class: 'blank' }, ico('chat', 44), '选择一个帖子开始阅读', h('div', { class: 'keys' }, h('kbd', {}, 'J'), ' / ', h('kbd', {}, 'K'), ' 上下切换　', h('kbd', {}, PLATFORM === 'mac' ? '⌘K' : 'Ctrl K'), ' 搜索')));
  app.classList.toggle('deep', !!top); fitRegions(); document.title = top?.title || 'NodeSeek';
}
function push(v, fromList) {
  views.set(v.id, v); if (views.size > 30) views.delete(views.keys().next().value);
  const replace = fromList && isWide();
  stack = replace ? [v] : [...stack, v];
  history.pushState({ nsx: stack.map(x => x.id) }, '', v.path || location.pathname); showB();
}
function back() { if (stack.length && history.state?.nsx) history.back(); else { stack = []; history.replaceState({ nsx: [] }, '', '/'); showB(); } }
window.addEventListener('popstate', e => {
  const ov = app?.querySelectorAll('.ov'); if (ov?.length) ov.forEach(o => o.close(true));
  stack = (e.state?.nsx || []).map(id => views.get(id)).filter(Boolean); showB();
});
window.__nsx.back = () => { const o = [...app.querySelectorAll('.ov')].pop(); if (o) { o.close(); return true; } if (stack.length) { back(); return true; } if (cur !== 'feed') { go('feed'); return true; } return false; };
const ROOTS = { feed: FeedView, boards: BoardsView, msgs: MsgsView, me: MeView, search: SearchView, award: AwardView };
function go(name, fresh) {
  if (cur === name && roots[name] && !isWide() && !fresh) { const s = roots[name].node.querySelector('.scroll'); if (s) { if (s.scrollTop > 40) s.scrollTo({ top: 0, behavior: 'smooth' }); else roots[name].refresh?.(); } }
  cur = name; if (fresh || !roots[name]) roots[name] = makeView(ROOTS[name]());
  const n = roots[name].node; for (const c of [...paneA.children]) if (c !== n) { const s = c.querySelector('.scroll'); if (s) c._st = s.scrollTop; c.remove(); }
  if (!n.isConnected) { paneA.append(n); const s = n.querySelector('.scroll'); if (s && n._st) s.scrollTop = n._st; }
  fitRegions(); roots[name].onshow?.(); navRefresh();
}
function openFeed(cat) { feedState.cat = cat; go('feed', true); if (!isWide() && stack.length) { stack = []; history.pushState({ nsx: [] }, '', '/'); showB(); } }
function navRefresh() {
  if (!side) return;
  const badge = n => n ? h('i', { class: 'bdg' }, n > 99 ? '99+' : n) : null;
  const nav = (i, t, on, fn, b) => h('button', { class: 'nav' + (on ? ' on' : ''), title: t, 'aria-label': t, onclick: fn }, ico(i, 19), h('span', {}, t), b);
  const f = k => cur === 'feed' && feedState.cat === k;
  side.replaceChildren(h('div', { class: 'brand' }, h('div', { class: 'logo' }, ico('bolt', 16, true)), h('span', {}, 'NodeSeek')),
    h('button', { class: 'btn', style: 'margin:0 0 12px;padding:0;flex:none', onclick: () => compose({}), title: '发帖' }, ico('plus', 18), h('span', { class: 'cap', style: 'padding:0;color:inherit;font-size:14.500px' }, '发帖')),
    nav('home', '全部', f(''), () => openFeed('')), nav('search', '搜索', cur === 'search', () => go('search')), nav('award', '推荐阅读', cur === 'award', () => go('award')),
    nav('bell', '消息', cur === 'msgs', () => go('msgs'), badge(unread.all)), nav('mail', '论坛邮箱', false, openMail), nav('user', me ? me.name : '我的', cur === 'me', () => go('me')),
    h('div', { class: 'cap' }, '版块'), ...cats.map(c => nav(CATICON[c.key] || 'hash', c.cn_text, f(c.key), () => openFeed(c.key))));
  tabs.replaceChildren(...[['feed', 'home', '首页'], ['boards', 'grid', '版块'], ['msgs', 'bell', '消息'], ['me', 'user', '我的']].map(([k, i, t]) => h('button', { class: 'tab' + (cur === k ? ' on' : ''), onclick: () => { if (stack.length) { stack = []; history.pushState({ nsx: [] }, '', '/'); showB(); if (cur === k) return; } go(k); } }, ico(i, 22), t, k === 'msgs' && badge(unread.all))));
}
const CATICON = { daily: 'smile', tech: 'code', info: 'bolt', review: 'clock', trade: 'link', carpool: 'user', promotion: 'award', life: 'star', dev: 'gear', 'photo-share': 'img', expose: 'eye', sandbox: 'grid' };
function openPath(href) {
  const u = safeUrl(href); if (!u) return;
  if (!/^(www\.)?nodeseek\.com$/.test(u.hostname)) return void window.open(u.href, '_blank', 'noopener');
  let m;
  if ((m = u.pathname.match(/^\/post-(\d+)(?:-(\d+))?/))) return openPost({ id: +m[1], page: +m[2] || 1, floor: /^#\d+$/.test(u.hash) ? +u.hash.slice(1) : null });
  if ((m = u.pathname.match(/^\/space\/(\d+)/))) return push(SpaceView(+m[1]));
  if (u.pathname === '/member') return openMember(u.searchParams.get('t'));
  if ((m = u.pathname.match(/^\/categories\/([\w-]+)/))) return openFeed(m[1]);
  if (u.pathname === '/search') { roots.search = null; go('search'); roots.search.run?.(u.searchParams.get('q') || ''); return; }
  if (u.pathname === '/') return openFeed('');
  openOfficial(u.pathname + u.search + u.hash);
}
async function openMember(name) { if (!name) return; try { const j = await api('/api/account/find/' + encodeURIComponent(name)); const m = (j.memberList || []).find(x => x.member_name.toLowerCase() === name.toLowerCase()); if (m) push(SpaceView(m.member_id)); else toast('没有找到 @' + name); } catch (e) { oops(e); } }
function openPost(o, fromList) { push(PostView(o), fromList); }

/* ───────── 帖子列表 ───────── */
function parseFeed({ d, cfg }) {
  const list = [...d.querySelectorAll('.post-list-item:not(.topic-carousel-item)')].filter(e => !e.classList.contains('blocked-post')).map(el => {
    const a = el.querySelector('.post-title a[href*="/post-"]'), m = a?.getAttribute('href').match(/\/post-(\d+)/); if (!m) return null;
    const au = el.querySelector('.info-author a'), c = el.querySelector('.post-category,a[href^="/categories/"]'), last = el.querySelector('.info-last-comment-time');
    return { id: +m[1], title: txt(a), author: txt(au), uid: num(au?.getAttribute('href')), cat: txt(c), views: num(txt(el.querySelector('.info-views span'))), replies: num(txt(el.querySelector('.info-comments-count span'))), time: el.querySelector('time')?.getAttribute('datetime'), by: txt(el.querySelector('.info-last-commenter a')), pinned: !!el.querySelector('.pined,[title="置顶"]'), award: !!el.querySelector('use[href="#diamonds"],[title*="推荐"]'), lock: el.querySelector('use[href="#lock"]') ? txt(el.querySelector('use[href="#lock"]').closest('span')) || '锁' : '', last: num(last?.getAttribute('href')?.split('#')[1]) };
  }).filter(Boolean);
  const cp = num(txt(d.querySelector('.pager-cur'))) || 1, more = !!d.querySelector('a.pager-next');
  const tops = (cfg?.rotateTopics || []).filter(t => t?.postId && !t.blocked).map(t => ({ id: t.postId, title: t.titleText, author: t.op?.name, uid: t.op?.uid, cat: t.categoryWord, views: num(t.views), replies: num(t.comments), time: t.lastCommentDate, by: t.lastCommenter?.name, pinned: true }));
  return { list, tops, more, cp };
}
const noteOf = n => Object.prototype.hasOwnProperty.call(S.notes, n) ? String(S.notes[n]) : '';
const note = n => noteOf(n) ? h('span', { class: 'tag note' }, noteOf(n)) : null;
const lines = t => t.split(/\n+/).map(x => x.trim()).filter(Boolean);
function hlRe() { const ws = [...new Set([...lines(S.hl), ...lines(S.watch).flatMap(x => x.split(/\s+/))])].sort((a, b) => b.length - a.length); return ws.length ? new RegExp('(' + ws.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig') : null; }
function hl(t) { const re = hlRe(); return re ? t.split(re).map((x, i) => i % 2 ? h('mark', {}, x) : x) : t; }
function hlBody(root) { const re = hlRe(); if (!re) return root; const w = document.createTreeWalker(root, 4), ns = []; let n; while ((n = w.nextNode())) if (!n.parentElement.closest('button')) ns.push(n); for (const t of ns) { const p = t.data.split(re); if (p.length > 1) t.replaceWith(...p.map((x, i) => i % 2 ? h('mark', {}, x) : x)); } return root; }
/* 关键词提醒：软件打开时每 3 分钟看一次新帖第一页 */
let hits = store.get('hits', []);
const hitNew = () => hits.filter(x => !x.seen).length;
async function watchPosts() {
  const rules = lines(S.watch).map(x => x.toLowerCase().split(/\s+/)); if (!rules.length) return;
  if (document.hidden && PLATFORM !== 'mac' && PLATFORM !== 'windows') return;
  let list; try { list = parseFeed(await page('/?sortBy=postTime')).list; } catch { return; }
  const top = Math.max(0, ...list.map(p => p.id)), last = store.get('watchMax', 0); if (top > last) store.set('watchMax', top); if (!last) return;
  const found = list.filter(p => p.id > last && p.author !== me?.name && !hiddenBy(p) && rules.some(r => r.every(w => p.title.toLowerCase().includes(w)))).filter(p => !hits.some(x => x.id === p.id)); if (!found.length) return;
  hits = [...found.map(p => ({ id: p.id, title: p.title, uid: p.uid, author: p.author, cat: p.cat, at: Date.now() })), ...hits].slice(0, 100); store.set('hits', hits);
  if (cur === 'me') go('me', true); const f = found[0];
  toast('关键词：' + f.title.slice(0, 22) + (found.length > 1 ? ' 等 ' + found.length + ' 帖' : ''), '查看', () => found.length > 1 ? push(WatchView()) : openHit(f.id));
  if (S.notify) post({ type: 'notify', title: '关键词提醒' + (found.length > 1 ? '（' + found.length + ' 帖）' : ''), body: f.title, post: f.id });
}
function openHit(id) { const x = hits.find(y => y.id === id); if (x) { x.seen = true; store.set('hits', hits); } openPost({ id }); }
function WatchView() {
  const v = ListView('关键词提醒', async () => { const items = [h('button', { class: 'pin', onclick: () => push(SettingsView()) }, ico('gear', 16), lines(S.watch).length ? '正在关注：' + lines(S.watch).join('、') : '还没有设置关键词，点这里添加'), ...hits.map(x => { const el = row({ id: x.id, title: x.title, uid: x.uid, author: x.author, cat: x.cat, time: x.at }); if (!x.seen) el.classList.remove('read'); el.addEventListener('click', () => { x.seen = true; store.set('hits', hits); }); return el; })]; return { items, more: false }; });
  return v;
}
const hiddenBy = p => { if (S.hideLock && me && num(p.lock) > level(me.coin)) return true; const us = S.users.split(/[\s,，]+/).filter(Boolean), ws = S.words.split(/[\s,，]+/).filter(Boolean); return us.includes(p.author) || ws.some(w => p.title.toLowerCase().includes(w.toLowerCase())); };
function row(p) {
  const seen = reads.get(p.id), extra = seen != null ? p.replies - seen : 0;
  const el = h('button', { class: 'row' + (seen != null ? ' read' : ''), onclick: () => { app.querySelectorAll('.row.sel').forEach(x => x.classList.remove('sel')); el.classList.add('sel', 'read'); el.querySelector('.new')?.remove(); openPost({ id: p.id, page: p.page, floor: p.floor, title: p.title }, true); } },
    p.uid ? avatar(p.uid) : null, h('div', { class: 'grow' }, h('div', { class: 't' }, p.pinned && h('span', { class: 'tag', style: 'margin:0 6px 0 0' }, '置顶'), hl(p.title), replied.has(p.id) && h('span', { class: 'tag' }, '已回'), p.lock && h('span', { class: 'tag' }, p.lock)),
      p.excerpt && h('div', { class: 'hint', style: 'margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden' }, p.excerpt),
      h('div', { class: 'm' }, p.cat && h('span', { class: 'cat' }, p.cat), p.author && h('b', {}, p.author), p.author && note(p.author), p.replies != null && h('span', {}, ico('chat', 13), p.replies, extra > 0 && h('i', { class: 'new', style: 'font-style:normal' }, '+' + extra)), p.views != null && h('span', {}, ico('eye', 13), short(p.views)), p.time && h('span', {}, (p.by ? p.by + ' · ' : '') + ago(p.time)), p.meta)));
  el.dataset.id = p.id; return el;
}
function feedPath(n) { const b = feedState.cat ? '/categories/' + feedState.cat : ''; return (n > 1 ? b + '/page-' + n : b || '/') + '?sortBy=' + S.sort; }
function FeedView() {
  const box = h('div', { class: 'scroll' }), cat = feedState.cat; let seen = new Set(), firstSig = '';
  const inf = infinite(box, async n => {
    const bd = n === 1 && await bootPage(feedPath(1)), r = parseFeed(bd || await page(feedPath(n))); if (bd) setTimeout(revalidate, 1200); if (n === 1) { seen = new Set(r.tops.map(t => t.id)); firstSig = r.list.filter(p => !p.pinned).map(p => p.id + ':' + p.replies).join(); pill.hidden = true; drawPins(cat ? [] : r.tops); navRefresh(); }
    const items = r.list.filter(p => !seen.has(p.id) && seen.add(p.id) && !hiddenBy(p)); return { items: items.map(row), more: r.more };
  });
  const pins = h('div'), pill = h('button', { class: 'pill', hidden: true, onclick: () => { box.scrollTop = 0; refresh(); } }, '有新动态，点击刷新');
  function drawPins(t) { if (!t.length) return pins.replaceChildren(); const l = h('div', { hidden: !S.pins }, t.map(row)); pins.replaceChildren(h('button', { class: 'pin', onclick: () => { l.hidden = S.pins; S.pins = !S.pins; saveS(); } }, ico('pin', 16), '置顶与公告', h('span', { style: 'margin-left:auto' }, t.length)), l); }
  const refresh = () => inf.reset();
  // 启动时的列表来自官网首页（有缓存，可能旧几分钟）：没往下翻就静默换成最新的，翻过了就提示有新动态
  const revalidate = () => { if (roots.feed?.box !== box) return; if (box.scrollTop < 40) refresh(); else check(); };
  if (!cat) pins.replaceChildren(skPin());
  add(box, [pins, inf.els]); pull(box, refresh);
  const check = async () => { if (document.hidden || cur !== 'feed' || roots.feed?.box !== box) return; try { const r = parseFeed(await page(feedPath(1))); const s = r.list.filter(p => !p.pinned).map(p => p.id + ':' + p.replies).join(); if (firstSig && s !== firstSig) pill.hidden = false; } catch { } };
  const timer = setInterval(() => { if (roots.feed && roots.feed.box !== box) return clearInterval(timer); check(); }, 180000);
  const name = cats.find(c => c.key === cat)?.cn_text || '首页';
  const chips = h('div', { class: 'chips' }, [{ key: '', cn_text: '全部' }, ...cats].map(c => h('button', { class: 'chip' + (c.key === cat ? ' on' : ''), onclick: () => openFeed(c.key) }, c.cn_text)));
  const body = h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column;position:relative' }, chips, h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column;position:relative' }, pill, box), h('button', { class: 'fab', 'aria-label': '发帖', onclick: () => compose({}) , style: 'bottom:18px' }, ico('plus', 26)));
  return { box, refresh, head: head(name, [seg([['replyTime', '新评论'], ['postTime', '新帖子']], S.sort, v => { S.sort = v; saveS(); box.scrollTop = 0; refresh(); }), ib('refresh', '刷新', () => { box.scrollTop = 0; refresh(); }), ib('search', '搜索', () => go('search'), 'mob')], true), body };
}
function AwardView() {
  const box = h('div', { class: 'scroll' }); const inf = infinite(box, async n => { const r = parseFeed(await page(n > 1 ? '/award/page-' + n : '/award')); return { items: r.list.filter(p => !hiddenBy(p)).map(row), more: r.more }; }); add(box, inf.els); pull(box, inf.reset);
  return { head: head('推荐阅读', null, true), body: box };
}
function BoardsView() {
  const b = (i, t, fn) => h('button', { onclick: fn }, ico(i, 22), t);
  const body = h('div', { class: 'scroll' }, h('div', { class: 'boards' }, b('home', '全部', () => openFeed('')), cats.map(c => b(CATICON[c.key] || 'hash', c.cn_text, () => openFeed(c.key)))),
    h('div', { class: 'sec' }, '社区'), h('div', { class: 'boards', style: 'padding-top:0' }, b('award', '推荐阅读', () => go('award')), b('mail', '论坛邮箱', openMail), b('search', '搜索', () => go('search')), b('star', '幸运抽奖', () => openOfficial('/lucky')), b('ban', '管理记录', () => openOfficial('/ruling')), b('link', '合作商家', () => openOfficial('/providers')), b('globe', '友站链接', () => openOfficial('/friends'))));
  return { head: head('版块', ib('search', '搜索', () => go('search')), true), body };
}
let searchedAt = 0; // 官网搜索约 2 秒只许一次，超过会报「访问太频繁」：翻页、切换排序时等够再发
function SearchView() {
  const box = h('div', { class: 'scroll' }), inp = h('input', { class: 'in', type: 'search', placeholder: '搜索帖子或用户', enterkeyhint: 'search', 'aria-label': '搜索', onkeydown: e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); run(inp.value); } } }); let kind = 'post', sort = S.sort, gen = 0;
  const sorts = seg([['replyTime', '新评论'], ['postTime', '新帖子']], sort, v => { sort = v; run(inp.value); });
  const recent = () => { const l = store.get('searches', []); box.replaceChildren(l.length ? h('div', {}, h('div', { class: 'sec' }, '最近搜索', h('button', { style: 'margin-left:auto;color:var(--faint)', onclick: () => { store.set('searches', []); recent(); } }, '清空')), h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;padding:4px 16px' }, l.map(q => h('button', { class: 'chip', onclick: () => run(q) }, q)))) : h('div', { class: 'foot' }, '输入关键词，按回车搜索')); };
  function run(q) {
    q = (q || '').trim(); inp.value = q; const g = ++gen; if (!q) return recent(); inp.blur(); store.set('searches', [q, ...store.get('searches', []).filter(x => x !== q)].slice(0, 12));
    if (kind === 'post' && !me) return void box.replaceChildren(h('div', { class: 'err' }, '站内搜索需要登录', btn('登录', login), btn('用 Google 搜索', () => window.open('https://www.google.com/search?q=' + encodeURIComponent('site:www.nodeseek.com ' + q), '_blank', 'noopener'), 'g')));
    const inf = infinite(box, async n => {
      if (kind === 'user') { const j = await api('/api/account/find/' + encodeURIComponent(q)); return { items: (j.memberList || []).map(m => h('button', { class: 'row', onclick: () => push(SpaceView(m.member_id), true) }, avatar(m.member_id), h('div', { class: 'grow' }, h('div', { class: 't' }, m.member_name), h('div', { class: 'm' }, lvTag(rankOf(m)), m.bio)))), more: false }; }
      while (g === gen && Date.now() - searchedAt < 2100) await new Promise(r => setTimeout(r, 2100 - (Date.now() - searchedAt)));
      if (g !== gen) return { items: [], more: false }; searchedAt = Date.now();
      const r = parseFeed(await page('/search?q=' + encodeURIComponent(q) + '&sortBy=' + sort + '&page=' + n)); return { items: r.list.filter(p => !hiddenBy(p)).map(row), more: r.more };
    }, '没有找到相关内容'); box.replaceChildren(...inf.els);
  }
  recent();
  return { run, onshow: () => { if (isWide()) inp.focus(); }, head: h('div', { class: 'head', style: 'gap:10px' }, ib('back', '返回', () => go('feed')), inp), body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, h('div', { style: 'padding:8px 16px;background:var(--card);display:flex;justify-content:space-between;gap:8px' }, seg([['post', '帖子'], ['user', '用户']], kind, v => { kind = v; sorts.hidden = v === 'user'; run(inp.value); }), sorts), box) };
}

/* ───────── 用户等级 ───────── */
/* 帖子页面自带的数据里没有等级，只能按 UID 查 getInfo。节奏参考 NodeSeek X、NodeSeek Pro 等脚本：
   楼层滚到屏幕里才查，没轮到就滚走的不查；最多同时查 2 个，一个人一天查一次；
   被限流或要求安全验证时停 5 分钟，不弹提示，不影响看帖 */
const level = c => { let l = 0; while (l < 6 && c >= 100 * (l + 1) ** 2) l++; return l; };
const rankOf = u => u.rank == null ? level(num(u.coin)) : num(u.rank);
const lvTag = (n, p) => h('span', { class: 'lv l' + Math.max(0, Math.min(6, n)), ...p }, 'Lv' + n);
const people = new Map(store.get('people', [])), LV_DAY = 864e5; // UID → [等级, 查询时间, 注册时间, 主题, 评论, 鸡腿]，等级 -1 表示查不到这个人
const keepPerson = (uid, u) => remember(people, 'people', uid, u ? [rankOf(u), Date.now(), +new Date(u.created_at) || 0, num(u.nPost), num(u.nComment), num(u.coin)] : [-1, Date.now()], 800);
const lvWant = new Set(), lvBusy = new Set(); let lvHold = 0;
const lvIO = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) lvWant.add(e.target); else lvWant.delete(e.target); lvPump(); });
function lvDraw(slot, uid, p) {
  if (p[0] < 0) return slot.replaceChildren();
  const info = [p[2] && '注册 ' + Math.floor((Date.now() - p[2]) / LV_DAY) + ' 天', '主题 ' + p[3], '评论 ' + p[4], '鸡腿 ' + p[5]].filter(Boolean).join(' · ');
  slot.replaceChildren(lvTag(p[0], { title: info, onclick: () => toast('Lv' + p[0] + ' · ' + info, '主页', () => push(SpaceView(uid))) }));
}
/* row：用来判断是否在屏幕里的楼层头；slot：名字后面放等级的位置 */
function lvWatch(row, slot, uid) {
  if (!uid) return; const p = me?.id === uid ? [level(me.coin), Infinity, 0, me.posts, me.comments, me.coin] : people.get(uid);
  if (p) lvDraw(slot, uid, p); if (!p || Date.now() - p[1] > LV_DAY) { row._lv = slot; row._uid = uid; lvIO.observe(row); }
}
function lvPump() {
  for (const el of lvWant) { const p = people.get(el._uid); if (p && Date.now() - p[1] <= LV_DAY) { lvDraw(el._lv, el._uid, p); lvIO.unobserve(el); lvWant.delete(el); } }
  if (!S.lv || Date.now() < lvHold) return;
  for (const { _uid: uid } of lvWant) {
    if (lvBusy.size > 1) break; if (lvBusy.has(uid)) continue; lvBusy.add(uid);
    raw('/api/account/getInfo/' + uid).then(async r => { const j = await r.json(); if (!r.ok || (!j.detail && j.message)) throw 0; keepPerson(uid, j.detail); })
      .catch(e => { const t = e?.net ? 3e4 : 3e5; lvHold = Date.now() + t; setTimeout(lvPump, t + 99); })
      .finally(() => setTimeout(() => { lvBusy.delete(uid); lvPump(); }, 150));
  }
}

/* ───────── 帖子详情 ───────── */
function parsePost({ d, cfg }) {
  const pd = cfg?.postData || {}, meta = new Map((pd.comments || []).map(c => [num(c.commentId), c]));
  const floors = [...d.querySelectorAll('.content-item[data-comment-id]')].map(el => {
    const a = el.querySelector('.author-name'), cid = +el.dataset.commentId, m = meta.get(cid) || {}, tm = el.querySelector('.date-created time');
    return { cid, floor: +el.id, uid: num(a?.getAttribute('href')), name: txt(a), time: tm?.getAttribute('datetime'), edited: el.querySelector('.date-updated')?.title || '', tags: [...el.querySelectorAll('.author-info .nsk-badge')].map(txt).filter(Boolean), hot: !!el.querySelector('.hot-badge'), pin: !!m.pined, body: el.querySelector('article.post-content'), m, blocked: !!m.blocked || el.classList.contains('blocked') };
  });
  if (!floors.length) { const t = (d.querySelector('#nsk-body-left') || d.querySelector('#nsk-body')).textContent.replace(/\s+/g, ' ').trim(); throw new Err(/注册用户|登录/.test(t) && !me ? '这个帖子需要登录后查看' : /等级|权限|私有/.test(t) ? (t.match(/[^。!！]{0,40}(?:等级|权限|私有)[^。!！]{0,40}/)?.[0] || '没有权限查看这个帖子') : '帖子不存在或已被删除', { login: /注册用户|登录/.test(t) && !me }); }
  const pager = Math.max(1, ...[...d.querySelectorAll('.nsk-pager .pager-pos')].map(e => num(txt(e).replace(/\./g, ''))));
  const c = d.querySelector('.content-category a');
  return { title: pd.title || txt(d.querySelector('.post-title-link')), cat: pd.categoryWord || txt(c), catKey: pd.category, views: pd.views, pages: num(pd.postPageCount) || pager, op: pd.op?.uid ? num(pd.op.uid) : floors[0].floor === 0 ? floors[0].uid : 0, collected: !!num(pd.collected === true ? 1 : pd.collected), collectN: num(pd.collectionCount), locked: !!num(pd.locked === true ? 1 : pd.locked), rank: num(pd.rank), floors };
}
function PostView({ id, page: pg = 1, floor, title }) {
  const box = h('div', { class: 'scroll' }), wrap = h('div', { class: 'thread' }), hd = h('div', { class: 'thead' }, h('h2', {}, title || '')), hotBox = h('div'), above = h('div'), list = h('div'), foot = h('div', { class: 'foot' });
  if (floor) pg = Math.max(1, Math.ceil(floor / 10));
  let lo = pg, hi = pg, info = null, busy = false, bad = false, onlyOp = false, seen = new Set(), gen = 0;
  const pgBtn = h('button', { class: 'ib', title: '跳转楼层', onclick: () => jump() }, ico('hash')), favBtn = ib('star', '收藏', fav), say = h('button', { class: 'say', onclick: () => reply() }, '写回复…');
  add(wrap, [hd, above, hotBox, list, foot]); add(box, [wrap]);
  const visible = f => !(f.blocked || S.users.split(/[\s,，]+/).includes(f.name)) && (!onlyOp || f.uid === info.op);
  function addFloors(r, where) {
    const fr = document.createDocumentFragment();
    for (const f of r.floors) { if (seen.has(f.cid)) continue; seen.add(f.cid); const el = floorEl(f); el.hidden = !visible(f); if (f.floor === 0) hd.after(el); else if ((f.hot || f.pin) && (f.floor > hi * 10 || f.floor <= (lo - 1) * 10 || pg === 1 && hi === 1 && where !== 'top')) { if (!hotBox.childElementCount) hotBox.append(h('div', { class: 'sec' }, '热门回复')); hotBox.append(el); } else fr.append(el); }
    if (hotBox.childElementCount && !list.childElementCount) fr.prepend(h('div', { class: 'sec' }, '全部回复'));
    if (where === 'top') { const a = box.scrollHeight, s = box.scrollTop; list.prepend(fr); box.scrollTop = s + box.scrollHeight - a; } else list.append(fr);
  }
  function drawHead() {
    hd.replaceChildren(h('h2', {}, info.title), h('div', { class: 'm' }, info.cat && h('button', { class: 'cat', onclick: () => info.catKey && openFeed(info.catKey) }, info.cat), info.views && h('span', {}, short(num(info.views)) + ' 浏览'), h('span', {}, '共 ' + info.pages + ' 页'), info.rank ? h('span', { class: 'tag' }, 'Lv' + info.rank + ' 可见') : null, info.locked && h('span', { class: 'tag hot' }, '已锁定')));
    favBtn.classList.toggle('on', info.collected); favBtn.replaceChildren(ico('star', 20, info.collected)); pgBtn.replaceChildren(h('span', { style: 'font-size:13px' }, hi + '/' + info.pages));
    say.textContent = info.locked ? '帖子已锁定' : '写回复…'; say.disabled = info.locked;
    above.replaceChildren(...(lo > 1 ? [h('button', { class: 'foot', style: 'width:100%;color:var(--ac)', onclick: prev }, '加载前面的回复（第 ' + (lo - 1) + ' 页）')] : []));
    foot.replaceChildren(hi < info.pages ? '' : '— 已经到底了 —');
  }
  async function load(n, where) {
    if (busy) return; busy = true; bad = false; const g = gen; (where === 'top' ? above : foot).replaceChildren(list.querySelector('.skw') ? '' : spin());
    try { const r = parsePost(await page('/post-' + id + '-' + n)); if (g !== gen) return; list.querySelector('.skw')?.remove(); info = { ...r, op: r.op || info?.op }; if (where === 'top') lo = n; else hi = n; hTitle.textContent = r.title; addFloors(r, where); drawHead(); v.title = r.title; if (n === pg && where !== 'top') { document.title = r.title; history_ = [{ id, title: r.title, uid: r.op, cat: r.cat, at: Date.now() }, ...history_.filter(x => x.id !== id)].slice(0, 200); store.set('history', history_); } remember(reads, 'reads', id, Math.max(reads.get(id) || 0, (r.pages - 1) * 10, ...r.floors.map(f => f.floor))); }
    catch (e) { if (g === gen) { bad = true; list.querySelector('.skw')?.remove(); (where === 'top' ? above : foot).replaceChildren(errBox(e, () => { busy = false; load(n, where); })); } }
    finally { if (g === gen) { busy = false; if (!bad) { io.unobserve(foot); io.observe(foot); } } }
  }
  const prev = () => lo > 1 && load(lo - 1, 'top');
  const io = new IntersectionObserver(es => { if (info && !busy && !bad && hi < info.pages && es.some(e => e.isIntersecting)) load(hi + 1); }, { root: box, rootMargin: '900px' }); io.observe(foot);
  async function start(p, fl) { gen++; busy = false; pg = lo = hi = p; seen = new Set(); list.replaceChildren(skWrap(h('div', { class: 'fl' }, h('div', { class: 'fh' }, bar('38px', 38, 11, 'flex:none'), h('div', { class: 'grow' }, bar('96px', 14, 7, 'display:block;margin:3px 0 8px'), bar('64px', 11, 5.5, 'display:block'))), ...[.96, .9, .97, .72, .88, .5].map(w => bar(w * 100 + '%', 13, 6.5, 'display:block;margin:11px 0'))))); hotBox.replaceChildren(); wrap.querySelector('[data-floor="0"]')?.remove(); box.scrollTop = 0; await load(p); if (fl) focusFloor(fl); }
  function focusFloor(n) { const el = wrap.querySelector('[data-floor="' + n + '"]'); if (!el) return false; el.scrollIntoView({ block: 'start' }); el.classList.remove('hi'); void el.offsetWidth; el.classList.add('hi'); return true; }
  function gotoFloor(n) { if (!focusFloor(n)) start(Math.max(1, Math.min(info?.pages || Infinity, Math.ceil(n / 10))), n); }
  let st; box.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const top = box.getBoundingClientRect().top; const el = [...list.querySelectorAll('.fl')].find(x => !x.hidden && x.getBoundingClientRect().bottom > top + 40); if (el && box.scrollTop > 500) remember(places, 'places', id, +el.dataset.floor, 500); }, 400); }, { passive: true });
  function jump() {
    if (!info) return; const inp = h('input', { class: 'in', type: 'number', inputmode: 'numeric', placeholder: '楼层号', onkeydown: e => { if (e.key === 'Enter') ok(); } }); const ov = sheet('跳转', h('div', {}, h('div', { style: 'display:flex;gap:10px' }, inp, btn('前往楼层', () => ok())), h('div', { class: 'pgs' }, Array.from({ length: info.pages }, (_, i) => h('button', { class: i + 1 === hi ? 'on' : '', onclick: () => { ov.close(); start(i + 1); } }, i + 1)))));
    const ok = () => { const n = num(inp.value); if (n >= 0 && inp.value) { ov.close(); n ? gotoFloor(n) : start(1); } };
  }
  async function fav() { if (!need() || !info) return; try { await api('/api/statistics/collection', { postId: id, action: info.collected ? 'remove' : 'add' }); info.collected = !info.collected; drawHead(); toast(info.collected ? '已收藏' : '已取消收藏'); } catch (e) { oops(e); } }
  function reply(f, quote) {
    if (!need()) return; let pre = '';
    if (f) pre = '@' + f.name + ' [#' + f.floor + '](' + location.origin + '/post-' + id + '-' + Math.max(1, Math.ceil(f.floor / 10)) + '#' + f.floor + ') ' + (quote ? '\n\n' + (f.m.markdown || txt(f.body)).split('\n').map(x => '> ' + x).join('\n') + '\n\n' : '');
    compose({ reply: id, prefix: pre, title: info?.title, done: async () => { const p = parsePost(await page('/post-' + id + '-' + info.pages)); const last = p.pages; if (hi >= last) { addFloors(p); drawHead(); box.scrollTop = box.scrollHeight; } else start(last).then(() => { box.scrollTop = box.scrollHeight; }); } });
  }
  async function react(f, kind, b) {
    if (!need()) return; const M = { upvote: ['upvoteCount', 'upvoted', '已点赞'], like: ['likeCount', 'liked', '已投喂鸡腿'], dislike: ['dislikeCount', 'disliked', '已反对'] }[kind];
    if (f.m[M[1]]) return toast(M[2]);
    try {
      if (kind === 'like') { const q = await api('/api/progress/today?scope=freelike'); const free = num(q.maxFreeLike) > num(q.freeLikeUsed); if (!await ask('投喂鸡腿', free ? '使用一次今日免费额度，给 ' + f.name + ' 加鸡腿？' : '今日免费额度已用完，将消耗你自己的 1 个鸡腿。', '投喂')) return; }
      if (kind === 'dislike' && !await ask('反对', '确定反对 ' + f.name + ' 的这条内容？反对可能消耗鸡腿，且不能撤回。', '反对')) return;
      const r = await api('/api/statistics/' + kind, { commentId: f.cid, action: 'add' }); f.m[M[1]] = true; f.m[M[0]] = r.current ?? num(f.m[M[0]]) + 1; b.classList.add('on'); b.replaceChildren(ico({ upvote: 'up', like: 'leg', dislike: 'down' }[kind], 17, true), f.m[M[0]]); toast(M[2]);
    } catch (e) { oops(e); }
  }
  function floorEl(f) {
    const act = (kind, i, c, on, label) => { const n = num(f.m[c]); const b = h('button', { class: 'act' + (f.m[on] ? ' on' : ''), title: label, 'aria-label': label, onclick: () => react(f, kind, b) }, ico(i, 17, f.m[on]), n || ''); return b; };
    const mine = me && me.id === f.uid, lv = h('span');
    const el = h('div', { class: 'fl', 'data-floor': f.floor }, 
      h('div', { class: 'fh' }, h('button', { onclick: () => push(SpaceView(f.uid)), 'aria-label': f.name }, avatar(f.uid)), h('div', { class: 'grow' }, h('div', {}, h('span', { class: 'n', onclick: () => push(SpaceView(f.uid)) }, f.name), lv, note(f.name), info && f.uid === info.op && !f.tags.includes('楼主') && h('span', { class: 'tag' }, '楼主'), f.tags.map(t => h('span', { class: 'tag' }, t)), f.pin && h('span', { class: 'tag' }, '置顶'), f.hot && h('span', { class: 'tag hot' }, '热')), h('div', { class: 'd', title: f.time }, ago(f.time), f.edited && h('span', { title: f.edited }, ' · 已编辑'))), h('button', { class: 'no', title: '复制楼层链接', onclick: () => copy(location.origin + '/post-' + id + '-' + Math.max(1, Math.ceil(f.floor / 10)) + '#' + f.floor) }, '#' + f.floor)),
      hlBody(f.body ? content(f.body) : markdown(f.m.markdown)),
      h('div', { class: 'acts' }, act('upvote', 'up', 'upvoteCount', 'upvoted', '点赞'), act('like', 'leg', 'likeCount', 'liked', '投喂鸡腿'), act('dislike', 'down', 'dislikeCount', 'disliked', '反对'), h('button', { class: 'act', onclick: () => reply(f) }, ico('chat', 17), '回复'), h('button', { class: 'act', onclick: () => reply(f, true) }, ico('quote', 17), '引用'), mine && f.m.markdown != null && h('button', { class: 'act', onclick: () => compose({ edit: f.floor === 0 ? { post: id, rank: info.rank } : { comment: f.cid }, title: info.title, text: f.m.markdown, done: () => start(Math.max(1, Math.ceil(f.floor / 10)), f.floor) }) }, ico('edit', 17), '编辑')));
    el._f = f; lvWatch(el.firstChild, lv, f.uid); return el;
  }
  // 同帖楼层链接：原地跳转
  wrap.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a) return; const m = safeUrl(a.href)?.pathname.match(/^\/post-(\d+)/); if (m && +m[1] === id && /^#\d+$/.test(new URL(a.href).hash)) { e.preventDefault(); e.stopPropagation(); gotoFloor(+new URL(a.href).hash.slice(1)); } });
  const opBtn = ib('user', '只看楼主', () => { onlyOp = !onlyOp; opBtn.classList.toggle('on', onlyOp); for (const el of wrap.querySelectorAll('.fl')) if (el._f) el.hidden = !visible(el._f); toast(onlyOp ? '只看楼主' : '显示全部回复'); });
  const url = location.origin + '/post-' + id + '-1';
  const hTitle = h('h1', { class: 'fade' }, title || ''); box.addEventListener('scroll', () => hTitle.classList.toggle('show', box.scrollTop > hd.offsetHeight), { passive: true });
  const v = makeView({ title: title || '帖子', path: '/post-' + id + '-' + pg, head: head(hTitle, [opBtn, ib('refresh', '刷新', () => start(1)), ib('more', '更多', () => menu('更多', [['link', '复制链接', () => copy(url)], ['hash', '跳到最后一页', () => info && start(info.pages).then(() => { box.scrollTop = box.scrollHeight; })], ['globe', '在官网打开（投票、管理等）', () => openOfficial('/post-' + id + '-' + hi)], ['ext', '用系统浏览器打开', () => post({ type: 'open', url }) ]]))]),
    body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, box, h('div', { class: 'bar' }, say, favBtn, pgBtn)) });
  v.reply = reply; v.refresh = () => start(1); pull(box, () => start(1));
  const place = !floor && pg === 1 && places.get(id);
  start(pg, floor).then(() => { if (place > 10 && !bad) toast('上次读到 #' + place, '继续阅读', () => gotoFloor(place)); });
  return v;
}

/* ───────── 编辑器 ───────── */
function compose(o) {
  if (!need()) return;
  if (!imgOn) refreshImg();
  const isNew = !o.reply && !o.edit, key = 'draft:' + me.id + ':' + (o.reply ? 'r' + o.reply : o.edit ? 'e' + (o.edit.post || o.edit.comment) : 'new'), dr = o.edit ? {} : store.get(key, {});
  const ti = h('input', { class: 'in', placeholder: '标题', maxlength: 80, value: isNew ? dr.title || '' : o.title || '' });
  const sel = h('select', { class: 'in', 'aria-label': '版块' }, cats.map(c => h('option', { value: c.key }, c.cn_text))); sel.value = dr.cat || feedState.cat || 'daily'; if (!sel.value) sel.value = 'daily';
  const rk = h('select', { class: 'in', 'aria-label': '阅读权限' }, [[0, '公开'], ...[1, 2, 3, 4, 5, 6].filter(n => n <= Math.max(level(me.coin), o.edit?.rank < 7 ? o.edit.rank : 0)).map(n => [n, 'Lv' + n + ' 以上']), [255, '私有']].map(([x, t]) => h('option', { value: x }, t))); rk.value = String(o.edit?.rank ?? dr.rank ?? 0);
  const ta = h('textarea', { placeholder: isNew ? '分享你的内容，支持 Markdown' : '友善回复，支持 Markdown', value: o.text ?? ((o.prefix || '') + (dr.text || '')) }), pv = h('div', { class: 'pv', hidden: true }), stk = h('div', { class: 'stk', hidden: true });
  let dirty = false; const save = () => { dirty = true; if (!o.edit) store.set(key, { title: ti.value, cat: sel.value, rank: +rk.value, text: o.prefix && ta.value.startsWith(o.prefix) ? ta.value.slice(o.prefix.length) : ta.value }); };
  for (const e of [ti, sel, rk, ta]) e.addEventListener('input', save);
  sel.addEventListener('change', () => { if (sel.value === 'sandbox') toast('沙盒的帖子固定为 Lv1 以上可见'); });
  const ins = (a, b = '', ph = '') => { const s = ta.selectionStart, e = ta.selectionEnd, t = ta.value.slice(s, e) || ph; ta.setRangeText(a + t + b, s, e, 'end'); ta.focus(); ta.setSelectionRange(s + a.length, s + a.length + t.length); save(); };
  function linePre(p) { const s = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1; ta.setRangeText(p, s, s, 'end'); ta.focus(); save(); }
  let g = 'ac'; function drawStk() { stk.replaceChildren(...STICK[g].map(n => h('button', { title: g + n, onclick: () => ins(':' + g + n + ': ') }, h('img', { src: stickerUrl(g + n), loading: 'lazy', alt: g + n })))); }
  const stkBar = h('div', { hidden: true }, seg([['ac', 'AC 娘'], ['yct', '洋葱头'], ['xhj', '小黄鸡']], g, x => { g = x; drawStk(); }));
  const tb = h('div', { class: 'tb' }, h('button', { class: 'btn s', style: 'flex:none;margin-right:6px', title: '上传图片，也可以直接粘贴或拖入', onclick: () => imgOn ? picker.click() : connectImg(resume) }, ico('img', 18), '图片'), ib('smile', '表情', () => { stk.hidden = stkBar.hidden = !stk.hidden; if (!stk.childElementCount) drawStk(); }), ib('bold', '加粗', () => ins('**', '**', '文字')), ib('link', '链接', () => ins('[', '](https://)', '文字')),  ib('grid', '图床历史', () => imgOn ? imgHistory(u => ins('\n![image](' + u + ')\n')) : connectImg(resume)), ib('globe', '插入图片地址', imgSheet), o.reply && ib('bolt', '快捷回复', quick), ib('award', '提示框', () => linePre('> [!TIP] 标题\n> ')), ib('code', '代码块', () => ins('\n```\n', '\n```\n', '代码')), ib('quote', '引用', () => linePre('> ')), ib('list', '列表', () => linePre('- ')), ib('eye', '预览', e => { pv.hidden = !pv.hidden; ta.hidden = !pv.hidden; if (!pv.hidden) pv.replaceChildren(markdown(ta.value)); }));
  const resume = { reply: o.reply, title: o.title, prefix: o.prefix, edit: !!o.edit };
  const picker = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, onchange: () => { addFiles(picker.files); } });
  let uploading = 0; const queue = [];
  function addFiles(list) {
    const fs = [...list].filter(f => /^image\//.test(f.type) || /\.(hei[cf]|jpe?g|png|gif|webp)$/i.test(f.name || '')); if (!fs.length) return; if (!imgOn) return connectImg(resume);
    if (ta.hidden) { pv.hidden = true; ta.hidden = false; }
    for (const f of fs) { const tok = '![上传中 ' + Math.random().toString(36).slice(2, 7) + ']()'; const s = ta.selectionEnd; ta.setRangeText((s && ta.value[s - 1] !== '\n' ? '\n' : '') + tok + '\n', s, s, 'end'); queue.push({ f, tok }); } picker.value = ''; pump();
  }
  async function pump() {
    while (uploading < 2 && queue.length) { const { f, tok } = queue.shift(); uploading++; state(); uploadImg(f).then(u => put(tok, '![image](' + u + ')')).catch(e => { put(tok, ''); if (/授权/.test(e.message)) toast(e.message, '重新连接', () => connectImg(resume)); else toast(e.message || '上传失败'); }).finally(() => { uploading--; state(); pump(); }); }
  }
  function put(tok, v) { const i = ta.value.indexOf(tok); if (i < 0) return; const s = ta.selectionStart; ta.setRangeText(v, i, i + tok.length); const d = v.length - tok.length; if (s > i) ta.setSelectionRange(s + d, s + d); save(); }
  const label = isNew ? '发布' : o.reply ? '回复' : '保存';
  function state() { const n = uploading + queue.length; send.disabled = n > 0; send.textContent = n ? '上传中 ' + n : label; }
  ta.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])].filter(x => /^image\//.test(x.type)); if (f.length) { e.preventDefault(); addFiles(f); } });
  function quick() { const l = S.quick.split('\n').map(x => x.trim()).filter(Boolean); const q = sheet('快捷回复', h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px' }, l.length ? l.map(t => h('button', { class: 'chip', onclick: () => { q.close(); ins(t); ta.setSelectionRange(ta.selectionEnd, ta.selectionEnd); } }, t)) : h('p', { class: 'hint' }, '在「设置」里添加常用回复'))); }
  function imgSheet() { const u = h('input', { class: 'in', placeholder: 'https:// 图片地址', type: 'url' }); const ov = sheet('插入图片', h('div', { style: 'display:grid;gap:10px' }, u, btn('插入', () => { const x = safeUrl(u.value, true); if (!u.value || !x) return toast('请填写有效的图片地址'); ov.close(); ins('\n![image](' + x.href + ')\n'); }, 'big'))); }
  const mode = isNew ? 'new-discussion' : o.reply ? 'new-comment' : o.edit.post ? 'edit-discussion' : 'edit-comment', hasTitle = isNew || o.edit?.post;
  const send = btn(isNew ? '发布' : o.reply ? '回复' : '保存', async () => {
    if (hasTitle && !ti.value.trim()) return toast('请填写标题'); if (!ta.value.trim()) return toast('请填写内容');
    send.disabled = true; send.textContent = '提交中…';
    const b = { mode, content: ta.value }; if (isNew) Object.assign(b, { title: ti.value.trim(), category: sel.value, rank: +rk.value }); if (o.reply) b.postId = o.reply; if (o.edit?.post) Object.assign(b, { postId: o.edit.post, title: ti.value.trim(), rank: +rk.value }); if (o.edit?.comment) b.commentId = o.edit.comment;
    try { const r = await api('/api/content/' + mode, b); if (!o.edit) localStorage.removeItem('nsx:' + key); ov.close(true); if (o.reply) remember(replied, 'replied', o.reply, 1); toast(isNew ? '发布成功' : o.reply ? '回复成功' : '已保存'); const m = String(r.redirect || r.postId || '').match(/(\d+)/); if (isNew) { if (m) openPost({ id: +m[1] }); roots.feed?.refresh?.(); } else await o.done?.(r); }
    catch (e) { send.disabled = false; send.textContent = '重试'; if (!ov.isConnected) toast('已提交，刷新页面可查看'); else oops(e); }
  }, '');
  const ed = h('div', { class: 'ed' }, hasTitle && ti, hasTitle && h('div', { style: 'display:flex;gap:9px' }, isNew && sel, rk), tb, stkBar, stk, ta, pv, picker);
  ed.addEventListener('dragover', e => { e.preventDefault(); ta.classList.add('dz'); }); ed.addEventListener('dragleave', () => ta.classList.remove('dz')); ed.addEventListener('drop', e => { e.preventDefault(); ta.classList.remove('dz'); addFiles(e.dataTransfer.files); });
  const ov = sheet(isNew ? '发布帖子' : o.reply ? '回复帖子' : '编辑', ed, { raw: true, cls: 'w', extra: send, canClose: () => { if (o.edit && dirty) return ask('放弃修改？', '未保存的修改会丢失。', '放弃'); if (dirty) toast('草稿已保存'); return true; } });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send.click(); });
  setTimeout(() => { (hasTitle && !ti.value ? ti : ta).focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 60);
}

/* ───────── 消息 ───────── */
function needView() { return h('div', { class: 'blank', style: 'padding:30px' }, ico('user', 44), '登录后查看', btn('登录 NodeSeek', login)); }
function MsgsView() {
  if (!me) return { head: head('消息', null, true), body: needView(), onshow() { if (me) go('msgs', true); } };
  let kind = unread.message && !unread.atMe && !unread.reply ? 'message' : unread.atMe && !unread.reply ? 'at-me' : 'reply-to-me'; const box = h('div', { class: 'scroll' });
  async function load() {
    const sk = box.querySelector('.row:not(.sk)') ? null : skel(); box.replaceChildren(sk || spin()); const k = kind;
    try {
      const j = await api('/api/notification/' + k + '/list'); if (k !== kind) return; let els;
      if (k === 'message') {
        const peers = new Map(); for (const r of j.msgArray || []) { const out = r.sender_id === me.id, uid = out ? r.receiver_id : r.sender_id, p = peers.get(uid); if (!p || r.id > p.id) peers.set(uid, { id: r.id, uid, name: out ? r.receiver_name : r.sender_name, text: r.content, time: r.created_at, viewed: out || !!r.viewed }); }
        els = [...peers.values()].sort((a, b) => b.id - a.id).map(p => h('button', { class: 'row', onclick: e => { e.currentTarget.querySelector('.new')?.remove(); push(ChatView(p.uid, p.name), true); } }, avatar(p.uid), h('div', { class: 'grow' }, h('div', { class: 't' }, p.name, !p.viewed && h('span', { class: 'new', style: 'margin-left:8px' }, '新')), h('div', { class: 'hint', style: 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }, new DOMParser().parseFromString(p.text || '', 'text/html').body.textContent)), h('span', { class: 'hint' }, ago(p.time))));
      } else els = (j.data || []).map(r => h('button', { class: 'row' + (r.viewed ? ' read' : ''), onclick: e => { e.currentTarget.classList.add('read'); if (!r.viewed) { r.viewed = 1; api('/api/notification/' + k + '/markViewed', { [k === 'at-me' ? 'atMe' : 'replys']: [r.id] }).then(poll).catch(() => { }); } openPost({ id: r.post_id, floor: r.floor_id, title: r.title }, true); } }, avatar(r.commenter_id), h('div', { class: 'grow' }, h('div', { class: 't' }, r.title), h('div', { class: 'm' }, h('b', {}, r.commenter_name), k === 'at-me' ? '提到了你' : '回复了你', '#' + r.floor_id, ago(r.created_at)))));
      box.replaceChildren(ptrHost, ...(els.length ? els : [h('div', { class: 'foot' }, '没有消息')]));
    } catch (e) { if (k === kind) box.replaceChildren(errBox(e, load)); }
  }
  const ptrHost = h('div'); pull(box, load); load();
  const all = async () => { try { await Promise.all(['at-me', 'reply-to-me', 'message'].map(k => api('/api/notification/' + k + '/markViewed?all=true', {}))); setUnread({}); toast('已全部标为已读'); load(); } catch (e) { oops(e); } };
  /* 分段上的未读数随 setUnread 刷新，读完或「全部已读」后数字会消失 */
  const tabs = () => seg([['reply-to-me', '回复我的' + (unread.reply ? ' ' + unread.reply : '')], ['at-me', '@我的' + (unread.atMe ? ' ' + unread.atMe : '')], ['message', '私信' + (unread.message ? ' ' + unread.message : '')]], kind, k => { kind = k; load(); });
  const segBox = h('div', { style: 'padding:8px 16px;background:var(--card);border-bottom:1px solid var(--line)' }, tabs());
  return { refresh: load, onunread: () => segBox.replaceChildren(tabs()), head: head('消息', [btn('全部已读', all, 'g'), ib('refresh', '刷新', load)], true), body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, segBox, box) };
}
function ChatView(uid, name) {
  const box = h('div', { class: 'scroll' }), list = h('div', { class: 'chat' }), ta = h('textarea', { placeholder: '发私信给 ' + name, rows: 1 }); box.append(list);
  async function load() { try { const j = await api('/api/notification/message/with/' + uid); const a = (j.msgArray || []).sort((x, y) => x.id - y.id); list.replaceChildren(...a.map(m => h('div', { class: 'msg' + (m.sender_id === me?.id ? ' me' : '') }, m.is_markdown ? markdown(m.content) : content(new DOMParser().parseFromString(m.content || '', 'text/html').body), h('small', {}, ago(m.created_at))))); box.scrollTop = box.scrollHeight; const un = a.filter(m => m.sender_id !== me?.id && !m.viewed).map(m => m.id); if (un.length) api('/api/notification/message/markViewed', { messages: un }).then(poll).catch(() => { }); } catch (e) { list.replaceChildren(errBox(e, load)); } }
  const send = btn('发送', async () => { const typed = ta.value, t = typed.trim(); if (!t) return; send.disabled = true; try { await api('/api/notification/message/send', { receiverUid: uid, content: t, markdown: true }); if (ta.value.startsWith(typed)) ta.value = ta.value.slice(typed.length); /* 发送期间继续输入的内容要留下 */ await load(); } catch (e) { oops(e); } send.disabled = false; });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && isWide()) { e.preventDefault(); send.click(); } });
  list.append(spin()); load(); return makeView({ title: name, path: location.pathname, head: head(name, [ib('refresh', '刷新', load), ib('user', '主页', () => push(SpaceView(uid)))]), body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, box, h('div', { class: 'bar' }, ta, send)) });
}

/* ───────── 用户 ───────── */
const li = (i, t, v, fn) => h('button', { class: 'li', onclick: fn }, ico(i), t, h('span', { class: 'v' }, v, ico('chev', 16)));
function ListView(title, load, empty) { const box = h('div', { class: 'scroll' }), w = h('div', { class: 'narrow' }); const inf = infinite(box, load, empty); add(w, inf.els); box.append(w); pull(box, inf.reset); return makeView({ title, path: location.pathname, head: head(title), body: box }); }
const userPosts = (uid, k) => async n => { const j = await api('/api/content/' + (k === 'c' ? 'list-comments' : 'list-discussions') + '?uid=' + uid + '&page=' + n), a = (k === 'c' ? j.comments : j.discussions) || []; return { items: a.map(r => row({ id: r.post_id, title: r.title, floor: k === 'c' ? r.floor_id : null, excerpt: r.text && new DOMParser().parseFromString(r.text, 'text/html').body.textContent.trim(), meta: k === 'c' ? '#' + r.floor_id : null })), more: a.length >= 15 }; };
const collections = async n => { const j = await api('/api/statistics/list-collection?page=' + n), a = j.collections || []; return { items: a.map(r => row({ id: r.post_id, title: r.title })), more: a.length >= 15 }; };
function SpaceView(uid) {
  const box = h('div', { class: 'scroll' }), w = h('div', { class: 'narrow' }, spin()); box.append(w); const t = h('h1', {}, '用户主页');
  async function load() {
    try {
      const u = (await api('/api/account/getInfo/' + uid + '?readme=1')).detail; t.textContent = u.member_name; keepPerson(uid, u); let followed = !!u.followed; const own = me?.id === uid;
      const fb = btn(followed ? '已关注' : '关注', async () => { if (!need()) return; try { await api(followed ? '/api/fans/del' : '/api/fans/add', { followed_member_id: uid }); followed = !followed; fb.textContent = followed ? '已关注' : '关注'; fb.className = 'btn ' + (followed ? 'g' : ''); } catch (e) { oops(e); } }, followed ? 'g' : '');
      let kind = 'd'; const lists = h('div'); const draw = () => { const inf = infinite(box, userPosts(uid, kind)); lists.replaceChildren(...inf.els); };
      w.replaceChildren(); add(w, [h('div', { class: 'card' }, h('div', { style: 'display:flex;gap:15px;align-items:center' }, avatar(uid, 'l'), h('div', { class: 'grow' }, h('div', { style: 'font-size:20px;font-weight:700' }, u.member_name, lvTag(rankOf(u))), h('div', { class: 'hint' }, 'UID ' + uid + (u.created_at ? ' · ' + ago(u.created_at) + '加入' : '')))), u.bio && h('p', { style: 'margin:12px 0 0' }, u.bio), h('div', { class: 'st' }, [['鸡腿', u.coin], ['星辰', u.stardust], ['主题', u.nPost], ['评论', u.nComment]].map(([a, b]) => h('div', {}, h('b', {}, num(b)), h('span', {}, a)))), !own && h('div', { style: 'display:flex;gap:10px;margin-top:16px' }, fb, btn('私信', () => need() && push(ChatView(uid, u.member_name)), 's'), btn('更多', () => menu(u.member_name, [['edit', noteOf(u.member_name) ? '修改备注' : '添加备注', () => { const i = h('input', { class: 'in', maxlength: 12, placeholder: '会显示在对方名字旁边，留空则删除', value: noteOf(u.member_name) }); const q = sheet('用户备注', h('div', { style: 'display:grid;gap:12px' }, i, btn('保存', () => { const x = i.value.trim(); if (x) S.notes[u.member_name] = x; else delete S.notes[u.member_name]; saveS(); q.close(); toast('已保存'); }, 'big'))); }], ['ban', '屏蔽此用户', async () => { if (!need()) return; if (await ask('屏蔽 ' + u.member_name, '屏蔽后不再显示对方的帖子和回复，可在官网设置中取消。', '屏蔽')) try { await api('/api/block-list/add', { block_member_name: u.member_name }); S.users = (S.users + ' ' + u.member_name).trim(); saveS(); toast('已屏蔽'); } catch (e) { oops(e); } }], ['star', '转赠星辰（官网）', () => openOfficial('/space/' + uid)], ['link', '复制主页链接', () => copy(location.origin + '/space/' + uid)]]), 'g'))), u.readme && h('div', { class: 'card' }, markdown(u.readme)), h('div', { style: 'padding:4px 16px 10px' }, seg([['d', '主题'], ['c', '评论']], kind, k => { kind = k; draw(); })), lists]); draw();
    } catch (e) { w.replaceChildren(errBox(e, load)); }
  }
  load(); return makeView({ title: '用户主页', path: '/space/' + uid, head: head(t), body: box });
}
async function clearHistory() {
  if (!await ask('清除浏览记录', '已读标记、阅读位置和浏览历史会被清除，不影响你的账号。', '清除')) return;
  for (const m of [reads, places, people]) m.clear(); history_ = []; for (const k of ['reads', 'places', 'history', 'people']) localStorage.removeItem('nsx:' + k);
  if (cur === 'me') go('me', true); else roots.me = null; toast('已清除');
}
function MeView() {
  const box = h('div', { class: 'scroll' });
  const local = () => h('div', { class: 'card f' }, li('clock', '浏览历史', history_.length, () => push(ListView('浏览历史', async () => ({ items: history_.map(x => row({ id: x.id, title: x.title, uid: x.uid, cat: x.cat, meta: ago(x.at) })), more: false }), '还没有浏览记录'))), li('trash', '清除浏览记录', '', clearHistory), li('bolt', '关键词提醒', hitNew() ? h('i', { class: 'bdg' }, hitNew()) : '', () => push(WatchView())), li('gear', '软件设置', '', () => push(SettingsView())));
  function draw() {
    if (!me) return box.replaceChildren(h('div', { class: 'card', style: 'text-align:center' }, h('div', { style: 'font-size:18px;font-weight:700' }, '欢迎来到 NodeSeek'), h('p', { class: 'hint' }, '登录后可以发帖、回复、签到和收消息'), btn('登录', login, 'big'), h('div', { style: 'height:10px' }), btn('注册', () => location.assign('/register.html'), 's big')), local());
    const l = level(me.coin), a = 100 * l * l, b = 100 * (l + 1) ** 2, att = h('span', {}, '查询中'), prog = h('div', { class: 'hint', style: 'margin-top:10px' });
    box.replaceChildren(h('div', { class: 'card' }, h('button', { style: 'display:flex;gap:15px;align-items:center;text-align:left;width:100%', onclick: () => push(SpaceView(me.id)) }, avatar(me.id, 'l'), h('div', { class: 'grow' }, h('div', { style: 'font-size:20px;font-weight:700' }, me.name, lvTag(l)), h('div', { class: 'hint' }, 'UID ' + me.id)), ico('chev')), h('div', { class: 'st' }, [['鸡腿', me.coin], ['星辰', me.stardust], ['主题', me.posts], ['评论', me.comments]].map(([x, y]) => h('div', {}, h('b', {}, y), h('span', {}, x)))), h('div', { class: 'pg', style: 'margin-top:16px' }, h('i', { style: 'width:' + (l >= 6 ? 100 : Math.max(0, Math.min(100, (me.coin - a) / (b - a) * 100))) + '%' })), h('div', { class: 'hint' }, l >= 6 ? '已达最高等级' : '距离 Lv ' + (l + 1) + ' 还差 ' + (b - me.coin) + ' 个鸡腿'), prog),
      h('div', { class: 'card f' }, li('cal', '每日签到', att, attend)),
      h('div', { class: 'card f' }, li('mail', '论坛邮箱', 'seek.li', openMail)),
      h('div', { class: 'card f' }, li('star', '我的收藏', me.favs || '', () => push(ListView('我的收藏', collections))), li('edit', '我的主题', me.posts, () => push(ListView('我的主题', userPosts(me.id, 'd')))), li('chat', '我的评论', me.comments, () => push(ListView('我的评论', userPosts(me.id, 'c')))), li('leg', '鸡腿记录', '', () => push(ListView('鸡腿记录', async n => { const j = await api('/api/account/credit/page-' + n), d = j.data || []; return { items: d.map(r => h('div', { class: 'li', style: 'background:var(--card)' }, h('div', {}, String(r[2]), h('div', { class: 'hint' }, ago(r[3]))), h('span', { class: 'v' }, h('b', { style: 'color:' + (r[0] > 0 ? 'var(--ac)' : 'var(--red)') }, (r[0] > 0 ? '+' : '') + r[0]), ' 余 ' + r[1]))), more: d.length > 0 && n < Math.ceil(num(j.total) / 20) }; })))),
      local(), h('div', { class: 'card f' }, li('star', '幸运抽奖', '', () => openOfficial('/lucky')), li('user', '邀请好友', '', () => openOfficial('/invite')), li('gear', '账号设置', '官网', () => openOfficial('/setting'))));
    api('/api/attendance/board?page=1').then(j => { att.textContent = j.record ? '已签到 +' + num(j.record.gain) : '未签到'; }).catch(() => { att.textContent = ''; });
    api('/api/progress/today').then(p => { prog.textContent = '今日　发帖奖励 ' + num(p.postBonusCount) + '/' + num(p.maxPostBonusCount) + '　回复奖励 ' + num(p.commentBonusCount) + '/' + num(p.maxCommentBonusCount) + '　免费鸡腿 ' + num(p.freeLikeUsed) + '/' + num(p.maxFreeLike); }).catch(() => { });
  }
  async function attend() {
    let j; try { j = await api('/api/attendance/board?page=1'); } catch (e) { return oops(e); }
    const doIt = async (r, ov) => { ov.close(); try { const x = await api('/api/attendance?random=' + r, {}); toast(x.message || '签到成功，获得 ' + num(x.gain) + ' 个鸡腿'); await page('/').catch(() => { }); draw(); } catch (e) { oops(e); } };
    const ov = sheet('每日签到', h('div', {}, j.record ? h('p', {}, '今天已签到，获得 ' + num(j.record.gain) + ' 个鸡腿' + (j.order ? '，排名第 ' + j.order : '')) : h('div', { style: 'display:grid;gap:10px;margin-bottom:14px' }, btn('试试手气（随机鸡腿）', () => doIt(true, ov), 'big'), btn('稳稳拿 5 个鸡腿', () => doIt(false, ov), 's big')), h('div', { class: 'sec', style: 'padding-inline:0' }, '今日排行 · 共 ' + num(j.total) + ' 人'), (j.list || []).slice(0, 30).map((r, i) => h('div', { class: 'li', style: 'padding-inline:0' }, h('span', { class: 'hint', style: 'width:22px' }, i + 1), avatar(r.member_id, 'sm'), r.member_name, h('span', { class: 'v' }, '+' + num(r.gain))))));
  }
  draw(); pull(box, async () => { await page('/').catch(() => { }); draw(); });
  return { head: head('我的', ib('gear', '设置', () => push(SettingsView())), true), body: box };
}
function SettingsView() {
  const line = (t, c) => h('div', { class: 'li ln' }, t, h('span', { class: 'v' }, c));
  const sw = h('button', { class: 'sw' + (S.notify ? ' on' : ''), role: 'switch', 'aria-checked': String(S.notify), 'aria-label': '新消息提醒', onclick: () => { S.notify = !S.notify; saveS(); sw.classList.toggle('on', S.notify); sw.setAttribute('aria-checked', S.notify); postUnread(); } });
  const tog = (k, fn) => { const b = h('button', { class: 'sw' + (S[k] ? ' on' : ''), role: 'switch', 'aria-checked': String(S[k]), onclick: () => { S[k] = !S[k]; saveS(); b.classList.toggle('on', S[k]); b.setAttribute('aria-checked', S[k]); fn?.(); } }); return b; };
  const imgLine = h('div'); const drawImg = () => imgLine.replaceChildren(imgOn ? li('img', 'NodeImage 图床', '已连接', () => menu('NodeImage 图床', [['grid', '查看上传历史', () => imgHistory()], ['x', '断开连接', async () => { await native('img.forget').catch(() => { }); imgOn = false; drawImg(); }]])) : li('img', 'NodeImage 图床', '未连接', () => connectImg())); drawImg(); refreshImg().then(drawImg);
  const fld = (k, ph) => h('textarea', { class: 'in', style: 'height:76px;padding:10px 14px;resize:none', placeholder: ph, value: S[k], oninput: e => { S[k] = e.target.value; saveS(); } });
  const b = h('div', { class: 'scroll' }, h('div', { class: 'narrow' }, h('div', { class: 'card f' }, line('外观', seg([['auto', '跟随系统'], ['light', '浅色'], ['dark', '深色']], S.theme, v => { S.theme = v; saveS(); theme(); })), line('正文字号', seg([[14, '小'], [16, '标准'], [18, '大'], [20, '特大']], S.fs, v => { S.fs = v; saveS(); theme(); })), line('排版', seg([[false, '标准'], [true, '紧凑']], S.dense, v => { S.dense = v; saveS(); theme(); })), (PLATFORM === 'mac' || PLATFORM === 'windows') && line('界面缩放', seg([[0.9, '90%'], [1, '100%'], [1.1, '110%'], [1.25, '125%'], [1.5, '150%']], ZOOM, v => post({ type: 'zoom', v }))), PLATFORM === 'ios' ? line('图标显示未读数', sw) : PLATFORM !== 'android' && line('新消息提醒', sw)),
    h('div', { class: 'card f' }, line('上传前压缩图片并去除位置信息', tog('compress')), line('隐藏等级不够的帖子', tog('hideLock')), line('楼层里显示用户等级', tog('lv', () => { theme(); lvPump(); })), imgLine),
    h('div', { class: 'card' }, h('div', { style: 'font-weight:600;margin-bottom:8px' }, '屏蔽关键词'), fld('words', '标题包含这些词的帖子会隐藏，用空格分隔'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '屏蔽用户'), fld('users', '用户名，用空格分隔'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '关键词提醒'), fld('watch', '每行一个；同一行用空格隔开表示要同时包含。软件打开时，有新帖标题命中就会提醒'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '关键词高亮'), fld('hl', '每行一个，标题和正文里都会标出来'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '快捷回复'), fld('quick', '每行一条')),
    h('div', { class: 'card f' }, (PLATFORM === 'mac' || PLATFORM === 'windows') && li('link', '网络设置', '加密直连（实验）', () => post({ type: 'network' })), li('globe', '打开官网版', '', () => openOfficial('/#official')), li('link', '备份设置', '复制到剪贴板', () => copy(JSON.stringify({ nodeseek: 1, settings: S }))), li('edit', '恢复设置', '', () => { const t = h('textarea', { class: 'in', style: 'height:130px;padding:12px' , placeholder: '粘贴备份内容' }); const q = sheet('恢复设置', h('div', { style: 'display:grid;gap:12px' }, t, btn('恢复', () => { try { const j = JSON.parse(t.value); const kind = v => v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v; if (j.nodeseek !== 1 || kind(j.settings) !== 'object') throw 0; for (const k of Object.keys(S)) if (k in j.settings && kind(j.settings[k]) === kind(S[k])) S[k] = j.settings[k]; saveS(); theme(); q.close(); toast('已恢复，重新打开软件后全部生效'); } catch { toast('备份内容不正确'); } }, 'big'))); }), REPO && li('refresh', '检查更新', 'v' + window.__nsx.v, async () => {
        const url = 'https://github.com/' + REPO + '/releases/latest', num3 = v => String(v).replace(/^v/, '').split('.').reduce((x, n) => x * 1000 + num(n), 0);
        try { const j = await (await fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { signal: AbortSignal.timeout(10000) })).json(); if (!j.tag_name) throw 0; if (num3(j.tag_name) > num3(window.__nsx.v)) { if (await ask('发现新版本 ' + j.tag_name, '前往下载页更新，设置和登录状态会保留。', '前往下载')) post({ type: 'open', url }); } else toast('已是最新版本'); } catch { post({ type: 'open', url }); }
      }), me && li('user', '账号设置与退出登录', '官网', () => openOfficial('/setting'))),
    h('p', { class: 'foot' }, 'NodeSeek 客户端 ' + window.__nsx.v + ' · 非官方', h('br'), '所有数据直接来自 nodeseek.com，不经过第三方服务器')));
  return makeView({ title: '设置', path: location.pathname, head: head('软件设置'), body: b });
}

/* ───────── 启动 ───────── */
function boot() {
  post({ type: 'full', v: true });
  useCSS(document, 'html{background:#f3f5f2!important;overflow:hidden!important}html>body{display:none!important}'); useCSS(root, CSS);
  side = h('nav', { class: 'side', 'aria-label': '主导航' }); tabs = h('nav', { class: 'tabs', 'aria-label': '主导航' }); paneA = h('main', { class: 'pane A' }); paneB = h('section', { class: 'pane B' });
  app = h('div', { class: 'app ' + PLATFORM }, side, paneA, paneB, tabs, h('div', { class: 'drag' })); root.append(app); attach(); viewportMeta(); document.addEventListener('DOMContentLoaded', viewportMeta);
  // 官网脚本仍在底层运行（会话、验证），事件不互相干扰
  for (const t of ['keydown', 'keyup', 'keypress', 'click', 'wheel', 'touchstart', 'touchmove', 'paste']) host.addEventListener(t, e => e.stopPropagation(), { passive: true });
  root.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a && !e.defaultPrevented) { e.preventDefault(); openPath(a.href); } });
  const vv = window.visualViewport; if (vv && (PLATFORM === 'ios' || PLATFORM === 'android')) { const fit = () => { host.style.height = vv.height + 'px'; host.style.top = vv.offsetTop + 'px'; host.style.bottom = 'auto'; host.style.setProperty('--sab', innerHeight - vv.height > 120 ? '0px' : ''); if (innerHeight - vv.height <= 120) host.style.removeProperty('--sab'); }; vv.addEventListener('resize', () => { fit(); const a = root.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && innerHeight - vv.height > 120) setTimeout(() => a.scrollIntoView({ block: 'center' }), 60); }); vv.addEventListener('scroll', fit); }
  root.addEventListener('keydown', keys); document.addEventListener('keydown', keys);
  const p = location.pathname + location.search + location.hash, m = location.pathname.match(/^\/categories\/([\w-]+)/); if (m) feedState.cat = m[1];
  history.replaceState({ nsx: [] }, '', location.pathname.startsWith('/post-') || location.pathname.startsWith('/space/') ? '/' : location.pathname);
  new ResizeObserver(() => requestAnimationFrame(fitRegions)).observe(app);
  navRefresh(); go(location.pathname.startsWith('/notification') ? 'msgs' : 'feed'); showB();
  if (/^\/(post-|space\/|member|search)/.test(p)) openPath(location.origin + p);
  // 启动页自带的配置：不管从哪个页面启动（首页、帖子、通知），都立刻知道登录状态
  const bootLogin = () => { if (bootCfg) try { applyCfg(parseCfg(bootCfg)); } catch { } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootLogin, { once: true }); else bootLogin();
  // 底层官网页面是隐藏的：取消它的图片下载（几十个头像），页面早点加载完，启动遮罩也能早点消失
  const dropImgs = () => { if (!document.querySelector('#nsk-body')) return; for (const im of document.body?.querySelectorAll('img') || []) { im.removeAttribute('srcset'); im.removeAttribute('src'); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dropImgs, { once: true }); else dropImgs();
  if (p.startsWith('/award')) go('award');
  // 安全验证页：直接露出官网，让用户本人完成
  const guard = () => { if (document.querySelector('#challenge-form,#challenge-running,.cf-turnstile-wrapper,script[src*="/cdn-cgi/challenge-platform/h/"]') && !document.querySelector('#nsk-body')) { post({ type: 'full', v: false }); host.remove(); useCSS(document, 'html{overflow:auto!important}html>body{display:block!important}'); post({ type: 'ready' }); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guard); else guard();
  setTimeout(poll, 4000);
  setTimeout(watchPosts, 8000); setInterval(watchPosts, 180000);
  document.addEventListener('dragover', e => e.preventDefault()); document.addEventListener('drop', e => e.preventDefault());
  // 登录后回到登录前看的帖子或主页
  // 只在从官网页面（登录页等）回来时跳，且用户一碰屏幕就取消，避免过一会儿突然被拉走
  const ret = store.get('return'); if (ret) { localStorage.removeItem('nsx:return'); let fromSite = false; try { fromSite = new URL(document.referrer).origin === location.origin; } catch { }
    if (fromSite && ret.at && Date.now() - ret.at < 9e5 && /^\/(post-|space\/)/.test(ret.p || '') && location.pathname === '/') {
      const t0 = Date.now(), stop = () => { clearInterval(t); for (const k of ['pointerdown', 'keydown', 'wheel']) root.removeEventListener(k, stop, true); };
      for (const k of ['pointerdown', 'keydown', 'wheel']) root.addEventListener(k, stop, true);
      const t = setInterval(() => { if (me) { stop(); if (!stack.length && cur === 'feed') openPath(location.origin + ret.p); } else if (Date.now() - t0 > 8000) stop(); }, 200); } }
  const rs = store.get('resume'); if (rs) { localStorage.removeItem('nsx:resume'); if (Date.now() - rs.at < 9e5 && !rs.edit) { const t0 = Date.now(), t = setInterval(() => { if (me) { clearInterval(t); refreshImg().then(() => { if (rs.reply) openPost({ id: rs.reply }); compose(rs.reply ? { reply: rs.reply, title: rs.title, prefix: rs.prefix } : {}); if (imgOn) toast('图床已连接'); }); } else if (Date.now() - t0 > 15000) clearInterval(t); }, 300); } }
}
const handled = new WeakSet();
function keys(e) {
  if (handled.has(e)) return; handled.add(e);
  const mod = e.metaKey || e.ctrlKey, inField = /^(INPUT|TEXTAREA|SELECT)$/.test((e.composedPath()[0] || {}).tagName);
  if (e.isComposing || e.keyCode === 229) return; /* 输入法候选中：Esc 只取消候选，不关闭编辑器 */
  if (e.key === 'Escape') { window.__nsx.back(); return; }
  if (mod && e.key === 'k') { e.preventDefault(); go('search'); return; } if (mod && e.key === 'n') { e.preventDefault(); compose({}); return; }
  const lb = app.querySelector('.ov.lb'); if (lb?.next && /^Arrow(Left|Right)$/.test(e.key)) return lb.next(e.key === 'ArrowLeft' ? -1 : 1);
  if (inField || mod || e.altKey || app.querySelector('.ov')) return;
  if (e.key === 'j' || e.key === 'k') { const rs = [...paneA.querySelectorAll('.row')].filter(r => r.offsetParent); const i = rs.findIndex(r => r.classList.contains('sel')), t = rs[e.key === 'j' ? i + 1 : Math.max(0, i - 1)]; if (t) { t.click(); t.scrollIntoView({ block: 'nearest' }); } }
  else if (e.key === 'r') stack.at(-1)?.reply?.(); else if (e.key === '/') { e.preventDefault(); go('search'); }
}
/* 折叠屏：系统给出的遮挡区与折痕区 */
let regions = { occ: [], div: [] };
function fitRegions() {
  if (!app) return; const W = innerWidth, H = innerHeight, os = regions.occ.filter(r => r.y < 200 && r.x + r.w > W - 60 && r.w < W / 2), x0 = Math.min(...os.map(r => r.x)), occ = os.length ? { x: x0, y: 0, w: W - x0, h: Math.max(...os.map(r => r.y + r.h)) } : null, d = regions.div.find(r => r.h > H * .6 && r.x > 300 && r.x < W - 300);
  app.classList.toggle('split', !!d); if (d) { app.style.setProperty('--sl', d.x + 'px'); app.style.setProperty('--sg', d.w + 'px'); }
  app.classList.toggle('rail', !!occ && W < 860 && parseFloat(getComputedStyle(app).paddingRight) >= 56);
  app.classList.toggle('occ', !!occ); if (occ) { if (app.classList.contains('rail')) occ.h = Math.max(occ.h, 156); app.style.setProperty('--oh', occ.h + 'px'); }
  for (const p of [paneA, paneB]) { const r = p.getBoundingClientRect(), hit = !!occ && r.width > 0 && r.right > occ.x + 4; p.classList.toggle('occ', hit); if (!hit) continue; p.style.setProperty('--ow', Math.max(0, r.right - occ.x) + 'px'); for (const s of p.querySelectorAll('.scroll')) s.style.setProperty('--gap', Math.max(0, occ.y + occ.h - s.getBoundingClientRect().top) + 'px'); }
}
window.__nsx.regions = r => { regions = r; requestAnimationFrame(fitRegions); };
window.__nsx.open = id => openHit(num(id));
window.__nsx.compose = () => compose({}); window.__nsx.search = () => go('search'); window.__nsx.settings = () => push(SettingsView()); window.__nsx.refresh = () => (roots[cur]?.refresh || (() => { }))();
if (document.documentElement) boot(); else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); boot(); } }).observe(document, { childList: true });
})();
