import { Noto_Sans, Roboto_Slab } from "next/font/google";
import { SiteHeader as EsHeader, SiteFooter as EsFooter } from "./SiteChromeES";
import { SiteHeader as EnHeader, SiteFooter as EnFooter } from "./SiteChromeEN";
import LegalFooter from "./LegalFooter";
import { HotelStructuredData } from "./StructuredData";
import { localeTags, type Locale } from "../data/locales";
import "../globals.css";

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans", display: "swap" });
const hotelDisplay = Roboto_Slab({ subsets: ["latin"], weight: "900", variable: "--font-hotel-display", display: "swap", preload: false });

export default function SiteDocument({ language, children }: { language: Locale; children: React.ReactNode }) {
  const legal = <LegalFooter language={language} />;
  return (
    <html lang={localeTags[language]} className={`${notoSans.variable} ${hotelDisplay.variable}`}>
      <body>
        <HotelStructuredData language={language === "es" ? "es" : "en"} />
        {language === "es" ? <EsHeader /> : <EnHeader language={language} />}
        {children}
        {language === "es" ? <EsFooter>{legal}</EsFooter> : <EnFooter language={language}>{legal}</EnFooter>}
      </body>
    </html>
  );
}
