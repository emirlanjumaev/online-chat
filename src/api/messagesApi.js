import { db } from "@/configs/firebase";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

export const messagesQuery = (id) =>
  query(collection(db, `channels/${id}/messages`), orderBy("timestamp", "asc"));
