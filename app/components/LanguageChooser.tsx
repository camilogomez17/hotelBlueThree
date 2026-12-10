"use client";

import { usePathname } from "next/navigation";
import { findSiteRoute, siteRoutes } from "../data/site-routes";

import { localeTags, locales, pathForLocale, type Locale } from "../data/locales";

const labels = { es: "Español", en: "English", "pt-br": "Português (Brasil)", fr: "Français", "zh-cn": "简体中文" } as const;
const prompt = { es: "Idioma", en: "Language", "pt-br": "Idioma", fr: "Langue", "zh-cn": "语言" };

export function LanguageChooser({ language }: { language: Locale }) {
  const route = findSiteRoute(usePathname()) ?? siteRoutes.home;
  return (
    <label className="language-chooser" data-language-chooser>
      <span className="sr-only">{prompt[language]}</span>
      <span aria-hidden="true" className="language-chooser-icon">◎</span>
      <select aria-label={prompt[language]} value={language} onChange={event => {
        const target = event.target.value as Locale;
        window.location.assign(pathForLocale(route, target) + window.location.search + window.location.hash);
      }}>
        {locales.map(code => <option key={code} value={code} lang={localeTags[code]}>{labels[code]}</option>)}
      </select>
    </label>
  );
}

export function AlternateLanguageLink({ language }: { language: Locale }) {
  const route = findSiteRoute(usePathname());
  const alternate = language === "es" ? "en" : "es";
  if (!route) return null;
  return <a href={route[alternate]} hrefLang={alternate === "es" ? "es-PE" : "en"} lang={alternate}>{labels[alternate]}</a>;
}
