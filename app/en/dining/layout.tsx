import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.dining;

export const metadata = pageMetadata(route, "en", {
  title: "Café, Breakfast and Drinks | Hotel BlueThree Chancay",
  description: "Explore the café menu at Hotel BlueThree Chancay, featuring breakfast, natural juices and drinks.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
