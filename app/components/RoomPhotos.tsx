"use client";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { useRef, useState } from "react";
import Image from "next/image";
import type { rooms } from "../data/hotel";

export default function RoomPhotos({ room, name, language, sizes = "(max-width: 682px) calc(100vw - 4rem), 602px", eager = false }: {
  room: (typeof rooms)[number];
  name: string;
  language: Locale;
  sizes?: string;
  eager?: boolean;
}) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const photos = room.gallery?.length ? room.gallery : [{ src: room.src, es: name, en: name }];
  const photo = photos[active];
  const en = language !== "es";
  const image = (
    <Image
      width={1200}
      height={800}
      className="block aspect-7/4 w-full shrink-0 object-cover"
      src={photo.src}
      alt={translate(language, photo[language === "es" ? "es" : "en"])}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
    />
  );

  if (photos.length === 1) return image;

  const move = (step: number) => {
    setActive(current => (current + step + photos.length) % photos.length);
  };
  const photoPosition = (index: number) => en
    ? `${translate(language, "Photo")} ${index + 1} ${translate(language, "of")} ${photos.length}`
    : `Foto ${index + 1} de ${photos.length}`;

  return (
    <div
      role="group"
      aria-label={en ? `${translate(language, "Photos of")} ${name}` : `Fotos de ${name}`}
      aria-roledescription={en ? translate(language, "carousel") : "carrusel"}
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
          aria-label={step === -1 ? (en ? translate(language, "Previous photo") : "Foto anterior") : (en ? translate(language, "Next photo") : "Foto siguiente")}
          onClick={() => move(step)}
          className={`absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/80 text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${step === -1 ? "left-2" : "right-2"}`}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={step === -1 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
          </svg>
        </button>
      ))}
      <p className="sr-only" aria-live="polite" aria-atomic="true">{photoPosition(active)}. {translate(language, photo[language === "es" ? "es" : "en"])}</p>
    </div>
  );
}
