// Downloads the published blog posts once, before the build, into posts-snapshot.json.
//
// Why: `npm run build` builds the site twice (see scripts/csp.mjs). When both passes fetched the posts
// themselves, a slow database answer made Next.js split the blog page's inline scripts differently in
// each pass, so the CSP hashes from pass one did not match pass two and the build failed at random.
// Reading one file in both passes makes the two builds identical.
//
// If the database cannot be reached the build fails on purpose (the live site keeps its previous posts).
// BLOG_OFFLINE=1 writes an empty list instead.
import { readFileSync, writeFileSync } from "node:fs";

const OUT = "posts-snapshot.json";
let posts = [];
if (process.env.BLOG_OFFLINE !== "1") {
  const src = readFileSync("lib/supabase-public.ts", "utf8");
  const url = src.match(/SUPABASE_URL = "([^"]+)"/)?.[1];
  const key = src.match(/SUPABASE_PUBLISHABLE_KEY = "([^"]+)"/)?.[1];
  if (!url || !key) throw new Error("Could not read the Supabase details from lib/supabase-public.ts");
  const res = await fetch(
    `${url}/rest/v1/posts?select=slug,title,excerpt,body,published_at,updated_at&published=eq.true&order=published_at.desc`,
    { headers: { apikey: key, Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(30_000) }, // a paused free database can take a while to wake
  );
  if (!res.ok) throw new Error(`Could not load blog posts: Supabase responded ${res.status}`);
  posts = await res.json();
}
writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`Wrote ${OUT} with ${posts.length} posts.`);
