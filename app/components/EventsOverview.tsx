"use client";
import type { Locale } from "../data/locales";

import { translate, localizeCopy } from "../data/full-translations";
import HotelNameText from "./HotelNameText";
import Image from "next/image";
import { useState } from "react";
import { getGallery } from "../data/gallery";
import { whatsapp } from "../data/hotel";
import { hotelDisplayName } from "../data/site-routes";

const copy = {
  es: {
    title: "Reuniones y eventos",
    intro: `Organiza una reunión de trabajo o celebra una ocasión especial en ${hotelDisplayName}. Cuéntanos qué tienes en mente para consultar espacios, servicios y cotizaciones.`,
    options: "Planifica tu evento",
    venueFacts: ["Salón de reuniones", "Habitaciones para huéspedes", "Montaje más amplio", "Espacio total para eventos"],
    cards: [
      { title: "Organiza un evento", description: "Consulta opciones para reuniones empresariales y eventos corporativos.", action: "Solicitar cotización" },
      { title: "Encuentra un espacio", description: "Cuéntanos la fecha, el número de invitados y el montaje que necesitas.", action: "Consultar espacios" },
      { title: "Hospeda a tu grupo", description: "Consulta disponibilidad de habitaciones para los asistentes a tu evento.", action: "Consultar alojamiento" },
      { title: "Celebra una ocasión especial", description: "Pregunta por opciones de decoración para cumpleaños y aniversarios.", action: "Consultar decoraciones" },
    ],
    celebration: { title: "Celebraciones y decoraciones", description: "Consulta las opciones de decoración para cumpleaños, aniversarios y otras ocasiones especiales.", action: "Consultar decoraciones" },
    capacity: { title: "Tabla de capacidad", description: "Consulta la capacidad del salón y confirma con el hotel el montaje que necesitas.", roomLabel: "Espacio", room: "Salón de eventos", setupLabel: "Montaje", guestsLabel: "Capacidad", banquetLabel: "Banquete", transferLabel: "Traslado", decorationLabel: "Decoración", serviceStatus: "Para confirmar", guests: "100 personas", confirm: "Por confirmar", action: "Consultar capacidad" },
  },
  en: {
    title: "Meetings and events",
    intro: `Plan a business meeting or celebrate a special occasion at ${hotelDisplayName}. Tell us what you have in mind and ask about venues, services, and pricing.`,
    options: "Plan your event",
    venueFacts: ["Meeting room", "Guest rooms", "Largest room setup", "Total event space"],
    cards: [
      { title: "Host an event", description: "Ask about options for business meetings and corporate events.", action: "Request a quote" },
      { title: "Find a meeting space", description: "Tell us your date, guest count, and preferred room setup.", action: "Ask about venues" },
      { title: "Stay as a group", description: "Ask about room availability for guests attending your event.", action: "Ask about guest rooms" },
      { title: "Celebrate a special occasion", description: "Ask about decorations for birthdays and anniversaries.", action: "Ask about decorations" },
    ],
    celebration: { title: "Celebrations and decorations", description: "Ask about decorations for birthdays, anniversaries, and other special occasions.", action: "Ask about decorations" },
    capacity: { title: "Capacity chart", description: "See the event hall capacity and confirm your preferred setup with the hotel.", roomLabel: "Venue", room: "Event hall", setupLabel: "Room setup", guestsLabel: "Capacity", banquetLabel: "Banquet", transferLabel: "Transportation", decorationLabel: "Decoration", serviceStatus: "To be confirmed", guests: "100 people", confirm: "Contact the hotel", action: "Ask about capacity" },
  },
};

const venueIcons = [
  "M3 5h18v12H3zm5 15h8m-4-3v3M7 9h10",
  "M3 19V5m0 11h18v3m0-3v-5H10v5m-7-3h7M6 9h1",
  "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5m4-7 8 8m0-8-8 8",
  "M4 4h16v16H4zm4 0v4m4-4v3m4-3v4M4 12h4m-4 4h3",
];

