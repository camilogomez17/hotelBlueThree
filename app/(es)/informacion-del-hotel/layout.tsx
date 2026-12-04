import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.information;

export const metadata = pageMetadata(route, "es", {
  title: "Servicios y Comodidades | Hotel BlueThree Chancay",
  description: "Conoce los servicios de Hotel BlueThree Chancay: jacuzzi, cafetería, Wi-Fi, estacionamiento y comodidades para tu estadía.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
