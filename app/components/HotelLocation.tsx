import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { whatsapp } from "../data/hotel";
import { airportDistance, formatDrivingDistance, locationDescription, nearbyRoutes } from "../data/location";
import HotelMap from './HotelMapLoader'

import TouristGuide from "./TouristGuide";
import { hotelPosition } from "../data/touristGuide";

export default function HotelLocation({ language = "es" }: { language?: Locale }) {
  const en = language !== "es";
  return <main className="hotel-location-page">
    <section className="section-wrap hotel-location-intro" style={{ textAlign: "center" }}>
      <h1>{en ? translate(language, "Location and transportation") : "Ubicación y transporte"}</h1>
    </section>
    <section className="hotel-location-wide">
      <div className="hotel-map-frame"><HotelMap language={language} /></div>
      <p className="hotel-location-description">{translate(language, locationDescription[language === "es" ? "es" : "en"])}</p>
      <div className="hotel-location-info">
        <section className="hotel-location-info-panel">
          <h2>{en ? translate(language, "Parking") : "Estacionamiento"}</h2>
          <div className="hotel-location-panel-body">
            <dl className="hotel-location-facts">
              <div><dt>{en ? translate(language, "Self-parking:") : "Estacionamiento propio:"}</dt><dd>{en ? translate(language, "Complimentary") : "Gratuito"}</dd></div>
              <div><dt>{en ? translate(language, "Valet parking:") : "Servicio de valet:"}</dt><dd>{en ? translate(language, "Yes") : "Sí"}</dd></div>
              <div><dt>{en ? translate(language, "EV charging:") : "Carga de vehículos eléctricos:"}</dt><dd>{en ? translate(language, "No") : "No"}</dd></div>
              <div><dt>{en ? translate(language, "Secured:") : "Seguridad:"}</dt><dd>{en ? translate(language, "Yes") : "Sí"}</dd></div>
              <div><dt>{en ? translate(language, "Covered:") : "Estacionamiento techado:"}</dt><dd>{en ? translate(language, "Yes") : "Sí"}</dd></div>
              <div><dt>{en ? translate(language, "In/out privileges:") : "Entradas y salidas:"}</dt><dd>{en ? translate(language, "Yes") : "Sí"}</dd></div>
            </dl>
          </div>
        </section>
        <section className="hotel-location-info-panel hotel-location-info-panel--base">
          <h2>{en ? translate(language, "Airports") : "Aeropuertos"}</h2>
          <div className="hotel-location-panel-body">
            <div className="hotel-location-airport">
              <div className="hotel-location-airport-heading">
                <div className="hotel-location-airport-name">
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M21 3 3 10l7 3 3 8 8-18Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m10 13 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <strong>{en ? translate(language, "Jorge Chávez International Airport (LIM)") : "Aeropuerto Internacional Jorge Chávez (LIM)"}</strong>
                </div>
              </div>
              <p>{formatDrivingDistance(airportDistance, language)} {en ? translate(language, "by road to the passenger terminal (Av. Morales Duárez)") : "por carretera hasta el terminal de pasajeros (av. Morales Duárez)"}</p>
              <p>{en ? translate(language, "Airport shuttle") : "Traslado al aeropuerto"}</p>
              <div className="hotel-location-airport-status">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <strong>{en ? translate(language, "Available") : "Disponible"}</strong>
              </div>
              <p className="hotel-location-airport-note">{en ? translate(language, "Available on request for an additional charge.") : "Disponible a solicitud con cargo adicional."}</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Arrange airport transfer ↗") : "Coordinar traslado ↗"}</a>
            </div>
          </div>
        </section>
        <section className="hotel-location-info-panel">
          <h2>{en ? translate(language, "What's nearby") : "Lugares cercanos"}</h2>
          <div className="hotel-location-panel-body">
            <ul className="hotel-location-facts hotel-location-nearby">
              {nearbyRoutes.map(({ name, distance, minutes }) => (
                <li key={name}>
                  <div><strong>{name}</strong><a className="hotel-nearby-directions" href={`https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${encodeURIComponent(name + ", Lima, Perú")}&travelmode=driving`} target="_blank" rel="noopener noreferrer">{en ? translate(language, "Directions ↗") : "Cómo llegar ↗"}</a></div>
                  <span>{formatDrivingDistance(distance, language)} · {minutes} {en ? translate(language, "min drive") : "min en auto"}</span>
                </li>
              ))}
            </ul>
            <p className="hotel-location-nearby-note">{en ? translate(language, "Approximate driving distances and times from the hotel.") : "Distancias y tiempos aproximados en auto desde el hotel."}</p>
          </div>
        </section>
      </div>
    </section>
    <TouristGuide language={language} />
  </main>;
}
