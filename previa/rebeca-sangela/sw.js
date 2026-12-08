/* App de pedidos da Rebeca: recebe o aviso de pedido novo mesmo com o app fechado */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Novo pedido', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Novo pedido', {
    body: d.body || 'Abra o painel para ver os detalhes.',
    icon: 'img/icon-192.png',
    badge: 'img/icon-192.png',
    tag: d.tag || 'pedido',
    renotify: true,
    requireInteraction: true,
    vibrate: [300, 120, 300, 120, 300],
    data: { url: d.url || './painel.html' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || './painel.html', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.includes('painel.html')) { c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
