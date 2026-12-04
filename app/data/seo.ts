import type { Metadata } from "next";
import { hotelName, languageAlternates, siteUrl, type Language, type SiteRoute } from "./site-routes";

const socialImage = "/organized_photos/brand/logo2.jpeg";

const tabIcon = "/organized_photos/brand/logo2.jpeg?v=4";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: { url: tabIcon, type: "image/jpeg" },
    shortcut: tabIcon,
  },
};

export function pageMetadata(route: SiteRoute, language: Language, copy: { title: string; description: string }): Metadata {
  const url = siteUrl + route[language];
  return {
    ...copy,
    alternates: { canonical: url, languages: languageAlternates(route) },
    openGraph: {
      ...copy,
      url,
      type: "website",
      siteName: hotelName,
      locale: language === "en" ? "en" : "es_PE",
      images: [{ url: siteUrl + socialImage, alt: hotelName }],
    },
    twitter: { ...copy, card: "summary", images: [siteUrl + socialImage] },
  };
}
