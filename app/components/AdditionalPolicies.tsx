import type { Locale } from "../data/locales";
import { translate } from "../data/full-translations";
import { whatsapp } from "../data/hotel";

export default function AdditionalPolicies({ language }: { language: Locale }) {
  const es = language === "es";
  return (
    <div className="hotel-policy-note">
      <div className="hotel-policy-accordion">
        <details open>
          <summary>{es ? "Daños y/o Perjuicios" : translate(language, "Damage to hotel property")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>
              {es
                ? "Habitaciones sujetas a normas de inspección de limpieza, se cobrara cargos extras si se llega encontrar las ropa de cama con sangre o otro tipo de liquido. "
                : translate(language, "Rooms are subject to cleaning inspections. Extra charges apply if blood or another liquid is found on the bed linens. ")}
              <strong>{es ? "IMPORTANTE:" : translate(language, "IMPORTANT:")}</strong>{" "}
              {es
                ? "En caso de daños y/o perjuicios a las instalaciones y suministros de BlueThree, se le cobrará el 100% del costo del daño."
                : translate(language, "If BlueThree’s facilities or supplies are damaged, you will be charged 100% of the cost of the damage.")}
            </p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Cancelación" : translate(language, "Cancellation")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Las condiciones de cancelación pueden variar según la tarifa y las fechas de la reserva. Consulta tu confirmación para verificar las condiciones aplicables." : translate(language, "Cancellation terms may vary by rate and reservation dates. Review your confirmation for the applicable terms.")}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{es ? "Consultar con el hotel" : translate(language, "Contact the hotel")}</a>
          </div>
        </details>
        <details open>
          <summary>{es ? "Entrada/Salida" : translate(language, "Check-in/Check-out")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div><dt>{es ? "Edad mínima para registrarse" : translate(language, "Minimum age to register")}</dt><dd>{es ? "18 años" : "18"}</dd></div>
              <div><dt>{es ? "Horario de entrada" : translate(language, "Check-in time")}</dt><dd>{es ? "2:00 p. m." : "2:00 p.m."}</dd></div>
              <div><dt>{es ? "Horario de salida" : translate(language, "Check-out time")}</dt><dd>{es ? "11:00 a. m." : "11:00 a.m."}</dd></div>
              <div><dt>{es ? "Cargo por salida anticipada" : translate(language, "Early checkout fee")}</dt><dd>0</dd></div>
              <div><dt>{es ? "Cargo por salida tardía" : translate(language, "Late checkout fee")}</dt><dd>{es ? "Antes de 4 horas, 50 %. Después de 4 horas, 99 %." : translate(language, "Before 4 hours, 50%. After 4 hours, 99%.")}</dd></div>
            </dl>
          </div>
        </details>
        <details open>
          <summary>{es ? "Pago" : translate(language, "Payment")} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div>
                <dt>{es ? "Moneda" : translate(language, "Currency")}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Soles" : translate(language, "Peruvian soles")}</li>
                    <li>{es ? "Dólares estadounidenses" : translate(language, "U.S. dollars")}</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{es ? "Métodos de pago aceptados" : translate(language, "Accepted payment methods")}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>Visa</li>
                    <li>Mastercard</li>
                    <li>{es ? "Depósito bancario" : translate(language, "Bank deposit")}</li>
                    <li>{es ? "Efectivo" : translate(language, "Cash")}</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </details>
      </div>
    </div>
  );
}
