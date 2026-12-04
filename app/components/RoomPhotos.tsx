"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { rooms } from "../data/hotel";

export default function RoomPhotos({ room, name, language }: {
  room: (typeof rooms)[number];
  name: string;
  language: "es" | "en";
}) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const photos = room.gallery?.length ? room.gallery : [{ src: room.src, es: name, en: name }];
  const photo = photos[active];
  const en = language === "en";
  const image = (
    <Image
      width={1200}
      height={800}
      className="block aspect-7/4 w-full shrink-0 object-cover"
      src={photo.src}
      alt={photo[language]}
      sizes="(max-width: 682px) calc(100vw - 4rem), 602px"
    />
  );

  if (photos.length === 1) return image;

  const move = (step: number) => {
    setActive(current => (current + step + photos.length) % photos.length);
  };
  const photoPosition = (index: number) => en
    ? `Photo ${index + 1} of ${photos.length}`
    : `Foto ${index + 1} de ${photos.length}`;

  return (
    <div
      role="group"
      aria-label={en ? `Photos of ${name}` : `Fotos de ${name}`}
      aria-roledescription={en ? "carousel" : "carrusel"}
      className="relative shrink-0"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div
        className="touch-pan-y"
        onTouchStart={event => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
      >
        {image}
      </div>
      {([-1, 1] as const).map(step => (
        <button
          key={step}
          type="button"
          aria-label={step === -1 ? (en ? "Previous photo" : "Foto anterior") : (en ? "Next photo" : "Foto siguiente")}
          onClick={() => move(step)}
          className={`absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/80 text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${step === -1 ? "left-2" : "right-2"}`}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={step === -1 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
          </svg>
        </button>
      ))}
      <div className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 rounded-full bg-black/80 px-1 md:flex">
        {photos.map(({ src }, index) => (
          <button
            key={src}
            type="button"
            aria-label={photoPosition(index)}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
            className="grid size-6 cursor-pointer place-items-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <span aria-hidden="true" className={`size-2.5 rounded-full border border-white ${index === active ? "bg-white" : ""}`} />
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{photoPosition(active)}. {photo[language]}</p>
    </div>
  );
}
