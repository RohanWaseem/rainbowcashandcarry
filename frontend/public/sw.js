console.log("✅ Service Worker Loaded");

self.addEventListener("push", (event) => {
  console.log("📨 Push event received");

  const data = event.data?.json();

  self.registration.showNotification(data.title, {
    body: data.body,
    
     image: "/l.jpg",
    vibrate: [100, 50, 100],
  });
});
