/* ─────────────────────────────────────────────────────────────
   조사모 앱 — 연결 설정 (josamo-365d4)
   ───────────────────────────────────────────────────────────── */
self.JOSAMO_FIREBASE = {
  apiKey: "AIzaSyAjkLYeQXbaAZ12HlokJt-XB7Mpv8kQ_2w",
  authDomain: "josamo-365d4.firebaseapp.com",
  projectId: "josamo-365d4",
  storageBucket: "josamo-365d4.firebasestorage.app",
  messagingSenderId: "695706318034",
  appId: "1:695706318034:web:bea5bbd91b52821eab290b"
};

/* 폰 알림 설정 — 푸시 설정 안내서 3·5단계에서 받은 값을 넣어요 (비어 있으면 폰 알림 기능이 숨겨져요) */
self.JOSAMO_VAPID = "BOxNwoNQrW4s5K5RShSPBnptFhLvEj2SQStuK3WLbu_igtsUhV1_hzZc_o99TdCX4gj0kb-YN_eonmGofOlUTZI";      // Firebase 웹 푸시 인증서 키 (B로 시작하는 긴 글자)
self.JOSAMO_PUSH_URL = "https://josamo-push.moonshader.workers.dev";   // Cloudflare 알림 서버 주소 (https://....workers.dev)
