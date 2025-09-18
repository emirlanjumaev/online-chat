"use client";

import { useStore } from "@/contexts/StoreContext";
import { Button, Input, Typography } from "@mui/material";
import React, { useState } from "react";

export default function Search() {
  const [value, setValue] = useState("");
  const { setSearchChannel } = useStore();
  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchChannel(value);
  };
  return (
    <div>
      <Typography variant="h5">Поиск</Typography>
      <form onSubmit={handleSubmit} className="flex items-stretch gap-1 mt-1">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border-2 p-2 text-[15px] rounded-md w-full outline-0 "
          placeholder="Имя..."
        />
        <Button type="submit" color="success" variant="contained" sx={{}}>
          Поиск
        </Button>
      </form>
    </div>
  );
}
