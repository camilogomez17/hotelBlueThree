import Image from "next/image";
import { expediaUrl, hotelsUrl, tripAdvisor, whatsapp } from "../data/hotel";

const mapsUrl = "https://www.google.com/maps?cid=8309586758402896382";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=-11.5453985%2C-77.2588947";
const bookingUrl = "https://www.booking.com/hotel/pe/tres-arboles-azules.html";
const phone = "+51 914 046 710";
const email = "bluethreechancay@gmail.com";

const copy = {
  es: {
    title: "Contáctanos",
    intro: "¿Planeas una estadía o un evento en Chancay? Escríbenos para consultar disponibilidad, coordinar tu llegada o pedir una cotización.",
    message: "Escríbenos por WhatsApp",
    call: "Llámanos",
    channels: "Habla con el hotel",
    whatsapp: "Reservas y consultas",
    phone: "Teléfono",
    email: "Correo electrónico",
    arrival: "Cómo llegar",
    address: "Residencial Buena Vista – Las Tres Pirámides, Chancay 15130, Perú.",
    directions: "Cómo llegar en Google Maps",
    mapTitle: "Mapa de Hotel BlueThree Chancay",
    photoAlt: "Fachada de Hotel BlueThree Chancay vista desde el parque",
    booking: "Consulta tarifas y disponibilidad",
    bookingInfo: "Elige tus fechas en el sitio de reservas.",
    reviews: "Opiniones de huéspedes",
    googleReviews: "Ver opiniones en Google",
    tripReviews: "Leer opiniones en Tripadvisor",
    socials: "Síguenos",
  },
  en: {
    title: "Contact us",
    intro: "Planning a stay or event in Chancay? Get in touch to check availability, arrange your arrival, or request a quote.",
    message: "Message us on WhatsApp",
    call: "Call the hotel",
    channels: "Talk to the hotel",
    whatsapp: "Reservations and inquiries",
    phone: "Phone",
    email: "Email",
    arrival: "Getting here",
    address: "Residencial Buena Vista – Las Tres Pirámides, Chancay 15130, Peru.",
    directions: "Get directions in Google Maps",
    mapTitle: "Map of Hotel BlueThree Chancay",
    photoAlt: "Hotel BlueThree Chancay exterior seen from the park",
    booking: "Check rates and availability",
    bookingInfo: "Choose your dates on the booking site.",
    reviews: "Guest reviews",
    googleReviews: "See reviews on Google",
    tripReviews: "Read reviews on Tripadvisor",
    socials: "Follow us",
  },
};

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/hotelbluethreechancay/" },
  { name: "Facebook", href: "https://www.facebook.com/Hotelesenchancayhuaral/" },
  { name: "TikTok", href: "https://www.tiktok.com/@hotelbluethreechancay" },
];

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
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
            <p className="eyebrow">Hotel BlueThree Chancay</p>
            <h1 id="contact-title">{t.title}</h1>
            <p>{t.intro}</p>
            <div className="contact-actions">
              <ExternalLink href={whatsapp} className="button button-dark">{t.message}</ExternalLink>
              <a href="tel:+51914046710" className="button button-outline">{t.call}</a>
            </div>
          </div>
          <div className="contact-hero-photo">
            <Image src="/organized_photos/exterior/hotel-facade-across-park-tripadvisor-23-4e-ab-b1.jpg" alt={t.photoAlt}
              fill sizes="(max-width: 760px) 100vw, 50vw" loading="eager" />
          </div>
        </section>
      </div>
      <section className="section-wrap contact-page-channels" aria-labelledby="contact-channels">
        <h2 id="contact-channels">{t.channels}</h2>
        <div className="contact-channel-grid">
          <ExternalLink href={whatsapp} className="contact-channel"><strong>WhatsApp</strong><small>{t.whatsapp}</small></ExternalLink>
          <a className="contact-channel" href="tel:+51914046710"><strong>{t.phone}</strong><small>{phone}</small><span aria-hidden="true">↗</span></a>
          <a className="contact-channel" href={`mailto:${email}`}><strong>{t.email}</strong><small>{email}</small><span aria-hidden="true">↗</span></a>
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
          <div className="contact-provider-links">
            <ExternalLink href={mapsUrl}>{t.googleReviews}</ExternalLink>
            <ExternalLink href={tripAdvisor}>{t.tripReviews}</ExternalLink>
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
