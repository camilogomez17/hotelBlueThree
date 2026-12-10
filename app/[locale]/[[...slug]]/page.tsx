import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnglishHome from "../../components/EnglishHome";
import RoomsCatalog from "../../components/RoomsCatalog";
import HotelInformationPage from "../../components/HotelInformationPage";
import PhotoGalleryPage from "../../components/PhotoGalleryPage";
import HotelLocation from "../../components/HotelLocation";
import DiningPage from "../../components/DiningPage";
import EventsOverview from "../../components/EventsOverview";
import ContactOverview from "../../components/ContactOverview";
import HotelPoliciesPage from "../../components/HotelPoliciesPage";
import { translate } from "../../data/full-translations";
import { addedLocales, localizedPath, routeKeys } from "../../data/locales";
import { hotelName, languageAlternates, siteRoutes, siteUrl } from "../../data/site-routes";

const pages = {
  home: EnglishHome, rooms: RoomsCatalog, information: HotelInformationPage, gallery: PhotoGalleryPage,
  location: HotelLocation, dining: DiningPage, events: EventsOverview, contact: ContactOverview, policies: HotelPoliciesPage,
};

type Props = PageProps<"/[locale]/[[...slug]]">;

export function generateStaticParams() {
  return routeKeys.map(key => ({ slug: siteRoutes[key].en.split("/").slice(2) }));
}

async function resolvePage(params: Props["params"]) {
  const { locale, slug = [] } = await params;
  const language = addedLocales.find(candidate => candidate === locale);
  const key = routeKeys.find(route => siteRoutes[route].en === ["/en", ...slug].join("/"));
  if (!language || !key) notFound();
  return { language, key };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, key } = await resolvePage(params);
  const route = siteRoutes[key];
  const label = translate(language, route.labels.en);
  return {
    title: key === "home" ? hotelName : `${label} | ${hotelName}`,
    alternates: { canonical: siteUrl + localizedPath(key, language), languages: languageAlternates(route) },
  };
}

export default async function Page({ params }: Props) {
  const { language, key } = await resolvePage(params);
  const Component = pages[key];
  return <Component language={language} />;
}
