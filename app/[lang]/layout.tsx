import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Nav } from "@/components/chrome";
import { Effects } from "@/components/effects";
import { WhatsAppFloat } from "@/components/home";
import { JsonLd } from "@/components/ui";
import { company } from "@/content/company";
import { dict } from "@/content/i18n";
import { href, isLocale, isRtl, locales } from "@/lib/i18n";
import { logoUrl, ogImage } from "@/lib/seo";
import { fontClasses } from "../fonts";
import "../globals.css";
import "../scroll-effects.css";
import "../home.css";
import "../effects.css";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

// Only the listed languages exist; any other first path segment is not a language.
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict(lang);
  return {
    metadataBase: new URL(company.url),
    title: { default: t.meta.title, template: "%s — Ankur Worldwide" },
    description: t.meta.description,
    // Fallbacks for pages that do not call seo() (only the admin page).
    openGraph: { siteName: company.name, type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", images: [ogImage.url] },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict(lang);
  return (
    <html lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"} className={fontClasses}>
      <body className="min-h-screen bg-bg font-body text-fg antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-action focus:px-4 focus:py-2 focus:text-action-fg">
          {t.nav.skip}
        </a>
        <div className="progress" aria-hidden="true" />
        <Nav lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
        <WhatsAppFloat label={t.nav.whatsapp} />
        <Effects />
        {/* Vercel Web Analytics is cookieless and served from our own domain, but the project must turn it
            on first (Project → Analytics → Web Analytics). Until then /_vercel/insights/script.js is a 404
            and logs a console error on every page, so the tag stays out: */}
        {/* <script defer src="/_vercel/insights/script.js" /> */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${company.url}/#organization`,
                name: company.name,
                url: company.url,
                logo: logoUrl,
                image: `${company.url}${ogImage.url}`,
                description: t.meta.description,
                email: company.email,
                telephone: company.phone,
                // Address as on the DGFT IEC certificate (content/company.ts).
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "First Floor, 101, Raj Apartment, City Survey No 2250",
                  addressLocality: "Bagasara",
                  addressRegion: "Gujarat",
                  postalCode: "365440",
                  addressCountry: "IN",
                },
                areaServed: "Worldwide",
                knowsAbout: ["Incense sticks", "Agarbatti", "Dhoop", "Export from India"],
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  email: company.email,
                  telephone: company.phone,
                  areaServed: "Worldwide",
                },
              },
              {
                "@type": "WebSite",
                "@id": `${company.url}/#website`,
                name: company.name,
                url: `${company.url}${href(lang, "/") === "/" ? "" : href(lang, "/")}`,
                inLanguage: lang,
                publisher: { "@id": `${company.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
