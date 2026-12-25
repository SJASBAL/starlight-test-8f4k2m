// 옛 주소. 옛 게임을 담아 둔 기기도 새 주소(v2/)로 보낸다. 새 게임이 담아 둔 것은 건드리지 않는다.
const HOME=self.registration.scope,NEW=HOME+'v2/'
const isOld=url=>[HOME,HOME+'index.html'].includes(url.split(/[?#]/)[0])
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await caches.delete('workbox-precache-v2-'+HOME)
 await self.clients.claim()
 for(const page of await self.clients.matchAll({type:'window'}))if(isOld(page.url))await page.navigate(NEW).catch(()=>undefined)
})()))
// 인터넷이 없어도 넘어간다. 새 주소는 새 게임의 워커가 맡는다.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&isOld(e.request.url))e.respondWith(Response.redirect(NEW,302))})
