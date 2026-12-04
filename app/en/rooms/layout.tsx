import { BreadcrumbStructuredData, RoomStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.rooms;

export const metadata = pageMetadata(route, "en", { title: "Rooms and Suites with Jacuzzi | Hotel BlueThree Chancay", description: "Explore rooms and suites with jacuzzis, balconies and garden views at Hotel BlueThree Chancay. Check rates and book your stay." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" /><RoomStructuredData language="en" />{children}</>;
}
