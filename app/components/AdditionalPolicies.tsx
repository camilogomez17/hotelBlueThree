import { whatsapp } from "../data/hotel";

export default function AdditionalPolicies({ language }: { language: "es" | "en" }) {
  const es = language === "es";
  return (
    <div className="hotel-policy-note">
      <div className="hotel-policy-accordion">
        <details open>
          <summary>{es ? "Daños y/o Perjuicios" : "Damage to hotel property"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>
              {es
                ? "Habitaciones sujetas a normas de inspección de limpieza, se cobrara cargos extras si se llega encontrar las ropa de cama con sangre o otro tipo de liquido. "
                : "Rooms are subject to cleaning inspections. Extra charges apply if blood or another liquid is found on the bed linens. "}
              <strong>{es ? "IMPORTANTE:" : "IMPORTANT:"}</strong>{" "}
              {es
                ? "En caso de daños y/o perjuicios a las instalaciones y suministros de BlueThree, se le cobrará el 100% del costo del daño."
                : "If BlueThree’s facilities or supplies are damaged, you will be charged 100% of the cost of the damage."}
            </p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Cancelación" : "Cancellation"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Las condiciones de cancelación pueden variar según la tarifa y las fechas de la reserva. Consulta tu confirmación para verificar las condiciones aplicables." : "Cancellation terms may vary by rate and reservation dates. Review your confirmation for the applicable terms."}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{es ? "Consultar con el hotel" : "Contact the hotel"}</a>
          </div>
        </details>
        <details open>
          <summary>{es ? "Entrada/Salida" : "Check-in/Check-out"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div><dt>{es ? "Edad mínima para registrarse" : "Minimum age to register"}</dt><dd>{es ? "18 años" : "18"}</dd></div>
              <div><dt>{es ? "Horario de entrada" : "Check-in time"}</dt><dd>{es ? "2:00 p. m." : "2:00 p.m."}</dd></div>
              <div><dt>{es ? "Horario de salida" : "Check-out time"}</dt><dd>{es ? "11:00 a. m." : "11:00 a.m."}</dd></div>
              <div><dt>{es ? "Cargo por salida anticipada" : "Early checkout fee"}</dt><dd>0</dd></div>
              <div><dt>{es ? "Cargo por salida tardía" : "Late checkout fee"}</dt><dd>{es ? "Antes de 4 horas, 50 %. Después de 4 horas, 99 %." : "Before 4 hours, 50%. After 4 hours, 99%."}</dd></div>
            </dl>
          </div>
        </details>
        <details open>
          <summary>{es ? "Pago" : "Payment"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <dl className="hotel-policy-accordion-rows">
              <div>
                <dt>{es ? "Moneda" : "Currency"}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>{es ? "Soles" : "Peruvian soles"}</li>
                    <li>{es ? "Dólares estadounidenses" : "U.S. dollars"}</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{es ? "Métodos de pago aceptados" : "Accepted payment methods"}</dt>
                <dd>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0" role="list">
                    <li>Visa</li>
                    <li>Mastercard</li>
                    <li>{es ? "Depósito bancario" : "Bank deposit"}</li>
                    <li>{es ? "Efectivo" : "Cash"}</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </details>
        <details open>
          <summary>{es ? "Horario de silencio" : "Quiet hours"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Para una estadía cómoda, respeta el horario de silencio de 10:30 p. m. a 9:00 a. m." : "For a comfortable stay, please observe quiet hours from 10:30 p.m. to 9:00 a.m."}</p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Confidencialidad" : "Confidentiality"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "El hotel indica que protege la información personal proporcionada por sus huéspedes, incluidos los datos de contacto y de pago." : "The hotel states that it protects personal information supplied by guests, including contact and payment details."}</p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Identificación" : "Identification"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Se requiere una identificación física válida para registrarse. No se aceptan fotografías del documento." : "A valid physical identification document is required at check-in. Photographs of identification are not accepted."}</p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Prohibición de fumar" : "Smoking restrictions"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "No se permite fumar en las habitaciones; únicamente en áreas exteriores. Fumar en la habitación está sujeto a una multa de S/ 250." : "Smoking is prohibited in guest rooms and permitted only in outdoor areas. Smoking in a room is subject to a S/ 250 fine."}</p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Venta responsable de alcohol" : "Responsible alcohol service"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "El hotel puede limitar la venta de bebidas alcohólicas a personas en evidente estado de ebriedad para proteger a huéspedes y personal." : "The hotel may restrict alcohol sales to visibly intoxicated individuals to protect guests and staff."}</p>
          </div>
        </details>
        <details open>
          <summary>{es ? "Registro de huéspedes extranjeros" : "Foreign guest registration"} <span aria-hidden="true" /></summary>
          <div className="hotel-policy-accordion-content">
            <p>{es ? "Los huéspedes extranjeros deben registrar sus datos y presentar un pasaporte físico vigente si ingresaron como turistas, o un documento de residencia legal." : "Foreign guests must register their details and present a valid physical passport if visiting as tourists, or proof of legal residency."}</p>
          </div>
        </details>
      </div>
    </div>
  );
}
