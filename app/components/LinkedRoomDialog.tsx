"use client";

import { useSearchParams } from "next/navigation";
import { rooms } from "../data/hotel";
import type { Language } from "../data/site-routes";
import RoomDetailsDialog from "./RoomDetailsDialog";

export default function LinkedRoomDialog({ language }: { language: Language }) {
  const roomId = useSearchParams().get("room");
  const room = rooms.find(room => room.id === roomId);

  if (!room) return null;

  return (
    <RoomDetailsDialog key={room.id} room={room} language={language} onClose={() => {
      const url = new URL(window.location.href);
      url.searchParams.delete("room");
      window.history.replaceState(null, "", url);
    }} />
  );
}
