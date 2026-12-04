import SiteDocument from "../components/SiteDocument";
import { pageMetadata, siteMetadata } from "../data/seo";
import { siteRoutes } from "../data/site-routes";

export const metadata = {
  ...siteMetadata,
  ...pageMetadata(siteRoutes.home, "en", {
    title: "Hotel BlueThree Chancay - Jacuzzi, Decorated Rooms, Private Transportation, and Breakfast",
    description: "Enjoy a stay at Hotel BlueThree Chancay with jacuzzi rooms and suites, room decorations for special occasions, private transportation, and breakfast included. Check availability and book directly.",
  }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="en">{children}</SiteDocument>;
}
