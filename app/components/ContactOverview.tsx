import type { Locale } from "../data/locales";
import { translate, localizeCopy } from "../data/full-translations";
import GoogleMapsReviews from "./GoogleMapsReviews";
import HotelNameText from "./HotelNameText";
import Image from "next/image";
import { tripAdvisor, whatsapp } from "../data/hotel";
import { hotelDisplayName } from "../data/site-routes";

const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=-11.5453985%2C-77.2588947";
const email = "bluethreechancay@gmail.com";

const copy = {
  es: {
    title: "Contáctanos",
    intro: "¿Planeas una estadía o un evento en Chancay? Escríbenos para consultar disponibilidad, coordinar tu llegada o pedir una cotización.",
    message: "Escríbenos por WhatsApp",
    call: "Llámanos",
    channels: "Habla con el hotel",
    phone: "Teléfono",
    email: "Correo electrónico",
    arrival: "Cómo llegar",
    address: "Residencial Buena Vista – Las Tres Pirámides, Chancay 15130, Perú.",
    directions: "Cómo llegar en Google Maps",
    mapTitle: `Mapa de ${hotelDisplayName}`,
    photoAlt: "Collage del hotel y Chancay",
    booking: "Reserva directamente con nosotros",
    bookingInfo: "Consulta nuestras tarifas y coordina tu estadía por WhatsApp.",
    bookingAction: "Reservar por WhatsApp",
    reviews: "Opiniones de huéspedes",
    socials: "Síguenos",
  },
  en: {
    title: "Contact us",
    intro: "Planning a stay or event in Chancay? Get in touch to check availability, arrange your arrival, or request a quote.",
    message: "Message us on WhatsApp",
    call: "Call the hotel",
    channels: "Talk to the hotel",
    phone: "Phone",
    email: "Email",
    arrival: "Getting here",
    address: "Residencial Buena Vista – Las Tres Pirámides, Chancay 15130, Peru.",
    directions: "Get directions in Google Maps",
    mapTitle: `Map of ${hotelDisplayName}`,
    photoAlt: "Hotel and Chancay promo collage",
    booking: "Book directly with us",
    bookingInfo: "Ask about our rates and arrange your stay through WhatsApp.",
    bookingAction: "Book via WhatsApp",
    reviews: "Guest reviews",
    socials: "Follow us",
  },
};

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/hotelbluethreechancay/" },
  { name: "Facebook", href: "https://www.facebook.com/Hotelesenchancayhuaral/" },
  { name: "TikTok", href: "https://www.tiktok.com/@hotelbluethreechancay" },
];

function ExternalLink({ href, children, className, label }: { href: string; children: React.ReactNode; className?: string; label?: string }) {
  return (
    <a className={className} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function ContactOverview({ language }: { language: Locale }) {
  const t = localizeCopy(language, copy[language === "es" ? "es" : "en"]);
  const mapEmbed = `https://www.google.com/maps?q=Hotel+BlueThree+Chancay&ll=-11.5453985,-77.2588947&z=17&hl=${language}&output=embed`;

  return (
    <main className="contact-page">
      <div className="contact-welcome">
        <section className="section-wrap contact-page-hero" aria-labelledby="contact-title">
          <div className="contact-hero-copy">
            <p className="eyebrow"><HotelNameText /></p>
            <h1 id="contact-title">{t.title}</h1>
            <p>{t.intro}</p>
            <div className="contact-actions">
              <ExternalLink href={whatsapp} className="button button-dark">{t.message}</ExternalLink>
              <a href="tel:+51914046710" className="button button-outline">{t.call}</a>
            </div>
          </div>
          <Image
            className="contact-hero-photo block h-auto w-full"
            src="/organized_photos/promotional/hotel-and-chancay-promo-collage-tripadvisor-2e-5d-cd-35.jpg"
            alt={t.photoAlt}
            width={1200}
            height={800}
            sizes="(max-width: 760px) 100vw, 50vw"
            loading="eager"
          />
        </section>
      </div>
      <section className="section-wrap contact-page-channels" aria-labelledby="contact-channels">
        <h2 id="contact-channels">{t.channels}</h2>
        <div className="contact-channel-grid contact-provider-links">
          <ExternalLink href={whatsapp}>WhatsApp</ExternalLink>
          <a href="tel:+51914046710">{t.phone} <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${email}`}>{t.email} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <div className="contact-map-band">
        <section className="section-wrap contact-page-arrival" aria-labelledby="contact-arrival">
          <div>
            <h2 id="contact-arrival">{t.arrival}</h2>
            <address>{t.address}</address>
            <ExternalLink href={directionsUrl} className="button button-dark">{t.directions}</ExternalLink>
          </div>
          <iframe title={t.mapTitle} src={mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </section>
      </div>
      <div className="section-wrap contact-page-resources">
        <section aria-labelledby="contact-booking" className="flex flex-col items-center gap-4 text-center">
          <h2 id="contact-booking">{t.booking}</h2>
          <p className="m-0">{t.bookingInfo}</p>
          <div className="flex w-full justify-center pt-2">
            <ExternalLink href={whatsapp} className="button button-dark">{t.bookingAction}</ExternalLink>
          </div>
        </section>
        <section aria-labelledby="contact-reviews">
          <h2 id="contact-reviews" className="text-center">{t.reviews}</h2>
          <div className="utility-mobile-review-sources">
            <GoogleMapsReviews language={language} mobile />
            <div className="utility-mobile-reviews">
              <strong>Tripadvisor</strong>
              <div className="tripadvisor-score" aria-label={language === "es" ? "Calificación indicada: 4.9 de 5" : translate(language, "Displayed rating: 4.9 out of 5")}>
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
                <strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{language === "es" ? "Leer opiniones" : translate(language, "Read reviews")} ↗</a>
            </div>
          </div>
        </section>
      </div>
      <section className="section-wrap contact-page-socials" aria-labelledby="contact-socials">
        <h2 id="contact-socials">{t.socials}</h2>
        <div className="contact-provider-links">
          {socials.map(social => <ExternalLink key={social.name} href={social.href}>{social.name}</ExternalLink>)}
        </div>
      </section>
    </main>
  );
}
