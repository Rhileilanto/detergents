// src/config.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAnOefErueZFkAcrgqjSJEZmPCpII2ODaE",
  authDomain: "peter-sirima.firebaseapp.com",
  projectId: "peter-sirima",
  storageBucket: "peter-sirima.appspot.com", // ✅ Fixed here: use ".appspot.com"
  messagingSenderId: "80240900986",
  appId: "1:80240900986:web:67443943bbeee559c074c3",
  measurementId: "G-3FEV5Q8JFF",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const storage = getStorage(app);
