// PWA de CleanMax: solo avisos. A proposito NO guarda paginas (sin "fetch"), para que siempre se use la version publicada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const RUTA = /^\/(pedido\/\d+|facturas|estado-cuenta|catalogo|producto\/\d+|consumo|promos)$/;
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { /* aviso sin texto */ }
  e.waitUntil(self.registration.showNotification(d.title || 'CleanMax', { body: d.body || '', icon: '/icono-192.png', badge: '/icono-192.png', data: { ruta: RUTA.test(d.ruta || '') ? d.ruta : '/' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ruta = (e.notification.data && e.notification.data.ruta) || '/';
  e.waitUntil((async () => {
    const vs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (vs.length) { await vs[0].focus(); vs[0].postMessage({ tipo: 'abrir', ruta }); return; }
    await self.clients.openWindow('/?aviso=' + encodeURIComponent(ruta));
  })());
});
