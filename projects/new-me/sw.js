// Scope limited to this project. No caching: keep published updates fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const target = new URL('./index.html',self.registration.scope).href;
    const page = windows.find(w => w.url.startsWith(self.registration.scope));
    if (page) return page.focus();
    return self.clients.openWindow(target);
  })());
});
