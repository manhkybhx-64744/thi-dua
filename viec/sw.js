// Vỏ app "Kỷ Luật Thép" (việc cá nhân). Chỉ dọn bộ nhớ đệm của chính app này.
var V='klt-v2',VO=['./','index.html','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(VO)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('klt-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET'||u.pathname.indexOf(new URL('./',location).pathname)!==0)return;
e.respondWith(caches.open(V).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(m){var n=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});if(m){n.catch(function(){});return m}return n})}))});
