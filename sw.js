// La página ya no se instala como app. Este archivo queda solo para que los
// teléfonos que abrieron la versión anterior retiren lo que guardaron.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rubrica-contacto-')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
