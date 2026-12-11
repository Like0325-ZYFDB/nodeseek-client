const $ = id => document.getElementById(id);
window.nsxNet.get().then(c => { $('on').checked = c.on; $('doh').value = c.doh; });
$('save').addEventListener('click', async () => {
  $('save').disabled = true; $('out').textContent = '正在测试…';
  try { $('out').textContent = await window.nsxNet.set({ on: $('on').checked, doh: $('doh').value.trim() }); }
  catch (e) { $('out').textContent = String(e.message || e).replace(/^.*Error: /, ''); }
  $('save').disabled = false;
});
