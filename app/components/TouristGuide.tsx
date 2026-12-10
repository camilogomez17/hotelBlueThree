"use client";
import { localizedPath } from "../data/locales";

import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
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
  language: Locale;
  variant?: "home" | "location";
}) {
  const en = language !== "es";
  const stops = getTouristStops(language);
  const home = variant === "home";
  const headingId = home ? "home-location-heading" : "tourist-attractions";
  const heading = home
    ? (en ? translate(language, "Location and transportation") : "Ubicación y transporte")
    : (en ? translate(language, "Tourist attractions near the hotel") : "Lugares turísticos cerca del hotel");
  const description = home ? translate(language, locationDescription[language === "es" ? "es" : "en"]) : (en
    ? translate(language, "Explore Chancay and its surroundings from Hotel BlueThree.")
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
        <div className="tourist-map-panel" role="region" aria-label={en ? translate(language, "Interactive map of Chancay") : "Mapa interactivo de Chancay"}>
          <TouristMap stops={stops} language={language} requested={requested} onSelect={setActive} />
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
                  aria-label={en ? `${translate(language, "Show on map")}: ${stop.name}` : `Ver ${stop.name} en el mapa`}>
                  {en ? translate(language, "Show on map") : "Ver en el mapa"}
                </button>
                {stop.directions && (
                  <a href={stop.directions} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Directions ↗") : "Cómo llegar ↗"}</a>
                )}
              </div>
            </li>
          ))}
        </ol>}
      </div>
      {home ? <div style={{ textAlign: "center", marginTop: 24 }}>
        <a className="button button-dark" href={en ? localizedPath("location", language) + "#tourist-attractions" : "/ubicacion#tourist-attractions"}>
          {en ? translate(language, "Find Attractions in Chancay") : "Descubre los atractivos de Chancay"}
        </a>
      </div> : <p className="tourist-guide-note">{en
        ? translate(language, "Driving distances and times are approximate. Prices are from the catalog. Confirm opening hours and prices before visiting.")
        : "Las distancias y los tiempos en auto son aproximados. Los precios son del catálogo. Confirme los horarios y precios antes de su visita."}</p>}
    </section>
  );
}
