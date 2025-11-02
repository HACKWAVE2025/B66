// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAKCf1DG75HiBwVxS4ee1Tr3ZAhHPbQi-o",
  authDomain: "skillbridge-3b8ab.firebaseapp.com",
  projectId: "skillbridge-3b8ab",
  storageBucket: "skillbridge-3b8ab.firebasestorage.app",
  messagingSenderId: "314881130975",
  appId: "1:314881130975:web:4f8a829fdba4183a74446a",
  measurementId: "G-M1S9WYGHG9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);