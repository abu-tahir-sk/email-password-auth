// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCqNLg6oIZmPQi-tbLNx3HFFK4IfLeT1m4",
  authDomain: "email-password-auth-b67df.firebaseapp.com",
  projectId: "email-password-auth-b67df",
  storageBucket: "email-password-auth-b67df.firebasestorage.app",
  messagingSenderId: "33847186737",
  appId: "1:33847186737:web:284f07dacacac7dd358c10",
  measurementId: "G-3FKTM1NF8V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);