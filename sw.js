const cacheName = 'parking-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  'https://cdn-icons-png.flaticon.com'
];

// Instala o Service Worker e guarda os arquivos no cachê do celular
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      console.log('Arquivos guardados no dispositivo!');
      return cache.addAll(assets);
    })
  );
});

// Faz o jogo carregar do dispositivo quando estiver sem internet
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});
