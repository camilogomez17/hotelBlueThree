import GoogleMapsReviews from "./GoogleMapsReviews";
import HotelNameText from "./HotelNameText";
import Image from "next/image";
import { expediaUrl, hotelsUrl, tripAdvisor, whatsapp } from "../data/hotel";
import { hotelDisplayName } from "../data/site-routes";

const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=-11.5453985%2C-77.2588947";
const bookingUrl = "https://www.booking.com/hotel/pe/tres-arboles-azules.html";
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
    booking: "Consulta tarifas y disponibilidad",
    bookingInfo: "Elige tus fechas en el sitio de reservas.",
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
    booking: "Check rates and availability",
    bookingInfo: "Choose your dates on the booking site.",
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

export default function ContactOverview({ language }: { language: "es" | "en" }) {
  const t = copy[language];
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
        <section aria-labelledby="contact-booking">
          <h2 id="contact-booking">{t.booking}</h2>
          <p>{t.bookingInfo}</p>
          <div className="contact-provider-links">
            <ExternalLink href={bookingUrl}>Booking.com</ExternalLink>
            <ExternalLink href={expediaUrl}>Expedia</ExternalLink>
            <ExternalLink href={hotelsUrl}>Hotels.com</ExternalLink>
            <ExternalLink href={tripAdvisor}>Tripadvisor</ExternalLink>
          </div>
        </section>
        <section aria-labelledby="contact-reviews">
          <h2 id="contact-reviews">{t.reviews}</h2>
          <div className="utility-review-sources flex-col sm:flex-row items-center sm:items-start">
            <GoogleMapsReviews language={language} />
            <div className="utility-reviews">
              <div className="tripadvisor-brand" aria-label="Tripadvisor">
                <svg className="tripadvisor-owl" viewBox="0 0 48 32" role="img" aria-label={language === "es" ? "Logotipo de Tripadvisor" : "Tripadvisor logo"}>
                  <path d="M6 9 1 6l9-1C17 1 31 1 38 5l9 1-5 3c2 3 3 6 3 10a12 12 0 0 1-21 8A12 12 0 0 1 3 19c0-4 1-7 3-10Z" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round"/>
                  <circle cx="15" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="33" cy="18" r="7" fill="#fff" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="15" cy="18" r="3" fill="currentColor"/>
                  <circle cx="33" cy="18" r="3" fill="currentColor"/>
                  <path d="m21 26 3 4 3-4" fill="#ffca31" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <strong>Tripadvisor</strong>
              </div>
              <div className="tripadvisor-score" aria-label={language === "es" ? "Calificación indicada: 4.9 de 5" : "Displayed rating: 4.9 out of 5"}>
                <span className="tripadvisor-circles" aria-hidden="true"><i/><i/><i/><i/><i/></span>
                <strong>4.9</strong>
              </div>
              <a href={tripAdvisor} target="_blank" rel="noopener noreferrer">{language === "es" ? "Leer opiniones" : "Read reviews"} ↗</a>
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
