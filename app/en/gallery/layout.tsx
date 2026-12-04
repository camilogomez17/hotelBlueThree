import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.gallery;

export const metadata = pageMetadata(route, "en", {title: "Room and Hotel Photo Gallery | Hotel BlueThree Chancay",description: "Discover Hotel BlueThree Chancay through photos of rooms, jacuzzi suites, hotel facilities, café and events."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
