import { Box, Button, IconButton, MenuItem, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "@/configs/firebase";
import ChatMenu from "./ChatMenu";
import FormModal from "./FormModal";
import { useParams, useRouter } from "next/navigation";
import LogoutIcon from "@mui/icons-material/Logout";
import { useStore } from "@/contexts/StoreContext";
import { ChannelListListener } from "@/api/channelApi";
import { useAuth } from "@/contexts/AuthContext";
export default function ChannelList() {
  const { channels, searchChannel } = useStore();
  const { logout } = useAuth();

  const [isLoad, setisLoad] = useState(false);
  const [isFormModal, setIsFormModal] = useState(false);
  const [channelList, setChannelList] = useState(channels);

  const router = useRouter();
  const { channelId } = useParams();

  useEffect(() => {
    setChannelList(
      searchChannel
        ? channels.filter((item) =>
            item.name.toLowerCase().includes(searchChannel.trim().toLowerCase())
          )
        : channels
    );
  }, [searchChannel]);

  return (
    <>
      <FormModal isFormModal={isFormModal} setIsFormModal={setIsFormModal} />
      <div className="border-t-1 mt-4 pt-4  flex-1">
        <Box className="flex items-center justify-between">
          <Typography variant="h5">Каналы</Typography>

          <ChatMenu Icon={<AddCircleIcon className="text-white" />}>
            <MenuItem onClick={() => setIsFormModal(true)}>
              Новый Канал
            </MenuItem>
          </ChatMenu>
        </Box>

        <List
          sx={{ width: "100%", maxWidth: 360 }}
          className=" h-[calc(100vh-235px)] overflow-auto bg-gray-200 !p-0"
        >
          {channelList.map((channel) => {
            return (
              <React.Fragment key={channel.id}>
                <ListItem
                  onClick={() => router.push(`/${channel.id}`)}
                  key={channel.id}
                  className={
                    "hover:bg-amber-300 !py-3 block cursor-pointer " +
                    `${channelId == channel.id && " bg-amber-300"}`
                  }
                >
                  <ListItemAvatar>
                    <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg">
                      {channel.name[0].toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText>
                    <Typography
                      sx={{ color: "text.primary", display: "inline" }}
                    >
                      {channel.name}
                    </Typography>
                  </ListItemText>
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            );
          })}
        </List>
        <IconButton onClick={logout} color="success">
          <LogoutIcon className="text-red-600" />
        </IconButton>
      </div>
    </>
  );
}
