"use client";

import { useState } from "react";
import { rooms, whatsapp } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";
import Link from "next/link";
import Image from "next/image";
import { siteRoutes } from "../data/site-routes";
import RoomDetailsDialog from "./RoomDetailsDialog";

export default function HomeRoomCards({ language = "es" }: { language?: "es" | "en" }) {
  const en = language === "en";
  const roomPath = siteRoutes.rooms[language];
  const translate = (value: string) => en ? roomTranslations[value] ?? value : value;
  const [selected, setSelected] = useState<(typeof rooms)[number] | null>(null);

  const orderedRooms = [...rooms].reverse();
  const balcony = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziBalconyGardenViewSuite.jpeg'));
  const tantric = orderedRooms.findIndex(room => room.src.endsWith('/JacuzziRoomGardenView.jpeg'));
  if (balcony >= 0 && tantric >= 0) {
    [orderedRooms[balcony], orderedRooms[tantric]] = [orderedRooms[tantric], orderedRooms[balcony]];
  }

  return (
    <>
    <section className="home-room-showcase rooms-section section-wrap" id="habitaciones" aria-labelledby="home-room-heading">
      <div className="section-heading">
        <div>
          <h2 id="home-room-heading">{en ? "Rooms and suites" : "Habitaciones y suites"}</h2>
        </div>
      </div>
      <div className="room-grid" aria-label={en ? "Available rooms and suites" : "Habitaciones y suites disponibles"}>
        {orderedRooms.map((room) => {
          const name = translate(room.name);
          const beds = room.features.filter(feature => /cama/i.test(feature)).map(translate).join(" + ");
          const highlights = room.features.filter(feature => /personas|adultos|Aire acondicionado|Minibar/i.test(feature) && !(room.src.includes("DoubleBedRoomJacuzzi") && feature === "Minibar"));
          return (
            <article className="room-card" key={room.name + room.src}>
              <h3 className="flex min-h-[76px] shrink-0 items-center px-4 py-3" style={{ margin: 0 }}><Link className="room-name-trigger" href={`${roomPath}?room=${room.id}`} aria-haspopup="dialog">{name}</Link></h3>
              <Image
                width={1200}
                height={800}
                src={room.gallery?.[0]?.src ?? room.src}
                alt={room.gallery?.[0]?.[language] ?? name}
                sizes="(max-width: 767px) 88vw, (max-width: 1100px) 42vw, (max-width: 1200px) 33vw, 25vw"
                loading="lazy"
              />
              <div className="room-card-content">
                <p className="text-sm text-[#52616f]">{room.quantity} {en ? (room.quantity === 1 ? "unit" : "units") : (room.quantity === 1 ? "unidad" : "unidades")}</p>
                <button type="button" className="room-details-link" aria-haspopup="dialog" onClick={() => setSelected(room)}>
                  {en ? "View room details" : "Ver detalles de la habitación"}
                </button>
                <ul className="room-card-features flex flex-wrap gap-x-6 gap-y-1 pl-4 text-sm text-[#52616f]">
                  {[beds, ...highlights.map(translate)].filter(Boolean).map(feature => <li className="list-disc wrap-break-word" key={feature}>{feature}</li>)}
                </ul>
                <div className="room-card-spacer" />
                <a className="room-book-button" href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? "Check availability" : "Consultar tarifas"}</a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="room-more">
        <Link className="room-explore-button" href={roomPath}>{en ? "Explore all rooms" : "Explorar todas las habitaciones"}</Link>
        <p className="room-rate-note">{en ? "Confirm rates, occupancy and amenities with the hotel." : "Confirma tarifas, ocupación y servicios con el hotel."}</p>
      </div>
    </section>
      {selected && <RoomDetailsDialog room={selected} language={language} onClose={() => setSelected(null)} />}
    </>
  );
}
