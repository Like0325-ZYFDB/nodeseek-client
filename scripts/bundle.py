#!/usr/bin/env python3
"""把 core/app.css 内联进 core/app.js，分发到四端。"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
js = (R/'core/app.js').read_text().replace("/*__CSS__*/''", json.dumps((R/'core/app.css').read_text(), ensure_ascii=False))
for p in ('ios/NodeSeek/app.js', 'android/assets/app.js'):
    (R/p).parent.mkdir(parents=True, exist_ok=True); (R/p).write_text(js)
pre = """const { ipcRenderer } = require('electron');
window.__NSX_PLATFORM = process.platform === 'darwin' ? 'mac' : 'windows';
window.__nsxPost = m => ipcRenderer.send('nsx', m);
ipcRenderer.on('nsx-reply', (_, id, ok, v) => window.__nsx && window.__nsx.reply(id, ok, v));
ipcRenderer.on('nsx-cmd', (_, c, a) => { try { window.__nsx && window.__nsx[c] && window.__nsx[c](a); } catch {} });
"""
(R/'desktop/preload.js').write_text(pre + js)
print('bundled', len(js))
