// Второй запуск идёт из памяти устройства. Имена файлов содержат отпечаток содержимого, поэтому старое с новым не путается.
const C = 'lud-9263f720c7', D = 'lud-data', CORE = ["d/app-VPHJ2UAK.js","d/chunk-GWLNK2QS.js","d/yeseva-one-cyrillic-400-normal-9cffb38567.woff2","d/yeseva-one-latin-400-normal-593184b593.woff2","d/golos-text-cyrillic-wght-normal-17d048ca05.woff2","d/golos-text-latin-wght-normal-9a69d0aa47.woff2"];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(D).then(c => Promise.all(CORE.map(u => c.match(u).then(h => h || c.add(u)))))); });
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('lud-') && k !== C && k !== D) await caches.delete(k); await clients.claim(); })()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return; const here = new URL('./', location).pathname; if (!u.pathname.startsWith(here)) return;
  const p = u.pathname.slice(here.length);
  if (p.startsWith('d/')) e.respondWith(caches.open(D).then(async c => { const h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()).catch(() => { }); return r; }));
  else if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); } return r; }).catch(async () => await caches.match('./') || Response.error()));
});
