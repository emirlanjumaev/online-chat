import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, MenuItem, Typography } from "@mui/material";
import ChatMenu from "./ChatMenu";
import DeleteIcon from "@mui/icons-material/Delete";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/configs/firebase";
export default function ChannelMembers({ open, setOpen, channel, isCreator }) {
  const [searchInput, setSearchInput] = useState("");
  const [searchMember, setSearchMember] = useState(channel?.members);
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  async function deleteMember(uid) {
    try {
      const userDocRef = doc(db, "users", uid);

      const userDoc = (await getDoc(userDocRef)).data();
      if (!userDoc) {
        throw new Error(`Документ для пользователя ${uid} не найден`);
      }

      await updateDoc(doc(db, "users", uid), {
        subs: userDoc.subs.filter((item) => {
          console.log(item.channelId !== channel.id);

          return item.channelId !== channel.id;
        }),
      });

      await updateDoc(doc(db, "channels", channel.id), {
        members: channel.members.filter((item) => item.uid !== uid),
      });
    } catch (error) {
      console.log(error);
    }
  }

  const handleSearch = (e) => {
    const val = e.target.value.trim().toLowerCase();
    setSearchMember(
      val
        ? channel.members.filter((item) =>
            item?.displayName?.toLowerCase().includes(val)
          )
        : channel.members
    );
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <Typography variant="h5" className="p-2">
        Поиск
      </Typography>
      <div className="flex items-center gap-2 p-2 pt-0 ">
        <input
          onChange={handleSearch}
          className="border-2 outline-0 rounded-md w-full p-1"
          placeholder="Имя"
        />
        <Button variant="contained" color="success">
          Поиск
        </Button>
      </div>
      <List>
        {searchMember?.map((member, index) => {
          return (
            <ListItem
              key={member.uid}
              disablePadding
              className="bg-gray-300  mb-2 group"
            >
              <ListItemButton className="!flex !items-center !justify-between">
                <div className="flex items-center justify-between">
                  <ListItemIcon>
                    <AccountCircleIcon className="!text-4xl" />
                  </ListItemIcon>
                  <ListItemText primary={member.displayName} />
                </div>
                <div className="invisible  group-hover:visible transition-all opacity-0  group-hover:opacity-100">
                  <ChatMenu Icon={<MoreVertIcon className="text-black " />}>
                    <MenuItem
                      disabled={isCreator || channel.creatorId === member.uid}
                      onClick={() => deleteMember(member.uid)}
                      className="!text-[14px] !p-0 !m-0 !px-2 group"
                    >
                      <span>
                        <DeleteIcon className="!text-[20px] group-hover:text-red-700" />
                      </span>
                      <span className="ml-1 group-hover:text-red-700">
                        Удалить
                      </span>
                    </MenuItem>
                  </ChatMenu>
                </div>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider />
    </Box>
  );

  return (
    <div>
      <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
        {DrawerList}
      </Drawer>
    </div>
  );
}
