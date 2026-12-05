import CafeOverview from "@/app/components/CafeOverview";
import { whatsapp } from "@/app/data/hotel";


const breakfast = [
  { name: "Pan con huevo", description: "2 huevos", portion: "2 panes" },
  { name: "Pan con pollo", description: "Pollo, papas al hilo, mayonesa, lechuga", portion: "2 panes" },
  { name: "Salchicha huachana", description: "Salchicha huachana con huevo", portion: "2 panes" },
];
const juices = [
  { name: "Piña", price: "10.00" },
  { name: "Fresa", price: "10.00" },
  { name: "Jugo mixto", price: "10.00" },
  { name: "Papaya", price: "10.00" },
];
const meals = [
  { name: "Avocado toast", description: "2 panes tostados, 2 huevos, guacamole", portion: "2 panes", price: "11.50" },
  { name: "American breakfast", description: "2 huevos, tocino, pan", portion: "2 panes", price: "10.50" },
  { name: "Chancayano", description: "Jamón, tocino, salchicha, hot dog, pan", portion: "2 panes", price: "10.50" },
  { name: "Pan ciabatta con pollo", description: "Pollo, papas al hilo, mayonesa, lechuga", portion: "2 panes", price: "10.50" },
];
const drinks = [
  { name: "Gaseosa Inka o Coca 1½ Lt", price: "9.00" },
  { name: "Agua Cielo 2.5 Lt", price: "6.00" },
  { name: "Agua Cielo 1 Lt", price: "4.00" },
  { name: "Sporade 500 ml", price: "4.00" },
  { name: "Inka Cola 600 ml", price: "4.00" },
  { name: "Coca Cola 600 ml", price: "4.00" },
  { name: "Frugos del Valle", price: "2.50" },
  { name: "Agua Cielo 625 ml", price: "2.00" },
];
const alcoholicDrinks = [
  { name: "Vino Queirolo rosé 750 ml", price: "25.00" },
  { name: "Cerveza trigo 620 ml", price: "10.00" },
  { name: "Mike", price: "7.50" },
  { name: "Pilsen en lata 473 ml", price: "7.50" },
];

type MenuItem = { name: string; description?: string; portion?: string; price?: string };
function MenuSection({ title, note, items }: { title: string; note?: string; items: MenuItem[] }) {
  return <section className="cafe-menu-section">
    <div className="cafe-menu-section-head"><h4>{title}</h4>{note && <p>{note}</p>}</div>
    <div className="cafe-menu-items">{items.map(item => <div className="cafe-menu-item" key={item.name}>
      <div className="cafe-menu-item-main"><div className="cafe-menu-item-title"><h5>{item.name}</h5>{item.portion && <span>{item.portion}</span>}</div>{item.description && <p>{item.description}</p>}</div>
      {item.price && <strong className="cafe-menu-price">S/ {item.price}</strong>}
    </div>)}</div>
  </section>;
}

export default function Gastronomia() {
  return <main className="template-page cafe-page">
    <CafeOverview language="es" />
    <section className="section-wrap cafe-menu hidden md:block" aria-label="Menú de Cafetería BlueThree">
      <div className="cafe-menu-intro"><p className="eyebrow">MENÚ · CAFETERÍA BLUETHREE</p><h2>Descubre nuestra carta</h2><p>Precios expresados en soles peruanos (S/).</p></div>
      <div className="cafe-menu-grid">
        <div className="cafe-menu-column">
          <section className="cafe-menu-included-items" aria-labelledby="cafe-included-breakfast">
            <h3 className="cafe-menu-group-title" id="cafe-included-breakfast">Desayunos Incluidos</h3>
            <MenuSection title="Sándwiches de desayuno" items={breakfast}/>
            <MenuSection title="Café y avena" items={[{name:"Café",portion:"1 taza"},{name:"Avena",portion:"1 taza"}]}/>
          </section>
          <h3 className="cafe-menu-group-title">Platos a la carta</h3>
          <MenuSection title="Omelettes" note="Servido con pan, mantequilla y mermelada." items={meals}/>
          <MenuSection title="Jugos naturales" items={juices}/>
        </div>
        <div className="cafe-menu-column">
          <h3 className="cafe-menu-group-title">Bebidas</h3>
          <MenuSection title="Bebidas sin alcohol" items={drinks}/>
          <MenuSection title="Bebidas alcohólicas" items={alcoholicDrinks}/>
        </div>
      </div>
      <div className="cafe-menu-footer"><p>Menú transcrito de la carta proporcionada por el hotel. Consulta disponibilidad, precios y condiciones antes de ordenar.</p><a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar al hotel ↗</a></div>
    </section>
  </main>;
}
