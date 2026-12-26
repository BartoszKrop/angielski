// Przy zmianie plików podbij numer wersji: bez tego telefon zostanie przy starej kopii.
// Najpierw kopia z telefonu. Nowa wersja pobiera się w tle i włącza przy następnym uruchomieniu (bez skipWaiting).
const V='angielski-v41';
const FILES=['./','index.html','css/style.css','manifest.webmanifest','icons/icon-192.png','js/profile.js','js/core.js','js/app.js','js/ikony.js','data/obrazki.js','data/vocab1.js','data/vocab2.js','data/vocab3.js','data/vocab4.js','data/sentences.js','data/dialogs.js','data/practice.js','data/grammar.js','data/grammar2.js','data/slang.js','data/path.js','data/readings.js','data/sounds.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('angielski-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}))));});
