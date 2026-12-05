"use client";

import HotelNameText from "./HotelNameText";
import dynamic from "next/dynamic";
import { useState } from "react";
import { locationDescription } from "../data/location";
import { getTouristStops } from "../data/touristGuide";
import "./TouristGuide.css";

const TouristMap = dynamic(() => import("./TouristMap"), {
  ssr: false,
  loading: () => <div className="tourist-map-loading" aria-hidden="true" />,
});

export default function TouristGuide({ language, variant = "location" }: {
  language: "es" | "en";
  variant?: "home" | "location";
}) {
  const en = language === "en";
  const stops = getTouristStops(language);
  const home = variant === "home";
  const headingId = home ? "home-location-heading" : "tourist-attractions";
  const heading = home
    ? (en ? "Location and transportation" : "Ubicación y transporte")
    : (en ? "Tourist attractions near the hotel" : "Lugares turísticos cerca del hotel");
  const description = home ? locationDescription[language] : (en
    ? "Explore Chancay and its surroundings from Hotel BlueThree."
    : "Descubra Chancay y sus alrededores desde Hotel BlueThree.");
  const [active, setActive] = useState<number | null>(null);
  const [requested, setRequested] = useState<{ number: number } | null>(null);

  function showOnMap(number: number) {
    setActive(number);
    setRequested({ number });
  }

  return (
    <section className={`section-wrap tourist-guide tourist-guide--${variant}`} aria-labelledby={headingId}>
      <h2 id={headingId} style={home ? { textAlign: "center" } : undefined}>{heading}</h2>
      <p>{description}</p>
      <div className="tourist-guide-layout">
        <div className="tourist-map-panel" role="region" aria-label={en ? "Interactive map of Chancay" : "Mapa interactivo de Chancay"}>
          <TouristMap stops={stops} en={en} requested={requested} onSelect={setActive} />
        </div>
        {!home && <ol className="tourist-stop-list" role="list">
          {stops.map(stop => (
            <li key={stop.number} className={active === stop.number ? "tourist-stop is-active" : "tourist-stop"}>
              <span className="tourist-number" style={{ backgroundColor: stop.color }} aria-hidden="true">{stop.number}</span>
              <div>
                <h3><HotelNameText text={stop.name} /></h3>
                <p>{stop.description}</p>
                <p className="tourist-details">{stop.details}</p>
                {stop.mapNote && <p>{stop.mapNote}</p>}
                <button type="button" onClick={() => showOnMap(stop.number)} aria-pressed={active === stop.number}
                  aria-label={en ? `Show ${stop.name} on map` : `Ver ${stop.name} en el mapa`}>
                  {en ? "Show on map" : "Ver en el mapa"}
                </button>
                {stop.directions && (
                  <a href={stop.directions} target="_blank" rel="noopener noreferrer">{en ? "Directions ↗" : "Cómo llegar ↗"}</a>
                )}
              </div>
            </li>
          ))}
        </ol>}
      </div>
      {home ? <div style={{ textAlign: "center", marginTop: 24 }}>
        <a className="button button-dark" href={en ? "/en/location#tourist-attractions" : "/ubicacion#tourist-attractions"}>
          {en ? "Find Attractions in Chancay" : "Descubre los atractivos de Chancay"}
        </a>
      </div> : <p className="tourist-guide-note">{en
        ? "Driving distances and times are approximate. Prices are from the catalog. Confirm opening hours and prices before visiting."
        : "Las distancias y los tiempos en auto son aproximados. Los precios son del catálogo. Confirme los horarios y precios antes de su visita."}</p>}
    </section>
  );
}
