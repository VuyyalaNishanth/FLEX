// Import Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Firebase config (from your console)
const firebaseConfig = {
  apiKey: "AIzaSyC0iVcams-gDLjBkoDroDgW9nfs-J6q5MQ",
  authDomain: "flex-27f0c.firebaseapp.com",
  projectId: "flex-27f0c",
  storageBucket: "flex-27f0c.firebasestorage.app",
  messagingSenderId: "531577719974",
  appId: "1:531577719974:web:1cfc65c85558df9c53b867",
  measurementId: "G-99ZGX3NQ7C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
