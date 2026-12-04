import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.policies;

export const metadata = pageMetadata(route, "en", {
  title: "Reservation and Stay Policies | Hotel BlueThree Chancay",
  description: "Review Hotel BlueThree Chancay policies on fees, children, pets, parking, Wi-Fi and guidelines for your stay.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
