import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.policies;

export const metadata = pageMetadata(route, "es", {
  title: "Políticas de Reservas y Estadía | Hotel BlueThree Chancay",
  description: "Consulta las políticas de Hotel BlueThree Chancay sobre tarifas, niños, mascotas, estacionamiento, Wi-Fi y normas durante tu estadía.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
