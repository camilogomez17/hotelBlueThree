import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";
import HotelNameText from "./HotelNameText";
import PolicyTabs from "./PolicyTabs";
import HotelAmenities from "./HotelAmenities";
import FeaturedAmenities from "./FeaturedAmenities";
import ForYourStay from "./ForYourStay";
import AdditionalPolicies from "./AdditionalPolicies";
import { hotelDisplayName } from "../data/site-routes";


export default function Politicas({ language = "en" }: { language?: Locale }) {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow"><HotelNameText text={hotelDisplayName.toUpperCase()} /></p>
      <h1>{translate(language, "Hotel policies")}</h1>
      <p>{translate(language, "Information about the conditions of your stay. Confirm the current policies with reception before booking.")}</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <div className="hotel-policy-times"><div><span>{translate(language, "CHECK-IN")}</span><strong>2:00 p.m.</strong></div><div><span>{translate(language, "CHECK-OUT")}</span><strong>11:00 a.m.</strong></div><div><span>{translate(language, "QUIET HOURS")}</span><strong>10:30 p.m. – 9:00 a.m.</strong></div></div>
      <HotelAmenities language={language} />
      <FeaturedAmenities language={language} />
      <ForYourStay language={language} />
      <h2 className="hotel-our-policies-heading">{translate(language, "Our policies")}</h2>
      <PolicyTabs language={language} />
      <AdditionalPolicies language={language} />
    </section>
  </main>;
}
