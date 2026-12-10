"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useEffect, useId, useRef } from "react";
import { whatsapp, type rooms } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";
import RoomPhotos from "./RoomPhotos";

export default function RoomDetailsDialog({ room, language, onClose }: {
  room: (typeof rooms)[number];
  language: Locale;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const en = language !== "es";
  const roomText = (value: string) => en ? translate(language, roomTranslations[value] ?? value) : value;
  const name = roomText(room.name);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="home-room-modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id={titleId} className="text-xl font-bold text-[#002b55]">{name}</h2>
          <button
            type="button"
            className="size-11 shrink-0 cursor-pointer rounded-full border border-[#d7e0e8] text-2xl"
            onClick={() => dialogRef.current?.close()}
            aria-label={en ? translate(language, "Close room details") : "Cerrar detalles de la habitación"}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="overflow-hidden rounded-md">
          <RoomPhotos room={room} name={name} language={language} />
        </div>
        <p className="my-4">{roomText(room.description)}</p>
        <h3 className="font-semibold">{en ? translate(language, "Room amenities") : "Características de la habitación"}</h3>
        <ul className="home-room-modal-features">{room.features.map(feature => <li key={feature}>{roomText(feature)}</li>)}</ul>
        <a className="home-room-book" href={whatsapp} target="_blank" rel="noopener noreferrer">
          {en ? translate(language, "Check availability and rates") : "Consultar disponibilidad y tarifas"}
        </a>
      </div>
    </dialog>
  );
}
