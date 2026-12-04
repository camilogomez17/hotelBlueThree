import { BreadcrumbStructuredData, RoomStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.rooms;

export const metadata = pageMetadata(route, "es", { title: "Habitaciones y Suites con Jacuzzi | Hotel BlueThree Chancay", description: "Descubre habitaciones y suites con jacuzzi, balcones y vistas al jardín en Hotel BlueThree Chancay. Consulta tarifas y reserva tu estadía." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" /><RoomStructuredData language="es" />{children}</>;
}
