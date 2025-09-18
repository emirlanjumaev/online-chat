import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import MessageInput from "./MessageInput";
import CircularProgress from "@mui/material/CircularProgress";

import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/configs/firebase";
import { useAuth } from "@/contexts/AuthContext";
import ChatMenu from "./ChatMenu";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ChannelMembers from "./ChannelMembers";
import { useStore } from "@/contexts/StoreContext";
import { messagesQuery } from "@/api/messagesApi";
import { deleteChannel, subsChannel, unSubscribe } from "@/api/channelApi";

export default function Channel() {
  const [messages, setMessages] = useState([]);
  const [isUserSubscribe, setIsUserSubs] = useState(null);
  const { user } = useAuth();
  const [isDraw, setIsDraw] = React.useState(false);
  const bottomRef = useRef(null);
  const { currentChannel, chatLoading, setChatLoading } = useStore();

  React.useEffect(() => {
    const unsubscribeMessages = onSnapshot(
      messagesQuery(currentChannel?.id),
      (snapshot) => {
        setMessages(
          snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        );

        setTimeout(() => {
          bottomRef.current?.scrollIntoView({
            behavior: "smooth",
            alignToTop: true,
          });
        }, [10]);
      }
    );

    const isUserSubs = !user?.subs?.find(
      (item) => item.channelId === currentChannel?.id
    );
    setIsUserSubs(isUserSubs);

    return () => {
      unsubscribeMessages();
    };
  }, [user, currentChannel?.id]);

  return (
    <Grid container className="h-full">
      {chatLoading ? (
        <>
          <div className="w-full h-full flex justify-center items-center bg-black/50">
            <CircularProgress />
          </div>
        </>
      ) : (
        <>
          <ChannelMembers
            open={isDraw}
            setOpen={setIsDraw}
            channel={currentChannel}
            isCreator={user.uid !== currentChannel?.creatorId}
          />
          <Grid item size={12} className="bg-secondary py-2 px-4">
            {currentChannel && (
              <Box className="flex items-center justify-between">
                <Box className="flex items-center  gap-x-4">
                  <Avatar>{currentChannel?.name[0].toUpperCase()}</Avatar>
                  <Typography variant="h5">{currentChannel?.name}</Typography>
                </Box>
                <ChatMenu Icon={<MoreVertIcon className="text-white" />}>
                  <MenuItem
                    className="!bg-gray-300 hover:!bg-gray-400"
                    onClick={() => setIsDraw(true)}
                  >
                    Посмотреть участников
                  </MenuItem>
                  <MenuItem
                    disabled={user.uid !== currentChannel?.creatorId}
                    className="!bg-gray-300 !mt-1 hover:!bg-gray-400"
                    onClick={() => deleteChannel({ currentChannel })}
                  >
                    Удалить Канал
                  </MenuItem>
                  <MenuItem
                    disabled={user.uid === currentChannel?.creatorId}
                    className="!bg-gray-300 !mt-1 hover:!bg-gray-400"
                    onClick={() => unSubscribe({ currentChannel, user })}
                  >
                    Отписаться
                  </MenuItem>
                </ChatMenu>
              </Box>
            )}
          </Grid>
          <Grid
            item
            size={12}
            className="bg-primary max-h-[calc(100vh-250px)] h-full overflow-auto px-4 relative"
          >
            <Button
              hidden={!isUserSubscribe}
              className="!ml-[50%] translate-x-[-50%] !mt-[30%] inline-block"
              variant="contained"
              onClick={() => {
                subsChannel({ currentChannel, user });
                setChatLoading(true);
              }}
            >
              Подписатся
            </Button>
            <List sx={{ width: "100%" }} hidden={isUserSubscribe}>
              {messages.map((message) => {
                const isOwn = user.uid === message.userId;
                return (
                  <ListItem
                    key={message.id}
                    disableGutters
                    className={
                      isOwn ? "!justify-end" : "justify-start" + " mt-4 "
                    }
                  >
                    <Box className="border-white/30 border-1 py-1 px-3 rounded-md">
                      <Box className="flex items-center">
                        <ListItemAvatar className="!min-w-[35px]">
                          <Avatar className="!size-[25px] !text-[13px]">
                            A
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={isOwn ? "Вы" : `${message.username}`}
                          className="!text-[12px]"
                        />
                      </Box>
                      <Box className="max-w-[500px] border-t border-white/30 mt-1 pt-1">
                        {message.text}
                      </Box>
                    </Box>
                  </ListItem>
                );
              })}
              {/* якорь для скролла */}
              <div ref={bottomRef} />
            </List>
          </Grid>
          <Grid item size={12} className="bg-secondary py-4 px-4 relative">
            <Tooltip
              title="Назначение: Используется для создания нового документа в коллекции с автоматически сгенерированным ID."
              arrow
              placement="top"
              followCursor
              sx={{ fontSize: "16px" }}
              className="text-[14px]"
              disableHoverListener={!isUserSubscribe}
              disableFocusListener={!isUserSubscribe}
            >
              <div
                className="absolute w-full h-full  bg-gray-400/50 z-10  left-0 top-0 cursor-not-allowed"
                hidden={!isUserSubscribe}
              />
              <MessageInput channelId={currentChannel?.id} />
            </Tooltip>
          </Grid>
        </>
      )}
    </Grid>
  );
}
