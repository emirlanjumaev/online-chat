// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmvjk-VkO9PBPaNyucn4GGAMHwWM__ZuI",
  authDomain: "chat-6a86b.firebaseapp.com",
  projectId: "chat-6a86b",
  storageBucket: "chat-6a86b.appspot.com",
  messagingSenderId: "499668128375",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
