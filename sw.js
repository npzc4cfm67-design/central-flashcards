const CACHE='central-academico-v26';
const FILES=['./','./index.html','./styles.css','./ui.js','./scheduler.js','./privacidade.html','./db.js','./app.js','./study.js','./io.js','./images.js','./types.js','./panel.js','./tracks.js','./models.js','./controls.js','./picker.js','./topics.js','./topics-ui.js','./init.js','./motion.css','./motion.js','./manifest.webmanifest','./favicon.svg','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('central-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
