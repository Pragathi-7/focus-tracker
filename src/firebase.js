import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

import {
  getFirestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB-EA9oEFaeZqksMYT9W-gzY2ahaRSItMI",
  authDomain:
    "focus-tracker-47a2b.firebaseapp.com",
  projectId: "focus-tracker-47a2b",
  storageBucket:
    "focus-tracker-47a2b.firebasestorage.app",
  messagingSenderId: "176029941404",
  appId:
    "1:176029941404:web:639fa9477b9f0422803759",
};

const app =
  initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

export const provider =
  new GoogleAuthProvider();

export const db =
  getFirestore(app);