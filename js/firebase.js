
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCjub6EPymoGq95bWEV6eKbo7xxXwnlC3k",
    authDomain: "placeready-632ff.firebaseapp.com",
    projectId: "placeready-632ff",
    storageBucket: "placeready-632ff.firebasestorage.app",
    messagingSenderId: "438942935665",
    appId: "1:438942935665:web:289ecd5db4952c3b7409d0",
    measurementId: "G-GR7H1ZW44J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Firestore
const db = getFirestore(app);

// Export Firebase services and authentication functions
export {
    auth,
    provider,

    // Existing authentication functions
    signInWithPopup,
    signOut,
    onAuthStateChanged,

    // New email/password authentication functions
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    updateProfile,

    // Existing Firestore functions
    db,
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where
};
