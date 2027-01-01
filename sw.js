/* Muqova va mundarijani offline saqlash. Versiyani o'zgartirsangiz, kesh yangilanadi. */
var V='chz8-v1';
var CORE=['./','index.html','manifest.webmanifest',
 'assets/roboto-condensed.woff2','assets/muqova-keng.webp','assets/muqova-tik.webp',
 'assets/muqova-harakat-poster.webp','assets/qr-belgi.webp','assets/mundarija-keng.webp','assets/mundarija-tik.webp',
 'assets/girih-niqob.png','assets/doira.png','assets/ikonka-192.png','assets/ikonka-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.has('range'))return;
  if(e.request.mode==='navigate'){ /* sahifa: avval internet, bo'lmasa kesh */
    e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(V).then(function(x){x.put('index.html',c)});return r}).catch(function(){return caches.match('index.html')}));return}
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){if(n.ok){var c=n.clone();caches.open(V).then(function(x){x.put(e.request,c)})}return n})}));
});
