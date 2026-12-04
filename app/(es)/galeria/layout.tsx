import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.gallery;

export const metadata = pageMetadata(route, "es", {title: "Galería de Habitaciones e Instalaciones | Hotel BlueThree Chancay",description: "Conoce Hotel BlueThree Chancay a través de fotografías de habitaciones, suites con jacuzzi, instalaciones, cafetería y eventos."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
