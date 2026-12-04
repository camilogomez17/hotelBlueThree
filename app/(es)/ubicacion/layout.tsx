import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.location;

export const metadata = pageMetadata(route, "es", { title: "Ubicación, Transporte y Cómo Llegar | Hotel BlueThree Chancay", description: "Encuentra Hotel BlueThree en Chancay, Perú. Consulta el mapa, opciones de transporte, cómo llegar y atractivos turísticos cercanos." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
