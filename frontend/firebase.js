
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vingo-food-delivery-ccfd6.firebaseapp.com",
  projectId: "vingo-food-delivery-ccfd6",
  storageBucket: "vingo-food-delivery-ccfd6.firebasestorage.app",
  messagingSenderId: "476443279753",
  appId: "1:476443279753:web:fd5f8ce8b8cbf4baa66158",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Google Authentication
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account",
});

export { app, auth, googleProvider };
