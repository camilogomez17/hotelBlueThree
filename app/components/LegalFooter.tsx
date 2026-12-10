import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import HotelNameText from "./HotelNameText";
import { hotelDisplayName } from "../data/site-routes";

export default async function LegalFooter({ language }: { language: Locale }) {
  "use cache";

  const en = language !== "es";
  const sections = en ? [
    [translate(language, "Terms of Use"), translate(language, "This website provides hotel information and availability inquiries. Sending an inquiry does not confirm a reservation. Rates, payment, cancellation and stay conditions must be confirmed with the hotel. External booking services have their own terms. Nothing here limits mandatory consumer rights.")],
    [translate(language, "Privacy & Data Collection"), `${hotelDisplayName}${language === "en" ? ", Residencial Buena Vista – Las Tres Pirámides, Chancay, Peru, is the contact for privacy inquiries. When you contact the hotel, information you provide, including contact details, stay dates and room counts, may be used to respond and arrange your stay. Hosting services may process IP addresses and technical request information for website operation and security. WhatsApp, booking platforms and map providers may process information under their own policies, including outside Peru. Contact the hotel to request information about retention, recipients and processing, or to exercise access, rectification, cancellation, opposition and other applicable data protection rights under Peruvian Law 29733. You may also contact Peru’s National Authority for Personal Data Protection." : translate(language, "privacy body")}`],
    [translate(language, "Cookies"), translate(language, "Your browser may store technical data or cookies used by website services. External services may use their own cookies. You can review or delete cookies in your browser settings. Optional tracking, if introduced, must be disclosed and consent obtained where required.")],
    [translate(language, "Copyright"), translate(language, "Original website materials are protected by applicable copyright law. Third-party photographs, trademarks, software and other materials remain subject to their respective owners’ rights. For rights or permissions inquiries, contact the hotel.")]
  ] : [
    ["Términos de uso", "Este sitio ofrece información del hotel y consultas de disponibilidad. Enviar una consulta no confirma una reserva. Las tarifas, pagos, cancelaciones y condiciones de estadía deben confirmarse con el hotel. Las plataformas externas tienen sus propias condiciones. No se limitan los derechos irrenunciables del consumidor."],
    ["Privacidad y recopilación de datos", `${hotelDisplayName}, Residencial Buena Vista – Las Tres Pirámides, Chancay, Perú, es el contacto para consultas de privacidad. Al contactar al hotel, los datos que proporcione, incluidos datos de contacto, fechas de estadía y número de habitaciones, podrán utilizarse para responder y gestionar su estadía. Los servicios de alojamiento web pueden tratar direcciones IP y datos técnicos para la operación y seguridad del sitio. WhatsApp, plataformas de reservas y proveedores de mapas pueden tratar datos conforme a sus propias políticas, incluso fuera del Perú. Contacte al hotel para consultar sobre conservación, destinatarios y tratamiento, o ejercer sus derechos de acceso, rectificación, cancelación, oposición y demás derechos aplicables conforme a la Ley 29733. También puede acudir a la Autoridad Nacional de Protección de Datos Personales.`],
    ["Cookies", "Su navegador puede almacenar datos técnicos o cookies utilizados por los servicios del sitio. Los servicios externos pueden utilizar sus propias cookies. Puede revisar o eliminar cookies en la configuración de su navegador. Si se incorpora seguimiento opcional, deberá informarse y solicitarse consentimiento cuando corresponda."],
    ["Derechos de autor", "Los materiales originales del sitio están protegidos por la legislación aplicable. Las fotografías, marcas, software y demás materiales de terceros están sujetos a los derechos de sus respectivos titulares. Para consultas sobre derechos o permisos, contacte al hotel."]
  ];
  return <div className="footer-legal" lang={language}>
    <div className="footer-legal-links">
      {sections.map(([title, body]) => <details key={title}><summary>{title}</summary><div className="footer-legal-copy"><p><HotelNameText text={body} /></p><a href="mailto:bluethreechancay@gmail.com">bluethreechancay@gmail.com</a></div></details>)}
      <a href={en ? localizedPath("policies", language) : "/politicas"}>{en ? translate(language, "Hotel Policies") : "Políticas del hotel"}</a>
    </div>
    <p>© {new Date().getFullYear()} <HotelNameText />.</p>
  </div>;
}
