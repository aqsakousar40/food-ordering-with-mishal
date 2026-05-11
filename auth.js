// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD317tVkq4TEhKXFZjVdwq_7L7_5R04Rh8",
  authDomain: "flavorhaven-foodapp.firebaseapp.com",
  projectId: "flavorhaven-foodapp",
  storageBucket: "flavorhaven-foodapp.firebasestorage.app",
  messagingSenderId: "425864178584",
  appId: "1:425864178584:web:19c2c29074082d8d3e99ed",
  measurementId: "G-GKLYV8FLH5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);