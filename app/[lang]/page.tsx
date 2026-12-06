import type { Metadata } from "next";
import Link from "next/link";
import { IncenseBundle } from "@/components/art";
import { FactIcons, HeroArt, StepIcons, WhatsAppIcon, WorldMap, whatsappUrl } from "@/components/home";
import { LogoMark } from "@/components/Logo";
import { ScrollDemo } from "@/components/ScrollDemo";
import { StickAnatomy } from "@/components/StickAnatomy";
import { Button, Gilt, ImageSlot, JsonLd, Section } from "@/components/ui";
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
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="press inline-flex items-center gap-3 rounded-md border border-fg/30 px-7 py-3.5 text-sm font-semibold tracking-wide">
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}

// Every statement on this page is either an owner-confirmed fact or a commitment about how we work.
export default async function Home({ params }: LangParams) {
  const { lang, t, L } = await page(params);
  const h = t.home;
  const items = products.map((p) => ({ ...p, ...t.products[p.slug] }));
  const first = items[0]!;
  return (
    <>
      {/* Hero: the mark, with smoke rising, on Gir grass gold */}
      <section data-tone="sand" className="hero relative overflow-hidden bg-bg text-fg">
        <div className="hero-veil" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-4 px-6 py-14 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div className="hero-copy">
            <p className="eyebrow">
              {h.eyebrow} · {t.region}
            </p>
            <p aria-hidden="true" className="hero-word mt-6 select-none">
              Ankur <span>Worldwide</span>
            </p>
            <h1 className="display mt-6 max-w-2xl text-[clamp(2.25rem,4.6vw,4.25rem)]">
              <Gilt h={h.h} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{h.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href={L("/contact")}>{t.nav.inquire}</Button>
              <WhatsAppButton label={t.nav.whatsapp} />
            </div>
          </div>
          <HeroArt className="hero-art mx-auto h-[42svh] max-h-[44rem] w-auto lg:h-[78svh]" />
        </div>
        <span aria-hidden="true" className="hero-scroll" />
      </section>

      {/* Facts, with line icons */}
      <section data-tone="dark" className="border-t border-line bg-surface text-fg">
        <dl className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
          {h.facts.map((f, i) => (
            <div key={f.big} className="reveal flex gap-5 border-b border-line px-6 py-12 md:px-10 lg:border-b-0 lg:border-e lg:last:border-e-0">
              <span className="fact-icon">{FactIcons[i % FactIcons.length]}</span>
              <div>
                <dt className="display text-4xl md:text-5xl">
                  {f.big} <span className="gilt text-3xl md:text-4xl">{f.small}</span>
                </dt>
                <dd className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{f.line}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* What we export: one card per product */}
      <Section eyebrow={h.range.eyebrow} title={<Gilt h={h.range.h} />}>
        <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-muted">{h.range.p}</p>
        <ul className="mt-16 grid gap-8 md:grid-cols-2 lg:gap-12">
          {items.map((p) => (
            <li key={p.slug} className="reveal">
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
                <div data-tone="dark" className="product-label -mt-16 mx-5 relative rounded-2xl bg-surface px-7 py-6 text-fg">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{p.localName}</p>
                  <h3 className="display mt-2 text-3xl md:text-4xl">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    {h.range.view}
                    <span aria-hidden="true" className="arrow">
                      →
                    </span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12">
          <Button href={L("/products")} variant="text">
            {h.product.all}
          </Button>
        </p>
      </Section>

      {/* How an order works: five medallions joined by a line that draws as you scroll */}
      <Section tone="sand" eyebrow={h.process.eyebrow} title={<Gilt h={h.process.h} />}>
        <ol className="steps mt-16 grid gap-12 md:grid-cols-5 md:gap-6">
          {h.process.steps.map((s, i) => (
            <li key={s.name} className="step reveal">
              <span className="medallion">
                {StepIcons[i % StepIcons.length]}
                <span className="medallion-no">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="display mt-6 text-3xl">{s.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Where we ship: dotted world map from Bagasara */}
      <section data-tone="dark" className="relative overflow-hidden bg-bg text-fg">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow reveal">{h.map.eyebrow}</p>
              <h2 className="display reveal mt-6 text-5xl md:text-7xl">
                <Gilt h={h.map.h} />
              </h2>
            </div>
            <p className="reveal max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">{h.map.p}</p>
          </div>
          <div dir="ltr" className="world mt-14">
            <WorldMap origin={h.map.origin} className="w-full" />
            <p className="world-origin">
              <span aria-hidden="true" className="world-dot" />
              {h.map.origin}
            </p>
          </div>
          <p className="mt-6 text-sm text-muted">{h.map.note}</p>
        </div>
      </section>

      {/* Inside an incense stick */}
      <Section eyebrow={h.anatomy.eyebrow} title={<Gilt h={h.anatomy.h} />}>
        <div className="mt-10">
          <StickAnatomy t={t.anatomy} />
        </div>
      </Section>

      {/* Why us: pinned heading on the left, reason cards stacking on the right */}
      <section data-tone="sand" className="relative overflow-clip bg-bg text-fg">
        <div className="why-grid mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
          <div className="pin-heading">
            <p className="eyebrow">{h.why.eyebrow}</p>
            <h2 className="display mt-6 text-5xl md:text-7xl">
              <Gilt h={h.why.h} />
            </h2>
          </div>
          <ol className="stack">
            {h.why.items.map((r, i) => (
              <li key={r.name} className="flex gap-8">
                <span aria-hidden="true" className="w-8 shrink-0 pt-2 text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-3xl md:text-4xl">{r.name}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{r.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Heritage */}
      <section data-tone="dark" className="relative overflow-hidden bg-bg text-fg">
        <LogoMark className="heritage-mark pointer-events-none absolute -end-16 top-1/2 h-[120%] w-auto -translate-y-1/2" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-44">
          <p className="eyebrow reveal">{h.heritage.eyebrow}</p>
          <p className="display reveal mt-8 max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)]">
            <Gilt h={h.heritage.h} />
          </p>
          <p className="reveal mt-10 max-w-xl text-lg leading-relaxed text-muted">{h.heritage.p}</p>
          <div className="reveal mt-10">
            <Button href={L("/about")} variant="ghost">
              {h.heritage.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Compliance: the IEC and how to check it on the government site */}
      {company.registrations.length > 0 && (
        <Section tone="sand" eyebrow={h.compliance.eyebrow} title={<Gilt h={h.compliance.h} />}>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {company.registrations.map((r) => (
              <div key={r.label} className="seal reveal rounded-2xl border border-line bg-surface p-8 md:p-10">
                <p className="text-sm text-muted">{r.label.includes("IEC") ? t.compliance.regs.iec : r.label}</p>
                <p className="mt-3 text-3xl font-bold tracking-[0.15em]" dir="ltr">
                  {r.number}
                </p>
                {r.label.includes("IEC") && <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{t.compliance.regs.iecHow}</p>}
                {r.verifyUrl && (
                  <a href={r.verifyUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className="mt-6 inline-block border-b border-accent pb-0.5 text-sm font-semibold hover:text-accent">
                    {new URL(r.verifyUrl).hostname} ↗
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="mt-10">
            <Button href={L("/compliance")} variant="text">
              {h.compliance.cta}
            </Button>
          </p>
        </Section>
      )}

      {/* FAQ */}
      <Section eyebrow={h.faq.eyebrow} title={<Gilt h={h.faq.h} />}>
        <div className="mt-14 max-w-4xl border-t border-line">
          {h.faq.items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="display flex cursor-pointer items-center justify-between gap-6 py-7 text-2xl md:text-4xl">
                {f.q}
                <span aria-hidden="true" className="font-body text-2xl text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-8 text-lg leading-relaxed text-muted">{f.a}</p>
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
      </Section>

      {/* Scroll-triggered demo of the inquiry form */}
      <ScrollDemo t={t} product={first.name} />

      {/* Call to action */}
      <section data-tone="dark" className="relative overflow-hidden bg-bg text-fg">
        <div className="relative mx-auto max-w-4xl px-6 py-32 text-center md:py-48">
          <LogoMark className="reveal mx-auto h-24 w-auto" />
          <h2 className="display reveal mt-10 text-[clamp(2.75rem,6vw,5.5rem)]">
            <Gilt h={h.cta.h} />
          </h2>
          <p className="reveal mx-auto mt-8 max-w-md text-lg text-muted">{h.cta.p}</p>
          <div className="reveal mt-12 flex flex-wrap justify-center gap-4">
            <Button href={L("/contact")}>{t.nav.inquire}</Button>
            <WhatsAppButton label={t.nav.whatsapp} />
          </div>
        </div>
      </section>
    </>
  );
}
