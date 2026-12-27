/* Firebase 設定（網頁用的 Firebase 設定是公開識別碼，不是密碼；資料安全由 firestore.rules 把關） */
window.TN_FB = {
  config: {
    apiKey: 'AIzaSyBNLSdp0zYgg8wgap4Z5z2u1WsW_M7Jk7k',
    authDomain: 'tuina-notes.firebaseapp.com',
    projectId: 'tuina-notes',
    storageBucket: 'tuina-notes.firebasestorage.app',
    messagingSenderId: '64776396467',
    appId: '1:64776396467:web:34e9c889c11fe24f8b1ac6',
  },
  // 網站擁有者：Firebase Authentication 的使用者 UID（firestore.rules 也要填同一個）
  ownerUid: 'bEQ8JvmPHEORpIoOFEoh46V4E473',
  // Gemini 模型（依序嘗試，前一個不存在、忙碌或額度用完就換下一個）；2026-12-28 實測：3.5 Flash-Lite 一題 3–6 秒、3.8 Flash 一題 1–3 分鐘，答覆品質相近，所以 Flash-Lite 放第一；Gemini 2.5 自 2026-12-01 起會被自動轉到新模型，只留作最後備用
  models: ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-2.5-flash'],
  // App Check（Firebase AI Logic 2026-11-02 起必須）：reCAPTCHA Enterprise 網站金鑰（公開識別碼）；用 v3 金鑰時把 recaptchaType 改成 'v3'
  recaptchaKey: '6Lf8GQQuAAAAABuLqbuJlRwyAtqlRSggDlGfUWae',
  recaptchaType: 'enterprise',
  sdk: '12.19.0',
};
