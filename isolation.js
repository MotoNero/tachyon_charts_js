/* global self, fetch, Headers, Response, window, document, navigator, sessionStorage, URL -- a script of the browser */
// Isolates the pages of the live demo where the host sets no headers for it, such as GitHub Pages: as a page script it
// registers itself as a service worker and loads the page once more; as the service worker it gives every response
// of the demo the headers of cross-origin isolation, so that the pages have SharedArrayBuffer for data from workers.
// Pages that are isolated already, or a browser without service workers, keep going as they are.
if (typeof window === 'undefined') {
  self.addEventListener('install', () => {
    self.skipWaiting();
  });
  self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
  });
  self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') {
      return;
    }
    event.respondWith(
      fetch(request).then((response) => {
        if (response.status === 0) {
          return response;
        }
        const headers = new Headers(response.headers);
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
        headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      }),
    );
  });
} else if (!window.crossOriginIsolated && window.isSecureContext && 'serviceWorker' in navigator) {
  const script = document.currentScript;
  navigator.serviceWorker.register(script.src, { scope: new URL('./', script.src).href }).then(
    (registration) => {
      // Once the worker controls the page, a reload brings the headers; a flag keeps it from loading again and again.
      const reloaded = sessionStorage.getItem('tachyon-isolation') === '1';
      const reload = () => {
        if (!reloaded) {
          sessionStorage.setItem('tachyon-isolation', '1');
          window.location.reload();
        }
      };
      if (navigator.serviceWorker.controller) {
        reload();
      } else {
        registration.addEventListener('updatefound', () => {
          registration.installing?.addEventListener('statechange', (event) => {
            if (event.target.state === 'activated') {
              reload();
            }
          });
        });
      }
    },
    () => undefined,
  );
}
