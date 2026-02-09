import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeaAuU_u1qCuNkc1tAX5e0nWOWsFPTY34",
  authDomain: "grs-moveis.firebaseapp.com",
  projectId: "grs-moveis",
  storageBucket: "grs-moveis.firebasestorage.app",
  messagingSenderId: "270664489041",
  appId: "1:270664489041:web:a9d20ee82e4f10c4198070"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
