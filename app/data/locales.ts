import { siteRoutes, type SiteRoute } from "./site-routes";

export const addedLocales = ["pt-br", "fr", "zh-cn"] as const;
export type AddedLocale = (typeof addedLocales)[number];
export type Locale = "es" | "en" | AddedLocale;
export const locales = ["es", "en", ...addedLocales] as const;
export const localeTags = { es: "es-PE", en: "en", "pt-br": "pt-BR", fr: "fr", "zh-cn": "zh-CN" } as const;
export const routeKeys = Object.keys(siteRoutes) as (keyof typeof siteRoutes)[];

export function localizedPath(key: keyof typeof siteRoutes, language: Locale) {
  return pathForLocale(siteRoutes[key], language);
}

export function pathForLocale(route: SiteRoute, language: Locale) {
  if (language === "es" || language === "en") return route[language];
  return "/" + language + route.en.slice(3);
}
