import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsZV1wci5okHAtMGsMjD8GNvUCmhOEJsg",
  authDomain: "e-tiket-travel-3c38c.firebaseapp.com",
  projectId: "e-tiket-travel-3c38c",
  storageBucket: "e-tiket-travel-3c38c.appspot.com",
  messagingSenderId: "1066270684528",
  appId: "1:1066270684528:web:2a54d7b7c2c13f0e80cbb5",
  measurementId: "G-E3JFDZ43FT"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage, firebaseConfig, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, query, where, ref, uploadBytes, getDownloadURL };