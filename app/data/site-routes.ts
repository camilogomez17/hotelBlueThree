export type Language = "es" | "en";

export const siteUrl = "https://www.hotelbluethreechancay.com";
export const hotelName = "Hotel BlueThree Chancay";
export const hotelStars = "★★★";
export const hotelDisplayName = `${hotelName} ${hotelStars}`;

export const siteRoutes = {
  home: { es: "/", en: "/en", labels: { es: "Inicio", en: "Home" } },
  rooms: { es: "/habitaciones", en: "/en/rooms", labels: { es: "Habitaciones", en: "Rooms" } },
  information: { es: "/informacion-del-hotel", en: "/en/hotel-information", labels: { es: "Información de Hotel", en: "Hotel Information" } },
  gallery: { es: "/galeria", en: "/en/gallery", labels: { es: "Galería", en: "Gallery" } },
  location: { es: "/ubicacion", en: "/en/location", labels: { es: "Ubicación", en: "Location" } },
  dining: { es: "/gastronomia", en: "/en/dining", labels: { es: "Cafetería", en: "Café" } },
  events: { es: "/eventos", en: "/en/events", labels: { es: "Eventos", en: "Events" } },
  contact: { es: "/contacto", en: "/en/contact", labels: { es: "Contacto", en: "Contact" } },
  policies: { es: "/politicas", en: "/en/policies", labels: { es: "Políticas del hotel", en: "Hotel policies" } },
};

export type SiteRoute = (typeof siteRoutes)[keyof typeof siteRoutes];

export function findSiteRoute(pathname: string) {
  const path = pathname.replace(/^\/(?:pt-br|fr|zh-cn)(?=\/|$)/, "/en").replace(/\/$/, "") || "/";
  return Object.values(siteRoutes).find(route => route.es === path || route.en === path);
}

export function languageAlternates(route: SiteRoute) {
  return {
    "es-PE": siteUrl + route.es,
    en: siteUrl + route.en,
    "pt-BR": siteUrl + "/pt-br" + route.en.slice(3),
    fr: siteUrl + "/fr" + route.en.slice(3),
    "zh-CN": siteUrl + "/zh-cn" + route.en.slice(3),
    "x-default": siteUrl + route.es,
  };
}
