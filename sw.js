// Danddee Handdee home + study deck offline cache. Bump VERSION on every update.
// Also clears the old YBCY cache from when the family plan lived at the top of the site.
const VERSION='hd-v10';
const FILES=['/','/index.html','/deck/','/radios/','/radios/training/','/radios/ra87/','/radios/dm32uv/','/radios/uv5r/','/radios/help/','/radios/uv21hb/','/radios/programmers/','/manifest.webmanifest','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^ybcy-v\d+$/.test(x)||(x.startsWith('hd-v')&&x!==VERSION)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/family/'))return;
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('/'):undefined))))});
