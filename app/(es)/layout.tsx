import SiteDocument from "../components/SiteDocument";
import { pageMetadata, siteMetadata } from "../data/seo";
import { siteRoutes } from "../data/site-routes";

export const metadata = {
  ...siteMetadata,
  ...pageMetadata(siteRoutes.home, "es", {
    title: "Hotel BlueThree Chancay - Con Jacuzzi, Habitaciones Decoradas, Transporte Privado, y Desayuno",
    description: "Disfruta de una estadía en Hotel BlueThree Chancay con habitaciones y suites con jacuzzi, decoración para ocasiones especiales, transporte privado y desayuno incluido. Consulta disponibilidad y reserva directamente.",
  }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="es">{children}</SiteDocument>;
}
