import type { Metadata } from "next";
import { hotelDisplayName, hotelName, languageAlternates, siteUrl, type Language, type SiteRoute } from "./site-routes";

const socialImage = "/organized_photos/brand/logo2.jpeg";

const tabIcon = "/organized_photos/brand/logo2.jpeg?v=4";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: { url: tabIcon, type: "image/jpeg" },
    shortcut: tabIcon,
  },
};

export function pageMetadata(route: SiteRoute, language: Language, pageCopy: { title: string; description: string }): Metadata {
  const copy = {
    title: pageCopy.title.replaceAll(hotelName, hotelDisplayName),
    description: pageCopy.description.replaceAll(hotelName, hotelDisplayName),
  };
  const url = siteUrl + route[language];
  return {
    ...copy,
    alternates: { canonical: url, languages: languageAlternates(route) },
    openGraph: {
      ...copy,
      url,
      type: "website",
      siteName: hotelDisplayName,
      locale: language === "en" ? "en" : "es_PE",
      images: [{ url: siteUrl + socialImage, alt: hotelDisplayName }],
    },
    twitter: { ...copy, card: "summary", images: [siteUrl + socialImage] },
  };
}
