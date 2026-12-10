import { translate } from "./full-translations";
import type { Locale } from "./locales";
import type { LatLngTuple } from "leaflet";
import { airportDistance, drivingRoutes, formatDrivingDistance } from "./location";
import { hotelDisplayName } from "./site-routes";

export const hotelPosition: LatLngTuple = [-11.5453985, -77.2588947];

// Reference prices from the hotel catalog. Driving estimates use mapped routes where available.
const attractions = [
  [
    "Plaza de Armas de Chancay",
    "Chancay Main Square",
    "Espacio público en el centro de Chancay, ideal para conocer la ciudad.",
    "A public square in central Chancay, ideal for exploring the town.",
    drivingRoutes.chancaySquare,
    "Gratis",
    "Free"
  ],
  [
    "Museo Municipal de Chancay",
    "Chancay Municipal Museum",
    "Inaugurado en 1991, exhibe más de dos mil piezas de la cultura Chancay y objetos de la Covadonga.",
    "Opened in 1991, it exhibits over two thousand Chancay cultural artifacts and objects from the Covadonga.",
    drivingRoutes.museum,
    "S/ 5",
    "S/ 5"
  ],
  [
    "Castillo de Chancay",
    "Chancay Castle",
    "Castillo cuya construcción comenzó en 1922 por iniciativa de Consuelo Amat y León, inspirado en sus viajes por Europa.",
    "Construction began in 1922 at the initiative of Consuelo Amat y León, inspired by her travels in Europe.",
    drivingRoutes.castle,
    "S/ 30–35",
    "S/ 30–35"
  ],
  [
    "Eco Truly Park",
    "Eco Truly Park",
    "Comunidad ecológica con casas cónicas de barro, yoga, meditación y alimentación vegetariana.",
    "An ecological community with conical earthen houses, yoga, meditation and vegetarian food.",
    drivingRoutes.ecoTruly,
    "S/ 15",
    "S/ 15"
  ],
  [
    "Hacienda Huando",
    "Huando Estate",
    "Antigua hacienda de Huaral conocida por sus naranjas, su capilla y un ficus de más de 200 años.",
    "A historic Huaral estate known for its oranges, chapel and a ficus over 200 years old.",
    drivingRoutes.huando,
    "S/ 5–10",
    "S/ 5–10"
  ],
  [
    "Loma de Margareth",
    "Margareth Hills",
    "Paisaje natural de Huerta Margareth, en Huaral, especialmente húmedo entre junio y agosto.",
    "A natural landscape in Huerta Margareth, Huaral, especially humid from June to August.",
    null,
    "S/ 10",
    "S/ 10"
  ],
  [
    "Reserva Nacional de Lachay",
    "Lachay National Reserve",
    "Área natural protegida desde 1977, con aproximadamente 5.070 hectáreas y diversidad de aves y flora.",
    "A protected natural area since 1977, covering approximately 5,070 hectares with diverse birds and flora.",
    drivingRoutes.lachay,
    "S/ 15",
    "S/ 15"
  ]
] as const;

// Plaza: MINCETUR inventory 10299 via https://chancayhoy.com/chancay/atractivos/r10299-plaza-de-armas-de-chancay/
// Museum: OpenStreetMap node 6020088008; confirms the catalog's location across from the plaza.
// Castle: official visitor address, https://castillodechancay.com/ (Av. Primero de Mayo 1224).
// Huando: catalog coordinates cross-checked against the mapped estate.
// Eco Truly: OpenStreetMap node 2280248959, consistent with MINCETUR inventory 5572.
// Margareth: rounded area reference, https://sg.trip.com/travel-guide/attraction/huaral-province/lomas-de-margareth-138214023
// (HQQP+MXC), consistent with the map embedded in La República's November 19, 2023 visitor guide.
// Lachay: road turnoff at km 105 per SERNANP; coordinates https://avesdeperu.org/reserva-nacional-lomas-de-lachay/
const attractionLocations: LatLngTuple[] = [
  [-11.56271, -77.26996],
  [-11.56296, -77.27049],
  [-11.5737898, -77.2715225],
  [-11.63805, -77.21655],
  [-11.48611, -77.18147],
  [-11.411, -77.213],
  [-11.41037, -77.38866],
];

// E1 short-stay parking at the current terminal, OpenStreetMap way 1309877712.
const airportPosition: LatLngTuple = [-12.03136, -77.11443];

const colors = ["#253a92", "#ac460b", "#6724a0", "#886000", "#426a20", "#006796", "#9a317d", "#b32530"];

export function getTouristStops(language: Locale) {
  const en = language !== "es";
  const hotel = {
    number: 1,
    name: hotelDisplayName,
    description: en ? translate(language, "Your starting point in Residencial Buena Vista, near Las Tres Pirámides.") : "Punto de partida en la residencial Buena Vista, cerca de Las Tres Pirámides.",
    details: en ? translate(language, "Reference room rate · S/ 100–180") : "Tarifa referencial por habitación · S/ 100–180",
    position: hotelPosition,
    color: colors[0],
    mapNote: null,
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + hotelPosition.join(","),
  };

  const airport = {
    number: attractions.length + 2,
    name: en ? translate(language, "Jorge Chávez International Airport (LIM)") : "Aeropuerto Internacional Jorge Chávez (LIM)",
    description: en ? translate(language, "Access the passenger terminal in Callao via Avenida Morales Duárez.") : "Acceso al terminal de pasajeros en el Callao por la avenida Morales Duárez.",
    details: en ? `${translate(language, "About")} ${formatDrivingDistance(airportDistance, language)} ${translate(language, "by road")}` : `Aproximadamente ${formatDrivingDistance(airportDistance, language)} por carretera`,
    position: airportPosition,
    color: "#245653",
    mapNote: en ? translate(language, "Marker shows the E1 passenger parking area.") : "El marcador indica el estacionamiento E1 del terminal.",
    directions: `https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${airportPosition.join(",")}&travelmode=driving`,
  };

  return [hotel, ...attractions.map(([esName, enName, esDescription, enDescription, route, esPrice, enPrice], index) => {
    const position = attractionLocations[index];
    const approximate = esName === "Loma de Margareth";
    const lachay = esName === "Reserva Nacional de Lachay";
    const price = en ? translate(language, enPrice) : esPrice;
    const details = route
      ? `${formatDrivingDistance(route.distance, language)} · ${route.minutes} ${en ? translate(language, "min drive") : "min en auto"} · ${price}`
      : (en ? `${translate(language, "Catalog estimate")} · 23 km · 49 ${translate(language, "min drive")} · ${price}` : `Estimación del catálogo · 23 km · 49 min en auto · ${price}`);
    return {
      number: index + 2,
      name: en ? translate(language, enName) : esName,
      description: en ? translate(language, enDescription) : esDescription,
      details,
      position,
      color: colors[index + 1],
      mapNote: approximate
        ? (en ? translate(language, "Approximate area. Confirm trail access locally.") : "Zona aproximada. Confirme el acceso al sendero en la zona.")
        : lachay
          ? (en ? translate(language, "Marker shows the Panamericana Norte turnoff.") : "El marcador indica el desvío de la Panamericana Norte.")
          : null,
      directions: `https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${position.join(",")}&travelmode=driving`,
    };
  }), airport];
}

export type TouristStop = ReturnType<typeof getTouristStops>[number];
