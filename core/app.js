(function () {
'use strict';
if (window.top !== window || window.__nsx || !/^((www\.)?(nodeseek|nodeimage)\.com|([\w-]+\.)?seek\.li)$/.test(location.hostname)) return;
window.__nsx = { v: '1.2.1' };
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
  ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', chev: 'M9 5l7 7-7 7', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', ban: 'M12 21a9 9 0 100-18 9 9 0 000 18M6 6l12 12', mail: 'M3 5h18v14H3zM3 7l9 6 9-6', award: 'M12 14a6 6 0 100-12 6 6 0 000 12M8 13l-2 9 6-3 6 3-2-9', bold: 'M7 4h6a4 4 0 010 8H7zM7 12h7a4 4 0 010 8H7z', globe: 'M12 21a9 9 0 100-18 9 9 0 000 18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', hash: 'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18',
  arrowUp: 'M12 19V5M5 12l7-7 7 7', arrowDown: 'M12 5v14M5 12l7 7 7-7', copy: 'M9 9h10v10H9zM5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1'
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
const avatar = (uid, cls = '') => {
  const base = '/avatar/' + uid + '.png';
  return h('img', {
    class: 'av ' + cls,
    src: base,
    'data-av-src': base,
    loading: 'lazy',
    alt: '',
    onload() { this.style.visibility = ''; delete this.dataset.avFail; },
    onerror() { this.dataset.avFail = '1'; this.style.visibility = 'hidden'; }
  });
};
function reloadFailedAvatars() {
  if (!root || Date.now() < cfPausedUntil) return;
  const stamp = Date.now();
  for (const img of root.querySelectorAll('img.av')) {
    const failed = img.dataset.avFail === '1' || img.style.visibility === 'hidden' || (img.complete && img.naturalWidth === 0);
    if (!failed) continue;
    const base = img.dataset.avSrc || (img.getAttribute('src') || '').split('?')[0];
    if (!base) continue;
    delete img.dataset.avFail;
    img.style.visibility = '';
    img.src = base + '?_r=' + stamp;
  }
}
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
const S = Object.assign({ theme: 'auto', fs: 16, sort: 'replyTime', words: '', users: '', notify: true, pins: false, hidePins: false, autoSign: false, autoSignMode: 'random', hl: '', watch: '', quick: '', hideLock: false, compress: true, notes: {} }, store.get('settings', {}));
const saveS = () => store.set('settings', S);
const reads = new Map(store.get('reads', []));          // 帖子 → 看过时的回复数
const places = new Map(store.get('places', []));        // 帖子 → 读到的楼层
const replied = new Map(store.get('replied', []));     // 回过的帖子
let history_ = store.get('history', []);
function remember(map, key, id, v, cap = 1500) { map.delete(id); map.set(id, v); while (map.size > cap) map.delete(map.keys().next().value); store.set(key, [...map]); }

/* ───────── 大容量两级 SWR 缓存（内存 + IndexedDB）+ 后台礼貌预热队列 ───────── */
const FEED_TTL = 86400000, FEED_STALE = 120000, POST_TTL = 259200000, POST_STALE = 120000, SPACE_TTL = 86400000, SEARCH_TTL = 90000;
const MAX_FEED_MEM = 48, MAX_POST_MEM = 320, MAX_POST_DB = 500, MAX_SPACE_MEM = 120, MAX_SEARCH_MEM = 36;
const feedMem = new Map(), postMem = new Map(), spaceMem = new Map(), msgMem = new Map(), searchMem = new Map(), userSearchMem = new Map();
let hoverTimer = null, warmPausedUntil = 0, warmBusy = false;
const warmQueue = [], warmSeen = new Set();

/* IndexedDB 持久化（摆脱 localStorage 5MB 上限） */
const idb = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    try {
      const req = indexedDB.open('nsx_cache_v2', 1);
      req.onupgradeneeded = () => { const d = req.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); };
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    } catch (e) { rej(e); }
  }));
  return {
    async getAll() {
      try {
        const d = await open();
        return await new Promise(res => {
          const out = [], tx = d.transaction('kv', 'readonly'), st = tx.objectStore('kv'), cur = st.openCursor();
          cur.onsuccess = () => { const c = cur.result; if (c) { out.push([c.key, c.value]); c.continue(); } else res(out); };
          cur.onerror = () => res(out);
        });
      } catch { return []; }
    },
    put(k, v) {
      open().then(d => { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); }).catch(() => { });
    },
    del(k) {
      open().then(d => { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').delete(k); }).catch(() => { });
    },
    clear() {
      open().then(d => { const tx = d.transaction('kv', 'readwrite'); tx.objectStore('kv').clear(); }).catch(() => { });
    }
  };
})();

/* 启动时同步先读 localStorage 兜底，并异步把 IndexedDB 全部灌入内存 */
try {
  for (const [k, v] of store.get('cache:feeds', [])) if (v && Date.now() - v.at < FEED_TTL) feedMem.set(k, v);
} catch { }
const idbReady = idb.getAll().then(entries => {
  const now = Date.now(), postKeys = [];
  for (const [k, v] of entries) {
    if (!v || !v.at) continue;
    if (k.startsWith('f:')) {
      if (now - v.at < FEED_TTL) { const fk = k.slice(2); if (!feedMem.has(fk) || v.at > feedMem.get(fk).at) feedMem.set(fk, v); }
      else idb.del(k);
    } else if (k.startsWith('p:')) {
      if (now - v.at < POST_TTL) { const pk = k.slice(2); postMem.set(pk, v); postKeys.push([k, v.at]); }
      else idb.del(k);
    } else if (k.startsWith('s:')) {
      if (now - v.at < SPACE_TTL) spaceMem.set(k.slice(2), v);
      else idb.del(k);
    } else if (k.startsWith('m:')) {
      if (now - v.at < FEED_TTL) msgMem.set(k.slice(2), v);
      else idb.del(k);
    }
  }
  if (postKeys.length > MAX_POST_DB) {
    postKeys.sort((a, b) => a[1] - b[1]);
    for (const [k] of postKeys.slice(0, postKeys.length - MAX_POST_DB)) { idb.del(k); postMem.delete(k.slice(2)); }
  }
}).catch(() => { });

function getFeedCache(key) {
  const v = feedMem.get(key);
  if (!v) return null;
  if (Date.now() - v.at > FEED_TTL) { feedMem.delete(key); idb.del('f:' + key); return null; }
  return v;
}
function setFeedCache(key, data) {
  const v = { ...data, at: Date.now() };
  feedMem.delete(key); feedMem.set(key, v);
  while (feedMem.size > MAX_FEED_MEM) { const old = feedMem.keys().next().value; feedMem.delete(old); idb.del('f:' + old); }
  idb.put('f:' + key, v);
  // 同时把最近 8 个版块首屏镜像到 localStorage，保证冷启动 0ms 同步可读（不等 IndexedDB）
  store.set('cache:feeds', [...feedMem.entries()].slice(-8));
}
function serializePost(r) {
  return {
    title: r.title, cat: r.cat, catKey: r.catKey, views: r.views, pages: r.pages, replies: r.replies || 0,
    op: r.op, collected: r.collected, collectN: r.collectN, locked: r.locked, rank: r.rank,
    floors: r.floors.map(f => ({
      cid: f.cid, floor: f.floor, uid: f.uid, name: f.name, time: f.time, edited: f.edited,
      tags: f.tags, hot: f.hot, pin: f.pin, m: f.m, blocked: f.blocked,
      bodyHtml: f.body ? f.body.innerHTML : (f.bodyHtml || '')
    }))
  };
}
function hydratePost(s) {
  return {
    ...s,
    floors: s.floors.map(f => {
      let body = null;
      if (f.bodyHtml) {
        const tmp = document.createElement('div');
        tmp.innerHTML = f.bodyHtml;
        body = tmp;
      }
      return { ...f, body };
    })
  };
}
function getPostCache(id, pg) {
  const key = id + ':' + pg, v = postMem.get(key);
  if (!v) return null;
  if (Date.now() - v.at > POST_TTL) { postMem.delete(key); idb.del('p:' + key); return null; }
  return v;
}
function setPostCache(id, pg, parsed) {
  const key = id + ':' + pg, v = { data: serializePost(parsed), at: Date.now() };
  postMem.delete(key); postMem.set(key, v);
  while (postMem.size > MAX_POST_MEM) postMem.delete(postMem.keys().next().value);
  idb.put('p:' + key, v);
}
function getSpaceCache(uid) {
  const v = spaceMem.get(String(uid));
  if (!v) return null;
  if (Date.now() - v.at > SPACE_TTL) { spaceMem.delete(String(uid)); return null; }
  return v;
}
function setSpaceCache(uid, detail) {
  const k = String(uid), v = { detail, at: Date.now() };
  spaceMem.delete(k); spaceMem.set(k, v);
  while (spaceMem.size > MAX_SPACE_MEM) spaceMem.delete(spaceMem.keys().next().value);
  idb.put('s:' + k, v);
}
function clearAllCache() {
  feedMem.clear(); postMem.clear(); spaceMem.clear(); msgMem.clear(); searchMem.clear(); userSearchMem.clear(); feedViews.clear(); warmQueue.length = 0; warmSeen.clear();
  localStorage.removeItem('nsx:cache:feeds');
  localStorage.removeItem('nsx:cache:posts');
  idb.clear();
}

/* 后台礼貌预热队列：单并发 + 间隔限流，遇 429/403 自动退避，绝不触发风控 */
function enqueueWarm(key, fn, high = false) {
  if (Date.now() < warmPausedUntil || warmSeen.has(key)) return;
  warmSeen.add(key);
  if (high) warmQueue.unshift({ key, fn }); else warmQueue.push({ key, fn });
  while (warmQueue.length > 60) { const drop = warmQueue.pop(); warmSeen.delete(drop.key); }
  pumpWarm();
}
async function pumpWarm() {
  if (warmBusy || !warmQueue.length) return;
  if (Date.now() < warmPausedUntil) return;
  if (document.hidden && PLATFORM !== 'windows' && PLATFORM !== 'mac') return;
  warmBusy = true;
  const job = warmQueue.shift();
  try {
    await job.fn();
  } catch (e) {
    if (e?.challenge || /429|频繁/.test(e?.message || '')) {
      warmPausedUntil = Date.now() + 300000; // 遇限流静默暂停 5 分钟
      warmQueue.length = 0;
    }
  } finally {
    warmSeen.delete(job.key);
    warmBusy = false;
    if (warmQueue.length && Date.now() >= warmPausedUntil) setTimeout(pumpWarm, 2500);
  }
}
function prefetchPost(id, pg = 1, high = false) {
  const cached = getPostCache(id, pg);
  if (cached && Date.now() - cached.at < POST_STALE) return;
  enqueueWarm('p:' + id + ':' + pg, async () => {
    const c2 = getPostCache(id, pg);
    if (c2 && Date.now() - c2.at < POST_STALE) return;
    setPostCache(id, pg, parsePost(await page('/post-' + id + '-' + pg)));
  }, high);
}
function prefetchFeed(cat) {
  const fk = cat + ':' + S.sort, cached = getFeedCache(fk);
  if (cached && Date.now() - cached.at < FEED_STALE) return;
  const path = (cat ? '/categories/' + cat : '/') + '?sortBy=' + S.sort;
  enqueueWarm('f:' + fk, async () => {
    const c2 = getFeedCache(fk);
    if (c2 && Date.now() - c2.at < FEED_STALE) return;
    setFeedCache(fk, parseFeed(await page(path)));
  });
}
function warmBoards() {
  const priority = ['', 'daily', 'tech', 'info', 'review', 'trade', 'carpool', 'promotion'];
  for (const c of priority) prefetchFeed(c);
  enqueueWarm('award:1', async () => {
    if (getFeedCache('award:1')) return;
    setFeedCache('award:1', parseFeed(await page('/award')));
  });
}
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
    b.addEventListener('click', () => { if (!moved) location.assign('https://www.nodeseek.com/'); });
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
const cfVerifyMode = location.hash === '#cf-verify';
const official = !APP_ROUTE.test(location.pathname) || /official/.test(location.hash) || cfVerifyMode;
const host = document.createElement('nsx-app');
const root = host.attachShadow({ mode: 'open' });
function sheetOf(css) { const s = new CSSStyleSheet(); s.replaceSync(css); return s; }
function useCSS(target, css) { try { target.adoptedStyleSheets = [...target.adoptedStyleSheets, sheetOf(css)]; } catch { const s = document.createElement('style'); s.textContent = css; (target.head || target).append(s); } }
const dark = matchMedia('(prefers-color-scheme: dark)');
function theme() {
  const d = S.theme === 'dark' || (S.theme === 'auto' && dark.matches);
  host.toggleAttribute('dark', d); host.style.setProperty('--fs', S.fs + 'px'); post({ type: 'theme', dark: d });
}
dark.addEventListener('change', theme);
function viewportMeta() {
  let m = document.querySelector('meta[name=viewport]');
  if (!m && document.head) { m = document.createElement('meta'); m.name = 'viewport'; document.head.append(m); }
  if (m) m.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
}
function attach() { document.documentElement.append(host); theme(); requestAnimationFrame(() => requestAnimationFrame(() => post({ type: 'ready' }))); }

/* 官网页面（登录、设置、抽奖、星辰等）：只加一个返回按钮；若是自动验证页且已通过则自动回到原页面 */
function officialMode() {
  if (cfVerifyMode && document.querySelector('#nsk-body')) {
    let target = '/';
    try {
      const saved = JSON.parse(sessionStorage.getItem('nsx:cf_return') || 'null');
      if (saved && Date.now() - saved.at < 300000 && typeof saved.path === 'string' && saved.path.startsWith('/')) {
        target = saved.path;
      }
    } catch { }
    const u = new URL(target, location.origin);
    if (u.origin === location.origin && u.pathname === location.pathname && u.search === location.search) {
      history.replaceState(null, '', u.pathname + u.search);
      location.reload();
    } else {
      location.replace(u.pathname + u.search);
    }
    return;
  }
  post({ type: 'full', v: false });
  useCSS(root, ':host{all:initial;position:fixed;left:14px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:2147483000}button{font:600 14px -apple-system,"PingFang SC","Microsoft YaHei UI",sans-serif;background:#1d8f50;color:#fff;border:0;border-radius:22px;height:44px;padding:0 18px;box-shadow:0 6px 24px #0004;cursor:pointer}');
  root.append(h('button', { onclick: () => { if (location.pathname === '/' && !location.search) { history.replaceState(null, '', '/'); location.reload(); } else location.assign('/'); } }, '← 返回 App'));
  if (location.pathname !== '/connect') attach(); else post({ type: 'ready' });
}
if (official) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', officialMode); else officialMode(); return; }
const openMail = () => location.assign('https://seek.li/');
const openOfficial = p => {
  const target = p.includes('#') ? p : p + (APP_ROUTE.test(new URL(p, location.origin).pathname) ? '#official' : '');
  const u = new URL(target, location.origin);
  if (u.origin === location.origin && u.pathname === location.pathname && u.search === location.search) {
    history.replaceState(null, '', u.pathname + u.search + u.hash);
    location.reload();
  } else {
    location.assign(u.href);
  }
};

