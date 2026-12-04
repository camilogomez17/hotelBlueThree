import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.contact;

export const metadata = pageMetadata(route, "en", {
  title: "Contact and Reservations | Hotel BlueThree Chancay",
  description: "Check availability and rates at Hotel BlueThree Chancay. Contact us by WhatsApp, phone or email to plan your stay.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
