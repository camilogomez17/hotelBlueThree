import type { MetadataRoute } from "next";
import { languageAlternates, siteRoutes, siteUrl } from "./data/site-routes";

import { locales, pathForLocale } from "./data/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(siteRoutes).flatMap(route =>
    locales.map(locale => ({
      url: siteUrl + pathForLocale(route, locale),
      alternates: { languages: languageAlternates(route) },
    })),
  );
}
