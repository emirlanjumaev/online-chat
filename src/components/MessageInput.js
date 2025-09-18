import { auth, db } from "@/configs/firebase";
import { Button } from "@mui/material";
import { addDoc, collection } from "firebase/firestore";
import React, { useState } from "react";

export default function MessageInput({ channelId }) {
  const [newMassage, setNewMassage] = useState("");
  const sendMessage = async () => {
    if (newMassage.trim()) {
      await addDoc(collection(db, `channels/${channelId}/messages`), {
        text: newMassage,
        userId: auth.currentUser.uid,
        username: auth.currentUser.displayName,
        timestamp: new Date(),
      });
      setNewMassage("");
    }
  };

  return (
    <div className="flex items-stretch gap-x-2 relative">
      <textarea
        value={newMassage}
        onChange={(e) => setNewMassage(e.target.value)}
        className="bg-white text-black flex-1 outline-0 rounded-md px-2"
        placeholder="Something..."
        rows={5}
      />
      <Button
        onClick={sendMessage}
        className=""
        variant="contained"
        color="success"
      >
        Отправить
      </Button>
    </div>
  );
}
