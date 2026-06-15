// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC-OvxHv90nCSdndxLR2YQ9bPW8_Ijwu_c",
  authDomain: "fir-project-2a6b6.firebaseapp.com",
  projectId: "fir-project-2a6b6",
  storageBucket: "fir-project-2a6b6.firebasestorage.app",
  messagingSenderId: "906958448016",
  appId: "1:906958448016:web:8da71d3e2b1282012abf15",
  measurementId: "G-3W8EXSKT7F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);