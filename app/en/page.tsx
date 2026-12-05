"use client";

import HotelNameText from "../components/HotelNameText";
import { tantricGardenTwoBedsCover } from "@/app/data/hotel";

import BlueThreeBenefits from "../components/BlueThreeBenefits";
import HomeDiningFeature from "../components/HomeDiningFeature";
import HomeFaq from "../components/HomeFaq";
import TouristGuide from "../components/TouristGuide";

import { useState } from "react";
import { ServicesGrid } from "./components/ServicesGrid";
import PolicyTabs from "../components/PolicyTabs";

import HomeRoomCards from "../components/HomeRoomCards";
import GoogleMapsReviews from "../components/GoogleMapsReviews";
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


export default function Home() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [utilityTab, setUtilityTab] = useState<"reviews" | "contact" | "arrival">("reviews");
  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <main id="inicio" className="hotel-home">
      <section className="filmstrip-hero" id="galeria" aria-label="Hotel photo gallery">
        <div className="filmstrip-frame">
          <div className="filmstrip-track">
            {[-1, 0, 1].map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={offset === 0 ? "View all photos" : `View photo: ${photo.title}`}>
                <Image width={1200} height={800} src={photo.src} alt={photo.alt} sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" fetchPriority={active === 0 && offset === 0 ? "high" : undefined} loading={offset === 0 ? "eager" : "lazy"} />
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={previous} aria-label="Previous photo">‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" onClick={next} aria-label="Next photo">›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-label="Open full gallery">{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label="All photos">
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Select ${photo.title}`}><Image width={1200} height={800} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, (max-width: 1120px) 25vw, 270px" loading="lazy" /></button>)}
        </div>}
      </section>

      <aside className="hotel-utility-rail" aria-label="Hotel information and contact">
        <div className="hotel-utility-inner">
          <div className="utility-review-sources">
            <GoogleMapsReviews language="en" />
            <div className="utility-reviews">
              <div className="tripadvisor-brand" aria-label="Tripadvisor">
                <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label="Tripadvisor logo">
                  <path d="M6 9 1 6l9-1C17 1 31 1 38 5l9 1-5 3c2 3 3 6 3 10a12 12 0 0 1-21 8A12 12 0 0 1 3 19c0-4 1-7 3-10Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
                  <circle cx="15" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="33" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="15" cy="18" r="3" fill="currentColor"/>
                  <circle cx="33" cy="18" r="3" fill="currentColor"/>
                  <path d="m21 26 3 4 3-4" fill="#ffca31" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <strong>Tripadvisor</strong>
              </div>
              <div className="tripadvisor-score" aria-label="Displayed rating: 4.9 out of 5">
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
                <strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Read reviews ↗</a>
            </div>
          </div>
          <div className="utility-contact">
            <div><strong>Call</strong><a href="tel:+51914046710">+51 914 046 710</a></div>
            <div><strong>Email</strong><a href="mailto:bluethreechancay@gmail.com">bluethreechancay@gmail.com</a></div>
          </div>
          <div className="utility-times">
            <div><strong>Check-in</strong><span>2:00 p. m.</span></div>
            <span className="utility-time-arrow" aria-hidden="true">→</span>
            <div><strong>Check-out</strong><span>11:00 a. m.</span></div>
          </div>
        </div>
      </aside>

      <div className="hotel-utility-mobile" aria-label="Hotel information">
        <div className="hotel-utility-tabs" role="tablist" aria-label="Quick information">
          <button type="button" role="tab" id="utility-tab-reviews" aria-controls="utility-panel-reviews" aria-selected={utilityTab === "reviews"} className={utilityTab === "reviews" ? "is-active" : ""} onClick={() => setUtilityTab("reviews")}><span aria-hidden="true">☆</span>Reviews</button>
          <button type="button" role="tab" id="utility-tab-contact" aria-controls="utility-panel-contact" aria-selected={utilityTab === "contact"} className={utilityTab === "contact" ? "is-active" : ""} onClick={() => setUtilityTab("contact")}><span aria-hidden="true">☎</span>Contact</button>
          <button type="button" role="tab" id="utility-tab-arrival" aria-controls="utility-panel-arrival" aria-selected={utilityTab === "arrival"} className={utilityTab === "arrival" ? "is-active" : ""} onClick={() => setUtilityTab("arrival")}><span aria-hidden="true">◷</span>Hours</button>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-reviews" role="tabpanel" aria-labelledby="utility-tab-reviews" hidden={utilityTab !== "reviews"}>
          <div className="utility-mobile-review-sources">
            <GoogleMapsReviews language="en" mobile />
            <div className="utility-mobile-reviews">
              <strong>Tripadvisor</strong>
              <div className="tripadvisor-score" aria-label="Displayed rating: 4.9 out of 5">
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span><strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Read reviews ↗</a>
            </div>
          </div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-contact" role="tabpanel" aria-labelledby="utility-tab-contact" hidden={utilityTab !== "contact"}>
          <div className="utility-mobile-contact"><a href="tel:+51914046710">Call: +51 914 046 710</a><a href="mailto:bluethreechancay@gmail.com">bluethreechancay@gmail.com</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-arrival" role="tabpanel" aria-labelledby="utility-tab-arrival" hidden={utilityTab !== "arrival"}>
          <div className="utility-mobile-times"><span><strong>Check-in</strong> 2:00 p. m.</span><span aria-hidden="true">→</span><span><strong>Check-out</strong> 11:00 a. m.</span></div>
        </div>
      </div>

      <div className="hotel-overview-split">
      <div className="hotel-overview-info">
      <section className="filmstrip-intro" aria-label="About Hotel BlueThree">
        <h2><HotelNameText /></h2>
        <p>Our hotel is 6 minutes away from Chancay Beach. Enjoy your stay in Chancay, near attractions such as Chancay Castle, Chancay Municipal Museum, Eco Truly Park and Lachay National Reserve. Explore our rooms and suites, some featuring a jacuzzi, balcony/panoramic views, prices with breakfast included, taxi services with private transport, corporate events, and decorations for hotel rooms.</p><div className="home-intro-actions"><a className="button button-dark" href="/en/rooms">Explore rooms</a><a className="button button-outline" href="/en/location">View location</a></div>
      </section>

      </div>
      <section className="services-section" id="servicios"><ServicesGrid /></section>
      </div>


      <HomeRoomCards language="en" />

      <BlueThreeBenefits language="en" />

      <section className="home-policies-section section-wrap" id="politicas">
        <div className="section-heading"><h2>Policies</h2></div>
        <PolicyTabs language="en" />
        <div className="home-policies-more"><a className="button button-dark" href="/en/policies">View all policies</a></div>
      </section>

      <HomeDiningFeature language="en" />

      <section className="bluethree-events" aria-labelledby="bluethree-events-heading"><div className="bluethree-events-inner"><h2 id="bluethree-events-heading">Meetings and events</h2><p>Plan your next meeting, celebration, or special occasion at BlueThree in Chancay. Contact our team to discuss available spaces, event arrangements, and options for your group.</p><a href="/en/contact" className="bluethree-events-button">Plan an Event</a></div></section>

      <TouristGuide variant="home" language="en" />
      <HomeFaq language="en" />

    </main>
  );
}
