import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCDcZOJNDdW4phxXTB3JkmawOCUDT7axdk",
  authDomain: "khidmah-1a78a.firebaseapp.com",
  projectId: "khidmah-1a78a",
  storageBucket: "khidmah-1a78a.firebasestorage.app",
  messagingSenderId: "965499757354",
  appId: "1:965499757354:web:fdbf03b98a08230ff67453"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);