import HotelNameText from "../../components/HotelNameText";
import PolicyTabs from "@/app/components/PolicyTabs";
import HotelAmenities from "@/app/components/HotelAmenities";
import FeaturedAmenities from "@/app/components/FeaturedAmenities";
import ForYourStay from "@/app/components/ForYourStay";
import AdditionalPolicies from "@/app/components/AdditionalPolicies";
import { hotelDisplayName } from "../../data/site-routes";


export default function Politicas() {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow"><HotelNameText text={hotelDisplayName.toUpperCase()} /></p>
      <h1>Políticas del hotel</h1>
      <p>Información sobre las condiciones de estadía. Confirma las políticas vigentes con recepción antes de reservar.</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language="es" />
      <FeaturedAmenities language="es" />
      <ForYourStay language="es" />
      <h2 className="hotel-our-policies-heading">Nuestras políticas</h2>
      <PolicyTabs language="es" />
      <AdditionalPolicies language="es" />
    </section>
  </main>;
}
