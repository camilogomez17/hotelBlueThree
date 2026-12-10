import { translate } from "../data/full-translations";
import type { Locale } from "../data/locales";
import CafeOverview from "./CafeOverview";
import { whatsapp } from "../data/hotel";


const breakfast = [
  { name: "Egg sandwich", description: "2 eggs", portion: "2 bread rolls" },
  { name: "Chicken sandwich", description: "Chicken, shoestring potatoes, mayonnaise, lettuce", portion: "2 bread rolls" },
  { name: "Huachana sausage", description: "Huachana sausage with egg", portion: "2 bread rolls" },
];
const juices = [
  { name: "Pineapple", price: "10.00" },
  { name: "Strawberry", price: "10.00" },
  { name: "Mixed fruit juice", price: "10.00" },
  { name: "Papaya", price: "10.00" },
];
const meals = [
  { name: "Avocado toast", description: "2 slices of toast, 2 eggs, guacamole", portion: "2 bread rolls", price: "11.50" },
  { name: "American breakfast", description: "2 eggs, bacon, bread", portion: "2 bread rolls", price: "10.50" },
  { name: "Chancay-style breakfast", description: "Ham, bacon, sausage, hot dog, bread", portion: "2 bread rolls", price: "10.50" },
  { name: "Chicken ciabatta", description: "Chicken, shoestring potatoes, mayonnaise, lettuce", portion: "2 bread rolls", price: "10.50" },
];
const drinks = [
  { name: "Inka or Coca soda 1½ L", price: "9.00" },
  { name: "Cielo water 2.5 L", price: "6.00" },
  { name: "Cielo water 1 L", price: "4.00" },
  { name: "Sporade 500 ml", price: "4.00" },
  { name: "Inka Cola 600 ml", price: "4.00" },
  { name: "Coca Cola 600 ml", price: "4.00" },
  { name: "Frugos del Valle", price: "2.50" },
  { name: "Cielo water 625 ml", price: "2.00" },
];
const alcoholicDrinks = [
  { name: "Vino Queirolo rosé 750 ml", price: "25.00" },
  { name: "Wheat beer 620 ml", price: "10.00" },
  { name: "Mike", price: "7.50" },
  { name: "Pilsen can 473 ml", price: "7.50" },
];

type MenuItem = { name: string; description?: string; portion?: string; price?: string };
function MenuSection({ language, title, note, items }: { language: Locale; title: string; note?: string; items: MenuItem[] }) {
  return <section className="cafe-menu-section">
    <div className="cafe-menu-section-head"><h4>{title}</h4>{note && <p>{translate(language, note)}</p>}</div>
    <div className="cafe-menu-items">{items.map(item => <div className="cafe-menu-item" key={item.name}>
      <div className="cafe-menu-item-main"><div className="cafe-menu-item-title"><h5>{translate(language, item.name)}</h5>{item.portion && <span>{translate(language, item.portion)}</span>}</div>{item.description && <p>{translate(language, item.description)}</p>}</div>
      {item.price && <strong className="cafe-menu-price">S/ {item.price}</strong>}
    </div>)}</div>
  </section>;
}

export default function Gastronomia({ language = "en" }: { language?: Locale }) {
  return <main className="template-page cafe-page">
    <CafeOverview language={language} />
    <section className="section-wrap cafe-menu hidden" aria-label={translate(language, "BlueThree Café menu")}>
      <div className="cafe-menu-intro"><p className="eyebrow">{translate(language, "MENU · BLUETHREE CAFÉ")}</p><h2>{translate(language, "Explore our menu")}</h2><p>{translate(language, "Prices in Peruvian soles (S/).")}</p></div>
      <div className="cafe-menu-grid">
        <div className="cafe-menu-column">
          <section className="cafe-menu-included-items" aria-labelledby="cafe-included-breakfast">
            <h3 className="cafe-menu-group-title" id="cafe-included-breakfast">{translate(language, "Included Breakfast")}</h3>
            <MenuSection language={language} title={translate(language, "Breakfast sandwiches")} items={breakfast}/>
            <MenuSection language={language} title={translate(language, "Coffee and oatmeal")} items={[{name:"Coffee",portion:"1 cup"},{name:"Oatmeal",portion:"1 cup"}]}/>
          </section>
          <h3 className="cafe-menu-group-title">{translate(language, "À la carte dishes")}</h3>
          <MenuSection language={language} title={translate(language, "Omelettes")} note="Served with bread, butter and jam." items={meals}/>
          <MenuSection language={language} title={translate(language, "Fresh juices")} items={juices}/>
        </div>
        <div className="cafe-menu-column">
          <h3 className="cafe-menu-group-title">{translate(language, "Beverages")}</h3>
          <MenuSection language={language} title={translate(language, "Soft drinks & water")} items={drinks}/>
          <MenuSection language={language} title={translate(language, "Alcoholic beverages")} items={alcoholicDrinks}/>
        </div>
      </div>
      <div className="cafe-menu-footer"><p>{translate(language, "Menu transcribed from the hotel's menu. Confirm availability, prices and conditions before ordering.")}</p><a className="button button-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">{translate(language, "Contact the hotel ↗")}</a></div>
    </section>
  </main>;
}
