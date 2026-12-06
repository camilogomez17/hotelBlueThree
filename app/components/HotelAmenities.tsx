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

const availableAssistance = {
  es: ["Recepción 24 horas", "Llave digital"],
  en: ["24-hour reception", "Digital Key"],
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
              <h3>{es ? "Servicios de apoyo disponibles:" : "Available support services:"}</h3>
              <ul>{availableAssistance[language].map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </div>
        </dialog>
      </div>
  );
}
