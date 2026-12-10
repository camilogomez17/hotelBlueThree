"use client";

import type { Locale } from "../data/locales";
import { translate, localizeCopy } from "../data/full-translations";
import { useRef } from "react";
import { ServiceIcon } from "./ServicesGrid";

type Language = Locale;

const categories = {
  en: [
    { icon: "dining", title: "Dining", items: ["Cafeteria", "Breakfast", "Special diets (vegetarian, vegan, etc.)", "Room service"] },
    { icon: "bath", title: "Jacuzzi & recreation", items: ["Jacuzzis", "Room decoration"] },
    { icon: "meeting", title: "Business and work", items: ["Meeting rooms", "Corporate events", "Weddings", "Birthdays"] },
    { icon: "service", title: "Conveniences", items: ["Free parking", "Free Wi-Fi", "Digital Key", "Connecting rooms", "Air conditioning", "Heating", "24-hour reception", "Laundry (additional charge)", "Local information", "Airport and local transfers", "Pet-friendly"] },
  ],
  es: [
    { icon: "dining", title: "Gastronomía", items: ["Cafetería", "Desayuno", "Dietas especiales (vegetarianas, veganas, etc.)", "Servicio a la habitación"] },
    { icon: "bath", title: "Jacuzzi y recreación", items: ["Jacuzzis", "Decoración de habitaciones"] },
    { icon: "meeting", title: "Negocios y trabajo", items: ["Salas de reuniones", "Eventos corporativos", "Matrimonios", "Cumpleaños"] },
    { icon: "service", title: "Comodidades", items: ["Estacionamiento gratis", "Wi-Fi gratis", "Llave digital", "Habitaciones comunicadas", "Aire acondicionado", "Calefacción", "Recepción 24 horas", "Lavandería (costo aparte)", "Información local", "Traslados al aeropuerto y locales", "Pet friendly"] },
  ],
};

const featuresToConfirm = {
  "es": [
    "Mostrador de conserjería accesible",
    "Cafetería del hotel accesible",
    "Salas de reuniones accesibles",
    "Plazas de estacionamiento accesibles para automóviles",
    "Entrada pública accesible",
    "Rampa de acceso desde la entrada del hotel hasta el área de reuniones/el salón de fiestas",
    "Mostrador de recepción accesible",
    "Ruta accesible desde la entrada pública hasta la recepción",
    "Alarmas sonoras",
    "Apertura automática de la puerta de la habitación desde el interior",
    "Puertas de baño de al menos 32 pulgadas de ancho",
    "Barras de apoyo en el baño",
    "Instrucciones de evacuación de emergencia a menor altura",
    "Mirilla de la puerta a menor altura",
    "Estacionamiento únicamente con servicio de valet",
    "Estacionamiento accesible para furgonetas",
    "Transporte accesible para personas con discapacidades disponible con previo aviso"
  ],
  "en": [
    "Accessible concierge desk",
    "Accessible hotel cafeteria",
    "Accessible meeting rooms",
    "Accessible parking spaces for cars",
    "Accessible public entrance",
    "Access ramp from the hotel entrance to the meeting area or ballroom",
    "Accessible reception desk",
    "Accessible route from the public entrance to reception",
    "Audible alarms",
    "Automatic opening of guest room doors from the inside",
    "Bathroom doors at least 32 inches wide",
    "Bathroom grab bars",
    "Lowered emergency evacuation instructions",
    "Lowered door peephole",
    "Valet-only parking",
    "Van-accessible parking",
    "Accessible transportation for guests with disabilities available with advance notice"
  ]
};

const unavailableFeatures = {
  "es": [
    "Ascensores accesibles",
    "Habitaciones accesibles para personas con discapacidades motrices, con puertas de entrada o paso que ofrecen un ancho libre de 32 pulgadas",
    "Rampa de acceso desde la entrada del hotel hasta las habitaciones accesibles para personas con discapacidades",
    "Dispositivos de audición asistida para reuniones, disponibles a solicitud",
    "Teletipo (TTY) para uso de los huéspedes",
    "Ducha con acceso para silla de ruedas",
    "Instalaciones de ejercicio accesibles"
  ],
  "en": [
    "Accessible elevators",
    "Mobility-accessible rooms with entry or passage doors providing 32 inches of clear width",
    "Access ramp from the hotel entrance to accessible guest rooms",
    "Assistive listening devices for meetings, available on request",
    "Teletypewriter (TTY) for guest use",
    "Wheelchair-accessible shower",
    "Accessible exercise facilities"
  ]
};

export default function HotelAmenities({ language }: { language: Language }) {
  const es = language === "es";
  return (
    <section className="hotel-amenities" aria-labelledby="hotel-amenities-heading">
      <h2 id="hotel-amenities-heading">{es ? "Nuestros servicios" : translate(language, "Our services")}</h2>
      <div className="hotel-amenities-categories">
        {categories[language === "es" ? "es" : "en"].map((category) => (
          <div className="hotel-amenities-category" key={category.title}>
            <span className="hotel-amenities-icon" aria-hidden="true"><ServiceIcon icon={category.icon} /></span>
            <div>
              <h3>{translate(language, category.title)}</h3>
              <ul>{category.items.map((item) => <li key={item} id={/^(Llave digital|Digital Key)$/i.test(item) ? "digital-key" : /^(Traslados al aeropuerto y locales|Airport and local transfers)$/.test(item) ? "private-transport" : undefined} style={/^(Llave digital|Digital Key|Traslados al aeropuerto y locales|Airport and local transfers)$/i.test(item) ? {scrollMarginTop: "160px"} : undefined}>{translate(language, item)}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <HotelAccessibility language={language} />
    </section>
  );
}

export function HotelAccessibility({ language }: { language: Language }) {
  const es = language === "es";
  const dialog = useRef<HTMLDialogElement>(null);
  return (
      <div className="hotel-accessibility-details">
        <button type="button" className="button button-dark" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{es ? "Características de accesibilidad" : translate(language, "Accessible features")}</button>
        <dialog ref={dialog} className="hotel-accessibility-modal" aria-labelledby="accessibility-modal-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="hotel-accessibility-modal-header">
            <h2 id="accessibility-modal-title">{es ? "Características de accesibilidad" : translate(language, "Accessible features")}</h2>
            <button type="button" className="hotel-accessibility-modal-close" onClick={() => dialog.current?.close()} aria-label={es ? "Cerrar" : translate(language, "Close")}>×</button>
          </div>
          <div className="hotel-accessibility-modal-body">
            <p>{es ? "Antes de reservar, consulta con recepción de BlueThree sobre tus necesidades de accesibilidad. Nuestro equipo puede ayudarte a confirmar las características disponibles para tu estadía." : translate(language, "Before booking, contact BlueThree reception about your accessibility needs. Our team can help confirm which features are available for your stay.")}</p>
            <hr />
            <div className="hotel-accessibility-available">
              <h3>{es ? "Características de accesibilidad por confirmar con el hotel:" : translate(language, "Accessibility features to confirm with the hotel:")}</h3>
              <ul>{localizeCopy(language, featuresToConfirm[language === "es" ? "es" : "en"]).map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <hr />
            <div className="hotel-accessibility-unavailable">
              <h3>{es ? "Las siguientes características no están disponibles:" : translate(language, "The following features are not available:")}</h3>
              <ul>{localizeCopy(language, unavailableFeatures[language === "es" ? "es" : "en"]).map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </div>
        </dialog>
      </div>
  );
}
