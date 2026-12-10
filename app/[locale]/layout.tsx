import { notFound } from "next/navigation";
import SiteDocument from "../components/SiteDocument";
import { addedLocales } from "../data/locales";
import { siteMetadata } from "../data/seo";

export const metadata = siteMetadata;

export function generateStaticParams() {
  return addedLocales.map(locale => ({ locale }));
}

export default async function Layout({ params, children }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  const language = addedLocales.find(candidate => candidate === locale);
  if (!language) notFound();
  return <SiteDocument language={language}>{children}</SiteDocument>;
}
