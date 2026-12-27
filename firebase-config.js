import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YAHAN_API_KEY",
  authDomain: "YAHAN_AUTH_DOMAIN",
  projectId: "YAHAN_PROJECT_ID",
  storageBucket: "YAHAN_STORAGE_BUCKET",
  messagingSenderId: "YAHAN_SENDER_ID",
  appId: "YAHAN_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
