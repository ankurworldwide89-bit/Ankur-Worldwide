import type { Metadata } from "next";
import Link from "next/link";
import { IncenseBundle } from "@/components/art";
import { FactIcons, HeroArt, StepIcons, WhatsAppIcon, WorldMap, whatsappUrl } from "@/components/home";
import { LogoMark } from "@/components/Logo";
import { Button, Gilt, ImageSlot, JsonLd } from "@/components/ui";
import { company } from "@/content/company";
import { type LangParams, page } from "@/content/i18n";
import { products } from "@/content/products";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { t, meta } = await page(params);
  return meta("/", undefined, t.meta.description);
}

// A WhatsApp chat button, shown beside the inquiry button.
function WhatsAppButton({ label }: { label: string }) {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="press inline-flex items-center gap-3 rounded-md border border-fg/25 px-7 py-3.5 text-sm font-semibold tracking-wide">
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}

// One band of the page. Plain cream or white, so the page reads as one calm surface; `dark` only for the facts and the closing band.
function Band({ tone = "light", white, id, children }: { tone?: "light" | "dark"; white?: boolean; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-tone={tone} className={`text-fg ${white ? "bg-surface" : "bg-bg"}`}>
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">{children}</div>
    </section>
  );
}

// Centred section heading: small label, one headline, one sentence.
function Head({ eyebrow, h, p }: { eyebrow: string; h: { a: string; b: string }; p?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow justify-center">{eyebrow}</p>
      <h2 className="display mt-5 text-4xl md:text-5xl">
        <Gilt h={h} />
      </h2>
      {p && <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">{p}</p>}
    </div>
  );
}

// Every statement on this page is either an owner-confirmed fact or a commitment about how we work.
export default async function Home({ params }: LangParams) {
  const { lang, t, L } = await page(params);
  const h = t.home;
  const items = products.map((p) => ({ ...p, ...t.products[p.slug] }));
  return (
    <>
      {/* Hero: one headline, one sentence, two buttons, and the mark */}
      <section data-tone="sand" className="hero relative overflow-hidden bg-bg text-fg">
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-16 md:px-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div className="hero-copy">
            <p className="eyebrow">
              {h.eyebrow} · {t.region}
            </p>
            <h1 className="display mt-7 text-[clamp(2.75rem,6vw,5.25rem)]">
              <Gilt h={h.h} />
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">{h.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href={L("/contact")}>{t.nav.inquire}</Button>
              <WhatsAppButton label={t.nav.whatsapp} />
            </div>
          </div>
          <HeroArt className="hero-art mx-auto hidden h-[70svh] max-h-[40rem] w-auto lg:block" />
        </div>
      </section>

      {/* Facts */}
      <section data-tone="dark" className="bg-bg text-fg">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 md:px-10 lg:grid-cols-4">
          {h.facts.map((f, i) => (
            <div key={f.big} className="px-3 text-center">
              <span className="fact-icon mx-auto">{FactIcons[i % FactIcons.length]}</span>
              <dt className="display mt-4 text-3xl text-accent md:text-4xl">
                {f.big} {f.small}
              </dt>
              <dd className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{f.line}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Our story */}
      <Band>
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <p className="eyebrow">{h.heritage.eyebrow}</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              <Gilt h={h.heritage.h} />
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">{h.heritage.p}</p>
            <div className="mt-8">
              <Button href={L("/about")} variant="ghost">
                {h.heritage.cta}
              </Button>
            </div>
          </div>
          <div data-tone="dark" className="story-card rounded-2xl bg-surface p-10 text-fg">
            <LogoMark className="mx-auto h-40 w-auto" />
            <p className="display mt-8 text-center text-2xl">{t.region}</p>
          </div>
        </div>
      </Band>

      {/* What we export */}
      <Band white>
        <Head eyebrow={h.range.eyebrow} h={h.range.h} p={h.range.p} />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
          {items.map((p) => (
            <li key={p.slug}>
              <Link href={L(`/products/${p.slug}`)} className="product-card group block">
                <ImageSlot
                  name={p.image}
                  alt={p.name}
                  fallback={
                    p.slug === "dhoop" ? (
                      <LogoMark className="absolute inset-0 m-auto h-1/2 w-auto" />
                    ) : (
                      <IncenseBundle className="absolute inset-0 size-full p-10" />
                    )
                  }
                />
                <div className="pt-6 text-center">
                  <h3 className="display text-3xl">{p.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{p.localName}</p>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center">
          <Button href={L("/products")} variant="ghost">
            {h.product.all}
          </Button>
        </p>
      </Band>

      {/* How an order works */}
      <Band>
        <Head eyebrow={h.process.eyebrow} h={h.process.h} />
        <ol className="steps mt-16 grid gap-12 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
          {h.process.steps.map((s, i) => (
            <li key={s.name} className="step text-center">
              <span className="medallion mx-auto">
                {StepIcons[i % StepIcons.length]}
                <span className="medallion-no">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="display mt-6 text-2xl">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.line}</p>
            </li>
          ))}
        </ol>
      </Band>

      {/* Where we ship */}
      <Band white>
        <Head eyebrow={h.map.eyebrow} h={h.map.h} p={h.map.p} />
        <div dir="ltr" className="world mx-auto mt-12 max-w-5xl">
          <WorldMap origin={h.map.origin} className="w-full" />
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          <span aria-hidden="true" className="world-dot me-2 inline-block" />
          {h.map.origin} · {h.map.note}
        </p>
      </Band>

      {/* Why buyers choose us, and how to check us */}
      <Band>
        <Head eyebrow={h.why.eyebrow} h={h.why.h} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.items.map((r, i) => (
            <li key={r.name} className="rounded-2xl border border-line bg-surface p-7">
              <span aria-hidden="true" className="text-sm font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-3 text-2xl">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.line}</p>
            </li>
          ))}
        </ul>
        {company.registrations.map((r) => (
          <div key={r.label} className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-muted">{r.label.includes("IEC") ? t.compliance.regs.iec : r.label}</p>
              <p className="mt-1 text-2xl font-bold tracking-[0.15em]" dir="ltr">
                {r.number}
              </p>
            </div>
            <Button href={L("/compliance")} variant="text">
              {h.compliance.cta}
            </Button>
          </div>
        ))}
      </Band>

      {/* FAQ */}
      <Band white>
        <Head eyebrow={h.faq.eyebrow} h={h.faq.h} />
        <div className="mx-auto mt-12 max-w-3xl border-t border-line">
          {h.faq.items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-lg font-semibold">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        {/* The same questions and answers as structured data, for search engines and AI answer engines. */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: lang,
            mainEntity: h.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      </Band>

      {/* Call to action */}
      <section data-tone="dark" className="bg-bg text-fg">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <h2 className="display text-4xl md:text-5xl">
            <Gilt h={h.cta.h} />
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted">{h.cta.p}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href={L("/contact")}>{t.nav.inquire}</Button>
            <WhatsAppButton label={t.nav.whatsapp} />
          </div>
        </div>
      </section>
    </>
  );
}
