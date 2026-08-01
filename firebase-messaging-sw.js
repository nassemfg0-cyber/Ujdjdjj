importScripts("https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBXIxSFUIrd3GuatYlT5j1Yd-qzil6A0e4",
  authDomain: "nassem-ffd86.firebaseapp.com",
  projectId: "nassem-ffd86",
  storageBucket: "nassem-ffd86.firebasestorage.app",
  messagingSenderId: "273833327170",
  appId: "1:273833327170:web:44c0bd03f12aae570acbdb",
  measurementId: "G-DT58Y71TX3"
});

const messaging = firebase.messaging();

// استقبال الإشعارات في الخلفية وحين إغلاق الموقع
messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title || "رسالة جديدة من الدعم";
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon.png' // يمكنك وضع رابط أي صورة إيقونة هنا
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

