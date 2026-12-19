var C='jobs-shell-v2';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html'])}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x==='jobs-shell-v1'}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(res){
  if(!res.ok)throw new Error('Page unavailable');
  var cp=res.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,cp)}).catch(function(){}));return res;
 }).catch(function(){return caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){return m||c.match('index.html')})})}));
});
