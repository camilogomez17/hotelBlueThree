import PolicyTabs from "@/app/components/PolicyTabs";
import AdditionalPolicies from "@/app/components/AdditionalPolicies";
import HotelAmenities from "@/app/components/HotelAmenities";
import ForYourStay from "@/app/components/ForYourStay";
import FeaturedAmenities from "@/app/components/FeaturedAmenities";
import { ServicesGrid } from "@/app/components/ServicesGrid";


export default function HotelInformationPage() {
  return <main className="services-page">
    <div className="services-page-banner">
      <h1>Información de Hotel</h1>
      <p>Descubre las comodidades y opciones de atención para tu estadía en Hotel BlueThree.</p>
    </div>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language="es" />
      <FeaturedAmenities language="es" />
      <h2 className="hotel-our-policies-heading">Comodidades</h2><ServicesGrid full />
      <ForYourStay language="es" showTitle={false} />
    </section>
    <section className="section-wrap hotel-information-policies" aria-labelledby="hotel-information-policies">
      <h2 className="hotel-our-policies-heading" id="hotel-information-policies">Nuestras políticas</h2>
      <PolicyTabs language="es" />
      <AdditionalPolicies language="es" />
    </section>
  </main>;
}
