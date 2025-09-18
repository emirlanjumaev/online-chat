import { db } from "@/configs/firebase";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";

export async function getUser({ currentUser, setUser, setLoading }) {
  const userDoc = doc(db, "users", currentUser.uid);

  onSnapshot(userDoc, (onSnapShot) => {
    setUser({ ...currentUser, ...onSnapShot.data() });
    setLoading(false);
  });
}
