// Lets the game start from the home screen without a connection. The newest page if there is one, else the last one seen.
// The large files are not in here: index.html keeps those itself (see "store").
const SHELL = 'flag-shell';
const FILES = ['./', 'play.html', 'shot.jpg', 'index.js', 'index.audio.worklet.js', 'index.audio.position.worklet.js', 'index.png', 'index.icon.png', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
	const u = new URL(e.request.url);
	if (e.request.method !== 'GET' || u.origin !== location.origin || /\.(data\d+|apk)$/.test(u.pathname)) return;
	e.respondWith(fetch(e.request).then((r) => {
		if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(SHELL).then((c) => c.put(e.request, copy))); }
		return r;
	}).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('play.html'))));
});
