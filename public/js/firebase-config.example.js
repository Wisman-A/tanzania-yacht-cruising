/**
 * Tanzania Yacht Cruising — Firebase Web SDK config (TEMPLATE)
 *
 * Hatua:
 *   1. Nakili faili hii:  cp public/js/firebase-config.example.js public/js/firebase-config.js
 *   2. Firebase Console → Project settings (⚙) → Your apps → Web app → SDK setup and configuration → Config
 *   3. Badilisha thamani zote hapa chini na config halisi ya project yako.
 *
 * TANGAZO: Firebase web config (apiKey, projectId, n.k.) SI siri — inaonekana kwenye browser.
 * Usalama wa data unalindwa na firestore.rules, storage.rules na App Check.
 * KAMWE usiweke service account JSON au siri nyingine yoyote kwenye faili hii au kwenye public/.
 */
window.FIREBASE_CONFIG = {
  apiKey: "REPLACE_WITH_API_KEY",
  authDomain: "tanzania-yacht-cruising.firebaseapp.com",
  projectId: "tanzania-yacht-cruising",
  storageBucket: "tanzania-yacht-cruising.firebasestorage.app",
  messagingSenderId: "REPLACE_WITH_SENDER_ID",
  appId: "REPLACE_WITH_APP_ID",
  measurementId: "REPLACE_WITH_MEASUREMENT_ID"
};
