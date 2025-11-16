// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdc80k9Tws9jVkyziXeb_6nMmCuG5L2iU",
  authDomain: "geoquest-c39db.firebaseapp.com",
  projectId: "geoquest-c39db",
  storageBucket: "geoquest-c39db.firebasestorage.app",
  messagingSenderId: "1020462608376",
  appId: "1:1020462608376:web:5680a8b189dc1b1ff5b00d",
  measurementId: "G-P8KWB2LYGY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);