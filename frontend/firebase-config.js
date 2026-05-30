// Import the Firebase apps you need from the CDN delivery network
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
// (Optional) If you plan to use authentication or a database later:
// import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
// import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAe3EHZAgm6weM1VVc0KhAqZFdQiin8ThE",
  authDomain: "campus-library-f6cbb.firebaseapp.com",
  projectId: "campus-library-f6cbb",
  storageBucket: "campus-library-f6cbb.firebasestorage.app",
  messagingSenderId: "84684622941",
  appId: "1:84684622941:web:e54964f0817961fffd91b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export it so your script.js or page scripts can reference it
export { app };