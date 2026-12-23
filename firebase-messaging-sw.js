
importScripts(
  "https://www.gstatic.com/firebasejs/11.6.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.6.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyA-Q2p5KIK7cd0UuhBnt-7J1qOzWhgM5jM",
  authDomain: "studyhub-c3e73.firebaseapp.com",
  projectId: "studyhub-c3e73",
  storageBucket: "studyhub-c3e73.firebasestorage.app",
  messagingSenderId: "832838297655",
  appId: "1:832838297655:web:25bb88ee7f7ac361b8b7b2",
  measurementId: "G-MW2Z0M9RYB"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || "StudyHub – नया अपडेट";

  const options = {
    body: payload.notification?.body || "नया अपडेट उपलब्ध है।",
    icon: "/logo.png",
    badge: "/logo.png"
  };

  self.registration.showNotification(title, options);
});
