// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBt_FsNC8epofKAARL_ptSuHDQHIuypPP0",
  authDomain: "ayusha-app.firebaseapp.com",
  projectId: "ayusha-app",
  storageBucket: "ayusha-app.firebasestorage.app",
  messagingSenderId: "566615928987",
  appId: "1:566615928987:web:e1c870317bd7aca835d63e",
  measurementId: "G-C40RSHXGW5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);