import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.events;

export const metadata = pageMetadata(route, "en", {title: "Events, Meetings and Celebrations | Hotel BlueThree Chancay",description: "Plan corporate meetings and special celebrations at Hotel BlueThree Chancay. Explore event spaces and decoration options."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
