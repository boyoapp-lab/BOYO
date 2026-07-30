// services/firebaseConfig.ts

import { initializeApp } from "firebase/app";

import {
  initializeAuth
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getFirestore
} from "firebase/firestore";


const firebaseConfig = {

  apiKey: "AIzaSyBxGCZ-ioPgTxEoCXJi4NXbuzCbnxV46js",

  authDomain: "boyo-e6cfd.firebaseapp.com",

  projectId: "boyo-e6cfd",

  storageBucket: "boyo-e6cfd.firebasestorage.app",

  messagingSenderId: "951670918255",

  appId: "1:951670918255:web:ca340cc291d801e514519a"

};


const app = initializeApp(firebaseConfig);


// Authentification BOYO

export const auth = initializeAuth(app);


// Firestore BOYO

export const db = getFirestore(app);


export default app;