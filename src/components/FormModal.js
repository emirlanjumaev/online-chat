import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import {
  collection,
  onSnapshot,
  addDoc,
  setDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "@/configs/firebase";
import { getAuth, updateProfile } from "firebase/auth";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/contexts/StoreContext";

export default function FormModal({ isFormModal, setIsFormModal }) {
  const [newChannelName, setNewChannelName] = React.useState("");
  const { user } = useAuth();
  const { router, setChatLoading } = useStore();

  const handleClose = () => {
    setIsFormModal(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createChannel();
    handleClose();
  };

  const createChannel = async () => {
    setChatLoading(true);
    if (newChannelName.trim()) {
      try {
        const channelRef = await addDoc(collection(db, "channels"), {
          name: newChannelName,
          creatorId: user.uid,
          members: [{ uid: user.uid, displayName: user.displayName }],
        });
        setNewChannelName("");
        router(channelRef.id);
        updateDoc(doc(db, "users", user.uid), {
          subs: [
            ...user.subs,
            { channelId: channelRef.id, name: newChannelName },
          ],
        });
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <React.Fragment>
      <Dialog
        open={isFormModal}
        onClose={handleClose}
        maxWidth={"sm"}
        fullWidth
      >
        <DialogTitle>Название Канала</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              value={newChannelName}
              onChange={(e) => setNewChannelName(e.target.value)}
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="Название"
              type="text"
              fullWidth
              variant="standard"
              placeholder="Название..."
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="subscription-form">
            Subscribe
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
