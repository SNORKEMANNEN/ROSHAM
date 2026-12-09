/* ROSHCAM has shut down.
   This replaces the old caching service worker. Browsers that still have the
   game installed pick this file up on their next visit; it then deletes every
   cache the game stored, unregisters itself (which also ends any push
   notification subscription), and reloads open tabs so they show the
   shutdown page instead of the old game. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (err) {}
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    for (const tab of tabs) {
      try { await tab.navigate(tab.url); } catch (err) {}
    }
  })());
});
