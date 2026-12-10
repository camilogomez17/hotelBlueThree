"use client";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";

import HotelNameText from "./HotelNameText";
import { tantricGardenTwoBedsCover } from "@/app/data/hotel";

import BlueThreeBenefits from "./BlueThreeBenefits";
import HomeDiningFeature from "./HomeDiningFeature";
import HomeFaq from "./HomeFaq";
import TouristGuide from "./TouristGuide";

import { useState } from "react";
import { ServicesGrid } from "../en/components/ServicesGrid";
import PolicyTabs from "./PolicyTabs";

import HomeRoomCards from "./HomeRoomCards";
import GoogleMapsReviews from "./GoogleMapsReviews";
import Image from 'next/image'

const photos = [
  {
    src: "/organized_photos/promotional/hotel-and-chancay-promo-collage-tripadvisor-2e-5d-cd-35.jpg",
    alt: "Hotel and Chancay promo collage",
    title: "Hotel BlueThree and Chancay",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-panoramic/jacuzzi_panorama_balcon5.jpeg",
    alt: "Bedroom with a blue bed and panoramic windows",
    title: "Panoramic-view room",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/8b6c1da2.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575",
    alt: "Room with sunset view",
    title: "Views",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_cama_vista_ventana.jpeg",
    alt: "Bedroom with a blue bed and full-height balcony windows",
    title: "Jacuzzi room with garden-view balcony",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/af4713ea.jpg?h=800&impolicy=fcrop&p=1&q=medium&w=1200",
    alt: "Room with bed and blue accents",
    title: "Rooms",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/8571c6b5.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575",
    alt: "Room with two beds and desk",
    title: "Spaces to unwind",
  },
  {
    src: "/organized_photos/promotional/hotel_decorations2.jpg",
    alt: "Guest room decorated with red balloons and rose petals",
    title: "Room decorations",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_baño2.jpeg",
    alt: "Bathroom with jacuzzi and glass shower",
    title: "Jacuzzi bathroom",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_cama.jpeg",
    alt: "Bed and sitting area",
    title: "Garden-view room",
  },
  {
    src: "/organized_photos/dining/celebration-tray-with-balloon-booking-775109995.jpg",
    alt: "Celebration tray with a balloon on the bed",
    title: "Celebration tray",
  },
  {
    src: "/organized_photos/promotional/dog.jpeg",
    alt: "Dog beside a birthday cake",
    title: "Dog birthday",
  },
  {
    src: tantricGardenTwoBedsCover.src,
    alt: tantricGardenTwoBedsCover.en,
    title: "Tantric jacuzzi room with two beds and garden view",
  },
];

const tripAdvisor = "https://www.tripadvisor.com/Hotel_Review-g2336594-d24005682-Reviews-Hotel_BlueThree_Chancay-Chancay_Lima_Region.html"


