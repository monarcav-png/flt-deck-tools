// saves FLT Deck Tools on the device so it opens without internet; change the number with every update
var P='fltdeck-',C=P+'v10',F=['./','index.html','style.css','app.js','plane.png','dim0.png','dim1.png','mflow.svg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/share-tech-mono.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
// only this app's old copies: the other apps on this site keep theirs
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf(P)===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
// newest version when online; the saved copy when offline, or after 3 seconds on a connection that does not answer
self.addEventListener('fetch',function(e){
 var u=new URL(e.request.url),base=new URL('./',self.location).pathname;
 if(e.request.method!=='GET'||u.origin!==self.location.origin||/^(duty-time|crew-rest|sim-notes|vnav-rnp)\//.test(u.pathname.slice(base.length)))return;
 var saved=caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true})});
 var net=fetch(e.request).then(function(r){if(r.ok&&!r.redirected){var c2=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(e.request,c2)}))}return r});
 var late=new Promise(function(ok){setTimeout(ok,3000)}).then(function(){return saved}).then(function(r){return r||net});
 e.respondWith(Promise.race([net,late]).catch(function(){return saved.then(function(r){return r||Response.error()})}));
});
