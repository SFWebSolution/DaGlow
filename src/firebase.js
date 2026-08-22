import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, setDoc, getDocs } from 'firebase/firestore';

// Your web app's Firebase configuration provided for DaGlow Store
const firebaseConfig = {
  apiKey: "AIzaSyCFg-3C9ZMSlZEYUyxyNp5ipTma3PsFkvI",
  authDomain: "schoolattendanceapp-c3036.firebaseapp.com",
  projectId: "schoolattendanceapp-c3036",
  storageBucket: "schoolattendanceapp-c3036.firebasestorage.app",
  messagingSenderId: "938267213218",
  appId: "1:938267213218:web:85bab689b67e51121446fb"
};

// Initialize Firebase
let db = null;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (e) {
  console.log("Firebase initialized with local fallback:", e);
}

export { db, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, setDoc, getDocs };
