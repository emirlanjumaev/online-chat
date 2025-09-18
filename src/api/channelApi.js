import { db } from "@/configs/firebase";
import { useStore } from "@/contexts/StoreContext";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

export const channelListQuery = query(collection(db, "channels"));
export const ChannelListListener = (setData) => {
  const unsubs = onSnapshot(channelListQuery, (snapshot) => {
    setData(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
  return { unsubs };
};

export const getCurrentChannel = async (id) => {
  const currentChannelQuery = doc(db, "channels", id);
  let res = await getDoc(currentChannelQuery);
  return res.data();
};

export async function subsChannel({ currentChannel, user, set }) {
  try {
    await updateDoc(doc(db, "users", user.uid), {
      subs: [
        ...user?.subs,
        { channelId: currentChannel?.id, name: currentChannel.name },
      ],
    });
    await updateDoc(doc(db, "channels", currentChannel?.id), {
      members: [
        ...currentChannel.members,
        { uid: user.uid, displayName: user.displayName },
      ],
    });
    // const isUserSubs = !user?.subs?.find(
    //   (item) => item.channelId === currentChannel?.id
    // );
    // setIsUserSubs(!isUserSubscribe);
  } catch (error) {
    console.log(error);
  }
}

export async function deleteChannel({ currentChannel, user }) {
  try {
    await deleteDoc(doc(db, "channels", currentChannel?.id));
  } catch (error) {
    console.log(error);
  }
}

export async function unSubscribe({ currentChannel, user }) {
  try {
    await updateDoc(doc(db, "users", user?.uid), {
      subs: user.subs.filter((item) => {
        return item.channelId !== currentChannel.id;
      }),
    });
    await updateDoc(doc(db, "channels", currentChannel?.id), {
      members: currentChannel.members.filter((member) => {
        return member.uid !== user.uid;
      }),
    });
  } catch (error) {
    console.log(error);
  }
}
