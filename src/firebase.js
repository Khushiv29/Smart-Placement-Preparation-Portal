// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDy0gtJmb5hPpiMr-H4OPvao_v2S_C8dp8",
  authDomain: "placement-portal-b6e6e.firebaseapp.com",
  projectId: "placement-portal-b6e6e",
  storageBucket: "placement-portal-b6e6e.firebasestorage.app",
  messagingSenderId: "564745043342",
  appId: "1:564745043342:web:7386a40490a1e6011f38df",
  measurementId: "G-7W5LCV0HYG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);