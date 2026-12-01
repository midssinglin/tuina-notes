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
  // Gemini 模型（依序嘗試，前一個不存在就換下一個）
  models: ['gemini-3.8-flash', 'gemini-2.5-flash'],
  // App Check（Firebase AI Logic 2026-11-02 起必須）：reCAPTCHA Enterprise 網站金鑰（公開識別碼）；用 v3 金鑰時把 recaptchaType 改成 'v3'
  recaptchaKey: '6Lf8GQQuAAAAABuLqbuJlRwyAtqlRSggDlGfUWae',
  recaptchaType: 'enterprise',
  sdk: '12.19.0',
};

// 擁有者交換用：以擁有者瀏覽器的公鑰包住的內容金鑰（只有那台瀏覽器解得開）
window.TN_FB.keyDrop = {"kid": "fc4a0056", "w": "A1DKWaD5WbqLq4MJQ8q/Nxr2b35s0xXpg79M7M/45RhjZSvaHcKscyaf/epI+he7kkvKBKgAg+tY3zrXlmn7wRzJBX+zm2klMb7ehvxcnOaSZqSUY4NLYhouVG1oF8WdlONxHD5HlxpT7vRGrltZM3ffbYCmU9j2KpNHMTQKAAKxYJiUXl+gsFuK7koE39ZLY11WHb+RW6baIYSCwLWP3OeamFki+W4Jkkc10iNj+3ruQS4I9jq3wK8Yy/3F9SCwN6vQiZan5IWc0pyvCp9gvC1RWNWRMNEwFurzt8IZ7nsIKEhFDQf3PJ44lDTFM78DY+zqHmZls7Gf/JUnuBJMLg=="};
