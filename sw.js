const CACHE="pakistan-guide-v18";
const ASSETS=["./","./index.html","./styles.css","./app.js","./data.js","./scenarios.js","./help.js","./mera.js","./blog.js","./famous.js","./business.js","./achievements.js","./leaders.js","./mulk.js","./radio.js","./shehri.js","./signs.js","./nav.js","./images/logo.svg","./images/rights.svg","./images/safety.svg","./images/overseas.svg","./images/tourism.svg","./privacy.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/apple-touch-icon.png","./icons/favicon-32.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match("./index.html"))));
});