const planningIcons = [
  "M4 6h16v15H4zM8 3v6m8-6v6M4 11h16m-13 4h4m3 0h3",
  "M3 9h18v8H3zM6 17v4m12-4v4M7 5v4m5-4v4m5-4v4",
  "M3 18V6m0 10h18v4m0-4v-4a2 2 0 0 0-2-2h-9v6M6 12h1",
  "M3 11h18v4H3zM5 15v6h14v-6M12 11v10m0-10c-6 0-7-6-3-5 2 0 3 3 3 5Zm0 0c6 0 7-6 3-5-2 0-3 3-3 5Z",
];

function ContactLink({ label }: { label: string }) {
  return <a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">{label}</a>;
}

export default function EventsOverview({ language }: { language: Locale }) {
  const text = localizeCopy(language, copy[language === "es" ? "es" : "en"]);
  const es = language === "es";
  const gallery = getGallery(language, []);
  const photos = gallery.filter(photo => photo.category === "events" && !photo.decorated);
  const celebrationPhotos = [
    {
      src: "/organized_photos/promotional/hotel_decorations.jpg",
      name: es ? "Habitación con globos rojos y pétalos en el piso" : translate(language, "Room with red balloons and petals on the floor"),
    },
    {
      src: "/organized_photos/promotional/hotel_decorations1.jpg",
      name: es ? "Decoración de cumpleaños con globos morados y dorados" : translate(language, "Birthday decorations with purple and gold balloons"),
    },
    {
      src: "/organized_photos/promotional/hotel_decorations2.jpg",
      name: es ? "Habitación con globos rojos y un corazón de pétalos" : translate(language, "Room with red balloons and a heart made of petals"),
    },
    {
      src: "/organized_photos/promotional/hotel_decorations3.jpg",
      name: es ? "Globos rojos y pétalos junto a los ventanales" : translate(language, "Red balloons and petals beside the windows"),
    },
    {
      src: "/organized_photos/promotional/hotel_decorations4.jpg",
      name: es ? "Decoración romántica con globos y un letrero de Te quiero" : translate(language, "Romantic decorations with balloons and a Te quiero sign"),
    },
  ];
  const [activeCelebration, setActiveCelebration] = useState(0);
  const celebrationPhoto = celebrationPhotos[activeCelebration];
  const moveCelebration = (offset: number) => setActiveCelebration(current =>
    (current + offset + celebrationPhotos.length) % celebrationPhotos.length
  );
  const [activePhoto, setActivePhoto] = useState(0);
  const [areaUnit, setAreaUnit] = useState<"m²" | "ft²">("m²");
  const photo = photos[activePhoto];
  const venueValues = [1, 16, 150, 120];
  const format = new Intl.NumberFormat(es ? "es-PE" : "en-US");
  const movePhoto = (offset: number) => setActivePhoto(current => (current + offset + photos.length) % photos.length);

  return (
    <main className="template-page events-page">
      <div className="section-wrap events-hero-wrap">
        <section className="events-hero" aria-label={es ? "Fotografías de eventos" : translate(language, "Event photos")}>
          <Image key={photo.src} src={photo.src} alt={photo.name} fill sizes="(max-width: 1200px) 100vw, 1200px" loading="eager" />
          <button className="events-carousel-button events-carousel-prev" type="button" onClick={() => movePhoto(-1)} aria-label={es ? "Foto anterior" : translate(language, "Previous photo")}>‹</button>
          <button className="events-carousel-button events-carousel-next" type="button" onClick={() => movePhoto(1)} aria-label={es ? "Foto siguiente" : translate(language, "Next photo")}>›</button>
          <span className="events-carousel-count" aria-live="polite">{activePhoto + 1} / {photos.length}<span className="sr-only"> · {photo.name}</span></span>
        </section>
      </div>
      <section className="section-wrap events-intro" aria-labelledby="events-title">
        <h1 id="events-title">{text.title}</h1>
        <p><HotelNameText text={text.intro} /></p>
        <div className="events-room-summary">
          <dl className="events-venue-facts">
            {text.venueFacts.map((label, index) => (
              <div className="events-venue-fact" key={label}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={venueIcons[index]} />
                </svg>
                <dt>{label}</dt>
                <dd>
                  {format.format(index > 1 && areaUnit === "ft²" ? Math.round(venueValues[index] / 0.09290304) : venueValues[index])}
                  {index > 1 && <span className="events-area-unit"> {areaUnit}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <div className="events-area-cell">
            <div className="events-area-switch" role="group" aria-label={es ? "Unidades de superficie" : translate(language, "Area units")}>
              <button type="button" aria-pressed={areaUnit === "m²"} onClick={() => setAreaUnit("m²")}>m²</button>
              <button type="button" aria-pressed={areaUnit === "ft²"} onClick={() => setAreaUnit("ft²")}>ft²</button>
            </div>
          </div>
        </div>
      </section>
      <section className="events-planning" aria-labelledby="events-options">
        <div className="section-wrap">
          <h2 id="events-options">{text.options}</h2>
          <div className="events-planning-grid">
            {text.cards.map((card, index) => (
              <article className="events-planning-card" key={card.title}>
                <svg className="events-planning-icon" aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={planningIcons[index]} />
                </svg>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  {index === text.cards.length - 1
                    ? <a className="events-planning-link" href="#events-celebration-title">{card.action}</a>
                    : <a className="events-planning-link" href={whatsapp} target="_blank" rel="noopener noreferrer">{card.action}</a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="events-celebration" aria-labelledby="events-celebration-title">
        <div className="section-wrap events-celebration-inner">
          <div className="events-celebration-carousel" role="group" aria-label={es ? "Fotos de celebraciones" : translate(language, "Celebration photos")}>
            <div className="events-celebration-photo">
              <Image key={celebrationPhoto.src} src={celebrationPhoto.src} alt={celebrationPhoto.name} fill
                sizes="(max-width: 464px) 100vw, 432px" />
            </div>
            <div className="events-celebration-controls">
              <button type="button" onClick={() => moveCelebration(-1)} aria-label={es ? "Foto anterior de celebraciones" : translate(language, "Previous celebration photo")}>‹</button>
              <span aria-live="polite">{activeCelebration + 1} / {celebrationPhotos.length}<span className="sr-only"> · {celebrationPhoto.name}</span></span>
              <button type="button" onClick={() => moveCelebration(1)} aria-label={es ? "Siguiente foto de celebraciones" : translate(language, "Next celebration photo")}>›</button>
            </div>
          </div>
          <div className="events-celebration-copy">
            <h2 id="events-celebration-title">{text.celebration.title}</h2>
            <p>{text.celebration.description}</p>
            <ContactLink label={text.celebration.action} />
          </div>
        </div>
      </section>
      <section className="events-capacity" aria-labelledby="events-capacity-title">
        <div className="section-wrap">
          <h2 id="events-capacity-title">{text.capacity.title}</h2>
          <p>{text.capacity.description}</p>
          <div className="overflow-x-auto" role="region" aria-labelledby="events-capacity-title" tabIndex={0}>
            <table className="events-capacity-table min-w-[38rem]" aria-labelledby="events-capacity-title">
              <thead>
                <tr>
                  <th scope="col">{text.capacity.roomLabel}</th>
                  <th scope="col">{text.capacity.setupLabel}</th>
                  <th scope="col">{text.capacity.guestsLabel}</th>
                  <th scope="col">{text.capacity.banquetLabel}</th>
                  <th scope="col">{text.capacity.transferLabel}</th>
                  <th scope="col">{text.capacity.decorationLabel}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{text.capacity.room}</th>
                  <td>{text.capacity.confirm}</td>
                  <td>{text.capacity.guests}</td>
                  <td>{text.capacity.guests}</td>
                  <td>{text.capacity.serviceStatus}</td>
                  <td>{text.capacity.serviceStatus}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ContactLink label={text.capacity.action} />
        </div>
      </section>
    </main>
  );
}