/* ───────── 网络 ───────── */
class Err extends Error { constructor(m, o) { super(m); Object.assign(this, o); } }
let me = null, cats = [
  ['daily', '日常'], ['tech', '技术'], ['info', '情报'], ['review', '测评'], ['trade', '交易'], ['carpool', '拼车'], ['promotion', '推广'], ['life', '生活'], ['dev', 'Dev'], ['photo-share', '贴图'], ['expose', '曝光'], ['sandbox', '沙盒']
].map(([key, cn_text]) => ({ key, cn_text }));
let unread = { all: 0, atMe: 0, reply: 0, message: 0 }, unreadInit = false, cfPausedUntil = 0, lastPollAt = 0, lastOkAt = Date.now();
function cfLog(event, extra = {}) {
  post({ type: 'cflog', event, hidden: document.hidden, sinceOkSec: Math.round((Date.now() - lastOkAt) / 1000), ...extra });
}
function tripCfPause(event = 'challenge', extra = {}) {
  cfPausedUntil = Date.now() + 300000;
  warmPausedUntil = Math.max(warmPausedUntil, cfPausedUntil);
  warmQueue.length = 0;
  cfLog(event, extra);
}
async function raw(path, o = {}) {
  let r;
  const sig = o.signal ? (AbortSignal.any ? AbortSignal.any([AbortSignal.timeout(25000), o.signal]) : o.signal) : AbortSignal.timeout(25000);
  try { r = await fetch(path, { credentials: 'same-origin', cache: 'no-store', ...o, signal: sig }); }
  catch (e) {
    if (o.signal?.aborted) throw new Err('', { aborted: true });
    throw new Err(navigator.onLine === false ? '当前没有网络连接' : '连接失败，请检查网络后重试', { net: true });
  }
  const mit = r.headers.get('cf-mitigated') || '';
  if (mit === 'challenge') { tripCfPause('challenge', { path, status: r.status, mitigated: mit }); throw new Err('需要先完成安全验证', { challenge: true }); }
  if (r.ok) {
    if (cfPausedUntil) { cfPausedUntil = 0; cfLog('recovered', { path, status: r.status }); setTimeout(reloadFailedAvatars, 150); }
    lastOkAt = Date.now();
  }
  return r;
}
async function page(path, o) {
  const r = await raw(path, o), d = new DOMParser().parseFromString(await r.text(), 'text/html');
  let cfg = null;
  try { const s = txt(d.querySelector('script#temp-script')); if (s) cfg = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)))); } catch { }
  if (cfg && 'user' in cfg) setMe(cfg.user);
  if (cfg?.allCategory?.length) cats = cfg.allCategory.filter(c => !c.adminOnly);
  if (!d.querySelector('#nsk-body')) {
    if (r.status === 403 || r.status === 503) { tripCfPause('page_challenge', { path, status: r.status }); throw new Err('需要先完成安全验证', { challenge: true }); }
    if (r.status === 429) { tripCfPause('rate_429', { path, status: r.status }); throw new Err('访问太频繁，请稍等一会儿再试'); }
    throw new Err(r.ok ? '页面内容无法识别' : '页面打开失败（' + r.status + '）');
  }
  return { d, cfg, status: r.status };
}
async function api(path, body, o = {}) {
  const r = await raw(path, { ...(body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json', ...(path.startsWith('/api/content/') ? { 'csrf-token': [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('') } : {}) }, body: JSON.stringify(body) }), ...o });
  let j; try { j = await r.json(); } catch { if (r.status === 403) tripCfPause('api_403', { path, status: r.status }); throw new Err('服务器没有返回数据（' + r.status + '）', { challenge: r.status === 403 }); }
  if (!r.ok || j.success === false) throw new Err(j.message === 'USER NOT FOUND' ? (me ? '没有找到这位用户' : '请先登录') : j.message || '请求失败（' + r.status + '）', { login: r.status === 401 });
  return j;
}
let meProgress = null, meAttendance = null, meSyncAt = 0, meProgAt = 0, meSyncSeq = 0, meSyncPending = null, meSyncHasProg = false, meAttTried = false;
const fmtProgress = p => p ? '今日　发帖奖励 ' + num(p.postBonusCount) + '/' + num(p.maxPostBonusCount) + '　回复奖励 ' + num(p.commentBonusCount) + '/' + num(p.maxCommentBonusCount) + '　免费鸡腿 ' + num(p.freeLikeUsed) + '/' + num(p.maxFreeLike) : '';
function mergeMeDetail(u) {
  if (!me || !u || (u.member_id != null && num(u.member_id) !== me.id)) return false;
  const next = {
    ...me,
    name: u.member_name || me.name,
    coin: u.coin != null ? num(u.coin) : me.coin,
    stardust: u.stardust != null ? num(u.stardust) : me.stardust,
    rank: u.rank != null ? num(u.rank) : me.rank,
    posts: u.nPost != null ? num(u.nPost) : me.posts,
    comments: u.nComment != null ? num(u.nComment) : me.comments,
    favs: u.collectionCount != null ? num(u.collectionCount) : me.favs
  };
  const changed = next.name !== me.name || next.coin !== me.coin || next.stardust !== me.stardust || next.rank !== me.rank || next.posts !== me.posts || next.comments !== me.comments || next.favs !== me.favs;
  me = next;
  const sc = getSpaceCache(me.id);
  if (sc?.detail) setSpaceCache(me.id, { ...sc.detail, ...u, readme: u.readme ?? sc.detail.readme, followed: u.followed ?? sc.detail.followed });
  return changed;
}
async function syncMe({ force = false, withProgress = false } = {}) {
  if (!me) return;
  const now = Date.now();
  const needInfo = force || now - meSyncAt > 8000;
  const needProg = withProgress && (force || !meProgress || now - meProgAt > 8000);
  if (!needInfo && !needProg) { roots.me?.syncUI?.(); return; }
  if (meSyncPending && !force && (!needProg || meSyncHasProg)) return meSyncPending;
  const uid = me.id, seq = ++meSyncSeq;
  meSyncHasProg = !!needProg;
  const p = (async () => {
    const [infoRes, progRes, attRes] = await Promise.all([
      needInfo ? api('/api/account/getInfo/' + uid).catch(() => null) : null,
      needProg ? api('/api/progress/today').catch(() => null) : null,
      needProg ? api('/api/attendance/board?page=1').catch(() => null) : null
    ]);
    if (!me || me.id !== uid || seq !== meSyncSeq) return;
    const t = Date.now();
    if (infoRes?.detail) { mergeMeDetail(infoRes.detail); meSyncAt = t; }
    if (progRes) { meProgress = progRes; meProgAt = t; }
    if (attRes) { meAttendance = attRes; meProgAt = t; }
    if (needProg) meAttTried = true;
    roots.me?.syncUI?.();
  })();
  meSyncPending = p;
  try { await p; } finally { if (meSyncPending === p) { meSyncPending = null; meSyncHasProg = false; } }
}
function setMe(u) {
  const prev = me, was = prev?.id, n = u && num(u.member_id) ? { id: num(u.member_id), name: u.member_name, coin: num(u.coin), stardust: num(u.stardust), rank: num(u.rank), posts: num(u.nPost), comments: num(u.nComment), favs: num(u.collectionCount) } : null;
  me = n; if (u?.unViewedCount) setUnread(u.unViewedCount);
  if (n && was !== n.id) { meProgress = null; meAttendance = null; meSyncAt = 0; meProgAt = 0; meAttTried = false; refreshImg(); setTimeout(autoAttend, 1800); }
  if (was !== n?.id) {
    if (!n) { meProgress = null; meAttendance = null; meSyncAt = 0; meProgAt = 0; meAttTried = false; }
    navRefresh(); if (roots.me) { roots.me = null; if (cur === 'me') go('me'); }
  } else if (n && prev && (n.coin !== prev.coin || n.stardust !== prev.stardust || n.posts !== prev.posts || n.comments !== prev.comments || n.favs !== prev.favs || n.rank !== prev.rank || n.name !== prev.name)) {
    meSyncAt = Date.now();
    roots.me?.syncUI?.();
  }
}
const todayCN = () => new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
let autoSignBusy = false;
async function autoAttend() {
  if (!me || !S.autoSign || autoSignBusy) return;
  const today = todayCN();
  if (store.get('signDate') === today) return;
  autoSignBusy = true;
  try {
    const j = await api('/api/attendance/board?page=1');
    if (j.record) { store.set('signDate', today); return; }
    const x = await api('/api/attendance?random=' + (S.autoSignMode === 'random'), {});
    store.set('signDate', today);
    const gain = num(x.gain);
    toast('每日自动签到成功' + (gain ? '，获得 +' + gain + ' 鸡腿' : ''));
    syncMe({ force: true, withProgress: true });
  } catch { }
  finally { autoSignBusy = false; }
}
setInterval(autoAttend, 3600000);
function setUnread(c) {
  if (!c) return;
  const atMe = num(c.atMe ?? c.at_me), reply = num(c.reply ?? c.replyToMe), message = num(c.message ?? c.msg);
  const all = Math.max(num(c.all ?? c.total), atMe + reply + message);
  const n = { all, atMe, reply, message };
  const dm = n.message - unread.message, da = n.atMe - unread.atMe, dr = n.reply - unread.reply;
  const hasNew = n.all > unread.all || dm > 0 || da > 0 || dr > 0;
  if (unreadInit && hasNew && S.notify) {
    const parts = [];
    if (dm > 0) parts.push(dm + ' 条新私信');
    if (da > 0) parts.push(da + ' 条 @提醒');
    if (dr > 0) parts.push(dr + ' 条新回复');
    const body = parts.length ? '收到 ' + parts.join('、') : '你有 ' + n.all + ' 条未读消息';
    const targetKind = dm > 0 ? 'message' : da > 0 ? 'at-me' : 'reply-to-me';
    // 收到新消息时立刻预拉对应分类列表，点击系统弹窗可 0ms 看到新消息
    api('/api/notification/' + targetKind + '/list').then(j => {
      msgMem.set(targetKind, { data: j, at: Date.now() });
      idb.put('m:' + targetKind, { data: j, at: Date.now() });
      if (cur === 'msgs') roots.msgs?.refresh?.();
    }).catch(() => { });
    post({ type: 'notify', title: 'NodeSeek 新消息', body, openMsgs: targetKind, inMsgs: cur === 'msgs' });
  }
  if (unreadInit && hasNew && me) syncMe({ withProgress: cur === 'me' });
  unreadInit = true;
  unread = n; navRefresh(); roots.msgs?.updateTabs?.(); post({ type: 'unread', count: n.all });
}
async function poll(force = false) {
  if (!force && Date.now() < cfPausedUntil) return;
  if (document.hidden) {
    if (PLATFORM !== 'mac' && PLATFORM !== 'windows') return;
    if (!force && Date.now() - lastPollAt < 180000) return;
  }
  lastPollAt = Date.now();
  try {
    const j = await api('/api/notification/unread-count');
    const uc = j.unreadCount || j.unViewedCount || (j && (j.all != null || j.reply != null || j.atMe != null || j.message != null) ? j : null);
    if (uc) setUnread(uc);
  } catch { }
}
setInterval(() => poll(false), 45000);
let visTimer = null;
document.addEventListener('visibilitychange', () => {
  clearTimeout(visTimer);
  cfLog(document.hidden ? 'vis_hidden' : 'vis_visible', { path: location.pathname });
  if (document.hidden) return;
  if (Date.now() >= cfPausedUntil && Date.now() - lastPollAt > 20000) poll(false);
  visTimer = setTimeout(() => {
    if (document.hidden || Date.now() < cfPausedUntil) return;
    if (me && (cur === 'me' || Date.now() - meSyncAt > 120000)) syncMe({ withProgress: cur === 'me' });
  }, 1200);
});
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
const login = () => { store.set('return', location.pathname); location.assign('/signIn.html'); };
function need() { if (me) return true; sheet('登录后继续', h('div', {}, h('p', { class: 'hint' }, '登录会打开 NodeSeek 官方登录页，账号密码只提交给官网。'), btn('前往登录', login, 'big'))); return false; }

/* ───────── 组件 ───────── */
let toastEl;
function toast(m, act, fn, ms) { toastEl?.remove(); const t = toastEl = h('div', { class: 'toast', role: 'status' }, h('span', {}, m), act && h('button', { onclick: () => { t.remove(); fn(); } }, act)); app.append(t); setTimeout(() => t.remove(), ms || (act ? 6000 : 2600)); }
let cfRedirecting = false, cfVerifying = false;
const pendingChallengeRetries = new Set();
function startChallengeVerify(manual = false) {
  if (PLATFORM === 'windows' || PLATFORM === 'mac') {
    if (cfVerifying && !manual) return true;
    if (!manual) {
      if (document.hidden) return false;
      try {
        const last = Number(sessionStorage.getItem('nsx:cf_verify_at') || 0);
        if (Date.now() - last < 12000) return false;
      } catch { }
    }
    cfVerifying = true;
    try { sessionStorage.setItem('nsx:cf_verify_at', String(Date.now())); } catch { }
    const topPath = stack.at(-1)?.path || '';
    const curPath = (topPath && topPath.startsWith('/')) ? topPath : '/';
    if (manual) toast('已打开安全验证窗口…');
    else toast('正在后台安全验证…', '显示窗口', () => startChallengeVerify(true), 10500);
    post({ type: 'cf-verify', path: curPath, manual: Boolean(manual) });
    return true;
  }
  if (cfRedirecting) return true;
  if (!manual) {
    if (document.hidden) return false;
    try {
      const last = Number(sessionStorage.getItem('nsx:cf_verify_at') || 0);
      if (Date.now() - last < 12000) return false;
    } catch { }
  }
  cfRedirecting = true;
  try {
    sessionStorage.setItem('nsx:cf_verify_at', String(Date.now()));
    const topPath = stack.at(-1)?.path || '';
    const curPath = (topPath && topPath.startsWith('/')) ? topPath : (location.pathname + location.search);
    sessionStorage.setItem('nsx:cf_return', JSON.stringify({
      path: curPath || '/',
      tab: cur || 'feed',
      cat: feedState.cat || '',
      at: Date.now()
    }));
  } catch { }
  toast('需要安全验证，正在前往验证页…');
  setTimeout(() => openOfficial('/#cf-verify'), 80);
  return true;
}
const oops = e => { if (e.challenge) { if (!startChallengeVerify(false)) toast('需要完成安全验证', '去验证', () => startChallengeVerify(true)); return; } if (e.login) return need(); toast(e.message || '操作失败'); };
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
function errBox(e, retry) {
  const el = h('div', { class: 'err' }, h('div', {}, e.message || '出错了'), e.challenge ? btn('去完成验证', () => startChallengeVerify(true), 's') : e.login ? btn('登录', login, 's') : null, retry && btn('重试', retry, e.challenge ? 'g' : 's'), e.net && (PLATFORM === 'mac' || PLATFORM === 'windows') && btn('网络设置', () => post({ type: 'network' }), 'g'));
  if (e?.challenge) {
    if (typeof retry === 'function') pendingChallengeRetries.add({ el, retry });
    setTimeout(() => startChallengeVerify(false), 60);
  }
  return el;
}
function seg(opts, val, fn) { const el = h('div', { class: 'seg' }); const draw = () => el.replaceChildren(...opts.map(([k, t]) => h('button', { class: k === val ? 'on' : '', 'aria-pressed': String(k === val), onclick: () => { val = k; draw(); fn(k); } }, t))); draw(); return el; }
function infinite(box, load, empty = '这里还没有内容') {
  const list = h('div'), foot = h('div', { class: 'foot' }); let n = 1, busy = false, done = false, bad = false, gen = 0;
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) next(); }, { root: box, rootMargin: '700px' });
  async function next() {
    if (busy || done || bad) return; busy = true; const g = gen, p = n; foot.replaceChildren(spin());
    try { const r = await load(p); if (g !== gen) return; if (p === 1) list.replaceChildren(); list.append(...r.items); n++; done = !r.more; foot.replaceChildren(done ? (list.childElementCount ? '没有更多了' : empty) : ''); }
    catch (e) { if (g !== gen || e?.aborted) return; bad = true; if (p === 1) list.replaceChildren(); foot.replaceChildren(errBox(e, () => { bad = false; busy = false; next(); })); }
    finally { if (g === gen) { busy = false; if (!done && !bad) { io.unobserve(foot); io.observe(foot); } } }
  }
  io.observe(foot);
  return { els: [list, foot], list, reset() { gen++; n = 1; busy = done = bad = false; return next(); } };
}
function pull(box, fn) {
  if (PLATFORM === 'windows' || PLATFORM === 'mac') return;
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
const roots = {}, views = new Map(), feedViews = new Map(), feedState = { cat: '', q: '', searchOpen: false };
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
const ROOTS = { feed: FeedView, boards: BoardsView, msgs: MsgsView, me: MeView, award: AwardView };
function go(name, fresh) {
  if (cur === name && roots[name] && !isWide() && !fresh) { const s = roots[name].node.querySelector('.scroll'); if (s) { if (s.scrollTop > 40) s.scrollTo({ top: 0, behavior: 'smooth' }); else roots[name].refresh?.(); } }
  cur = name; if (fresh || !roots[name]) roots[name] = makeView(ROOTS[name]());
  const n = roots[name].node; for (const c of [...paneA.children]) if (c !== n) { const s = c.querySelector('.scroll'); if (s) c._st = s.scrollTop; c.remove(); }
  if (!n.isConnected) { paneA.append(n); const s = n.querySelector('.scroll'); if (s && n._st) s.scrollTop = n._st; }
  fitRegions(); roots[name].onshow?.(); navRefresh();
}
function openFeed(cat, forceFresh) {
  feedState.cat = cat;
  const fk = cat + ':' + S.sort;
  if (!forceFresh && feedViews.has(fk)) {
    roots.feed = feedViews.get(fk);
    go('feed', false);
    if (!feedState.q) roots.feed.revalidate?.();
  } else {
    go('feed', true);
    feedViews.set(fk, roots.feed);
    while (feedViews.size > 10) feedViews.delete(feedViews.keys().next().value);
  }
  roots.feed.syncSearch?.();
  if (!isWide() && stack.length) { stack = []; history.pushState({ nsx: [] }, '', '/'); showB(); }
}
function triggerSearch(q) {
  if (cur !== 'feed' || !roots.feed) openFeed(feedState.cat || '', false);
  roots.feed?.openSearch?.(q);
}
function navRefresh() {
  if (!side) return;
  const badge = n => n ? h('i', { class: 'bdg' }, n > 99 ? '99+' : n) : null;
  const nav = (i, t, on, fn, b) => h('button', { class: 'nav' + (on ? ' on' : ''), title: t, 'aria-label': t, onclick: fn }, ico(i, 19), h('span', {}, t), b);
  const f = k => cur === 'feed' && feedState.cat === k;
  side.replaceChildren(h('div', { class: 'brand' }, h('div', { class: 'logo' }, ico('bolt', 16, true)), h('span', {}, 'NodeSeek')),
    h('button', { class: 'btn', style: 'margin:0 0 12px;padding:0;flex:none', onclick: () => compose({}), title: '发帖' }, ico('plus', 18), h('span', { class: 'cap', style: 'padding:0;color:inherit;font-size:14.500px' }, '发帖')),
    nav('home', '全部', f(''), () => openFeed('')), nav('award', '推荐阅读', cur === 'award', () => go('award')),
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
  if (u.pathname === '/search') { openFeed('', false); triggerSearch(u.searchParams.get('q') || ''); return; }
  if (u.pathname === '/') return openFeed('');
  openOfficial(u.pathname + u.search + u.hash);
}
async function openMember(name) { if (!name) return; try { const j = await api('/api/account/find/' + encodeURIComponent(name)); const m = (j.memberList || []).find(x => x.member_name.toLowerCase() === name.toLowerCase()); if (m) push(SpaceView(m.member_id)); else toast('没有找到 @' + name); } catch (e) { oops(e); } }
function openPost(o, fromList) {
  const top = stack.at(-1);
  if (top && top.postId === o.id && top.revealFloor && (o.force || o.floor != null)) {
    top.revealFloor(o.floor, !!o.force);
    return;
  }
  push(PostView(o), fromList);
}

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
const note = n => S.notes[n] ? h('span', { class: 'tag note' }, S.notes[n]) : null;
const lines = t => t.split(/\n+/).map(x => x.trim()).filter(Boolean);
function hlRe() {
  const extra = feedState.q && !feedState.q.startsWith('@') ? [feedState.q] : [];
  const ws = [...new Set([...lines(S.hl), ...lines(S.watch).flatMap(x => x.split(/\s+/)), ...extra])].sort((a, b) => b.length - a.length);
  return ws.length ? new RegExp('(' + ws.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig') : null;
}
function hl(t) { const re = hlRe(); return re ? t.split(re).map((x, i) => i % 2 ? h('mark', {}, x) : x) : t; }
function hlBody(root) { const re = hlRe(); if (!re) return root; const w = document.createTreeWalker(root, 4), ns = []; let n; while ((n = w.nextNode())) if (!n.parentElement.closest('button')) ns.push(n); for (const t of ns) { const p = t.data.split(re); if (p.length > 1) t.replaceWith(...p.map((x, i) => i % 2 ? h('mark', {}, x) : x)); } return root; }
/* 关键词提醒：软件打开时每 3 分钟看一次新帖第一页 */
let hits = store.get('hits', []);
const hitNew = () => hits.filter(x => !x.seen).length;
async function watchPosts() {
  const rules = lines(S.watch).map(x => x.toLowerCase().split(/\s+/)); if (!rules.length) return;
  if (Date.now() < cfPausedUntil) return;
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
const hiddenBy = p => { if (S.hidePins && p.pinned) return true; if (S.hideLock && me && num(p.lock) > level(me.coin)) return true; const us = S.users.split(/[\s,，]+/).filter(Boolean), ws = S.words.split(/[\s,，]+/).filter(Boolean); return us.includes(p.author) || ws.some(w => p.title.toLowerCase().includes(w.toLowerCase())); };
let ctxEl = null;
function closeCtx() { if (ctxEl) { ctxEl.remove(); ctxEl = null; } }
function showPostMenu(e, p, el) {
  closeCtx();
  const postUrl = location.origin + '/post-' + p.id + '-1';
  const isRead = reads.has(p.id);
  const copyContent = async () => {
    try {
      let cached = getPostCache(p.id, 1);
      let data = cached ? hydratePost(cached.data) : null;
      if (!data) {
        toast('正在获取帖子正文…');
        const r = parsePost(await page('/post-' + p.id + '-1'));
        setPostCache(p.id, 1, r);
        data = r;
      }
      const f0 = data.floors.find(x => x.floor === 0) || data.floors[0];
      const text = (f0?.m?.markdown || txt(f0?.body) || '').trim();
      if (!text) return toast('未获取到正文内容');
      copy(p.title + '\n\n' + text);
    } catch (err) { oops(err); }
  };
  const toggleRead = () => {
    if (reads.has(p.id)) {
      reads.delete(p.id); store.set('reads', [...reads]);
      el.classList.remove('read');
      toast('已标为未读');
    } else {
      remember(reads, 'reads', p.id, p.replies || 0);
      el.classList.add('read');
      el.querySelector('.rcnt')?.classList.remove('has-new');
      el.querySelector('.new')?.remove();
      toast('已标为已读');
    }
  };
  const items = [
    ['link', '复制帖子链接', () => copy(postUrl)],
    ['copy', '复制标题和链接', () => copy(p.title + '\n' + postUrl)],
    ['edit', '复制帖子正文', copyContent],
    null,
    ['arrowDown', '跳到最新回复', () => { const lp = Math.max(1, Math.ceil((p.replies || 1) / 10)); openPost({ id: p.id, page: lp, floor: p.replies || null, title: p.title }, true); }],
    ['ext', '在系统浏览器打开', () => post({ type: 'open', url: postUrl })],
    ['eye', isRead ? '标为未读' : '标为已读', toggleRead]
  ];
  if (p.author) {
    items.push(null, ['ban', '屏蔽作者「' + p.author + '」', () => {
      if (!S.users.split(/[\s,，]+/).includes(p.author)) { S.users = (S.users + ' ' + p.author).trim(); saveS(); }
      el.remove();
      toast('已屏蔽作者 ' + p.author);
    }, 'danger']);
  }
  const m = h('div', { class: 'ctx-menu', role: 'menu' }, items.map(it => it === null
    ? h('div', { class: 'ctx-sep' })
    : h('button', { class: 'ctx-item' + (it[3] ? ' ' + it[3] : ''), role: 'menuitem', onclick: () => { closeCtx(); it[2](); } }, ico(it[0], 16), it[1])
  ));
  const mask = h('div', { class: 'ctx-mask', onclick: closeCtx, oncontextmenu: ev => { ev.preventDefault(); closeCtx(); } }, m);
  app.append(mask);
  ctxEl = mask;
  const r = m.getBoundingClientRect();
  const x = Math.max(8, Math.min(e.clientX, innerWidth - r.width - 10));
  const y = Math.max(8, Math.min(e.clientY, innerHeight - r.height - 10));
  m.style.left = x + 'px'; m.style.top = y + 'px';
}
function onPostReplied(postId, exactCount) {
  remember(replied, 'replied', postId, 1);
  const rows = new Set([...app.querySelectorAll('.row[data-id="' + postId + '"]')]);
  for (const fv of feedViews.values()) for (const r of fv.node.querySelectorAll('.row[data-id="' + postId + '"]')) rows.add(r);
  let prev = reads.get(postId) || 0;
  for (const r of rows) { const rc = r.querySelector('.rcnt'); if (rc) prev = Math.max(prev, num(rc.childNodes[1]?.textContent ?? rc.textContent)); }
  for (const v of feedMem.values()) {
    for (const item of (v.list || [])) if (item.id === postId) prev = Math.max(prev, item.replies || 0);
  }
  const nextCount = exactCount != null ? Math.max(exactCount, prev) : prev + 1;
  remember(reads, 'reads', postId, nextCount);
  for (const r of rows) {
    r.classList.add('read');
    const t = r.querySelector('.t');
    if (t && ![...t.querySelectorAll('.tag')].some(x => x.textContent === '已回')) t.append(h('span', { class: 'tag' }, '已回'));
    const rc = r.querySelector('.rcnt');
    if (rc) {
      rc.className = 'rcnt';
      rc.title = nextCount + ' 条回复';
      rc.replaceChildren(ico('chat', 12), String(nextCount));
      rc.classList.remove('bump'); void rc.offsetWidth; rc.classList.add('bump');
    }
  }
  for (const [fk, v] of feedMem.entries()) {
    let changed = false;
    for (const item of (v.list || [])) if (item.id === postId && (item.replies || 0) < nextCount) { item.replies = nextCount; changed = true; }
    if (changed) idb.put('f:' + fk, v);
  }
}
function markRead(postId, count) {
  const prev = reads.get(postId) || 0;
  const next = Math.max(prev, count || 0);
  if (!reads.has(postId) || next > prev) remember(reads, 'reads', postId, next);
  const rows = new Set([...app.querySelectorAll('.row[data-id="' + postId + '"]')]);
  for (const fv of feedViews.values()) for (const r of fv.node.querySelectorAll('.row[data-id="' + postId + '"]')) rows.add(r);
  for (const r of rows) {
    r.classList.add('read');
    const rc = r.querySelector('.rcnt');
    if (rc) { rc.classList.remove('has-new'); rc.querySelector('.new')?.remove(); }
  }
}
function row(p) {
  const seen = reads.get(p.id), extra = seen != null ? p.replies - seen : 0;
  const el = h('button', {
    class: 'row' + (seen != null ? ' read' : ''),
    oncontextmenu: e => { e.preventDefault(); e.stopPropagation(); showPostMenu(e, p, el); },
    onclick: () => {
      app.querySelectorAll('.row.sel').forEach(x => x.classList.remove('sel'));
      el.classList.add('sel', 'read');
      const curReplies = el.dataset.replies !== '' ? num(el.dataset.replies) : (p.replies || 0);
      markRead(p.id, curReplies);
      openPost({ id: p.id, page: p.page, floor: p.floor, title: p.title, replies: curReplies }, true);
    }
  },
    p.uid ? avatar(p.uid) : null,
    h('div', { class: 'grow' },
      h('div', { class: 't' }, p.pinned && h('span', { class: 'tag', style: 'margin:0 6px 0 0' }, '置顶'), hl(p.title), replied.has(p.id) && h('span', { class: 'tag' }, '已回'), p.lock && h('span', { class: 'tag' }, p.lock)),
      p.excerpt && h('div', { class: 'hint', style: 'margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden' }, p.excerpt),
      h('div', { class: 'm' }, p.cat && h('span', { class: 'cat' }, p.cat), p.author && h('b', {}, p.author), p.author && note(p.author), p.views != null && h('span', {}, ico('eye', 12), short(p.views)), p.time && h('span', {}, (p.by ? p.by + ' · ' : '') + ago(p.time)), p.meta)
    ),
    p.replies != null && h('span', { class: 'rcnt' + (extra > 0 ? ' has-new' : ''), title: p.replies + ' 条回复' }, ico('chat', 12), p.replies, extra > 0 && h('i', { class: 'new', style: 'font-style:normal;margin-left:2px' }, '+' + extra))
  );
  el.dataset.id = p.id;
  el.dataset.replies = p.replies != null ? String(p.replies) : '';
  return el;
}
function feedPath(n) { const b = feedState.cat ? '/categories/' + feedState.cat : ''; return (n > 1 ? b + '/page-' + n : b || '/') + '?sortBy=' + S.sort; }
function FeedView() {
  const box = h('div', { class: 'scroll' }), inner = h('div', { class: 'feed-inner' }), cat = feedState.cat, cacheKey = cat + ':' + S.sort;
  let seen = new Set(), revalidating = false, usedCacheOnFirst = false;
  const pins = h('div');
  function drawPins(t) { if (S.hidePins || !t.length) return pins.replaceChildren(); const l = h('div', { hidden: !S.pins }, t.map(row)); pins.replaceChildren(h('button', { class: 'pin', onclick: () => { l.hidden = S.pins; S.pins = !S.pins; saveS(); } }, ico('pin', 16), '置顶与公告', h('span', { style: 'margin-left:auto' }, t.length)), l); }
  function warmTopPosts(list) {
    for (const p of (list || []).slice(0, 12)) if (p && p.id && !hiddenBy(p)) prefetchPost(p.id, 1);
  }
  function applyFirstPage(r) {
    seen = new Set((r.tops || []).map(t => t.id));
    drawPins(cat ? [] : (r.tops || []));
    navRefresh();
    const filtered = (r.list || []).filter(p => !seen.has(p.id) && seen.add(p.id) && !hiddenBy(p));
    return filtered.map(row);
  }
  // 真正的零跳动无感原地合并：已有帖子原地更新回复/时间，全新帖子静默插入并补偿滚动位置
  function silentMerge(r) {
    drawPins(cat ? [] : (r.tops || []));
    const existingById = new Map();
    for (const el of inf.list.children) if (el.dataset?.id) existingById.set(+el.dataset.id, el);
    const selectedId = inf.list.querySelector('.row.sel')?.dataset?.id;
    const topIds = new Set((r.tops || []).map(t => t.id));
    const freshList = (r.list || []).filter(p => !topIds.has(p.id) && !hiddenBy(p));
    const newNodes = [];
    for (const p of freshList) {
      const oldEl = existingById.get(p.id);
      if (oldEl) {
        // 原地静默更新回复数与时间，不重绘整行、不丢焦点与选中态
        const rcnt = oldEl.querySelector('.rcnt');
        if (rcnt && p.replies != null) {
          const prevN = num(rcnt.childNodes[1]?.textContent ?? rcnt.textContent);
          oldEl.dataset.replies = String(p.replies);
          if (stack.at(-1)?.postId === p.id) markRead(p.id, p.replies);
          const seenR = reads.get(p.id), extra = seenR != null ? p.replies - seenR : 0;
          rcnt.className = 'rcnt' + (extra > 0 ? ' has-new' : '');
          rcnt.title = p.replies + ' 条回复';
          rcnt.replaceChildren(ico('chat', 12), String(p.replies), extra > 0 ? h('i', { class: 'new', style: 'font-style:normal;margin-left:2px' }, '+' + extra) : '');
          if (p.replies > prevN) { rcnt.classList.remove('bump'); void rcnt.offsetWidth; rcnt.classList.add('bump'); }
        }
        const meta = oldEl.querySelector('.m');
        if (meta && p.time) {
          const spans = meta.querySelectorAll('span');
          const lastSpan = spans[spans.length - 1];
          if (lastSpan) lastSpan.textContent = (p.by ? p.by + ' · ' : '') + ago(p.time);
        }
      } else if (!seen.has(p.id)) {
        seen.add(p.id);
        const nr = row(p);
        nr.classList.add('fresh-in');
        if (selectedId && String(p.id) === selectedId) nr.classList.add('sel');
        newNodes.push(nr);
      }
    }
    if (newNodes.length) {
      const prevScrollTop = box.scrollTop, prevHeight = box.scrollHeight;
      inf.list.prepend(...newNodes);
      // 若用户正在下方阅读，精确补偿高度，视野 0 像素跳动
      if (prevScrollTop > 10) box.scrollTop = prevScrollTop + (box.scrollHeight - prevHeight);
    }
  }
  const inf = infinite(box, async n => {
    if (n === 1 && !usedCacheOnFirst) {
      await idbReady;
      const cached = getFeedCache(cacheKey);
      if (cached) {
        usedCacheOnFirst = true;
        const items = applyFirstPage(cached);
        if (!me || Date.now() - cached.at > FEED_STALE) setTimeout(() => revalidate(!me), 120);
        return { items, more: cached.more };
      }
    }
    const r = parseFeed(await page(feedPath(n)));
    if (n === 1) {
      setFeedCache(cacheKey, r);
      return { items: applyFirstPage(r), more: r.more };
    }
    const items = r.list.filter(p => !seen.has(p.id) && seen.add(p.id) && !hiddenBy(p));
    return { items: items.map(row), more: r.more };
  });
  async function revalidate(force = false) {
    if (revalidating) return;
    if (document.hidden && PLATFORM !== 'windows' && PLATFORM !== 'mac') return;
    const cached = getFeedCache(cacheKey);
    if (!force && cached && Date.now() - cached.at < FEED_STALE) return;
    revalidating = true;
    try {
      const r = parseFeed(await page(feedPath(1)));
      setFeedCache(cacheKey, r);
      if (inf.list.childElementCount) silentMerge(r);
      else inf.list.replaceChildren(...applyFirstPage(r));
      reloadFailedAvatars();
    } catch { }
    finally { revalidating = false; }
  }
  const refresh = (bypassCache = true) => { usedCacheOnFirst = bypassCache; return inf.reset(); };
  const normalWrap = h('div'), searchWrap = h('div', { hidden: true });
  add(normalWrap, [pins, inf.els]); add(inner, [normalWrap, searchWrap]); add(box, [inner]); pull(box, () => activeQ ? runSearch(activeQ, true) : refresh(true));
  // 每 3 分钟自动静默刷新当前版块（后台隐藏或遇盾熔断时不发请求），切回前台错峰校验
  const timer = setInterval(() => { if (!document.hidden && Date.now() >= cfPausedUntil && cur === 'feed' && roots.feed?.box === box && !activeQ) revalidate(true); }, 180000);
  let fvVis = null;
  document.addEventListener('visibilitychange', () => {
    clearTimeout(fvVis);
    if (document.hidden) return;
    fvVis = setTimeout(() => {
      if (!document.hidden && Date.now() >= cfPausedUntil && cur === 'feed' && roots.feed?.box === box && !activeQ) revalidate(false);
    }, 2000);
  });
  const name = cats.find(c => c.key === cat)?.cn_text || '首页';
  const catName = cats.find(c => c.key === cat)?.cn_text || '';
  let activeQ = '', searchCtl = null;
  async function fetchSearchPage(q, sp, bypass, signal) {
    const k = q.toLowerCase() + ':' + sp;
    if (!bypass) {
      const c = searchMem.get(k);
      if (c && Date.now() - c.at < SEARCH_TTL) return c.data;
    }
    const r = parseFeed(await page('/search?q=' + encodeURIComponent(q) + '&page=' + sp, { signal }));
    searchMem.delete(k); searchMem.set(k, { data: r, at: Date.now() });
    while (searchMem.size > MAX_SEARCH_MEM) searchMem.delete(searchMem.keys().next().value);
    return r;
  }
  function localMatches(q) {
    const ql = q.toLowerCase(), out = [], got = new Set();
    for (const [fk, v] of feedMem.entries()) {
      if (cat && !fk.startsWith(cat + ':')) continue;
      for (const p of [...(v.tops || []), ...(v.list || [])]) {
        if (!p || got.has(p.id) || hiddenBy(p)) continue;
        if (catName && p.cat && p.cat !== catName) continue;
        if ((p.title || '').toLowerCase().includes(ql) || (p.author || '').toLowerCase().includes(ql)) { got.add(p.id); out.push(p); }
      }
    }
    return out;
  }
  function clearSearch(collapse = true) {
    searchCtl?.abort(); searchCtl = null;
    feedState.q = '';
    if (collapse) feedState.searchOpen = false;
    activeQ = '';
    sInp.value = '';
    sBox.classList.toggle('open', feedState.searchOpen);
    searchWrap.hidden = true;
    searchWrap.replaceChildren();
    normalWrap.hidden = false;
  }
  function runSearch(q, bypassCache = false) {
    q = (q || '').trim();
    feedState.q = q;
    if (!q) return clearSearch(false);
    searchCtl?.abort();
    const ctl = new AbortController();
    searchCtl = ctl;
    feedState.searchOpen = true;
    sBox.classList.add('open');
    if (sInp.value !== q) sInp.value = q;
    activeQ = q;
    normalWrap.hidden = true;
    searchWrap.hidden = false;
    box.scrollTop = 0;
    store.set('searches', [q, ...store.get('searches', []).filter(x => x !== q)].slice(0, 12));
    const isUser = q.startsWith('@') && q.length > 1;
    const infoBar = h('div', { class: 'sbar-info' },
      h('span', {}, isUser ? '搜索用户 ' : '搜索 ', h('b', {}, '「' + q + '」'), ' · ', catName ? '仅「' + catName + '」版块' : '全部版块'),
      h('span', { class: 'sbar-acts' },
        cat && !isUser && h('button', { onclick: () => openFeed('') }, '搜全部版块'),
        h('button', { onclick: () => clearSearch(true) }, '退出搜索')
      )
    );
    if (isUser) {
      const uname = q.slice(1).trim(), uk = uname.toLowerCase();
      const sInf = infinite(box, async () => {
        let j;
        const uc = !bypassCache && userSearchMem.get(uk);
        if (uc && Date.now() - uc.at < SEARCH_TTL) j = uc.data;
        else {
          j = await api('/api/account/find/' + encodeURIComponent(uname), undefined, { signal: ctl.signal });
          userSearchMem.delete(uk); userSearchMem.set(uk, { data: j, at: Date.now() });
          while (userSearchMem.size > MAX_SEARCH_MEM) userSearchMem.delete(userSearchMem.keys().next().value);
        }
        return { items: (j.memberList || []).map(m => h('button', { class: 'row', onclick: () => push(SpaceView(m.member_id), true) }, avatar(m.member_id), h('div', { class: 'grow' }, h('div', { class: 't' }, m.member_name), h('div', { class: 'm' }, 'Lv ' + level(num(m.coin)), m.bio)))), more: false };
      }, '没有找到相关用户');
      searchWrap.replaceChildren(infoBar, ...sInf.els);
      return;
    }
    const local = localMatches(q);
    if (!me) {
      const tip = h('div', { class: 'err' }, local.length ? '以上为本地缓存匹配结果，登录后可搜索全站历史帖子' : '站内全量搜索需要登录', h('div', { style: 'display:flex;gap:10px' }, btn('登录', login, 's'), btn('用 Google 搜索', () => window.open('https://www.google.com/search?q=' + encodeURIComponent('site:www.nodeseek.com ' + q), '_blank', 'noopener'), 'g')));
      searchWrap.replaceChildren(infoBar, ...local.map(row), tip);
      return;
    }
    // 本地缓存匹配结果 0ms 立即展示，服务端返回后只平滑追加去重结果
    const seenS = new Set(local.map(p => p.id));
    const localWrap = local.length ? h('div', {}, ...local.map(row)) : null;
    let sp = 1, moreSrv = true;
    const collect = (r, batch) => {
      for (const p of r.list) {
        if (seenS.has(p.id) || hiddenBy(p)) continue;
        if (catName && p.cat !== catName) continue;
        seenS.add(p.id);
        batch.push(p);
      }
    };
    const sInf = infinite(box, async n => {
      const batch = [];
      const bypass = bypassCache && n === 1;
      const r1 = await fetchSearchPage(q, sp++, bypass, ctl.signal);
      moreSrv = r1.more;
      collect(r1, batch);
      // 指定版块过滤且当前命中偏少时，并发补拉后 2 页以减少串行等待
      if (catName && moreSrv && batch.length < 6) {
        const extra = await Promise.all([
          fetchSearchPage(q, sp++, bypass, ctl.signal).catch(e => { if (e?.aborted) throw e; return null; }),
          fetchSearchPage(q, sp++, bypass, ctl.signal).catch(e => { if (e?.aborted) throw e; return null; })
        ]);
        for (const rx of extra) {
          if (!rx) { moreSrv = false; break; }
          moreSrv = rx.more;
          collect(rx, batch);
          if (!moreSrv) break;
        }
      }
      return { items: batch.map(row), more: moreSrv };
    }, local.length ? '没有更多了' : (catName ? '「' + catName + '」版块下没有找到相关帖子' : '没有找到相关帖子'));
    searchWrap.replaceChildren(...[infoBar, localWrap, ...sInf.els].filter(Boolean));
  }
  const sInp = h('input', {
    class: 'sbox-in', type: 'search', placeholder: catName ? '按回车搜「' + catName + '」或 @用户…' : '按回车搜索帖子或 @用户…',
    enterkeyhint: 'search', 'aria-label': '搜索', value: feedState.q,
    oninput: () => {
      if (!sInp.value.trim() && activeQ) clearSearch(false);
    },
    onkeydown: e => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); runSearch(sInp.value, false); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); clearSearch(true); sInp.blur(); }
    }
  });
  const sBtn = h('button', {
    class: 'sbox-btn', title: '搜索（Ctrl+K，按回车执行）', 'aria-label': '搜索',
    onclick: () => {
      if (!sBox.classList.contains('open')) {
        feedState.searchOpen = true;
        sBox.classList.add('open');
        setTimeout(() => sInp.focus(), 60);
      } else if (sInp.value.trim()) {
        runSearch(sInp.value, false);
      } else {
        sInp.focus();
      }
    }
  }, ico('search', 18));
  const sClr = h('button', {
    class: 'sbox-x', title: '清除并收起搜索', 'aria-label': '关闭搜索',
    onclick: () => { clearSearch(true); sInp.blur(); }
  }, ico('x', 15));
  const sBox = h('div', { class: 'sbox' + (feedState.searchOpen || feedState.q ? ' open' : '') }, sBtn, sInp, sClr);
  function syncSearch() {
    sBox.classList.toggle('open', !!(feedState.searchOpen || feedState.q));
    if (sInp.value !== feedState.q) sInp.value = feedState.q;
    if (feedState.q && feedState.q !== activeQ) runSearch(feedState.q, false);
    else if (!feedState.q && activeQ) clearSearch(!feedState.searchOpen);
  }
  function openSearch(q) {
    feedState.searchOpen = true;
    sBox.classList.add('open');
    if (q != null && q !== '') runSearch(q, false);
    setTimeout(() => { sInp.focus(); sInp.select(); }, 60);
  }
  const chips = h('div', { class: 'chips' }, [{ key: '', cn_text: '全部' }, ...cats].map(c => h('button', { class: 'chip' + (c.key === cat ? ' on' : ''), onclick: () => openFeed(c.key) }, c.cn_text)));
  const topBtn = h('button', { class: 'float-btn', title: '回到顶部', 'aria-label': '回到顶部', onclick: () => box.scrollTo({ top: 0, behavior: 'smooth' }) }, ico('arrowUp', 18));
  box.addEventListener('scroll', () => topBtn.classList.toggle('show', box.scrollTop > 360), { passive: true });
  const body = h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column;position:relative' }, chips, h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column;position:relative' }, box, h('div', { class: 'float-ctl' }, topBtn)), h('button', { class: 'fab', 'aria-label': '发帖', onclick: () => compose({}), style: 'bottom:18px' }, ico('plus', 26)));
  return { box, refresh: () => activeQ ? runSearch(activeQ, true) : revalidate(true), revalidate, syncSearch, openSearch, head: head(name, [sBox, seg([['replyTime', '新评论'], ['postTime', '新帖子']], S.sort, v => { S.sort = v; saveS(); openFeed(cat, false); })], true), body };
}
function AwardView() {
  const box = h('div', { class: 'scroll' }), inner = h('div', { class: 'feed-inner' });
  let usedCache = false;
  const inf = infinite(box, async n => {
    if (n === 1 && !usedCache) {
      await idbReady;
      const c = getFeedCache('award:1');
      if (c) {
        usedCache = true;
        if (Date.now() - c.at > FEED_STALE) page('/award').then(res => setFeedCache('award:1', parseFeed(res))).catch(() => { });
        return { items: (c.list || []).map(row), more: c.more };
      }
    }
    const r = parseFeed(await page(n > 1 ? '/award/page-' + n : '/award'));
    if (n === 1) setFeedCache('award:1', r);
    return { items: r.list.map(row), more: r.more };
  });
  add(inner, inf.els); add(box, [inner]); pull(box, () => { usedCache = true; return inf.reset(); });
  return { head: head('推荐阅读', null, true), body: box };
}
function BoardsView() {
  const b = (i, t, fn) => h('button', { onclick: fn }, ico(i, 22), t);
  const body = h('div', { class: 'scroll' }, h('div', { class: 'boards' }, b('home', '全部', () => openFeed('')), cats.map(c => b(CATICON[c.key] || 'hash', c.cn_text, () => openFeed(c.key)))),
    h('div', { class: 'sec' }, '社区'), h('div', { class: 'boards', style: 'padding-top:0' }, b('award', '推荐阅读', () => go('award')), b('mail', '论坛邮箱', openMail), b('star', '幸运抽奖', () => openOfficial('/lucky')), b('ban', '管理记录', () => openOfficial('/ruling')), b('link', '合作商家', () => openOfficial('/providers')), b('globe', '友站链接', () => openOfficial('/friends'))));
  return { head: head('版块', ib('search', '搜索', () => triggerSearch()), true), body };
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
  return { title: pd.title || txt(d.querySelector('.post-title-link')), cat: pd.categoryWord || txt(c), catKey: pd.category, views: pd.views, pages: num(pd.postPageCount) || pager, replies: num(pd.commentsCount ?? pd.comments_count ?? pd.replies), op: pd.op?.uid ? num(pd.op.uid) : floors[0].floor === 0 ? floors[0].uid : 0, collected: !!num(pd.collected === true ? 1 : pd.collected), collectN: num(pd.collectionCount), locked: !!num(pd.locked === true ? 1 : pd.locked), rank: num(pd.rank), floors };
}
function PostView({ id, page: pg = 1, floor, title, replies: expectedReplies = 0, force = false }) {
  const box = h('div', { class: 'scroll' }), wrap = h('div', { class: 'thread' }), hd = h('div', { class: 'thead' }, h('h2', {}, title || '')), hotBox = h('div'), list = h('div'), foot = h('div', { class: 'foot' });
  const initPage = floor ? Math.max(1, Math.ceil(floor / 10)) : Math.max(1, pg || 1);
  let hi = 0, curPage = 1, info = null, busy = false, bad = false, onlyOp = false, seen = new Set(), seenHot = new Set(), gen = 0, ensuring = null;
  const pgBtn = h('button', { class: 'ib', title: '当前页码 · 点击跳转楼层或页码', onclick: () => jump() }, ico('hash')), favBtn = ib('star', '收藏', fav), say = h('button', { class: 'say', onclick: () => reply() }, '写回复…');
  add(wrap, [hd, hotBox, list, foot]); add(box, [wrap]);
  const visible = f => !(f.blocked || S.users.split(/[\s,，]+/).includes(f.name)) && (!onlyOp || f.uid === info.op);
  function insertSorted(el, fl) {
    const last = list.lastElementChild;
    if (!last || !last.dataset?.floor || +last.dataset.floor <= fl) { list.append(el); return; }
    for (const c of list.children) {
      if (c.dataset?.floor && +c.dataset.floor > fl) { list.insertBefore(el, c); return; }
    }
    list.append(el);
  }
  function addFloors(r, pageNum, animateNew = false, animateIn = true, replaceExisting = false) {
    let idx = 0;
    const pageLo = (pageNum - 1) * 10 + 1, pageHi = pageNum * 10;
    for (const f of r.floors) {
      if (f.floor === 0) {
        if (seen.has(f.cid) && !replaceExisting) continue;
        seen.add(f.cid);
        const el = floorEl(f); el.hidden = !visible(f);
        const old = wrap.querySelector('[data-floor="0"]');
        if (old) old.replaceWith(el); else hd.after(el);
        continue;
      }
      // 第 1 页里附带的跨页热评/置顶放入热门区，不占用真实楼层的 seen，确保主评论流从上到下不断层
      const isOutOfPageHot = pageNum === 1 && (f.hot || f.pin) && (f.floor > pageHi || f.floor < pageLo);
      if (isOutOfPageHot) {
        if (seenHot.has(f.cid)) continue;
        seenHot.add(f.cid);
        if (!hotBox.childElementCount) hotBox.append(h('div', { class: 'sec' }, '热门回复'));
        const el = floorEl(f); el.hidden = !visible(f);
        hotBox.append(el);
        continue;
      }
      if (seen.has(f.cid)) {
        if (replaceExisting) {
          const old = list.querySelector('[data-floor="' + f.floor + '"]');
          if (old) { const el = floorEl(f); el.hidden = !visible(f); old.replaceWith(el); }
        }
        continue;
      }
      seen.add(f.cid);
      const el = floorEl(f);
      el.hidden = !visible(f);
      if (animateNew) el.classList.add('fl-new');
      else if (animateIn && idx < 10) { el.classList.add('fl-in'); el.style.animationDelay = (idx * 24) + 'ms'; }
      idx++;
      insertSorted(el, f.floor);
    }
    if (hotBox.childElementCount && !list.querySelector(':scope > .sec')) list.prepend(h('div', { class: 'sec' }, '全部回复'));
  }
  function updateCurPage() {
    if (!info) return;
    const top = box.getBoundingClientRect().top;
    let p = 1;
    if (box.scrollTop > hd.offsetHeight + 40) {
      for (const el of list.children) {
        if (!el.dataset?.floor || el.hidden) continue;
        if (el.getBoundingClientRect().bottom > top + 48) {
          const fl = +el.dataset.floor;
          p = fl > 0 ? Math.max(1, Math.min(info.pages, Math.ceil(fl / 10))) : 1;
          break;
        }
      }
    }
    if (p !== curPage) {
      curPage = p;
      pgBtn.replaceChildren(h('span', { style: 'font-size:13px' }, curPage + '/' + info.pages));
    }
  }
  function drawHead() {
    hd.replaceChildren(h('h2', {}, info.title), h('div', { class: 'm' }, info.cat && h('button', { class: 'cat', onclick: () => info.catKey && openFeed(info.catKey) }, info.cat), info.views && h('span', {}, short(num(info.views)) + ' 浏览'), h('span', {}, '共 ' + info.pages + ' 页'), info.rank ? h('span', { class: 'tag' }, 'Lv' + info.rank + ' 可见') : null, info.locked && h('span', { class: 'tag hot' }, '已锁定')));
    favBtn.classList.toggle('on', info.collected); favBtn.replaceChildren(ico('star', 20, info.collected));
    curPage = Math.max(1, Math.min(info.pages, curPage));
    pgBtn.replaceChildren(h('span', { style: 'font-size:13px' }, curPage + '/' + info.pages));
    say.textContent = info.locked ? '帖子已锁定' : '写回复…'; say.disabled = info.locked;
    jumpBtn.classList.add('show'); botBtn.classList.add('show');
    foot.replaceChildren(hi < info.pages ? '' : '— 已经到底了 —');
  }
  async function fetchOnePage(n, forceNet = false) {
    let cached = !forceNet && getPostCache(id, n);
    if (!cached && !forceNet) { await idbReady; cached = getPostCache(id, n); }
    if (cached) return { r: hydratePost(cached.data), fromCache: true, cachedAt: cached.at };
    const r = parsePost(await page('/post-' + id + '-' + n));
    setPostCache(id, n, r);
    return { r, fromCache: false, cachedAt: Date.now() };
  }
  function applyPageResult(n, r, fromCache, cachedAt, g, { animateNew = false, replaceExisting = false, targetFloor = null } = {}) {
    info = { ...r, op: r.op || info?.op };
    if (n > hi) hi = n;
    hTitle.textContent = r.title;
    addFloors(r, n, animateNew, !fromCache, replaceExisting);
    drawHead();
    v.title = r.title;
    if (n === 1) {
      document.title = r.title;
      history_ = [{ id, title: r.title, uid: r.op, cat: r.cat, at: Date.now() }, ...history_.filter(x => x.id !== id)].slice(0, 200);
      store.set('history', history_);
    }
    const syncRead = rec => markRead(id, Math.max(expectedReplies || 0, rec?.replies || 0, rec?.pages ? (rec.pages - 1) * 10 : 0, ...(rec?.floors || []).map(f => f.floor)));
    syncRead(r);
    if (fromCache) {
      const maxFl = Math.max((r.pages - 1) * 10, ...r.floors.map(f => f.floor));
      const missingFloor = targetFloor && n === Math.max(1, Math.ceil(targetFloor / 10)) && !r.floors.some(f => f.floor === targetFloor);
      if (Date.now() - cachedAt > POST_STALE || (expectedReplies && expectedReplies > maxFl) || missingFloor) {
        page('/post-' + id + '-' + n).then(res => {
          if (g !== gen) return;
          const fresh = parsePost(res);
          setPostCache(id, n, fresh);
          info = { ...fresh, op: fresh.op || info?.op };
          addFloors(fresh, n, true, false);
          drawHead();
          syncRead(fresh);
          if (missingFloor) focusFloor(targetFloor);
        }).catch(() => { });
      }
    }
  }
  async function loadNext(forceNet = false) {
    if (busy || ensuring) return;
    const n = hi + 1;
    if (info && n > info.pages) return;
    busy = true; bad = false; const g = gen;
    foot.replaceChildren(spin());
    try {
      const { r, fromCache, cachedAt } = await fetchOnePage(n, forceNet);
      if (g !== gen) return;
      applyPageResult(n, r, fromCache, cachedAt, g, { targetFloor: floor });
    }
    catch (e) { if (g === gen) { bad = true; foot.replaceChildren(errBox(e, () => { busy = false; loadNext(true); })); } }
    finally { if (g === gen) { busy = false; if (!bad) { io.unobserve(foot); io.observe(foot); } } }
  }
  // 连续加载至目标页（绝不截断已有评论，按页码顺序并发补齐缺失页）
  async function ensureUpTo(targetPage, forceTarget = false, targetFloor = null) {
    if (ensuring) await ensuring.catch(() => { });
    const g = gen;
    const job = (async () => {
      busy = true; bad = false;
      try {
        if (hi === 0) {
          foot.replaceChildren(spin());
          const { r, fromCache, cachedAt } = await fetchOnePage(1, forceTarget && targetPage === 1);
          if (g !== gen) return;
          applyPageResult(1, r, fromCache, cachedAt, g, { targetFloor });
        }
        const goal = Math.max(1, Math.min(info?.pages || targetPage, targetPage));
        if (hi < goal) {
          foot.replaceChildren(spin());
          const CONC = 2;
          for (let p = hi + 1; p <= goal; p += CONC) {
            const batchPages = [];
            for (let k = p; k < p + CONC && k <= goal; k++) batchPages.push(k);
            const results = await Promise.all(batchPages.map(k => fetchOnePage(k, forceTarget && k === goal)));
            if (g !== gen) return;
            results.forEach(({ r, fromCache, cachedAt }, i) => {
              applyPageResult(batchPages[i], r, fromCache, cachedAt, g, { targetFloor });
            });
            if (p + CONC <= goal) await new Promise(r => setTimeout(r, 250));
          }
        } else if (forceTarget && goal >= 1) {
          const { r } = await fetchOnePage(goal, true);
          if (g !== gen) return;
          applyPageResult(goal, r, false, Date.now(), g, { animateNew: true, replaceExisting: true, targetFloor });
          // 如果远端已翻到新页，自动续载新出现的末尾页
          if (r.pages > hi && targetPage >= info.pages) {
            for (let k = hi + 1; k <= r.pages; k++) {
              const { r: rx } = await fetchOnePage(k, true);
              if (g !== gen) return;
              applyPageResult(k, rx, false, Date.now(), g, { animateNew: true, targetFloor });
            }
          }
        }
      } catch (e) {
        if (g === gen) { bad = true; foot.replaceChildren(errBox(e, () => { bad = false; ensureUpTo(targetPage, true, targetFloor); })); }
      } finally {
        if (g === gen) { busy = false; if (!bad) { io.unobserve(foot); io.observe(foot); updateCurPage(); } }
      }
    })();
    ensuring = job;
    try { await job; } finally { if (ensuring === job) ensuring = null; }
  }
  const io = new IntersectionObserver(es => { if (info && !busy && !ensuring && !bad && hi < info.pages && es.some(e => e.isIntersecting)) loadNext(); }, { root: box, rootMargin: '900px' }); io.observe(foot);
  async function reloadAll(targetPage = 1, fl = null, forceNet = true) {
    gen++; busy = false; ensuring = null; hi = 0; curPage = 1; seen = new Set(); seenHot = new Set();
    list.replaceChildren(); hotBox.replaceChildren(); wrap.querySelector('[data-floor="0"]')?.remove();
    box.scrollTop = 0;
    await ensureUpTo(targetPage, forceNet, fl);
    if (fl) focusFloor(fl);
    else if (targetPage > 1) focusPage(targetPage);
  }
  function focusFloor(n) {
    const el = list.querySelector('[data-floor="' + n + '"]') || wrap.querySelector('[data-floor="' + n + '"]');
    if (!el) return false;
    el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    el.classList.remove('hi'); void el.offsetWidth; el.classList.add('hi');
    updateCurPage();
    return true;
  }
  function focusPage(p) {
    if (p <= 1) { box.scrollTo({ top: 0, behavior: 'smooth' }); curPage = 1; drawHead(); return true; }
    const startFl = (p - 1) * 10 + 1;
    const exact = list.querySelector('[data-floor="' + startFl + '"]');
    if (exact) return focusFloor(startFl);
    for (const el of list.children) {
      if (el.dataset?.floor && +el.dataset.floor >= startFl) {
        el.scrollIntoView({ block: 'start', behavior: 'smooth' });
        updateCurPage();
        return true;
      }
    }
    box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    return false;
  }
  async function gotoFloor(n, forceNet = false) {
    if (n <= 0) { box.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const tp = Math.max(1, Math.ceil(n / 10));
    if (!forceNet && focusFloor(n)) return;
    await ensureUpTo(tp, forceNet, n);
    focusFloor(n);
  }
  async function gotoPage(p, forceNet = false) {
    const tp = Math.max(1, Math.min(info?.pages || p, p));
    if (!forceNet && tp <= hi) { focusPage(tp); return; }
    await ensureUpTo(tp, forceNet);
    focusPage(tp);
  }
  let st, pgRaf = 0;
  box.addEventListener('scroll', () => {
    hTitle.classList.toggle('show', box.scrollTop > hd.offsetHeight);
    topBtn.classList.toggle('show', box.scrollTop > 320);
    if (!pgRaf) pgRaf = requestAnimationFrame(() => { pgRaf = 0; updateCurPage(); });
    clearTimeout(st); st = setTimeout(() => {
      const top = box.getBoundingClientRect().top;
      const el = [...list.querySelectorAll('.fl')].find(x => !x.hidden && x.getBoundingClientRect().bottom > top + 40);
      if (el && box.scrollTop > 500) remember(places, 'places', id, +el.dataset.floor, 500);
    }, 400);
  }, { passive: true });
  function jump() {
    if (!info) return;
    const inp = h('input', { class: 'in', type: 'number', inputmode: 'numeric', placeholder: '楼层号（如 25）', onkeydown: e => { if (e.key === 'Enter') ok(); } });
    const ov = sheet('定位到楼层 / 页码位置', h('div', {}, h('div', { style: 'display:flex;gap:10px' }, inp, btn('前往楼层', () => ok())), h('div', { class: 'pgs' }, Array.from({ length: info.pages }, (_, i) => h('button', { class: i + 1 === curPage ? 'on' : '', onclick: () => { ov.close(); gotoPage(i + 1); } }, i + 1)))));
    const ok = () => { const n = num(inp.value); if (n >= 0 && inp.value) { ov.close(); gotoFloor(n); } };
  }
  async function fav() { if (!need() || !info) return; try { await api('/api/statistics/collection', { postId: id, action: info.collected ? 'remove' : 'add' }); info.collected = !info.collected; if (me) { me.favs = Math.max(0, num(me.favs) + (info.collected ? 1 : -1)); roots.me?.syncUI?.(); } drawHead(); favBtn.classList.remove('pop'); void favBtn.offsetWidth; favBtn.classList.add('pop'); toast(info.collected ? '已收藏' : '已取消收藏'); } catch (e) { oops(e); } }
  function reply(f, quote) {
    if (!need()) return; let pre = '';
    if (f) pre = '@' + f.name + ' [#' + f.floor + '](' + location.origin + '/post-' + id + '-' + Math.max(1, Math.ceil(f.floor / 10)) + '#' + f.floor + ') ' + (quote ? '\n\n' + (f.m.markdown || txt(f.body)).split('\n').map(x => '> ' + x).join('\n') + '\n\n' : '');
    compose({ reply: id, prefix: pre, title: info?.title, done: async () => {
      const p = parsePost(await page('/post-' + id + '-' + (info?.pages || 1)));
      const last = p.pages;
      await ensureUpTo(last, true);
      box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
      if (info) onPostReplied(id, Math.max((info.pages - 1) * 10, ...info.floors.map(fl => fl.floor)));
    } });
  }
  async function react(f, kind, b) {
    if (!need()) return; const M = { upvote: ['upvoteCount', 'upvoted', '已点赞'], like: ['likeCount', 'liked', '已投喂鸡腿'], dislike: ['dislikeCount', 'disliked', '已反对'] }[kind];
    if (f.m[M[1]]) return toast(M[2]);
    try {
      if (kind === 'like') { const q = await api('/api/progress/today?scope=freelike'); const free = num(q.maxFreeLike) > num(q.freeLikeUsed); if (!await ask('投喂鸡腿', free ? '使用一次今日免费额度，给 ' + f.name + ' 加鸡腿？' : '今日免费额度已用完，将消耗你自己的 1 个鸡腿。', '投喂')) return; }
      if (kind === 'dislike' && !await ask('反对', '确定反对 ' + f.name + ' 的这条内容？反对可能消耗鸡腿，且不能撤回。', '反对')) return;
      const r = await api('/api/statistics/' + kind, { commentId: f.cid, action: 'add' }); f.m[M[1]] = true; f.m[M[0]] = r.current ?? num(f.m[M[0]]) + 1; b.classList.add('on'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); b.replaceChildren(ico({ upvote: 'up', like: 'leg', dislike: 'down' }[kind], 17, true), f.m[M[0]]); toast(M[2]);
      if (kind === 'like' || kind === 'dislike') setTimeout(() => syncMe({ force: true, withProgress: true }), 300);
    } catch (e) { oops(e); }
  }
  function floorEl(f) {
    const act = (kind, i, c, on, label) => { const n = num(f.m[c]); const b = h('button', { class: 'act' + (f.m[on] ? ' on' : ''), title: label, 'aria-label': label, onclick: () => react(f, kind, b) }, ico(i, 17, f.m[on]), n || ''); return b; };
    const mine = me && me.id === f.uid;
    const el = h('div', { class: 'fl', 'data-floor': f.floor }, 
      h('div', { class: 'fh' }, h('button', { onclick: () => push(SpaceView(f.uid)), 'aria-label': f.name }, avatar(f.uid)), h('div', { class: 'grow' }, h('div', {}, h('span', { class: 'n', onclick: () => push(SpaceView(f.uid)) }, f.name), note(f.name), info && f.uid === info.op && !f.tags.includes('楼主') && h('span', { class: 'tag' }, '楼主'), f.tags.map(t => h('span', { class: 'tag' }, t)), f.pin && h('span', { class: 'tag' }, '置顶'), f.hot && h('span', { class: 'tag hot' }, '热')), h('div', { class: 'd', title: f.time }, ago(f.time), f.edited && h('span', { title: f.edited }, ' · 已编辑'))), h('button', { class: 'no', title: '复制楼层链接', onclick: () => copy(location.origin + '/post-' + id + '-' + Math.max(1, Math.ceil(f.floor / 10)) + '#' + f.floor) }, '#' + f.floor)),
      hlBody(f.body ? content(f.body) : markdown(f.m.markdown)),
      h('div', { class: 'acts' }, act('upvote', 'up', 'upvoteCount', 'upvoted', '点赞'), act('like', 'leg', 'likeCount', 'liked', '投喂鸡腿'), act('dislike', 'down', 'dislikeCount', 'disliked', '反对'), h('button', { class: 'act', onclick: () => reply(f) }, ico('chat', 17), '回复'), h('button', { class: 'act', onclick: () => reply(f, true) }, ico('quote', 17), '引用'), mine && f.m.markdown != null && h('button', { class: 'act', onclick: () => compose({ edit: f.floor === 0 ? { post: id, rank: info.rank } : { comment: f.cid }, title: info.title, text: f.m.markdown, done: () => ensureUpTo(Math.max(1, Math.ceil(f.floor / 10)), true, f.floor) }) }, ico('edit', 17), '编辑')));
    el._f = f; return el;
  }
  // 同帖楼层链接：原地跳转（不截断）
  wrap.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a) return; const m = safeUrl(a.href)?.pathname.match(/^\/post-(\d+)/); if (m && +m[1] === id && /^#\d+$/.test(new URL(a.href).hash)) { e.preventDefault(); e.stopPropagation(); gotoFloor(+new URL(a.href).hash.slice(1)); } });
  const opBtn = ib('user', '只看楼主', () => { onlyOp = !onlyOp; opBtn.classList.toggle('on', onlyOp); for (const el of wrap.querySelectorAll('.fl')) el.hidden = !visible(el._f); toast(onlyOp ? '只看楼主' : '显示全部回复'); });
  const url = location.origin + '/post-' + id + '-1';
  const hTitle = h('h1', { class: 'fade' }, title || '');
  const topBtn = h('button', { class: 'float-btn', title: '回到顶部', 'aria-label': '回到顶部', onclick: () => box.scrollTo({ top: 0, behavior: 'smooth' }) }, ico('arrowUp', 18));
  const jumpBtn = h('button', { class: 'float-btn', title: '定位到指定楼层 / 页码', 'aria-label': '定位到指定楼层', onclick: () => jump() }, ico('hash', 18));
  const botBtn = h('button', { class: 'float-btn', title: '直达底部 / 最新回复', 'aria-label': '直达底部', onclick: async () => { if (!info) return; await ensureUpTo(info.pages, true); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); } }, ico('arrowDown', 18));
  const v = makeView({ title: title || '帖子', path: '/post-' + id + '-' + initPage, head: head(hTitle, [opBtn, ib('more', '更多', () => menu('更多', [['link', '复制链接', () => copy(url)], ['hash', '直达最新回复', async () => { if (!info) return; await ensureUpTo(info.pages, true); box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }); }], ['globe', '在官网打开（投票、管理等）', () => openOfficial('/post-' + id + '-' + curPage)], ['ext', '用系统浏览器打开', () => post({ type: 'open', url }) ]]))]),
    body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column;position:relative' }, box, h('div', { class: 'float-ctl' }, topBtn, jumpBtn, botBtn), h('div', { class: 'bar' }, say, favBtn, pgBtn)) });
  // 帖子详情每 3 分钟自动静默拉取最新回复（窗口隐藏或遇盾熔断时不发请求）
  const postTimer = setInterval(() => {
    if (!v.node.isConnected) return clearInterval(postTimer);
    if (document.hidden || Date.now() < cfPausedUntil || !info || busy || ensuring || hi < info.pages) return;
    page('/post-' + id + '-' + info.pages).then(res => {
      if (!v.node.isConnected) return;
      const fresh = parsePost(res);
      setPostCache(id, info.pages, fresh);
      info = { ...fresh, op: fresh.op || info?.op };
      addFloors(fresh, info.pages, true, false);
      drawHead();
      markRead(id, Math.max(fresh.replies || 0, (fresh.pages - 1) * 10, ...fresh.floors.map(f => f.floor)));
    }).catch(() => { });
  }, 180000);
  v.postId = id; v.reply = reply;
  v.refresh = () => ensureUpTo(Math.max(hi || 1, curPage), true);
  pull(box, () => reloadAll(curPage, null, true));
  v.revealFloor = async (fl, forceNet = true) => {
    const tp = fl ? Math.max(1, Math.ceil(fl / 10)) : (info?.pages || 1);
    await ensureUpTo(tp, forceNet, fl);
    if (fl) focusFloor(fl);
    else box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  };
  const place = !floor && !force && initPage === 1 && places.get(id);
  ensureUpTo(initPage, force, floor).then(() => {
    if (floor) focusFloor(floor);
    else if (initPage > 1) focusPage(initPage);
    if (place > 10 && !bad) toast('上次读到 #' + place, '继续阅读', () => gotoFloor(place));
  });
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
    try { const r = await api('/api/content/' + mode, b); if (!o.edit) localStorage.removeItem('nsx:' + key); ov.close(true); if (o.reply) onPostReplied(o.reply); if (isNew || o.reply) { if (me) { if (isNew) me.posts++; if (o.reply) me.comments++; roots.me?.syncUI?.(); } setTimeout(() => syncMe({ force: true, withProgress: true }), 400); } toast(isNew ? '发布成功' : o.reply ? '回复成功' : '已保存'); const m = String(r.redirect || r.postId || '').match(/(\d+)/); if (isNew) { if (m) openPost({ id: +m[1] }); roots.feed?.refresh?.(); } else await o.done?.(r); }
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
  const pickKind = () => unread.message && !unread.atMe && !unread.reply ? 'message' : unread.atMe && !unread.reply ? 'at-me' : unread.reply ? 'reply-to-me' : unread.message ? 'message' : unread.atMe ? 'at-me' : 'reply-to-me';
  let kind = pickKind();
  const box = h('div', { class: 'scroll' }), segBar = h('div', { class: 'seg' });
  function drawSeg() {
    const opts = [['reply-to-me', '回复我的', unread.reply], ['at-me', '@我的', unread.atMe], ['message', '私信', unread.message]];
    segBar.replaceChildren(...opts.map(([k, t, cnt]) => h('button', {
      class: k === kind ? 'on' : '', 'aria-pressed': String(k === kind),
      onclick: () => { kind = k; drawSeg(); box.scrollTop = 0; load(false); }
    }, t, cnt > 0 && h('span', { class: 'seg-bdg' }, cnt > 99 ? '99+' : cnt))));
  }
  async function load(silent = false) {
    const k = kind;
    const render = j => {
      let els;
      if (k === 'message') {
        const peers = new Map(); for (const r of j.msgArray || []) { const out = r.sender_id === me.id, uid = out ? r.receiver_id : r.sender_id, p = peers.get(uid); if (!p || r.id > p.id) peers.set(uid, { id: r.id, uid, name: out ? r.receiver_name : r.sender_name, text: r.content, time: r.created_at, viewed: out || !!r.viewed }); }
        els = [...peers.values()].sort((a, b) => b.id - a.id).map(p => h('button', { class: 'row' + (p.viewed ? ' read' : ' msg-unread'), onclick: e => { e.currentTarget.classList.remove('msg-unread'); e.currentTarget.classList.add('read'); e.currentTarget.querySelector('.new')?.remove(); push(ChatView(p.uid, p.name), true); } }, avatar(p.uid), h('div', { class: 'grow' }, h('div', { class: 't' }, !p.viewed && h('span', { class: 'new', style: 'margin-right:6px' }, '新私信'), p.name), h('div', { class: 'hint', style: 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis' }, new DOMParser().parseFromString(p.text || '', 'text/html').body.textContent)), h('span', { class: 'hint' }, ago(p.time))));
      } else els = (j.data || []).map(r => h('button', { class: 'row' + (r.viewed ? ' read' : ' msg-unread'), onclick: e => { e.currentTarget.classList.remove('msg-unread'); e.currentTarget.classList.add('read'); e.currentTarget.querySelector('.new')?.remove(); if (!r.viewed) { r.viewed = 1; api('/api/notification/' + k + '/markViewed', { [k === 'at-me' ? 'atMe' : 'replys']: [r.id] }).then(poll).catch(() => { }); } openPost({ id: r.post_id, floor: r.floor_id, title: r.title, replies: r.floor_id, force: true }, true); } }, avatar(r.commenter_id), h('div', { class: 'grow' }, h('div', { class: 't' }, !r.viewed && h('span', { class: 'new', style: 'margin-right:6px' }, '未读'), r.title), h('div', { class: 'm' }, h('b', {}, r.commenter_name), k === 'at-me' ? '提到了你' : '回复了你', '#' + r.floor_id, ago(r.created_at)))));
      const st = box.scrollTop;
      box.replaceChildren(ptrHost, ...(els.length ? els : [h('div', { class: 'foot' }, '没有消息')]));
      if (silent) box.scrollTop = st;
    };
    const cached = msgMem.get(k);
    if (cached && !silent) render(cached.data);
    else if (!cached && !silent) box.replaceChildren(spin());
    try {
      const j = await api('/api/notification/' + k + '/list'); if (k !== kind) return;
      msgMem.set(k, { data: j, at: Date.now() }); idb.put('m:' + k, { data: j, at: Date.now() });
      render(j);
    } catch (e) { if (k === kind && !cached && !silent) box.replaceChildren(errBox(e, () => load(false))); }
  }
  function openKind(target) {
    if (target && ['reply-to-me', 'at-me', 'message'].includes(target)) kind = target;
    else {
      const curHas = (kind === 'reply-to-me' && unread.reply) || (kind === 'at-me' && unread.atMe) || (kind === 'message' && unread.message);
      if (!curHas && unread.all > 0) kind = pickKind();
    }
    drawSeg();
    box.scrollTop = 0;
    load(false);
  }
  drawSeg();
  const ptrHost = h('div'); pull(box, () => load(false)); load(false);
  const mTimer = setInterval(() => { if (!document.hidden && Date.now() >= cfPausedUntil && cur === 'msgs' && roots.msgs?.body?.contains(box)) load(true); }, 120000);
  const all = async () => { try { await Promise.all(['at-me', 'reply-to-me', 'message'].map(k => api('/api/notification/' + k + '/markViewed?all=true', {}))); setUnread({}); toast('已全部标为已读'); load(true); } catch (e) { oops(e); } };
  return { refresh: () => load(true), openKind, updateTabs: drawSeg, onshow: () => openKind(''), head: head('消息', [btn('全部已读', all, 'g')], true), body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, h('div', { style: 'padding:8px 16px;background:var(--card);border-bottom:1px solid var(--line)' }, segBar), box) };
}
function ChatView(uid, name) {
  const box = h('div', { class: 'scroll' }), list = h('div', { class: 'chat' }), ta = h('textarea', { placeholder: '发私信给 ' + name, rows: 1 }); box.append(list);
  async function load() { try { const j = await api('/api/notification/message/with/' + uid); const a = (j.msgArray || []).sort((x, y) => x.id - y.id); list.replaceChildren(...a.map(m => h('div', { class: 'msg' + (m.sender_id === me?.id ? ' me' : '') }, m.is_markdown ? markdown(m.content) : content(new DOMParser().parseFromString(m.content || '', 'text/html').body), h('small', {}, ago(m.created_at))))); box.scrollTop = box.scrollHeight; const un = a.filter(m => m.sender_id !== me?.id && !m.viewed).map(m => m.id); if (un.length) api('/api/notification/message/markViewed', { messages: un }).then(poll).catch(() => { }); } catch (e) { list.replaceChildren(errBox(e, load)); } }
  const send = btn('发送', async () => { const t = ta.value.trim(); if (!t) return; send.disabled = true; try { await api('/api/notification/message/send', { receiverUid: uid, content: t, markdown: true }); ta.value = ''; await load(); } catch (e) { oops(e); } send.disabled = false; });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && isWide()) { e.preventDefault(); send.click(); } });
  list.append(spin()); load(); return makeView({ title: name, path: location.pathname, head: head(name, [ib('refresh', '刷新', load), ib('user', '主页', () => push(SpaceView(uid)))]), body: h('div', { style: 'flex:1;min-height:0;display:flex;flex-direction:column' }, box, h('div', { class: 'bar' }, ta, send)) });
}

/* ───────── 用户 ───────── */
const level = c => { let l = 0; while (l < 6 && c >= 100 * (l + 1) ** 2) l++; return l; };
const li = (i, t, v, fn) => h('button', { class: 'li', onclick: fn }, ico(i), t, h('span', { class: 'v' }, v, ico('chev', 16)));
function ListView(title, load, empty) { const box = h('div', { class: 'scroll' }), w = h('div', { class: 'narrow' }); const inf = infinite(box, load, empty); add(w, inf.els); box.append(w); pull(box, inf.reset); return makeView({ title, path: location.pathname, head: head(title), body: box }); }
const userPosts = (uid, k) => async n => { const j = await api('/api/content/' + (k === 'c' ? 'list-comments' : 'list-discussions') + '?uid=' + uid + '&page=' + n), a = (k === 'c' ? j.comments : j.discussions) || []; return { items: a.map(r => row({ id: r.post_id, title: r.title, floor: k === 'c' ? r.floor_id : null, excerpt: r.text && new DOMParser().parseFromString(r.text, 'text/html').body.textContent.trim(), meta: k === 'c' ? '#' + r.floor_id : null })), more: a.length >= 15 }; };
const collections = async n => { const j = await api('/api/statistics/list-collection?page=' + n), a = j.collections || []; return { items: a.map(r => row({ id: r.post_id, title: r.title })), more: a.length >= 15 }; };
function SpaceView(uid) {
  const box = h('div', { class: 'scroll' }), w = h('div', { class: 'narrow' }, spin()); box.append(w); const t = h('h1', {}, '用户主页');
  let ui = null;
  function renderUser(u) {
    t.textContent = u.member_name; let followed = !!u.followed; const own = me?.id === uid;
    const fb = btn(followed ? '已关注' : '关注', async () => { if (!need()) return; try { await api(followed ? '/api/fans/del' : '/api/fans/add', { followed_member_id: uid }); followed = !followed; fb.textContent = followed ? '已关注' : '关注'; fb.className = 'btn ' + (followed ? 'g' : ''); } catch (e) { oops(e); } }, followed ? 'g' : '');
    let kind = 'd'; const lists = h('div'); const draw = () => { const inf = infinite(box, userPosts(uid, kind)); lists.replaceChildren(...inf.els); };
    const lvEl = h('span', { class: 'tag' }, 'Lv ' + level(num(u.coin)));
    const nameEl = h('div', { style: 'font-size:20px;font-weight:700' }, u.member_name, lvEl);
    const bioEl = h('p', { style: 'margin:12px 0 0', hidden: !u.bio }, u.bio || '');
    const statVals = [u.coin, u.stardust, u.nPost, u.nComment].map(v => h('b', {}, num(v)));
    const stEl = h('div', { class: 'st' }, ['鸡腿', '星辰', '主题', '评论'].map((a, i) => h('div', {}, statVals[i], h('span', {}, a))));
    const rmCard = h('div', { class: 'card', hidden: !u.readme }, u.readme ? markdown(u.readme) : '');
    w.replaceChildren(); add(w, [h('div', { class: 'card' }, h('div', { style: 'display:flex;gap:15px;align-items:center' }, avatar(uid, 'l'), h('div', { class: 'grow' }, nameEl, h('div', { class: 'hint' }, 'UID ' + uid + (u.created_at ? ' · ' + ago(u.created_at) + '加入' : '')))), bioEl, stEl, !own && h('div', { style: 'display:flex;gap:10px;margin-top:16px' }, fb, btn('私信', () => need() && push(ChatView(uid, u.member_name)), 's'), btn('更多', () => menu(u.member_name, [['edit', S.notes[u.member_name] ? '修改备注' : '添加备注', () => { const i = h('input', { class: 'in', maxlength: 12, placeholder: '会显示在对方名字旁边，留空则删除', value: S.notes[u.member_name] || '' }); const q = sheet('用户备注', h('div', { style: 'display:grid;gap:12px' }, i, btn('保存', () => { const x = i.value.trim(); if (x) S.notes[u.member_name] = x; else delete S.notes[u.member_name]; saveS(); q.close(); toast('已保存'); }, 'big'))); }], ['ban', '屏蔽此用户', async () => { if (!need()) return; if (await ask('屏蔽 ' + u.member_name, '屏蔽后不再显示对方的帖子和回复，可在官网设置中取消。', '屏蔽')) try { await api('/api/block-list/add', { block_member_name: u.member_name }); S.users = (S.users + ' ' + u.member_name).trim(); saveS(); toast('已屏蔽'); } catch (e) { oops(e); } }], ['star', '转赠星辰（官网）', () => openOfficial('/space/' + uid)], ['link', '复制主页链接', () => copy(location.origin + '/space/' + uid)]]), 'g'))), rmCard, h('div', { style: 'padding:4px 16px 10px' }, seg([['d', '主题'], ['c', '评论']], kind, k => { kind = k; draw(); })), lists]); draw();
    ui = {
      update(nu) {
        t.textContent = nu.member_name;
        lvEl.textContent = 'Lv ' + level(num(nu.coin));
        nameEl.replaceChildren(nu.member_name, lvEl);
        bioEl.textContent = nu.bio || ''; bioEl.hidden = !nu.bio;
        const vals = [nu.coin, nu.stardust, nu.nPost, nu.nComment];
        vals.forEach((v, i) => { statVals[i].textContent = num(v); });
        if (nu.readme !== u.readme) { rmCard.hidden = !nu.readme; rmCard.replaceChildren(nu.readme ? markdown(nu.readme) : ''); }
        if (nu.followed !== followed) { followed = !!nu.followed; fb.textContent = followed ? '已关注' : '关注'; fb.className = 'btn ' + (followed ? 'g' : ''); }
        u = nu;
      }
    };
  }
  async function load() {
    await idbReady;
    const cached = getSpaceCache(uid);
    if (cached && !ui) renderUser(cached.detail);
    try {
      const u = (await api('/api/account/getInfo/' + uid + '?readme=1')).detail;
      setSpaceCache(uid, u);
      if (me && uid === me.id) { mergeMeDetail(u); meSyncAt = Date.now(); roots.me?.syncUI?.(); }
      if (!ui) renderUser(u); else ui.update(u);
    } catch (e) { if (!ui) w.replaceChildren(errBox(e, load)); }
  }
  load(); return makeView({ title: '用户主页', path: '/space/' + uid, head: head(t, [ib('refresh', '刷新', load)]), body: box });
}
function MeView() {
  const box = h('div', { class: 'scroll' });
  let ui = null;
  const local = () => {
    const histV = h('span', {}, history_.length);
    const watchV = h('span', {}, hitNew() ? h('i', { class: 'bdg' }, hitNew()) : '');
    const card = h('div', { class: 'card f' }, li('clock', '浏览历史', histV, () => push(ListView('浏览历史', async () => ({ items: history_.map(x => row({ id: x.id, title: x.title, uid: x.uid, cat: x.cat, meta: ago(x.at) })), more: false }), '还没有浏览记录'))), li('bolt', '关键词提醒', watchV, () => push(WatchView())), li('gear', '软件设置', '', () => push(SettingsView())));
    return { card, histV, watchV };
  };
  function syncUI() {
    if (!me) { if (ui) draw(); return; }
    if (!ui) { draw(); return; }
    const l = level(me.coin), a = 100 * l * l, b = 100 * (l + 1) ** 2;
    ui.lvTag.textContent = 'Lv ' + l;
    ui.nameEl.replaceChildren(me.name, ui.lvTag);
    [me.coin, me.stardust, me.posts, me.comments].forEach((v, i) => { ui.statEls[i].textContent = num(v); });
    ui.pgBar.style.width = (l >= 6 ? 100 : Math.max(0, Math.min(100, (me.coin - a) / (b - a) * 100))) + '%';
    ui.pgHint.textContent = l >= 6 ? '已达最高等级' : '距离 Lv ' + (l + 1) + ' 还差 ' + (b - me.coin) + ' 个鸡腿';
    ui.att.textContent = meAttendance ? (meAttendance.record ? '已签到 +' + num(meAttendance.record.gain) : '未签到') : (meAttTried ? '' : '查询中');
    ui.prog.textContent = fmtProgress(meProgress);
    ui.favVal.textContent = me.favs || '';
    ui.postVal.textContent = num(me.posts);
    ui.cmtVal.textContent = num(me.comments);
    ui.histV.textContent = history_.length;
    ui.watchV.replaceChildren(hitNew() ? h('i', { class: 'bdg' }, hitNew()) : '');
  }
  function draw() {
    if (!me) { ui = null; const loc = local(); return box.replaceChildren(h('div', { class: 'card', style: 'text-align:center' }, h('div', { style: 'font-size:18px;font-weight:700' }, '欢迎来到 NodeSeek'), h('p', { class: 'hint' }, '登录后可以发帖、回复、签到和收消息'), btn('登录', login, 'big'), h('div', { style: 'height:10px' }), btn('注册', () => location.assign('/register.html'), 's big')), loc.card); }
    const lvTag = h('span', { class: 'tag' }), nameEl = h('div', { style: 'font-size:20px;font-weight:700' });
    const statEls = [0, 0, 0, 0].map(() => h('b', {}));
    const pgBar = h('i'), pgHint = h('div', { class: 'hint' }), att = h('span', {}, '查询中'), prog = h('div', { class: 'hint', style: 'margin-top:10px' });
    const favVal = h('span'), postVal = h('span'), cmtVal = h('span');
    const loc = local();
    ui = { lvTag, nameEl, statEls, pgBar, pgHint, att, prog, favVal, postVal, cmtVal, histV: loc.histV, watchV: loc.watchV };
    box.replaceChildren(h('div', { class: 'card' }, h('button', { style: 'display:flex;gap:15px;align-items:center;text-align:left;width:100%', onclick: () => push(SpaceView(me.id)) }, avatar(me.id, 'l'), h('div', { class: 'grow' }, nameEl, h('div', { class: 'hint' }, 'UID ' + me.id)), ico('chev')), h('div', { class: 'st' }, ['鸡腿', '星辰', '主题', '评论'].map((x, i) => h('div', {}, statEls[i], h('span', {}, x)))), h('div', { class: 'pg', style: 'margin-top:16px' }, pgBar), pgHint, prog),
      h('div', { class: 'card f' }, li('cal', '每日签到', att, attend)),
      h('div', { class: 'card f' }, li('mail', '论坛邮箱', 'seek.li', openMail)),
      h('div', { class: 'card f' }, li('star', '我的收藏', favVal, () => push(ListView('我的收藏', collections))), li('edit', '我的主题', postVal, () => push(ListView('我的主题', userPosts(me.id, 'd')))), li('chat', '我的评论', cmtVal, () => push(ListView('我的评论', userPosts(me.id, 'c')))), li('leg', '鸡腿记录', '', () => push(ListView('鸡腿记录', async n => { const j = await api('/api/account/credit/page-' + n), d = j.data || []; if (n === 1 && d.length && me && num(d[0][1]) !== me.coin) { me.coin = num(d[0][1]); syncUI(); syncMe({ force: true, withProgress: true }); } return { items: d.map(r => h('div', { class: 'li', style: 'background:var(--card)' }, h('div', {}, String(r[2]), h('div', { class: 'hint' }, ago(r[3]))), h('span', { class: 'v' }, h('b', { style: 'color:' + (r[0] > 0 ? 'var(--ac)' : 'var(--red)') }, (r[0] > 0 ? '+' : '') + r[0]), ' 余 ' + r[1]))), more: d.length > 0 && n < Math.ceil(num(j.total) / 20) }; })))),
      loc.card, h('div', { class: 'card f' }, li('star', '幸运抽奖', '', () => openOfficial('/lucky')), li('user', '邀请好友', '', () => openOfficial('/invite')), li('gear', '账号设置', '官网', () => openOfficial('/setting'))));
    syncUI();
  }
  async function attend() {
    let j; try { j = await api('/api/attendance/board?page=1'); meAttendance = j; syncUI(); } catch (e) { return oops(e); }
    const doIt = async (r, ov) => { ov.close(); try { const x = await api('/api/attendance?random=' + r, {}); store.set('signDate', todayCN()); toast(x.message || '签到成功，获得 ' + num(x.gain) + ' 个鸡腿'); await syncMe({ force: true, withProgress: true }); } catch (e) { oops(e); } };
    const ov = sheet('每日签到', h('div', {}, j.record ? h('p', {}, '今天已签到，获得 ' + num(j.record.gain) + ' 个鸡腿' + (j.order ? '，排名第 ' + j.order : '')) : h('div', { style: 'display:grid;gap:10px;margin-bottom:14px' }, btn('试试手气（随机鸡腿）', () => doIt(true, ov), 'big'), btn('稳稳拿 5 个鸡腿', () => doIt(false, ov), 's big')), h('div', { class: 'sec', style: 'padding-inline:0' }, '今日排行 · 共 ' + num(j.total) + ' 人'), (j.list || []).slice(0, 30).map((r, i) => h('div', { class: 'li', style: 'padding-inline:0' }, h('span', { class: 'hint', style: 'width:22px' }, i + 1), avatar(r.member_id, 'sm'), r.member_name, h('span', { class: 'v' }, '+' + num(r.gain))))));
  }
  const refresh = (force = true) => syncMe({ force, withProgress: true });
  const onshow = () => { syncUI(); syncMe({ withProgress: true }); };
  draw(); pull(box, () => refresh(true));
  if (me) syncMe({ withProgress: true });
  return { refresh: () => refresh(true), onshow, syncUI, head: head('我的', [ib('refresh', '刷新', () => refresh(true)), ib('gear', '设置', () => push(SettingsView()))], true), body: box };
}
function SettingsView() {
  const line = (t, c) => h('div', { class: 'li' }, t, h('span', { class: 'v' }, c));
  const sw = h('button', { class: 'sw' + (S.notify ? ' on' : ''), role: 'switch', 'aria-checked': String(S.notify), 'aria-label': '新消息提醒', onclick: () => { S.notify = !S.notify; saveS(); sw.classList.toggle('on', S.notify); sw.setAttribute('aria-checked', S.notify); } });
  const tog = (k, onChange) => { const b = h('button', { class: 'sw' + (S[k] ? ' on' : ''), role: 'switch', 'aria-checked': String(S[k]), onclick: () => { S[k] = !S[k]; saveS(); b.classList.toggle('on', S[k]); b.setAttribute('aria-checked', S[k]); onChange?.(S[k]); } }); return b; };
  const imgLine = h('div'); const drawImg = () => imgLine.replaceChildren(imgOn ? li('img', 'NodeImage 图床', '已连接', () => menu('NodeImage 图床', [['grid', '查看上传历史', () => imgHistory()], ['x', '断开连接', async () => { await native('img.forget').catch(() => { }); imgOn = false; drawImg(); }]])) : li('img', 'NodeImage 图床', '未连接', () => connectImg())); drawImg(); refreshImg().then(drawImg);
  const fld = (k, ph) => h('textarea', { class: 'in', style: 'height:76px;padding:10px 14px;resize:none', placeholder: ph, value: S[k], oninput: e => { S[k] = e.target.value; saveS(); } });
  const b = h('div', { class: 'scroll' }, h('div', { class: 'narrow' }, h('div', { class: 'card f' }, line('外观', seg([['auto', '跟随系统'], ['light', '浅色'], ['dark', '深色']], S.theme, v => { S.theme = v; saveS(); theme(); })), line('正文字号', seg([[14, '小'], [16, '标准'], [18, '大'], [20, '特大']], S.fs, v => { S.fs = v; saveS(); theme(); })), (PLATFORM === 'mac' || PLATFORM === 'windows') && line('界面缩放', seg([[0.9, '90%'], [1, '100%'], [1.1, '110%'], [1.25, '125%'], [1.5, '150%']], ZOOM, v => post({ type: 'zoom', v }))), line('新消息提醒', sw), (PLATFORM === 'windows' || PLATFORM === 'mac') && li('bell', '测试系统通知', '发送测试提醒', () => { post({ type: 'notify', title: 'NodeSeek 通知测试', body: '系统消息提醒已开启，收到回复、@、私信或关键词提醒时会弹出通知。', force: true }); toast('已发送系统通知'); })),
    h('div', { class: 'card f' }, line('每日自动签到', tog('autoSign', on => { if (on) autoAttend(); })), line('自动签到方式', seg([['random', '随机鸡腿'], ['fixed', '固定 5 鸡腿']], S.autoSignMode, v => { S.autoSignMode = v; saveS(); })), line('屏蔽置顶与公告帖子', tog('hidePins', () => { feedViews.clear(); roots.feed = null; if (cur === 'feed') openFeed(feedState.cat, false); })), line('上传前压缩图片并去除位置信息', tog('compress')), line('隐藏等级不够的帖子', tog('hideLock')), imgLine),
    h('div', { class: 'card' }, h('div', { style: 'font-weight:600;margin-bottom:8px' }, '屏蔽关键词'), fld('words', '标题包含这些词的帖子会隐藏，用空格分隔'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '屏蔽用户'), fld('users', '用户名，用空格分隔'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '关键词提醒'), fld('watch', '每行一个；同一行用空格隔开表示要同时包含。软件打开时，有新帖标题命中就会提醒'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '关键词高亮'), fld('hl', '每行一个，标题和正文里都会标出来'), h('div', { style: 'font-weight:600;margin:16px 0 8px' }, '快捷回复'), fld('quick', '每行一条')),
    h('div', { class: 'card f' }, li('refresh', '清除本地缓存', feedMem.size + ' 版块 · ' + postMem.size + ' 帖子 · ' + spaceMem.size + ' 用户', () => { clearAllCache(); toast('已清除本地缓存'); push(SettingsView()); }), li('clock', '清除浏览记录', '', async () => { if (await ask('清除浏览记录', '已读标记、阅读位置和浏览历史会被清除，不影响你的账号。', '清除')) { reads.clear(); places.clear(); history_ = []; for (const k of ['reads', 'places', 'history']) localStorage.removeItem('nsx:' + k); roots.me = null; toast('已清除'); } }), (PLATFORM === 'mac' || PLATFORM === 'windows') && li('link', '网络设置', '加密直连（实验）', () => post({ type: 'network' })), li('globe', '打开官网版', '', () => openOfficial('/#official')), li('link', '备份设置', '复制到剪贴板', () => copy(JSON.stringify({ nodeseek: 1, settings: S }))), li('edit', '恢复设置', '', () => { const t = h('textarea', { class: 'in', style: 'height:130px;padding:12px' , placeholder: '粘贴备份内容' }); const q = sheet('恢复设置', h('div', { style: 'display:grid;gap:12px' }, t, btn('恢复', () => { try { const j = JSON.parse(t.value); if (j.nodeseek !== 1) throw 0; for (const k of Object.keys(S)) if (k in j.settings && typeof j.settings[k] === typeof S[k]) S[k] = j.settings[k]; saveS(); theme(); q.close(); toast('已恢复，重新打开软件后全部生效'); } catch { toast('备份内容不正确'); } }, 'big'))); }), REPO && li('refresh', '检查更新', 'v' + window.__nsx.v, async () => {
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
  const vv = window.visualViewport; if (vv && (PLATFORM === 'ios' || PLATFORM === 'android')) { const fit = () => { host.style.height = vv.height + 'px'; host.style.top = vv.offsetTop + 'px'; host.style.bottom = 'auto'; host.style.setProperty('--sab', innerHeight - vv.height > 120 ? '0px' : ''); if (innerHeight - vv.height <= 120) host.style.removeProperty('--sab'); }; vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  root.addEventListener('keydown', keys); document.addEventListener('keydown', keys);
  const p = location.pathname + location.search + location.hash, m = location.pathname.match(/^\/categories\/([\w-]+)/); if (m) feedState.cat = m[1];
  history.replaceState({ nsx: [] }, '', location.pathname.startsWith('/post-') || location.pathname.startsWith('/space/') ? '/' : location.pathname);
  new ResizeObserver(() => requestAnimationFrame(fitRegions)).observe(app);
  navRefresh(); go(location.pathname.startsWith('/notification') ? 'feed' : 'feed'); showB();
  if (/^\/(post-|space\/|member|search)/.test(p)) openPath(location.origin + p);
  if (p.startsWith('/award')) go('award');
  // 安全验证页：直接露出官网，让用户本人完成；正常页面直接从首屏 DOM 读取登录态与版块（零额外请求）
  const hydrateBootCfg = () => {
    try {
      const s = txt(document.querySelector('script#temp-script'));
      if (!s) return;
      const cfg = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))));
      if (cfg && 'user' in cfg) setMe(cfg.user);
      if (cfg?.allCategory?.length) cats = cfg.allCategory.filter(c => !c.adminOnly);
    } catch { }
  };
  const guard = () => {
    if (document.querySelector('#challenge-form,#challenge-running,.cf-turnstile-wrapper,script[src*="/cdn-cgi/challenge-platform/h/"]') && !document.querySelector('#nsk-body')) {
      post({ type: 'full', v: false }); host.remove(); useCSS(document, 'html{overflow:auto!important}html>body{display:block!important}'); post({ type: 'ready' });
      return;
    }
    hydrateBootCfg();
    // 验证通过后自动恢复撞盾前所在页面/Tab
    try {
      const saved = JSON.parse(sessionStorage.getItem('nsx:cf_return') || 'null');
      if (saved) {
        sessionStorage.removeItem('nsx:cf_return');
        if (Date.now() - saved.at < 300000) {
          if (saved.tab && saved.tab !== 'feed' && ROOTS[saved.tab]) go(saved.tab);
          else if (saved.cat && saved.cat !== feedState.cat) openFeed(saved.cat, false);
          if (saved.path && /^\/(post-|space\/|member|search)/.test(saved.path) && saved.path !== p) {
            openPath(location.origin + saved.path);
          }
        }
      }
    } catch { }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guard); else guard();
  setTimeout(() => cfLog('startup', { path: location.pathname }), 1500);
  setTimeout(poll, 4000);
  setTimeout(watchPosts, 8000); setInterval(watchPosts, 180000);
  document.addEventListener('dragover', e => e.preventDefault()); document.addEventListener('drop', e => e.preventDefault());
  const rs = store.get('resume'); if (rs) { localStorage.removeItem('nsx:resume'); if (Date.now() - rs.at < 9e5 && !rs.edit) { const t0 = Date.now(), t = setInterval(() => { if (me) { clearInterval(t); refreshImg().then(() => { if (rs.reply) openPost({ id: rs.reply }); compose(rs.reply ? { reply: rs.reply, title: rs.title, prefix: rs.prefix } : {}); if (imgOn) toast('图床已连接'); }); } else if (Date.now() - t0 > 15000) clearInterval(t); }, 300); } }
}
const handled = new WeakSet();
function keys(e) {
  if (handled.has(e)) return; handled.add(e);
  const mod = e.metaKey || e.ctrlKey, inField = /^(INPUT|TEXTAREA|SELECT)$/.test((e.composedPath()[0] || {}).tagName);
  if (e.key === 'Escape') { if (ctxEl) { closeCtx(); return; } window.__nsx.back(); return; }
  if (mod && e.key === 'k') { e.preventDefault(); triggerSearch(); return; } if (mod && e.key === 'n') { e.preventDefault(); compose({}); return; }
  const lb = app.querySelector('.ov.lb'); if (lb?.next && /^Arrow(Left|Right)$/.test(e.key)) return lb.next(e.key === 'ArrowLeft' ? -1 : 1);
  if (inField || mod || e.altKey || app.querySelector('.ov')) return;
  if (e.key === 'j' || e.key === 'k') { const rs = [...paneA.querySelectorAll('.row')].filter(r => r.offsetParent); const i = rs.findIndex(r => r.classList.contains('sel')), t = rs[e.key === 'j' ? i + 1 : Math.max(0, i - 1)]; if (t) { t.click(); t.scrollIntoView({ block: 'nearest' }); } }
  else if (e.key === 'r') stack.at(-1)?.reply?.(); else if (e.key === '/') { e.preventDefault(); triggerSearch(); }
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
window.__nsx.compose = () => compose({}); window.__nsx.search = () => triggerSearch(); window.__nsx.settings = () => push(SettingsView()); window.__nsx.msgs = k => { go('msgs'); roots.msgs?.openKind?.(k || ''); }; window.__nsx.refresh = () => (roots[cur]?.refresh || (() => { }))();
window.__nsx.cfClosed = () => { cfVerifying = false; };
window.__nsx.cfRevealed = () => { toast('需要手动确认，请在验证窗口完成安全验证'); };
window.__nsx.cfVerified = silent => {
  cfVerifying = false;
  cfRedirecting = false;
  cfPausedUntil = 0;
  warmPausedUntil = 0;
  cfLog('recovered', { path: stack.at(-1)?.path || location.pathname, status: 200 });
  toast(silent ? '安全验证已自动通过' : '安全验证已通过，正在刷新当前页面…');
  reloadFailedAvatars();
  let retried = 0;
  for (const item of [...pendingChallengeRetries]) {
    pendingChallengeRetries.delete(item);
    if (item.el?.isConnected && typeof item.retry === 'function') {
      retried++;
      try { item.retry(); } catch { }
    }
  }
  if (!retried) {
    const topView = stack.at(-1);
    if (topView && typeof topView.refresh === 'function') {
      try { topView.refresh(); } catch { }
    } else if (roots[cur] && typeof roots[cur].refresh === 'function') {
      try { roots[cur].refresh(); } catch { }
    }
  }
  setTimeout(() => { if (!document.hidden) poll(true); }, 600);
};
if (document.documentElement) boot(); else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); boot(); } }).observe(document, { childList: true });
})();
