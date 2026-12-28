/* Copia para usar el simulador sin conexión. Primero pide a la red, para no quedarse con una versión vieja; si no hay red, responde con la copia. */
const CAJA = 'simulador-calculo';
/** Guarda la copia y quita la del mismo archivo con una versión anterior (?v=…). */
const guarda = async (c, q, r) => { for (const k of await c.keys(q, { ignoreSearch: true })) if (k.url !== q.url) await c.delete(k); await c.put(q, r); };
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CAJA), r = await fetch('./index.html', { cache: 'no-cache' }), t = await r.clone().text();
    await c.put('./index.html', r.clone()); await c.put('./', r);
    const l = [...t.matchAll(/(?:src|href)="((?:js|css|lib)\/[^"]+|app\.webmanifest)"/g)].map((m) => m[1]).concat(['archivo', 'primas', 'source-serif-4', 'source-serif-4-italic'].map((x) => `lib/fuentes/${x}.woff2`), ['AMS-Regular', 'Main-Bold', 'Main-Italic', 'Main-Regular', 'Math-BoldItalic', 'Math-Italic', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular'].map((x) => `lib/mathlive/fonts/KaTeX_${x}.woff2`));
    await Promise.all(l.map((u) => c.add(u).catch(() => {})));
  })());
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CAJA);
    try { const r = await fetch(e.request); if (r.ok) e.waitUntil(guarda(c, e.request, r.clone())); return r; } catch (x) { return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('./index.html') : Response.error()); }
  })());
});