export default function Home({ language = "en" }: { language?: Locale }) {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [utilityTab, setUtilityTab] = useState<"reviews" | "contact" | "arrival">("reviews");
  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <main id="inicio" className="hotel-home">
      <section className="filmstrip-hero" id="galeria" aria-label={translate(language, "Hotel photo gallery")}>
        <div className="filmstrip-frame">
          <div className="filmstrip-track">
            {[-1, 0, 1].map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={offset === 0 ? translate(language, "View all photos") : `${translate(language, "View photo")}: ${translate(language, photo.title)}`}>
                <Image width={1200} height={800} src={photo.src} alt={translate(language, photo.alt)} sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" fetchPriority={active === 0 && offset === 0 ? "high" : undefined} loading={offset === 0 ? "eager" : "lazy"} />
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={previous} aria-label={translate(language, "Previous photo")}>‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" onClick={next} aria-label={translate(language, "Next photo")}>›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-label={translate(language, "Open full gallery")}>{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label={translate(language, "All photos")}>
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Select ${photo.title}`}><Image width={1200} height={800} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, (max-width: 1120px) 25vw, 270px" loading="lazy" /></button>)}
        </div>}
      </section>

      <aside className="hotel-utility-rail" aria-label={translate(language, "Hotel information and contact")}>
        <div className="hotel-utility-inner">
          <div className="utility-mobile-review-sources">
            <GoogleMapsReviews language={language} mobile />
            <div className="utility-mobile-reviews">
              <strong>{translate(language, "Tripadvisor")}</strong>
              <div className="tripadvisor-score" aria-label={translate(language, "Displayed rating: 4.9 out of 5")}>
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
                <strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{translate(language, "Read reviews ↗")}</a>
            </div>
          </div>
          <div className="utility-contact">
            <div><strong>{translate(language, "Call")}</strong><a href="tel:+51914046710">+51 914 046 710</a></div>
            <div><strong>{translate(language, "Email")}</strong><a href="mailto:bluethreechancay@gmail.com">{translate(language, "bluethreechancay@gmail.com")}</a></div>
          </div>
          <div className="utility-times">
            <div><strong>{translate(language, "Check-in")}</strong><span>{translate(language, "2:00 p. m.")}</span></div>
            <span className="utility-time-arrow" aria-hidden="true">→</span>
            <div><strong>{translate(language, "Check-out")}</strong><span>{translate(language, "11:00 a. m.")}</span></div>
          </div>
        </div>
      </aside>

      <div className="hotel-utility-mobile" aria-label={translate(language, "Hotel information")}>
        <div className="hotel-utility-tabs" role="tablist" aria-label={translate(language, "Quick information")}>
          <button type="button" role="tab" id="utility-tab-reviews" aria-controls="utility-panel-reviews" aria-selected={utilityTab === "reviews"} className={utilityTab === "reviews" ? "is-active" : ""} onClick={() => setUtilityTab("reviews")}><span aria-hidden="true">☆</span>{translate(language, "Reviews")}</button>
          <button type="button" role="tab" id="utility-tab-contact" aria-controls="utility-panel-contact" aria-selected={utilityTab === "contact"} className={utilityTab === "contact" ? "is-active" : ""} onClick={() => setUtilityTab("contact")}><span aria-hidden="true">☎</span>{translate(language, "Contact")}</button>
          <button type="button" role="tab" id="utility-tab-arrival" aria-controls="utility-panel-arrival" aria-selected={utilityTab === "arrival"} className={utilityTab === "arrival" ? "is-active" : ""} onClick={() => setUtilityTab("arrival")}><span aria-hidden="true">◷</span>{translate(language, "Hours")}</button>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-reviews" role="tabpanel" aria-labelledby="utility-tab-reviews" hidden={utilityTab !== "reviews"}>
          <div className="utility-mobile-review-sources">
            <GoogleMapsReviews language={language} mobile />
            <div className="utility-mobile-reviews">
              <strong>{translate(language, "Tripadvisor")}</strong>
              <div className="tripadvisor-score" aria-label={translate(language, "Displayed rating: 4.9 out of 5")}>
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span><strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{translate(language, "Read reviews ↗")}</a>
            </div>
          </div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-contact" role="tabpanel" aria-labelledby="utility-tab-contact" hidden={utilityTab !== "contact"}>
          <div className="utility-mobile-contact"><a href="tel:+51914046710">{translate(language, "Call: +51 914 046 710")}</a><a href="mailto:bluethreechancay@gmail.com">{translate(language, "bluethreechancay@gmail.com")}</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-arrival" role="tabpanel" aria-labelledby="utility-tab-arrival" hidden={utilityTab !== "arrival"}>
          <div className="utility-mobile-times"><span><strong>{translate(language, "Check-in")}</strong> {translate(language, "2:00 p. m.")}</span><span aria-hidden="true">→</span><span><strong>{translate(language, "Check-out")}</strong> {translate(language, "11:00 a. m.")}</span></div>
        </div>
      </div>

      <div className="hotel-overview-split">
      <div className="hotel-overview-info">
      <section className="filmstrip-intro" aria-label={translate(language, "About Hotel BlueThree")}>
        <h2><HotelNameText /></h2>
        <p>{translate(language, "Our hotel is 6 minutes away from Chancay Beach. Enjoy your stay in Chancay, near attractions such as Chancay Castle, Chancay Municipal Museum, Eco Truly Park and Lachay National Reserve. Explore our rooms and suites, some featuring a jacuzzi, balcony/panoramic views, prices with breakfast included, taxi services with private transport, corporate events, and decorations for hotel rooms.")}</p><div className="home-intro-actions"><a className="button button-dark" href={localizedPath("rooms", language)}>{translate(language, "Explore rooms")}</a><a className="button button-outline" href={localizedPath("location", language)}>{translate(language, "View location")}</a></div>
      </section>

      </div>
      <section className="services-section" id="servicios"><ServicesGrid language={language} /></section>
      </div>


      <HomeRoomCards language={language} />

      <BlueThreeBenefits language={language} />

      <section className="home-policies-section section-wrap" id="politicas">
        <div className="section-heading"><h2>{translate(language, "Policies")}</h2></div>
        <PolicyTabs language={language} />
        <div className="home-policies-more"><a className="button button-dark" href={localizedPath("policies", language)}>{translate(language, "View all policies")}</a></div>
      </section>

      <HomeDiningFeature language={language} />

      <section className="bluethree-events" aria-labelledby="bluethree-events-heading"><div className="bluethree-events-inner"><h2 id="bluethree-events-heading">{translate(language, "Meetings and events")}</h2><p>{translate(language, "Plan your next meeting, celebration, or special occasion at BlueThree in Chancay. Contact our team to discuss available spaces, event arrangements, and options for your group.")}</p><a href={localizedPath("contact", language)} className="bluethree-events-button">{translate(language, "Plan an Event")}</a></div></section>

      <TouristGuide variant="home" language={language} />
      <HomeFaq language={language} />

    </main>
  );
}
