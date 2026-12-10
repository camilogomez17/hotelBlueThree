import type { Locale } from "../data/locales";
import { localizedPath } from "../data/locales";
import { translate } from "../data/full-translations";
import Image from "next/image";
import Link from "next/link";

export default function HomeDiningFeature({ language }: { language: Locale }) {
  const es = language === "es";

  return (
    <section className="section-wrap home-dining-feature" aria-labelledby="home-dining-heading">
      <Image
        className="home-dining-feature-photo"
        src="/organized_photos/dining/celebration-tray-with-balloon-booking-775109995.jpg"
        alt={es ? "Bandeja de celebración con un globo sobre la cama" : translate(language, "Celebration tray with a balloon on the bed")}
        width={900}
        height={900}
        sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 570px"
      />
      <div className="home-dining-feature-copy">
        <h2 id="home-dining-heading">{es ? "Cafetería y bebidas" : translate(language, "Café and drinks")}</h2>
        <p>{es
          ? "Disfruta desayunos, jugos naturales y bebidas en Cafetería BlueThree."
          : translate(language, "Enjoy breakfast, fresh juices, and drinks at BlueThree Café.")}</p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link className="button button-dark" href={es ? "/gastronomia" : localizedPath("dining", language)}>
            {es ? "Ver opciones de cafetería" : translate(language, "Explore dining")}
          </Link>
        </div>
      </div>
    </section>
  );
}
