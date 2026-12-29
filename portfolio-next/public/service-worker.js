/* Retire the legacy portfolio's root service worker during migration.
 * Do not erase unrelated origin caches or browser storage.
 * A subsequent navigation will use the network without this worker.
 */
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()));
