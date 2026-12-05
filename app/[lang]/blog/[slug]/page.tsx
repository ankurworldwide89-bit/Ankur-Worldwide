import type { Metadata } from "next";
import Link from "next/link";
import { Button, JsonLd } from "@/components/ui";
import { company } from "@/content/company";
import { Markdown } from "@/lib/markdown";
import { formatDate, getPosts } from "@/lib/posts";
import en from "@/content/i18n/en";
import { breadcrumbs, logoUrl, ogImage, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; slug: string }> };

// One static page per published post, English only. New posts appear after the next rebuild.
export const dynamicParams = false;
// Always a static file. Without this, the uncached blog fetch made the page static in some builds and
// dynamic in others, so the two build passes disagreed and the CSP hash check failed at random.
export const dynamic = "force-static";
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (params.lang !== "en") return [];
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

async function load({ params }: Props) {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) throw new Error(`No post "${slug}"`); // unreachable: dynamicParams is false
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await load(props);
  return seo({
    lang: "en",
    path: `/blog/${p.slug}`,
    title: p.title,
    description: p.excerpt,
    homeTitle: en.meta.title,
    translated: false,
    article: { publishedTime: p.published_at, modifiedTime: p.updated_at },
  });
}

export default async function BlogPost(props: Props) {
  const p = await load(props);
  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-14 md:px-10 md:pb-36 md:pt-20">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/blog" className="hover:text-fg">
          Blog
        </Link>
      </nav>
      <time dateTime={p.published_at} className="eyebrow mt-10">
        {formatDate(p.published_at)}
      </time>
      <h1 className="display mt-6 text-[clamp(2.75rem,6vw,5rem)]">{p.title}</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted">{p.excerpt}</p>
      <div className="prose-blog mt-12 border-t border-line pt-10">
        <Markdown source={p.body} />
      </div>
      {/* About the author: who stands behind the post (facts from the About page). */}
      <aside aria-label="About the author" className="mt-16 border-t border-line pt-10">
        <p className="eyebrow">Written by</p>
        <p className="display mt-4 text-3xl">{company.name}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          The fourth generation of a Gujarat trading family that has traded for more than fifty years, led by {company.signatory}. We export incense
          sticks (agarbatti) and dhoop made in Bagasara, Gujarat, to buyers worldwide.{" "}
          <Link href="/about" className="text-accent underline underline-offset-4">
            Our story
          </Link>
        </p>
      </aside>
      <div className="mt-12 rounded-[2rem] border border-line bg-surface p-8">
        <p className="display text-3xl">Looking for a supplier?</p>
        <p className="mt-3 text-muted">Tell us the product, quantity and destination country.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href="/contact">Send an inquiry</Button>
          <Button href="/products" variant="ghost">
            See our products
          </Button>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.excerpt,
          datePublished: p.published_at,
          dateModified: p.updated_at,
          url: `${company.url}/blog/${p.slug}`,
          mainEntityOfPage: `${company.url}/blog/${p.slug}`,
          inLanguage: "en",
          image: `${company.url}${ogImage.url}`,
          author: { "@type": "Organization", "@id": `${company.url}/#organization`, name: company.name, url: `${company.url}/about` },
          publisher: { "@type": "Organization", "@id": `${company.url}/#organization`, name: company.name, logo: { "@type": "ImageObject", url: logoUrl } },
        }}
      />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          ["Blog", "/blog"],
          [p.title, `/blog/${p.slug}`],
        ])}
      />
    </article>
  );
}
