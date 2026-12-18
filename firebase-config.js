// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyBQwbjESc1OHMo_IcVhjqLZpCQjyHAIBmk",
  authDomain: "lost-and-found-2393d.firebaseapp.com",
  projectId: "lost-and-found-2393d",
  storageBucket: "lost-and-found-2393d.firebasestorage.app",
  messagingSenderId: "504773434254",
  appId: "1:504773434254:web:0c3ee74957fc052e9ba2df"
};



// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
