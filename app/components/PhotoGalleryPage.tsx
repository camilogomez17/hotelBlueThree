import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";
import HotelNameText from "./HotelNameText";
import { rooms } from "../en/data/hotel";
import { getGallery } from "../data/gallery";
import { GalleryViewer } from "./GalleryViewer";
import { hotelDisplayName } from "../data/site-routes";
export default function Galeria({ language = "en" }: { language?: Locale }){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow"><HotelNameText text={hotelDisplayName.toUpperCase()} /></p><h1>{translate(language, "Photo gallery")}</h1><p>{translate(language, "Explore the rooms and some of the hotel's spaces and experiences.")}</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery(language, rooms)} locale={language}/></section></main>}
