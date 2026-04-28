import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwNtBlFLRSRFEx8LeLhUgIoF0FTY2fUTk",
  authDomain: "rapid-crisis-responses.firebaseapp.com",
  projectId: "rapid-crisis-responses",
  storageBucket: "rapid-crisis-responses.firebasestorage.app",
  messagingSenderId: "40094300489",
  appId: "1:40094300489:web:709a5b6bedb8722b44c298",
  measurementId: "G-SVTD4CQJ9W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

console.log("Firebase initialized successfully");
export { app, analytics };
