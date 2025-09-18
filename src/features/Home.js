"use client";

import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Box, Button, CircularProgress, Container, Grid } from "@mui/material";
import Search from "@/components/Search";
import ChannelList from "@/components/ChannelList";
import Channel from "@/components/Channel";
import { useParams } from "next/navigation";
import { useStore } from "@/contexts/StoreContext";

export default function Home() {
  const { logout } = useAuth();

  const { currentChannel } = useStore();

  return (
    <div>
      <Container maxWidth="xl">
        <Grid container spacing={0} className="max-h-[100vh]">
          <Grid size={3} className="bg-secondary p-4 flex flex-col">
            <Search />
            <ChannelList />
          </Grid>
          <Grid className="bg-chat p-4 relative" size="grow">
            {currentChannel && <Channel />}
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}
