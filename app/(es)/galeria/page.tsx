import HotelNameText from "../../components/HotelNameText";
import { rooms } from "@/app/data/hotel";
import { getGallery } from "@/app/data/gallery";
import { GalleryViewer } from "@/app/components/GalleryViewer";
import { hotelDisplayName } from "../../data/site-routes";
export default function Galeria(){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow"><HotelNameText text={hotelDisplayName.toUpperCase()} /></p><h1>Galería de fotografías</h1><p>Conoce las habitaciones y algunos de los espacios y experiencias del hotel.</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery("es", rooms)} locale="es"/></section></main>}
