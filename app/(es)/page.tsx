"use client";

import HotelNameText from "../components/HotelNameText";
import { tantricGardenTwoBedsCover } from "@/app/data/hotel";

import BlueThreeBenefits from "@/app/components/BlueThreeBenefits";
import HomeDiningFeature from "@/app/components/HomeDiningFeature";
import HomeFaq from "@/app/components/HomeFaq";
import TouristGuide from "@/app/components/TouristGuide";

import { useState } from "react";
import { ServicesGrid } from "@/app/components/ServicesGrid";
import PolicyTabs from "@/app/components/PolicyTabs";
import HomeRoomCards from "@/app/components/HomeRoomCards";
import GoogleMapsReviews from "../components/GoogleMapsReviews";

import Image from 'next/image'

const photos = [
  {
    src: "/organized_photos/promotional/hotel-and-chancay-promo-collage-tripadvisor-2e-5d-cd-35.jpg",
    alt: "Collage del hotel y Chancay",
    title: "Hotel BlueThree y Chancay",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-panoramic/jacuzzi_panorama_balcon5.jpeg",
    alt: "Dormitorio con cama azul y ventanales panorámicos",
    title: "Habitación con vista panorámica",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/8b6c1da2.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575",
    alt: "Habitación con vista al atardecer",
    title: "Vistas",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_cama_vista_ventana.jpeg",
    alt: "Dormitorio con cama azul y ventanales al balcón",
    title: "Jacuzzi y balcón con vista al jardín",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/af4713ea.jpg?h=800&impolicy=fcrop&p=1&q=medium&w=1200",
    alt: "Habitación con cama y detalles azules",
    title: "Habitaciones",
  },
  {
    src: "https://images.trvl-media.com/lodging/90000000/89740000/89732700/89732652/8571c6b5.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575",
    alt: "Habitación con dos camas y escritorio",
    title: "Espacios para descansar",
  },
  {
    src: "/organized_photos/promotional/hotel_decorations2.jpg",
    alt: "Habitación decorada con globos rojos y pétalos de rosa",
    title: "Decoración de habitaciones",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_baño2.jpeg",
    alt: "Baño con jacuzzi y ducha de vidrio",
    title: "Baño con jacuzzi",
  },
  {
    src: "/organized_photos/rooms/jacuzzi-balcony-garden-view/jacuzzi_balcon_vista_jardin_cama.jpeg",
    alt: "Cama y zona de estar de la habitación",
    title: "Habitación con vista al jardín",
  },
  {
    src: "/organized_photos/dining/celebration-tray-with-balloon-booking-775109995.jpg",
    alt: "Bandeja de celebración con un globo sobre la cama",
    title: "Bandeja de celebración",
  },
  {
    src: "/organized_photos/promotional/dog.jpeg",
    alt: "Perro junto a un pastel de cumpleaños",
    title: "Cumpleaños perruno",
  },
  {
    src: tantricGardenTwoBedsCover.src,
    alt: tantricGardenTwoBedsCover.es,
    title: "Jacuzzi tántrica con dos camas y vista al jardín",
  },
];

const tripAdvisor = "https://www.tripadvisor.com/Hotel_Review-g2336594-d24005682-Reviews-Hotel_BlueThree_Chancay-Chancay_Lima_Region.html";

