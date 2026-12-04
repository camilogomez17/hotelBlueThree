import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.events;

export const metadata = pageMetadata(route, "es", {title: "Eventos, Reuniones y Celebraciones | Hotel BlueThree Chancay",description: "Organiza reuniones corporativas y celebraciones especiales en Hotel BlueThree Chancay. Consulta espacios y opciones de decoración."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
