import HotelNameText from "../../components/HotelNameText";
import PolicyTabs from "../../components/PolicyTabs";
import HotelAmenities from "../../components/HotelAmenities";
import FeaturedAmenities from "../../components/FeaturedAmenities";
import ForYourStay from "../../components/ForYourStay";
import AdditionalPolicies from "../../components/AdditionalPolicies";
import { hotelDisplayName } from "../../data/site-routes";


export default function Politicas() {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow"><HotelNameText text={hotelDisplayName.toUpperCase()} /></p>
      <h1>Hotel policies</h1>
      <p>Information about the conditions of your stay. Confirm the current policies with reception before booking.</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <div className="hotel-policy-times"><div><span>CHECK-IN</span><strong>2:00 p.m.</strong></div><div><span>CHECK-OUT</span><strong>11:00 a.m.</strong></div><div><span>QUIET HOURS</span><strong>10:30 p.m. – 9:00 a.m.</strong></div></div>
      <HotelAmenities language="en" />
      <FeaturedAmenities language="en" />
      <ForYourStay language="en" />
      <h2 className="hotel-our-policies-heading">Our policies</h2>
      <PolicyTabs language="en" />
      <AdditionalPolicies language="en" />
    </section>
  </main>;
}
