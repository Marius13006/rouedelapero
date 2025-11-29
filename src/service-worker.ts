import { Strategy } from 'workbox-strategies';
import { registerRoute } from 'workbox-routing';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';
import { precacheAndRoute } from 'workbox-precaching';
import { BackgroundSyncPlugin } from 'workbox-background-sync';
import { Queue } from 'workbox-background-sync';

// Précacher les assets essentiels
precacheAndRoute(self.__WB_MANIFEST);

// Configuration du cache pour les assets statiques
const staticAssetsCacheName = 'static-assets-v1';
const staticAssetsStrategy = new Strategy({
  cacheName: staticAssetsCacheName,
  plugins: [
    new CacheableResponsePlugin({
      statuses: [0, 200],
    }),
    new ExpirationPlugin({
      maxEntries: 60,
      maxAgeSeconds: 30 * 24 * 60 * 60, // 30 jours
    }),
  ],
});

// Cache des images
registerRoute(
  ({ request }) => request.destination === 'image',
  new Strategy({
    cacheName: 'images',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 30 * 24 * 60 * 60, // 30 jours
      }),
    ],
  })
);

// Cache des fonts
registerRoute(
  ({ request }) => request.destination === 'font',
  new Strategy({
    cacheName: 'fonts',
    plugins: [
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxEntries: 30,
        maxAgeSeconds: 60 * 24 * 60 * 60, // 60 jours
      }),
    ],
  })
);

// File d'attente de synchronisation pour les parties
const gamePartyQueue = new Queue('gamePartyQueue', {
  maxRetentionTime: 24 * 60, // Garde les requêtes pendant 24h
});

// Intercepter les requêtes POST/PUT vers l'API des parties
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/party'),
  async ({ request }) => {
    try {
      const response = await fetch(request.clone());
      if (response.ok) {
        return response;
      }
      throw new Error('Network error');
    } catch (error) {
      await gamePartyQueue.pushRequest({ request });
      return new Response(JSON.stringify({ 
        error: 'offline',
        message: 'Request queued for background sync'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }
  },
  'POST'
);

// Synchronisation en arrière-plan
const bgSyncPlugin = new BackgroundSyncPlugin('gamePartyQueue', {
  maxRetentionTime: 24 * 60 // Garde les requêtes pendant 24h
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'gamePartySync') {
    event.waitUntil(bgSyncPlugin.replay());
  }
});

// Notification quand une synchronisation est terminée
self.addEventListener('backgroundsyncreplay', (event) => {
  if (event.queue.name === 'gamePartyQueue') {
    self.registration.showNotification('Synchronisation terminée', {
      body: 'Vos parties ont été synchronisées avec succès',
      icon: '/icon-192x192.png'
    });
  }
});