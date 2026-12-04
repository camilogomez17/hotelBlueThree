import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.information;

export const metadata = pageMetadata(route, "en", {
  title: "Hotel Services and Amenities | Hotel BlueThree Chancay",
  description: "Discover Hotel BlueThree Chancay services and amenities, including jacuzzis, a café, Wi-Fi and parking.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
