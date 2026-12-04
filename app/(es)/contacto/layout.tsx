import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.contact;

export const metadata = pageMetadata(route, "es", {
  title: "Contacto y Reservas | Hotel BlueThree Chancay",
  description: "Consulta disponibilidad y tarifas de Hotel BlueThree Chancay. Contáctanos por WhatsApp, teléfono o correo para planificar tu estadía.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
