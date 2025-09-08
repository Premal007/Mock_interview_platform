// Import the functions you need from the SDKs you need
import { initializeApp,getApp,getApps } from "firebase/app";
import  {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD-YjUFuvqbLvUYS05Emu9v5seGxPk7u98",
    authDomain: "prepwise-92d2b.firebaseapp.com",
    projectId: "prepwise-92d2b",
    storageBucket: "prepwise-92d2b.firebasestorage.app",
    messagingSenderId: "823400875045",
    appId: "1:823400875045:web:dedced933c54bb78d6abcc",
    measurementId: "G-TLGBYZP7EV"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);