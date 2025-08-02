import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Add ImportMetaEnv type for Vite or similar environments
interface ImportMetaEnv {
  readonly DEV: boolean;
  // add other env variables if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-0g9beyJ5ZqhIknCbX2xEb9pwz5xN5cA",
  authDomain: "multivers-insights.firebaseapp.com",
  projectId: "multivers-insights",
  storageBucket: "multivers-insights.appspot.com",
  messagingSenderId: "463373921087",
  appId: "1:463373921087:web:bdd3a2177f0518512a418a",
  measurementId: "G-XF38P67SFJ"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Connect to emulators if in development environment
if (import.meta.env.DEV) {
  try {
    // Uncomment these lines if you're using Firebase emulators locally
    // connectAuthEmulator(auth, 'http://localhost:9099');
    // connectFirestoreEmulator(db, 'localhost', 8080);
    console.log('Firebase initialized in development mode');
  } catch (error) {
    console.error('Error connecting to Firebase emulators:', error);
  }
}

export { auth, db };
export default app;