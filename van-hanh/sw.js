// Vỏ app "BHX Vận hành" (khung, icon). Chỉ dọn bộ nhớ đệm của chính app này, không đụng app Thi đua.
var V='bhx-vh-v10',VO=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(VO)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('bhx-vh-')===0&&x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
// Lấy bản đã lưu trước cho nhanh, đồng thời tải bản mới cho lần sau
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(u.searchParams.has('tk'))return;   // 28/12: không lưu cache URL có mã đăng nhập
if(u.origin!==location.origin||e.request.method!=='GET'||u.pathname.indexOf(new URL('./',location).pathname)!==0||/\/exec$/.test(u.pathname))return;
e.respondWith(caches.open(V).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(m){var n=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});if(m){n.catch(function(){});return m}return n})}))});