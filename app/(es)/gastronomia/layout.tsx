import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.dining;

export const metadata = pageMetadata(route, "es", {
  title: "Cafetería, Desayunos y Bebidas | Hotel BlueThree Chancay",
  description: "Descubre el menú de la cafetería de Hotel BlueThree Chancay, con desayunos, jugos naturales y bebidas.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
