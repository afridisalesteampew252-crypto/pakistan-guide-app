const CACHE="pakistan-guide-v28";
const ASSETS=["./","./index.html","./styles.css","./app.js","./data.js","./scenarios.js","./help.js","./mera.js","./blog.js","./famous.js","./business.js","./achievements.js","./leaders.js","./mulk.js","./radio.js","./shehri.js","./signs.js","./heroes.js","./islam.js","./quick60.js","./betting.js","./community-config.js","./community.js","./nav.js","./images/heroes/jinnah.jpg","./images/heroes/iqbal.jpg","./images/heroes/fatima.jpg","./images/heroes/liaquat.jpg","./images/heroes/sirsyed.jpg","./images/heroes/salam.jpg","./images/heroes/edhi.jpg","./images/heroes/ruth.jpg","./images/heroes/malala.jpg","./images/heroes/arshad.jpg","./images/heroes/benazir.jpg","./images/heroes/minhas.jpg","./images/logo.svg","./images/rights.svg","./images/safety.svg","./images/overseas.svg","./images/tourism.svg","./privacy.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/apple-touch-icon.png","./icons/favicon-32.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  // Never intercept/cache cross-origin traffic (Supabase community API/auth):
  // it must stay fresh and private, not sit in Cache Storage after logout.
  if(e.request.method!=="GET"||url.origin!==self.location.origin)return;
  if(e.request.mode==="navigate"){
    // Network-first pages so updates/disclaimer fixes show; offline fallback.
    e.respondWith(fetch(e.request).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy))}
      return res;
    }).catch(()=>caches.match("./index.html")));
    return;
  }
  // Same-origin static assets: stale-while-revalidate (instant + offline,
  // refreshed in background). Only successful responses are cached.
  e.respondWith(caches.open(CACHE).then(async cache=>{
    const hit=await cache.match(e.request);
    const fresh=fetch(e.request).then(res=>{
      if(res.ok)cache.put(e.request,res.clone());
      return res;
    });
    if(hit){e.waitUntil(fresh.catch(()=>{}));return hit}
    return fresh;
  }));
});
