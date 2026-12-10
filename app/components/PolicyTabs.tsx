"use client";

import type { Locale } from "../data/locales";
import { translate, localizeCopy } from "../data/full-translations";
import { useState } from "react";

type Language = Locale;
const policyContent = {
  es: [
    { title: "Tarifas y cargos", icon: "$", body: "Conforme a la normativa tributaria peruana, se aplicará un IGV del 18 % a los residentes del Perú y a los visitantes extranjeros cuya permanencia supere los 60 días. Este impuesto no está incluido en la tarifa publicada y se abonará directamente en el hotel. Los porcentajes impositivos están sujetos a cambios según la legislación vigente." },
    { title: "Familias y niños", icon: "♧", body: "Los niños de hasta 5 años se alojan sin cargo adicional en la habitación de sus padres, compartiendo la cama con ellos." },
    { title: "Estacionamiento", icon: "P", rows: [["Estacionamiento propio", "Gratuito"], ["Servicio de valet", "Disponible"], ["Carga de vehículos eléctricos", "No disponible"], ["Estacionamiento vigilado", "Disponible"], ["Estacionamiento techado", "Disponible"], ["Entradas y salidas múltiples", "Disponible"], ["Información adicional", "Servicio las 24 horas"]] },
    { title: "Mascotas", icon: "♧", body: "Sí se admiten mascotas." },
    { title: "Fumar", icon: "⊘", body: "Se puede aplicar una penalización por fumar en habitaciones para no fumadores." },
    { title: "Wi-Fi", icon: "⌁", body: "Wi-Fi gratuito en las habitaciones y en el vestíbulo." },
  ],
  en: [
    { title: "Fees and charges", icon: "$", body: "Under Peruvian tax regulations, an 18% IGV (value-added tax) applies to residents of Peru and foreign visitors staying longer than 60 days. This tax is not included in the published rate and is payable directly at the hotel. Tax percentages are subject to changes in applicable legislation." },
    { title: "Families and kids", icon: "♧", body: "Children up to 5 years old stay free in their parents' room when sharing a bed with their parents." },
    { title: "Parking", icon: "P", rows: [["Self-parking", "Complimentary"], ["Valet parking", "Available"], ["EV charging", "Not available"], ["Secured parking", "Available"], ["Covered parking", "Available"], ["In/out privileges", "Available"], ["Other parking information", "24-hour service"]] },
    { title: "Pets", icon: "♧", body: "Pets are allowed." },
    { title: "Smoking", icon: "⊘", body: "A penalty may apply for smoking in non-smoking rooms." },
    { title: "Wi-Fi", icon: "⌁", body: "Free Wi-Fi in guest rooms and the lobby." },
  ],
};

export default function PolicyTabs({ language }: { language: Language }) {
  const [active, setActive] = useState(0);
  const content = localizeCopy(language, policyContent[language === "es" ? "es" : "en"]);
  const policies = [...content.slice(1), content[0]];
  const policy = policies[active];
  return <section className="policy-tabs" aria-label={language === "es" ? "Políticas del hotel" : translate(language, "Hotel policies")}>
    <div className="policy-tabs-list" role="tablist" aria-label={language === "es" ? "Categorías de políticas" : translate(language, "Policy categories")}>
      {policies.map((item, index) => <button key={item.title} id={`policy-tab-${index}`} type="button" role="tab" aria-controls={`policy-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} className={active === index ? "policy-tab is-active" : "policy-tab"} onClick={() => setActive(index)}>
        <span className="policy-tab-icon" aria-hidden="true">{item.icon}</span><span>{item.title}</span>
      </button>)}
    </div>
    <div className="policy-tab-panel" role="tabpanel" id={`policy-panel-${active}`} aria-labelledby={`policy-tab-${active}`} tabIndex={0}>
      {"rows" in policy && policy.rows ? <dl className="policy-tab-rows">{policy.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : <p>{policy.body}</p>}
    </div>
  </section>;
}
