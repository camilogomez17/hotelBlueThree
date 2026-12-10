import { localeTags, type Locale } from "./locales";
// Driving estimates from the hotel pin, checked on 2026-11-29 with the
// FOSSGIS OpenStreetMap car router: https://routing.openstreetmap.de/about.html
export const drivingRoutes = {
  castle: { name: "Castillo de Chancay", distance: 6.3, minutes: 10 },
  museum: { name: "Museo Municipal de Chancay", distance: 4.9, minutes: 8 },
  chancaySquare: { name: "Plaza de Armas de Chancay", distance: 4.8, minutes: 7 },
  // Nearest mapped vehicle access to MINCETUR's Playa Chorrillo (inventory 11061).
  beach: { name: "Playa Chorrillos", distance: 6.3, minutes: 10 },
  huaralSquare: { name: "Plaza de Armas de Huaral", distance: 8.6, minutes: 11 },
  ecoTruly: { name: "Eco Truly Park", distance: 15.3, minutes: 21 },
  huando: { distance: 11.7, minutes: 14 },
  lachay: { distance: 26.5, minutes: 27 },
};

const { castle, museum, chancaySquare, beach, huaralSquare, ecoTruly } = drivingRoutes;
export const nearbyRoutes = [castle, museum, chancaySquare, beach, huaralSquare, ecoTruly];

// Route via Av. Morales Duárez to the current terminal's E1 passenger parking
// (OpenStreetMap way 1309877712), cross-checked with the OSRM demo server.
export const airportDistance = 78;

export const locationDescription = {
  es: "Hotel BlueThree se encuentra en Chancay, en la zona residencial Buena Vista, cerca de Las Tres Pirámides entre Tilos y Torre Blanca.",
  en: "Hotel BlueThree is located in Chancay, in the Buena Vista residential area near Las Tres Pirámides, between Tilos and Torre Blanca.",
};

export function formatDrivingDistance(distance: number, language: Locale) {
  const format = new Intl.NumberFormat(language === "en" ? "en-US" : localeTags[language], {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 1,
  });
  return format.format(distance);
}
