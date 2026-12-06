"use client";

import { useRef } from "react";
import { ServiceIcon } from "./ServicesGrid";

type Language = "es" | "en";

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
  "en": [
    "Accessible business center",
    "Accessible concierge desk",
    "Accessible elevators",
    "Accessible exercise facility",
    "Accessible hotel restaurant",
    "Accessible meeting rooms",
    "Accessible parking spaces for cars in the self-parking facility",
    "Accessible public entrance",
    "Accessible registration desk",
    "Accessible route from the accessible public entrance to the registration area",
    "Accessible route from the hotel’s accessible public entrance to the business center",
    "Accessible route from the hotel’s accessible public entrance to the exercise facilities",
    "Accessible swimming pool",
    "Audible alarms",
    "Automatic opening of bedroom door from the inside",
    "Bathroom doors at least 32 inches wide",
    "Bedroom doors at least 32 inches wide (812 mm)",
    "Braille Restaurant Menus",
    "Braille elevator",
    "Closed captioning on televisions or closed captioning decoders",
    "Grab bars in bathroom",
    "Lowered emergency evacuation instructions",
    "Lowered peep hole in door",
    "Roll-in Shower",
    "Rubber shower mats",
    "Valet only parking",
    "Van-accessible parking in the self-parking facility"
  ],
  "es": [
    "Centro de negocios accesible",
    "Mostrador de conserjería accesible",
    "Ascensores accesibles",
    "Instalaciones de ejercicio accesibles",
    "Restaurante del hotel accesible",
    "Salas de reuniones accesibles",
    "Plazas de estacionamiento accesibles para automóviles",
    "Entrada pública accesible",
    "Mostrador de recepción accesible",
    "Ruta accesible desde la entrada pública hasta la recepción",
    "Ruta accesible desde la entrada pública hasta el centro de negocios",
    "Ruta accesible desde la entrada pública hasta las instalaciones de ejercicio",
    "Piscina accesible",
    "Alarmas sonoras",
    "Apertura automática de la puerta de la habitación desde el interior",
    "Puertas de baño de al menos 32 pulgadas de ancho",
    "Puertas de habitación de al menos 32 pulgadas (812 mm) de ancho",
    "Menús del restaurante en braille",
    "Ascensor con braille",
    "Subtítulos en televisores o decodificadores de subtítulos",
    "Barras de apoyo en el baño",
    "Instrucciones de evacuación de emergencia a menor altura",
    "Mirilla de la puerta a menor altura",
    "Ducha con acceso para silla de ruedas",
    "Alfombrillas de goma para ducha",
    "Estacionamiento únicamente con servicio de valet",
    "Estacionamiento accesible para furgonetas"
  ]
};

const unavailableFeatures = {
  "es": [
    "Habitaciones accesibles para personas con discapacidades motrices, con puertas de entrada o paso que ofrecen un ancho libre de 32 pulgadas",
    "Rampa de acceso desde la entrada del hotel hasta las habitaciones accesibles para personas con discapacidades",
    "Rampa de acceso desde la entrada del hotel hasta el área de reuniones/el salón de fiestas",
    "Rampa de acceso desde la entrada del hotel hasta al menos un restaurante",
    "Rampa de acceso desde la entrada del hotel hasta el spa",
    "Rampa de acceso desde la entrada del hotel hasta la piscina",
    "Transporte accesible para personas con discapacidades disponible con previo aviso",
    "Dispositivos de audición asistida para reuniones, disponibles a solicitud",
    "Teletipo (TTY) para uso de los huéspedes"
  ],
  "en": [
    "Mobility-accessible rooms with entry or passage doors providing 32 inches of clear width",
    "Ramp access from the hotel entrance to accessible guest rooms",
    "Ramp access from the hotel entrance to the meeting area or ballroom",
    "Ramp access from the hotel entrance to at least one restaurant",
    "Ramp access from the hotel entrance to the spa",
    "Ramp access from the hotel entrance to the pool",
    "Accessible transportation with advance notice",
    "Assistive listening devices for meetings, available upon request",
    "Teletypewriter (TTY) for guest use"
  ]
};

export default function HotelAmenities({ language }: { language: Language }) {
  const es = language === "es";
  return (
    <section className="hotel-amenities" aria-labelledby="hotel-amenities-heading">
      <h2 id="hotel-amenities-heading">{es ? "Nuestros servicios" : "Our services"}</h2>
      <div className="hotel-amenities-categories">
        {categories[language].map((category) => (
          <div className="hotel-amenities-category" key={category.title}>
            <span className="hotel-amenities-icon" aria-hidden="true"><ServiceIcon icon={category.icon} /></span>
            <div>
              <h3>{category.title}</h3>
              <ul>{category.items.map((item) => <li key={item} id={/^(Llave digital|Digital Key)$/i.test(item) ? "digital-key" : /^(Traslados al aeropuerto y locales|Airport and local transfers)$/.test(item) ? "private-transport" : undefined} style={/^(Llave digital|Digital Key|Traslados al aeropuerto y locales|Airport and local transfers)$/i.test(item) ? {scrollMarginTop: "160px"} : undefined}>{item}</li>)}</ul>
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
        <button type="button" className="button button-dark" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{es ? "Características de accesibilidad" : "Accessible features"}</button>
        <dialog ref={dialog} className="hotel-accessibility-modal" aria-labelledby="accessibility-modal-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="hotel-accessibility-modal-header">
            <h2 id="accessibility-modal-title">{es ? "Características de accesibilidad" : "Accessible features"}</h2>
            <button type="button" className="hotel-accessibility-modal-close" onClick={() => dialog.current?.close()} aria-label={es ? "Cerrar" : "Close"}>×</button>
          </div>
          <div className="hotel-accessibility-modal-body">
            <p>{es ? "Nos esforzamos por ofrecer una estadía cómoda a todos los huéspedes. Si tienes preguntas adicionales sobre las características de accesibilidad del hotel o alguna solicitud relacionada con una discapacidad, comunícate directamente con la recepción del hotel." : "We strive to provide a comfortable stay for every guest. If you have additional questions about the hotel's accessibility features or a request related to a disability of any kind, please contact the hotel directly and select the option to reach the front desk."}</p>
            <hr />
            <div className="hotel-accessibility-available">
              <h3>{es ? "Características de accesibilidad por confirmar con el hotel:" : "Accessibility features to confirm with the hotel:"}</h3>
              <ul>{featuresToConfirm[language].map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <hr />
            <div className="hotel-accessibility-unavailable">
              <h3>{es ? "Las siguientes características no están disponibles:" : "The following features are not available:"}</h3>
              <ul>{unavailableFeatures[language].map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>

          </div>
        </dialog>
      </div>
  );
}
