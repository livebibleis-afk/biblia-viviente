/* Service worker de Biblia Viviente.
 * La primera visita no precarga nada: así no se descarga el cascarón dos veces.
 * Unos segundos después de cargar, la página pide cachear el cascarón.
 * Los capítulos de texto y el audio se guardan cuando se piden.
 */
const SHELL_CACHE = 'bv-shell-v1';
const TEXT_CACHE = 'bv-chapter-text-v1';
const AUDIO_CACHE = 'bv-chapter-audio-v1';

const SHELL_URLS = [
  './',
  './index.html',
  './css/tailwind.css',
  './css/styles.css',
  './js/app.js',
  './js/podcast.js',
  './js/rvr-catalog.js',
  './js/podcast-catalog.js',
  './data/podcast/episodes.json',
  './data/podcast/cover.jpg',
  './fonts/inter-latin.woff2',
  './fonts/source-serif-4-latin.woff2'
];
// Home-screen files only. The serif face is cached the first time a chapter is opened.
const WARM_URLS = SHELL_URLS.filter((url) => !url.includes('source-serif'));

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => {
      if (key === SHELL_CACHE || key === TEXT_CACHE || key === AUDIO_CACHE) return false;
      return key.startsWith('bv-');
    }).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isChapterAudioRequest(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  const url = new URL(request.url);
  if (request.destination === 'audio') return true;
  return /\.(mp3|m4a|ogg|opus|wav)$/i.test(url.pathname) || /\/audio\//.test(url.pathname);
}

function isChapterText(url) {
  return /\/data\/rvr1909\/\d+\/\d+\.json$/.test(url.pathname);
}

function isSearchIndex(url) {
  return /\/data\/rvr1909\/search\.txt$/.test(url.pathname);
}

function isShell(url) {
  if (url.origin !== self.location.origin) return false;
  const path = url.pathname;
  return SHELL_URLS.some((item) => {
    if (item === './') return path.endsWith('/');
    const name = item.slice(1);
    return path.endsWith(name);
  });
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request).then((response) => {
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  }).catch((err) => {
    if (cached) return cached;
    throw err;
  });
  return cached || network;
}

self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'warm-shell') return;
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(WARM_URLS.map(async (url) => {
      try {
        const response = await fetch(url);
        if (response && response.ok) await cache.put(url, response);
      } catch (err) { /* un archivo que falte no tira el resto */ }
    }));
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (isChapterAudioRequest(request)) {
    event.respondWith((async () => {
      const cache = await caches.open(AUDIO_CACHE);
      const cached = await cache.match(request, { ignoreSearch: true, ignoreMethod: true });
      if (cached && request.method === 'GET') return cached;
      try {
        const response = await fetch(request);
        if (request.method === 'GET' && response.ok) cache.put(request, response.clone());
        return response;
      } catch (err) {
        if (cached) return cached;
        throw err;
      }
    })());
    return;
  }
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isChapterText(url) || isSearchIndex(url) || isShell(url) || request.mode === 'navigate') {
    const cacheName = (isChapterText(url) || isSearchIndex(url)) ? TEXT_CACHE : SHELL_CACHE;
    event.respondWith(staleWhileRevalidate(request, cacheName));
  }
});
