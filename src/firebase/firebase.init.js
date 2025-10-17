// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ import getAuth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKjizSgRvngGqBqGG6DBjoVhPcMF_zyaQ",
  authDomain: "auth-tuto-5ba66.firebaseapp.com",
  projectId: "auth-tuto-5ba66",
  storageBucket: "auth-tuto-5ba66.firebasestorage.app",
  messagingSenderId: "47666307109",
  appId: "1:47666307109:web:d24350e49d9ae7fb80dfcc",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication and export it
export const auth = getAuth(app);

export default app;
