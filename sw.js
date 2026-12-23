// Al cambiar archivos, sube el número de versión.
const P='rubrica-contacto-',C=P+'v3',F=['./','qrcode.js','fuente.woff2','manifest.webmanifest','privacidad.html','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(P)&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.open(C).then(c=>c.match(new URL(r.url).pathname.endsWith('/privacidad.html')?'privacidad.html':'./'))));
 else e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r)))});
