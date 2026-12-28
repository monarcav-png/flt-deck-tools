var P='crewrest-',C=P+'v1',F=['./','index.html','manifest.webmanifest','crewrest-192.png','crewrest-180.png','fonts/b612-400.woff2','fonts/b612-700.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
// only this app's old caches: the other apps on this site keep theirs
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf(P)===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2)})}return r}).catch(function(){return caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true})})}))});
