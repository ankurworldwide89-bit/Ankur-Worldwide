import type { Metadata } from "next";
import { company } from "@/content/company";
import { alternates, href, type Locale, locales } from "@/lib/i18n";

// Link-preview image (WhatsApp, LinkedIn, Facebook, X). Built from app/og.png/route.tsx.
export const ogImage = { url: "/og.png", width: 1200, height: 630, alt: `${company.name}: incense sticks and dhoop exported from Gujarat, India` };

// Square logo for search engines, built from app/logo.png/route.tsx.
export const logoUrl = `${company.url}/logo.png`;

// Language codes as Facebook and LinkedIn expect them.
const ogLocale: Record<Locale, string> = { en: "en_US", ar: "ar_AR", es: "es_ES", fr: "fr_FR", de: "de_DE", ru: "ru_RU", pt: "pt_BR", zh: "zh_CN" };

type Page = {
  lang: Locale;
  path: string; // the page address in English, e.g. "/about"
  title?: string; // short page title; " — Ankur Worldwide" is added. Leave out for the home page.
  description: string;
  homeTitle: string; // the full title used when `title` is left out
  translated?: boolean; // false for pages that exist in English only
  article?: { publishedTime: string; modifiedTime?: string };
};

// Title, description, canonical and language links, and link-preview tags for one page.
// Every page sets all of them, because a page's openGraph replaces the layout's instead of adding to it.
export function seo({ lang, path, title, description, homeTitle, translated = true, article }: Page): Metadata {
  const full = title ? `${title} — ${company.name}` : homeTitle;
  return {
    ...(title ? { title } : { title: { absolute: homeTitle } }),
    description,
    alternates: translated ? alternates(lang, path) : { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      siteName: company.name,
      title: full,
      description,
      url: href(lang, path),
      locale: ogLocale[lang],
      ...(translated && { alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]) }),
      images: [ogImage],
      ...article,
    },
    twitter: { card: "summary_large_image", title: full, description, images: [ogImage.url] },
  };
}

// BreadcrumbList structured data from [name, path] pairs, home first.
export const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${company.url}${path === "/" ? "" : path}` })),
});
