"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { rooms, whatsapp } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Hotel%20BlueThree%20Chancay";

export default function RoomsCatalog({ language = "es" }: { language?: "es" | "en" }) {
  const en = language === "en";
  const [category, setCategory] = useState("all");
  const tabs = [{id:"all",es:"Todas",en:"All"},{id:"guest",es:"Habitaciones con jacuzzi",en:"Jacuzzi rooms"},{id:"suites",es:"Suites",en:"Suites"},{id:"double",es:"Dobles con jacuzzi",en:"Double rooms with jacuzzi"}];
  const orderedRooms = [...rooms].reverse();
  const balcony = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziBalconyGardenViewSuite.jpeg'));
  const tantric = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziRoomGardenView.jpeg'));
  if (balcony >= 0 && tantric >= 0) {
    [orderedRooms[balcony], orderedRooms[tantric]] = [orderedRooms[tantric], orderedRooms[balcony]];
  }
  const visibleRooms = orderedRooms.filter(room => {
    const isDouble = room.features.reduce((count, feature) => count + Number(feature.match(/^(\d+) camas?\b/i)?.[1] ?? 0), 0) >= 2;
    const isSuite = /suite|deluxe junior/i.test(room.name);
    if (category === "all") return true;
    if (category === "double") return isDouble;
    if (category === "suites") return isSuite && !isDouble;
    return !isSuite && !isDouble;
  });
  const tr = (s: string) => en ? (roomTranslations[s] ?? s) : s;
  const commonFeatures = ["Wi-Fi", "No fumar", "Estacionamiento incluido", "Aire acondicionado", "Calefacción", "Minibar"]
    .filter(feature => rooms.length > 0 && rooms.every(room => room.features.includes(feature)))
    .map(feature => feature === "No fumar" ? (en ? "Non-smoking rooms" : "Habitaciones para no fumadores") : tr(feature));
  const stayFeatures = [
    ...commonFeatures,
    en ? "Jacuzzi in select rooms" : "Jacuzzi en habitaciones seleccionadas",
    en ? "Rates with breakfast included" : "Tarifas con desayuno incluido",
    en ? "Room decoration service" : "Servicio de decoración de habitaciones",
  ];

  return <main className="blue-rooms-page">
    <header className="section-wrap">
      <h1 className="py-6 text-center text-[32px] leading-tight font-bold text-[#002b55] sm:py-7 sm:text-[40px]">{en ? "Rooms and suites" : "Habitaciones y suites"}</h1>
      <div className="mb-4 sm:mb-5">
        <h2 className="pb-2 text-center text-lg font-bold text-[#002b55]">{en ? "Amenities and stay options" : "Comodidades y opciones para tu estadía"}</h2>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-base">
          {stayFeatures.map(feature => (
            <li key={feature} className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </header>
    <section aria-label={en ? "Room categories" : "Categorías de habitaciones"}>
      <div className="border-y border-[#d7e0e8]">
        <div className="section-wrap">
          <div role="tablist" aria-label={en ? "Room types" : "Tipos de habitación"} className="flex overflow-x-auto pt-2" onKeyDown={event => {
            const index = tabs.findIndex(tab => tab.id === category);
            const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
            if (next < 0) return;
            event.preventDefault();
            setCategory(tabs[next].id);
            document.getElementById("room-tab-" + tabs[next].id)?.focus();
          }}>
            {tabs.map(tab => <button key={tab.id} id={"room-tab-" + tab.id} type="button" role="tab" aria-selected={category === tab.id} aria-controls="room-category-panel" tabIndex={category === tab.id ? 0 : -1} onClick={() => setCategory(tab.id)} className={"grow cursor-pointer whitespace-nowrap border-b-4 px-4 py-3 text-lg font-bold sm:text-xl " + (category === tab.id ? "border-[#003b71] text-[#003b71]" : "border-transparent text-[#202b36] hover:text-[#003b71]")}>{en ? tab.en : tab.es}</button>)}
          </div>
        </div>
      </div>
      <div id="room-category-panel" role="tabpanel" aria-labelledby={"room-tab-" + category} tabIndex={0} className="section-wrap py-5">
        <p className="mb-4 text-sm" aria-live="polite">{en ? "Room options: " : "Opciones de alojamiento: "}{visibleRooms.length}</p>
        {visibleRooms.length === 0 && <p className="py-8 text-center">{en ? "No rooms in this category." : "No hay habitaciones en esta categoría."}</p>}
        <ul className="blue-rooms-list grid! grid-cols-1! gap-4! p-0! md:grid-cols-2! lg:grid-cols-3! xl:grid-cols-4!">
          {visibleRooms.map((room, index) => {
            const highlights = [room.features.filter(f => /cama/i.test(f)).map(tr).join(" + "), ...room.features.filter(f => /personas|adultos|Aire acondicionado|Minibar/i.test(f) && !(room.src.includes("DoubleBedRoomJacuzzi") && f === "Minibar")).map(tr)].filter(Boolean);
            return <li key={room.name + room.src} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#d7e0e8] bg-white">
              <h3 className="flex min-h-[76px] shrink-0 items-center px-4 py-3 text-lg leading-snug font-bold">{tr(room.name)}</h3>
              <RoomPhotos room={room} name={tr(room.name)} language={language} eager={index < 2} />
              <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
                <p className="text-sm text-[#52616f]">{room.quantity} {en ? (room.quantity === 1 ? "unit" : "units") : (room.quantity === 1 ? "unidad" : "unidades")}</p>
                <details className="mb-3">
                  <summary className="cursor-pointer py-1 text-sm font-semibold text-[#003b71] underline">{en ? "View room details" : "Ver detalles de la habitación"}</summary>
                  <p className="my-2 text-sm">{en ? tr(room.name) : room.description}</p>
                  <ul className="list-disc pl-5 text-sm">{room.features.map(feature => <li key={feature}>{tr(feature)}</li>)}</ul>
                </details>
                <ul className="mb-4 grid grid-cols-2 gap-x-4 gap-y-1 pl-4 text-sm text-[#52616f]">{highlights.map(feature => <li className="list-disc wrap-break-word" key={feature}>{feature}</li>)}</ul>
                <a className="mt-auto block rounded bg-[#003b71] px-3 py-3 text-center text-sm font-bold text-white! hover:bg-[#002b55]" href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Check availability" : "Consultar disponibilidad"}</a>
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>
    <footer className="section-wrap blue-rooms-footer"><a href={mapsUrl} target="_blank" rel="noopener noreferrer">{en ? "View Hotel BlueThree On Google Maps ↗" : "Ver Hotel BlueThree En Google Maps ↗"}</a></footer>
  </main>;
}

function RoomPhotos({ room, name, language, eager }: {
  room: (typeof rooms)[number];
  name: string;
  language: "es" | "en";
  eager: boolean;
}) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const photos = room.gallery ?? [{ src: room.src, es: name, en: name }];
  const photo = photos[active];
  const en = language === "en";
  const image = (
    <Image
      width={1200}
      height={800}
      className="block aspect-7/4 w-full shrink-0 object-cover"
      src={photo.src}
      alt={photo[language]}
      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      loading={eager || active > 0 ? "eager" : "lazy"}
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
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 rounded-full bg-black/80 px-1">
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