export default function Home() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [utilityTab, setUtilityTab] = useState<"reviews" | "contact" | "arrival">("reviews");
  const previous = () => setActive((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setActive((current) => (current + 1) % photos.length);

  return (
    <main id="inicio" className="hotel-home">
      <section className="filmstrip-hero" id="galeria" aria-label="Galería de fotografías del hotel">
        <div className="filmstrip-frame">
          <div className="filmstrip-track">
            {[-1, 0, 1].map((offset) => {
              const index = (active + offset + photos.length) % photos.length;
              const photo = photos[index];
              return <button key={offset} type="button" className={offset === 0 ? "filmstrip-slide is-current" : "filmstrip-slide"} onClick={() => offset < 0 ? previous() : offset > 0 ? next() : setShowAll(!showAll)} aria-label={offset === 0 ? "Ver todas las fotos" : `Ver fotografía: ${photo.title}`}>
               <Image width={1200} height={800} src={photo.src} alt={photo.alt} sizes="(max-width: 480px) 86vw, (max-width: 800px) 78vw, (max-width: 1097px) 70vw, 768px" fetchPriority={active === 0 && offset === 0 ? "high" : undefined} loading={offset === 0 ? "eager" : "lazy"} />
              </button>;
            })}
          </div>
          <button className="filmstrip-arrow filmstrip-prev" type="button" onClick={previous} aria-label="Fotografía anterior">‹</button>
          <button className="filmstrip-arrow filmstrip-next" type="button" onClick={next} aria-label="Fotografía siguiente">›</button>
          <button className="filmstrip-count" type="button" onClick={() => setShowAll(!showAll)} aria-label="Abrir galería completa">{active + 1}/{photos.length}</button>
        </div>
        {showAll && <div className="filmstrip-thumbnails" aria-label="Todas las fotografías">
          {photos.map((photo, index) => <button key={photo.src} type="button" className={active === index ? "filmstrip-thumb is-active" : "filmstrip-thumb"} onClick={() => setActive(index)} aria-label={`Seleccionar ${photo.title}`}><Image width={1200} height={800} src={photo.src} alt="" sizes="(max-width: 800px) 50vw, (max-width: 1120px) 25vw, 270px" loading="lazy" /></button>)}
        </div>}
      </section>

      <aside className="hotel-utility-rail" aria-label="Información y contacto del hotel">
        <div className="hotel-utility-inner">
          <div className="utility-review-sources">
            <GoogleMapsReviews language="es" />
            <div className="utility-reviews">
              <div className="tripadvisor-brand" aria-label="Tripadvisor">
                <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label="Logotipo de Tripadvisor">
                  <path d="M6 9 1 6l9-1C17 1 31 1 38 5l9 1-5 3c2 3 3 6 3 10a12 12 0 0 1-21 8A12 12 0 0 1 3 19c0-4 1-7 3-10Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
                  <circle cx="15" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="33" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="15" cy="18" r="3" fill="currentColor"/>
                  <circle cx="33" cy="18" r="3" fill="currentColor"/>
                  <path d="m21 26 3 4 3-4" fill="#ffca31" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <strong>Tripadvisor</strong>
              </div>
              <div className="tripadvisor-score" aria-label="Calificación indicada: 4.9 de 5">
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
                <strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Leer opiniones ↗</a>
            </div>
          </div>
          <div className="utility-contact">
            <div><strong>Llamar</strong><a href="tel:+51914046710">+51 914 046 710</a></div>
            <div><strong>Email</strong><a href="mailto:bluethreechancay@gmail.com">bluethreechancay@gmail.com</a></div>
          </div>
          <div className="utility-times">
            <div><strong>Check-in</strong><span>2:00 p. m.</span></div>
            <span className="utility-time-arrow" aria-hidden="true">→</span>
            <div><strong>Check-out</strong><span>11:00 a. m.</span></div>
          </div>
        </div>
      </aside>

      <div className="hotel-utility-mobile" aria-label="Información del hotel">
        <div className="hotel-utility-tabs" role="tablist" aria-label="Información rápida">
          <button type="button" role="tab" id="utility-tab-reviews" aria-controls="utility-panel-reviews" aria-selected={utilityTab === "reviews"} className={utilityTab === "reviews" ? "is-active" : ""} onClick={() => setUtilityTab("reviews")}><span aria-hidden="true">☆</span>Opiniones</button>
          <button type="button" role="tab" id="utility-tab-contact" aria-controls="utility-panel-contact" aria-selected={utilityTab === "contact"} className={utilityTab === "contact" ? "is-active" : ""} onClick={() => setUtilityTab("contact")}><span aria-hidden="true">☎</span>Contacto</button>
          <button type="button" role="tab" id="utility-tab-arrival" aria-controls="utility-panel-arrival" aria-selected={utilityTab === "arrival"} className={utilityTab === "arrival" ? "is-active" : ""} onClick={() => setUtilityTab("arrival")}><span aria-hidden="true">◷</span>Horarios</button>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-reviews" role="tabpanel" aria-labelledby="utility-tab-reviews" hidden={utilityTab !== "reviews"}>
          <div className="utility-mobile-review-sources">
            <GoogleMapsReviews language="es" mobile />
            <div className="utility-mobile-reviews">
              <strong>Tripadvisor</strong>
              <div className="tripadvisor-score" aria-label="Calificación mostrada: 4.9 de 5">
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span><strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">Leer opiniones ↗</a>
            </div>
          </div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-contact" role="tabpanel" aria-labelledby="utility-tab-contact" hidden={utilityTab !== "contact"}>
          <div className="utility-mobile-contact"><a href="tel:+51914046710">Llamar: +51 914 046 710</a><a href="mailto:bluethreechancay@gmail.com">bluethreechancay@gmail.com</a></div>
        </div>
        <div className="hotel-utility-panel" id="utility-panel-arrival" role="tabpanel" aria-labelledby="utility-tab-arrival" hidden={utilityTab !== "arrival"}>
          <div className="utility-mobile-times"><span><strong>Check-in</strong> 2:00 p. m.</span><span aria-hidden="true">→</span><span><strong>Check-out</strong> 11:00 a. m.</span></div>
        </div>
      </div>

      <div className="hotel-overview-split">
      <div className="hotel-overview-info">
      <section className="filmstrip-intro" aria-label="Presentación de Hotel BlueThree">
        <h2><HotelNameText /></h2>
        <p>Nuestro hotel está a 6 minutos de la playa de Chancay. Disfruta de una estadía en Chancay, cerca de atractivos como el Castillo de Chancay, el Museo Municipal de Chancay, Eco Truly Park y la Reserva Nacional de Lachay. Explora nuestras habitaciones y suites, algunas con jacuzzi, balcón, vistas panorámicas, precios con desayuno incluido, servicio de traslado con transporte privado, eventos corporativos, y servicio de decoraciones de habitaciones.</p><div className="home-intro-actions"><a className="button button-dark" href="/habitaciones">Explorar habitaciones</a><a className="button button-outline" href="/ubicacion">Ver ubicación</a></div>
      </section>

      </div>
      <section className="services-section" id="servicios"><ServicesGrid /></section>
      </div>

      <HomeRoomCards />

      <BlueThreeBenefits language="es" />

      <section className="home-policies-section section-wrap" id="politicas">
        <div className="section-heading"><h2>Políticas</h2></div>
        <PolicyTabs language="es" />
        <div className="home-policies-more"><a className="button button-dark" href="/politicas">Ver todas las políticas</a></div>
      </section>

      <HomeDiningFeature language="es" />

      <section className="bluethree-events" aria-labelledby="bluethree-events-heading"><div className="bluethree-events-inner"><h2 id="bluethree-events-heading">Reuniones y eventos</h2><p>Organiza tu próxima reunión, celebración u ocasión especial en BlueThree, Chancay. Comunícate con nuestro equipo para consultar los espacios disponibles, la organización y las opciones para tu grupo.</p><a href="/contacto" className="bluethree-events-button">Planificar un evento</a></div></section>

      <TouristGuide variant="home" language="es" />
      <HomeFaq language="es" />

    </main>
  );
}
