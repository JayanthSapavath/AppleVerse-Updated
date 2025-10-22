// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your Firebase configuration
// You'll need to replace these with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyDFDd9pxB9BPOQf0tixrKba-Og9_fpmftY",
  authDomain: "appleverse-90a85.firebaseapp.com",
  projectId: "appleverse-90a85",
  storageBucket: "appleverse-90a85.firebasestorage.app",
  messagingSenderId: "692336215213",
  appId: "1:692336215213:web:406da3d482b9fbf2df7224"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Firebase Storage and get a reference to the service
export const storage = getStorage(app);

export default app;
