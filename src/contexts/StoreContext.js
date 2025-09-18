"use client";

import {
  ChannelListListener,
  getChannelList,
  getCurrentChannel,
} from "@/api/channelApi";
import { useParams, useRouter } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
const StoreContext = createContext();

export default function StoreProvider({ children }) {
  const [channels, setChannels] = useState([]);
  const [currentChannel, setCurrentChannel] = useState(null);
  const [chatLoading, setChatLoading] = useState(true);
  const [searchChannel, setSearchChannel] = useState("");

  const router = useRouter();
  const { channelId } = useParams();

  async function getData() {
    setChatLoading(true);

    if (!channelId) {
      setChatLoading(false);
      setCurrentChannel(null);
      return;
    }
    const curChanData = await getCurrentChannel(channelId);

    if (!curChanData) {
      setChatLoading(false);
      return router.push("/");
    }
    setCurrentChannel({ id: channelId, ...curChanData });
    setChatLoading(false);
  }

  useEffect(() => {
    const { unsubs } = ChannelListListener(setChannels);
    return () => {
      unsubs();
    };
  }, []);

  useEffect(() => {
    getData();
  }, [channels, channelId]);

  return (
    <StoreContext.Provider
      value={{
        channels,
        currentChannel,
        setCurrentChannel,
        router: router.push,
        chatLoading,
        setChatLoading,
        searchChannel,
        setSearchChannel,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
