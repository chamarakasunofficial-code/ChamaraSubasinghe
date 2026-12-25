'use strict';
// Scope-isolated static cache. No user analytics, remote calls, or private data are stored.
const SCOPE=self.registration.scope;
const CACHE_PREFIX='cs-smart-portfolio:'+new URL(SCOPE).pathname+':';
const CACHE=CACHE_PREFIX+'v1';
const STATIC=['./','./index.html','./styles.css','./data.js','./app.js','./spatial.js','./smart.js','./resume.html','./manifest.webmanifest','./assets/chamara.png','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(STATIC.map(p=>new Request(new URL(p,SCOPE),{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const request=event.request;const u=new URL(request.url);if(request.method!=='GET'||u.origin!==new URL(SCOPE).origin||!u.href.startsWith(SCOPE))return;const isNav=request.mode==='navigate';event.respondWith((async()=>{const cache=await caches.open(CACHE);if(isNav){try{const response=await fetch(request);if(response.ok)return response;if(response.status!==503)return response;throw Error('Unavailable')}catch{return await cache.match(request,{ignoreSearch:true})||await cache.match(new URL('./index.html',SCOPE))||new Response('Offline: reopen the portfolio after connecting.',{status:503,headers:{'Content-Type':'text/plain'}})}}const match=await cache.match(request);if(match)return match;try{return await fetch(request)}catch{return new Response('Asset unavailable offline.',{status:503})}})())});
