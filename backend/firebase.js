import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyDkhOtVHs4fdF-H6dl5oMwEWwo-mdnLOiM",
  authDomain: "madapp-aef6c.firebaseapp.com",
  databaseURL:"https://madapp-aef6c-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "madapp-aef6c",
  storageBucket: "madapp-aef6c.firebasestorage.app",
  messagingSenderId: "341457611024",
  appId: "1:341457611024:web:25bf30431e0d0eac159d95"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
