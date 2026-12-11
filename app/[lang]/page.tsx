import type { Metadata } from "next";
import Link from "next/link";
import { IncenseBundle } from "@/components/art";
import { SplitFlap } from "@/components/effects";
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

// Layout: a dark opening, then calm cream and white bands with centred headings, one dark facts strip, one dark close.

function WhatsAppButton({ label }: { label: string }) {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line" data-magnetic>
      <WhatsAppIcon className="size-4" />
      {label}
    </a>
  );
}

function Band({ white, children }: { white?: boolean; children: React.ReactNode }) {
  return (
    <section data-tone="light" className={`text-fg ${white ? "bg-surface" : "bg-bg"}`}>
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">{children}</div>
    </section>
  );
}

function Head({ eyebrow, h, p }: { eyebrow: string; h: { a: string; b: string }; p?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="kicker">{eyebrow}</p>
      <h2 className="title mt-3">
        <Gilt h={h} />
      </h2>
      {p && <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{p}</p>}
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
      {/* 1. Opening: dark, the name large, one line, one button */}
      <section data-tone="dark" className="relative overflow-hidden bg-bg text-fg">
        <HeroArt className="pointer-events-none absolute -bottom-10 end-0 h-[115%] w-auto opacity-90 max-lg:opacity-25" />
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
          <p className="kicker">
            {h.eyebrow} · {t.region}
          </p>
          <p aria-hidden="true" className="wordmark mt-4">
            Ankur
          </p>
          <h1 className="mt-4 max-w-xl text-xl leading-relaxed md:text-2xl">
            <Gilt h={h.h} />
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={L("/contact")} className="btn btn-solid" data-magnetic>
              {t.nav.inquire}
            </Link>
            <WhatsAppButton label={t.nav.whatsapp} />
          </div>
        </div>
      </section>

      {/* 2. Who we are: words left, picture right */}
      <Band>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="kicker">{h.heritage.eyebrow}</p>
            <h2 className="title mt-3">
              <Gilt h={h.heritage.h} />
            </h2>
            <p className="mt-6 leading-relaxed text-muted">{h.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{h.heritage.p}</p>
            <Link href={L("/about")} className="btn btn-solid mt-8">
              {h.heritage.cta}
            </Link>
          </div>
          <ImageSlot name="store" fallback={<LogoMark className="absolute inset-0 m-auto h-3/5 w-auto" />} />
        </div>
      </Band>

      {/* 3. Facts strip */}
      <section data-tone="dark" className="bg-bg text-fg">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 md:px-10 lg:grid-cols-4">
          {h.facts.map((f, i) => (
            <div key={f.big} className="px-3 text-center">
              <dt className="display text-2xl font-semibold text-accent md:text-3xl">
                <span className="fact-icon mx-auto">{FactIcons[i % FactIcons.length]}</span>
                <span className="mt-3 block">
                  <SplitFlap text={f.big} /> {f.small}
                </span>
              </dt>
              <dd className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{f.line}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4. What we export: picture cards with a dark name tab */}
      <Band white>
        <Head eyebrow={h.range.eyebrow} h={h.range.h} p={h.range.p} />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-x-8 gap-y-12 md:grid-cols-2">
          {items.map((p) => (
            <li key={p.slug}>
              <Link href={L(`/products/${p.slug}`)} className="product-card group block" data-ripple>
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
                <p data-tone="dark" className="name-tab">
                  {p.name}
                </p>
                <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">{p.localName}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center">
          <Link href={L("/products")} className="btn btn-line">
            {h.product.all}
          </Link>
        </p>
      </Band>

      {/* 5. How an order works: numbered circles joined by dotted arrows */}
      <Band>
        <Head eyebrow={h.process.eyebrow} h={h.process.h} />
        <ol className="flow mt-14 grid gap-12 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
          {h.process.steps.map((s, i) => (
            <li key={s.name} className="flow-step text-center">
              <span className="medallion mx-auto">{StepIcons[i % StepIcons.length]}</span>
              <h3 className="mt-5 flex items-center justify-center gap-2 text-lg font-semibold">
                <span className="step-no">{i + 1}</span>
                {s.name}
              </h3>
              <p className="mx-auto mt-2 max-w-[13rem] text-sm leading-relaxed text-muted">{s.line}</p>
            </li>
          ))}
        </ol>
      </Band>

      {/* 6. Where we ship */}
      <Band>
        <Head eyebrow={h.map.eyebrow} h={h.map.h} p={h.map.p} />
        <div dir="ltr" className="world mx-auto mt-10 max-w-5xl">
          <WorldMap origin={h.map.origin} className="w-full" />
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          <span aria-hidden="true" className="world-dot me-2 inline-block" />
          {h.map.origin} · {h.map.note}
        </p>
      </Band>

      {/* 7. Why buyers choose us: words and buttons left, reasons right */}
      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="kicker">{h.why.eyebrow}</p>
            <h2 className="title mt-3">
              <Gilt h={h.why.h} />
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={L("/contact")} className="btn btn-solid">
                {t.nav.inquire}
              </Link>
              <Link href={L("/products")} className="btn btn-line">
                {h.product.all}
              </Link>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {h.why.items.map((r) => (
              <li key={r.name} className="rounded-xl border border-line bg-surface p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{r.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      {/* 8. Verified: registration cards */}
      {company.registrations.length > 0 && (
        <Band white>
          <Head eyebrow={h.compliance.eyebrow} h={h.compliance.h} />
          <ul className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {company.registrations.map((r) => (
              <li key={r.label} className="rounded-xl border border-line bg-bg p-8 text-center sm:col-span-2 sm:mx-auto sm:w-1/2 sm:min-w-[22rem]">
                <span className="fact-icon mx-auto text-accent">{FactIcons[3]}</span>
                <h3 className="mt-4 font-semibold">{r.label.includes("IEC") ? t.compliance.regs.iec : r.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.compliance.regs.iecHow}</p>
                <p dir="ltr" className="pill mt-4">
                  {r.number}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Button href={L("/compliance")} variant="text">
              {h.compliance.cta}
            </Button>
          </p>
        </Band>
      )}

      {/* 9. Questions */}
      <Band>
        <Head eyebrow={h.faq.eyebrow} h={h.faq.h} />
        <div className="mx-auto mt-12 max-w-3xl border-t border-line">
          {h.faq.items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-semibold">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-muted">{f.a}</p>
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

      {/* 10. Close */}
      <section data-tone="dark" className="bg-bg text-fg">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
          <h2 className="title">
            <Gilt h={h.cta.h} />
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">{h.cta.p}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={L("/contact")} className="btn btn-solid" data-magnetic>
              {t.nav.inquire}
            </Link>
            <WhatsAppButton label={t.nav.whatsapp} />
          </div>
        </div>
      </section>
    </>
  );
}
