/*
  ShotCard Service Worker
  Version 0.2.0

  Offline application shell
*/

"use strict";

const CACHE_NAME = "shotcard-v0.2.0";

const APP_PATH = "/ShotCard2/";

const FILES_TO_CACHE = [
  APP_PATH,
  APP_PATH + "index.html",
  APP_PATH + "styles.css",
  APP_PATH + "app.js",
  APP_PATH + "manifest.webmanifest",
  APP_PATH + "icon-192.png",
  APP_PATH + "icon-512.png"
];

/*
  Install service worker and cache files
*/

self.addEventListener("install", event => {

  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

});

/*
  Activate and remove old ShotCard caches
*/

self.addEventListener("activate", event => {

  event.waitUntil(
    (async () => {

      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter(name =>
            name.startsWith("shotcard-") &&
            name !== CACHE_NAME
          )
          .map(name => caches.delete(name))
      );

      await self.clients.claim();

    })()
  );

});

/*
  Serve cached files when offline
*/

self.addEventListener("fetch", *vent => {

  const request = event*request;

  if (request.method !==*"GET") {
    return;
  }

  const *rl = new URL(request.url);

  if (*rl.origin !== self.location.origin* {
    return;
  }

  if (!url.pat*name.startsWith(APP_PATH)) {
    r*turn;
  }

  event.respondWith(
  * (async () => {

      const cache*= await caches.open(CACHE_NAME);

*     const cachedResponse = await *ache.match(request);

      if (ca*hedResponse) {
        return cach*dResponse;
      }

      try {

 *      const response = await fetch*request);

        if (response.ok* {
          await cache.put(
    *       request,
            respon*e.clone()
          );
        }

*       return response;

      } c*tch (error) {

        if (request*mode === "navigate") {

          *onst offlinePage =
            awa*t cache.match(
              APP_P*TH + "index.html"
            );

*         if (offlinePage) {
      *     return offlinePage;
         *}

        }

        return Respo*se.error();

      }

    })()
  )*

});
