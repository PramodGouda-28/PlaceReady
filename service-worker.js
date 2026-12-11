
const CACHE_NAME = "placeready-v6";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./login.html",
  "./profile.html",
  "./resume.html",
  "./interview.html",
  "./aptitude.html",
  "./tracker.html",
  "./settings.html",
  "./company-preparation.html",
  "./placement-resources.html",
  "./daily-coding.html",

  // Authentication files
  "./js/auth.js",
  "./js/firebase.js",
  "./js/route-guard.js",
  "./js/auth-ui.js",

  // Existing JavaScript files
  "./js/daily-coding.js",
  "./js/app.js",
  "./js/resume.js",
  "./js/interview.js",
  "./js/aptitude.js",
  "./js/tracker.js",
  "./js/company-preparation.js",
  "./js/placement-resources.js",

  // PWA files
  "./manifest.json",
  "./css/style.css",
  "./css/responsive.css",
  "./css/print.css",
  "./assets/icons/placeready-192.png",
  "./assets/icons/placeready-512.png",
  "./assets/icons/placeready.svg",
  "./screenshots/desktop.png",
  "./screenshots/mobile.png"
];

// Save the main files for offline use
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

  self.skipWaiting();
});

// Use saved files when offline
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});

// Activate the new cache
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name.startsWith("placeready-") && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );

  self.clients.claim();
});

/* Handle incoming push notifications */
self.addEventListener("push", event => {
  let data = {
    title: "PlaceReady",
    body: "You have a new notification!"
  };

  if (event.data) {
    data = event.data.json();
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "./assets/icons/placeready-192.png",
      badge: "./assets/icons/placeready-192.png"
    })
  );
});

/* Open PlaceReady when notification is clicked */
self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("./index.html")
  );
});
