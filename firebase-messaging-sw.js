/* 조사모 앱 — 폰 알림 받기용 (앱을 닫아 둬도 알림이 뜨게 해 줘요) */
importScripts('config.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
if (self.JOSAMO_FIREBASE && self.JOSAMO_FIREBASE.apiKey) {
  firebase.initializeApp(self.JOSAMO_FIREBASE);
  firebase.messaging();
}
