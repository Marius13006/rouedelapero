import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { NetworkFirst, CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { BackgroundSyncPlugin } from 'workbox-background-sync';

declare let self: ServiceWorkerGlobalScope;

// Précache des ressources statiques
precacheAndRoute(self.__WB_MANIFEST);

// Plugin de synchronisation en arrière-plan
const bgSyncPlugin = new BackgroundSyncPlugin('apiQueue', {
  maxRetentionTime: 24 * 60, // 24 heures
});

// Route pour l'API avec synchronisation en arrière-plan
registerRoute(
  /^https:\/\/api\./,
  new NetworkFirst({
    cacheName: 'api-cache',
    plugins: [
      bgSyncPlugin,
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24, // 24 heures
      }),
    ],
  }),
  'GET'
);

// Route pour les images
registerRoute(
  /\.(png|jpg|jpeg|svg|gif|webp)$/,
  new CacheFirst({
    cacheName: 'image-cache',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 60 * 60 * 24 * 30, // 30 jours
      }),
    ],
  })
);

// Route pour les ressources statiques
registerRoute(
  /\.(css|js)$/,
  new StaleWhileRevalidate({
    cacheName: 'static-resources',
  })
);

// Écoute des messages de l'application
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Synchronisation en arrière-plan
self.addEventListener('sync', (event) => {
  if (event.tag === 'apiQueue') {
    event.waitUntil(
      (async () => {
        try {
          const cache = await caches.open('api-cache');
          const requests = await cache.keys();
          
          for (const request of requests) {
            if (request.headers.get('x-background-sync')) {
              try {
                await fetch(request.clone());
                await cache.delete(request);
              } catch (error) {
                console.error('Sync failed for request:', request.url, error);
              }
            }
          }
        } catch (error) {
          console.error('Background sync failed:', error);
        }
      })()
    );
  }
});