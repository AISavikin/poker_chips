/**
 * Service Worker для PWA калькулятора покерных фишек
 * Обеспечивает кэширование ресурсов и работу офлайн
 */

const CACHE_NAME = 'poker-chip-calculator-v1';
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './icons/5.png',
    './icons/10.png',
    './icons/25.png',
    './icons/50.png',
    './icons/100.png'
];

// Установка Service Worker и кэширование ресурсов
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Кэш открыт');
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.error('Ошибка кэширования:', error);
            })
    );
    // Принудительная активация нового Service Worker
    self.skipWaiting();
});

// Активация Service Worker и очистка старых кэшей
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Удаление старого кэша:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Взятие контроля над всеми страницами
    return self.clients.claim();
});

// Перехват запросов и возврат из кэша
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Возвращаем из кэша, если есть, иначе делаем сетевой запрос
                return response || fetch(event.request).catch(() => {
                    // Если сеть недоступна и нет в кэше, возвращаем базовую страницу
                    if (event.request.destination === 'document') {
                        return caches.match('./index.html');
                    }
                });
            })
    );
});

