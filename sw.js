var C="trip-v4",OK=[location.origin];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll([
  "./","./index.html","./manifest.json",
  "./sync.js","./souvenir.js",
  "./assets/js/tailwind-play.js","./assets/js/vue.global.prod.js","./assets/js/supabase.min.js",
  "./assets/css/all.min.css","./assets/css/fonts.css"
])}).catch(function(){}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||!OK.some(function(o){return r.url.indexOf(o)===0}))return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./index.html")})}))});
