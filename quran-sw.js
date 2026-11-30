const V='noor-q-v1';const SHELL=['quran.html','quran-data0.js','quran-data1.js','quran.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('noor-q-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
const own=u.origin===location.origin&&/\/noor\/quran/.test(u.pathname);
const font=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
if(!own&&!font)return;
e.respondWith(caches.match(e.request).then(r=>{const f=fetch(e.request).then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp))}return n}).catch(()=>r);return r||f}))});
