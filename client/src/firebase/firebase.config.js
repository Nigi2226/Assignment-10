// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // Add this if using authentication

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZH9wm1iUm3qZIpcy-zWxQwB89tMk94wk",
  authDomain: "assignment-10-20b66.firebaseapp.com",
  projectId: "assignment-10-20b66",
  storageBucket: "assignment-10-20b66.firebasestorage.app",
  messagingSenderId: "759195317540",
  appId: "1:759195317540:web:76734011b4bdbc350e6fb1"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

// Export the app instance (required for AuthProvider)
export { firebaseApp };

// Optional: Export auth instance for use in hooks/components
export const auth = getAuth(firebaseApp);