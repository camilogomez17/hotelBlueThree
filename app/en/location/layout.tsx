import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.location;

export const metadata = pageMetadata(route, "en", { title: "Location, Transportation and Directions | Hotel BlueThree Chancay", description: "Find Hotel BlueThree in Chancay, Peru. Explore the map, transportation options, directions and nearby attractions." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
