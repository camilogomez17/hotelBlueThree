import Image from "next/image";
import { whatsapp } from "../data/hotel";

const copy = {
  es: {
    photoAlt: "Bandeja de desayuno con café, fruta, pan y jugo de naranja",
    title: "Cafetería y bebidas",
    intro: "Descubre el menú de Cafetería BlueThree. Desayunos, jugos y bebidas para acompañar tu estadía.",
    mobileIntro: "Disfruta de la Cafetería BlueThree durante tu estadía.",
    mealHeading: "Desayuno incluido y opciones de comida",
    mealDetails: "Consulta al hotel qué incluye el desayuno de tu reserva y qué comidas están disponibles.",
    mealContact: "Escríbenos por WhatsApp",
    breakfast: "Desayuno",
    price: "Desayuno incluido con la habitación. Opciones adicionales con cargo.",
    priceLabel: "Precio",
    typeLabel: "Tipo",
    type: "A la carta",
    detailsLabel: "Detalles",
    details: "Contacta directamente con el hotel para más información.",
    dining: "Servicios de cafetería",
    amenities: ["Cafetería", "Servicio a la habitación", "Dietas especiales (vegetarianas, veganas, etc.)", "Comida para niños", "Características de accesibilidad"],
  },
  en: {
    photoAlt: "Breakfast tray with coffee, fruit, bread, and orange juice",
    title: "Café and drinks",
    intro: "Discover the BlueThree Café menu: breakfasts, juices and drinks to enjoy during your stay.",
    mobileIntro: "Enjoy the BlueThree Café during your stay.",
    mealHeading: "Included breakfast and meal options",
    mealDetails: "Ask the hotel what breakfast includes with your booking and which meals are available.",
    mealContact: "Message us on WhatsApp",
    breakfast: "Breakfast",
    price: "Breakfast is included with your room. Additional options are available for a fee.",
    priceLabel: "Price",
    typeLabel: "Type",
    type: "A la carta",
    detailsLabel: "Details",
    details: "Contact directly for more information.",
    dining: "Dining amenities",
    amenities: ["Café", "Room service", "Special diets (vegetarian, vegan, etc.)", "Kids’ meals", "Accessible features"],
  },
};

const icons = {
  breakfast: "M3 22h18M5 11h11v3a5.5 5.5 0 0 1-11 0v-3ZM16 12h2a2 2 0 0 1 0 4h-2M8 3v4m4-4v4",
  cafe: "M4 3v5a3 3 0 0 0 6 0V3M7 3v19M20 3c-4 2-5 5-5 10h5m0-10v19",
  roomService: "M2 19h20M4 16a8 8 0 0 1 16 0H4Zm8-8V5m-1 0h2",
  kids: "M8 4h8l-1 4H9L8 4ZM5 8h14v12H5zM9 15h.01m5.99 0h.01M10 17c1 1 3 1 4 0",
  accessibility: "M11 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0Zm1 4v6h5l3 5h2M12 11h4m-7 2a5 5 0 1 0 6 6",
  specialDiets: "M5 20c4-6 8-9 13-13M6 17C2 8 12 5 21 3c-1 10-4 18-13 16",
};

function DiningIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

const amenityIcons = ["cafe", "roomService", "specialDiets", "kids", "accessibility"] as const;

export default function CafeOverview({ language }: { language: keyof typeof copy }) {
  const text = copy[language];

  return (
    <>
      <div className="cafe-hero">
        <Image
          src="/organized_photos/dining/bluethree-breakfast-tray.jpg"
          alt={text.photoAlt}
          fill
          sizes="100vw"
          loading="eager"
        />
      </div>
      <section className="cafe-overview-heading section-wrap">
        <h1>{text.title}</h1>
        <p className="hidden md:block">{text.intro}</p>
        <p className="md:hidden">{text.mobileIntro}</p>
      </section>
      <section className="section-wrap py-8 text-center md:hidden" aria-labelledby="cafe-meal-contact">
        <h2 id="cafe-meal-contact" className="mb-2 text-xl font-bold text-[#002b55]">{text.mealHeading}</h2>
        <p className="mx-auto mb-4 max-w-prose">{text.mealDetails}</p>
        <a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">{text.mealContact}</a>
      </section>
      <section className="cafe-overview-band" aria-labelledby="cafe-breakfast-heading cafe-dining-heading">
        <div className="section-wrap cafe-overview-grid">
          <div>
            <h2 id="cafe-breakfast-heading">{text.breakfast}</h2>
            <div className="cafe-breakfast-summary">
              <DiningIcon name="breakfast" />
              <dl className="cafe-breakfast-details">
                <div><dt>{text.priceLabel}:</dt><dd>{text.price}</dd></div>
                <div><dt>{text.typeLabel}:</dt><dd>{text.type}</dd></div>
                <div>
                  <dt>{text.detailsLabel}:</dt>
                  <dd><a href={whatsapp} target="_blank" rel="noopener noreferrer">{text.details}</a></dd>
                </div>
              </dl>
            </div>
          </div>
          <div>
            <h2 id="cafe-dining-heading">{text.dining}</h2>
            <ul>
              {amenityIcons.map((name, index) => (
                <li key={name}><DiningIcon name={name} /><span>{text.amenities[index]}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
