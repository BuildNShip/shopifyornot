// IndexNow submitter for shopifyornot.in
// Usage:
//   node scripts/indexnow.mjs                 -> submit every URL in sitemap.xml
//   node scripts/indexnow.mjs <url> [<url>...] -> submit specific URLs
// Also importable: import { submitIndexNow } from "./indexnow.mjs"

const HOST = "shopifyornot.in";
const KEY = process.env.INDEXNOW_KEY || "8a715c2c2a4878c49bcc244a81d976ee";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10000; // protocol max per request

export async function submitIndexNow(urls) {
  const list = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
  if (!list.length) return;
  for (let i = 0; i < list.length; i += BATCH) {
    const urlList = list.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    // 200 = accepted, 202 = accepted (key validation pending)
    if (res.status !== 200 && res.status !== 202) {
      throw new Error(`IndexNow ${res.status}: ${await res.text()}`);
    }
    console.log(`IndexNow: submitted ${urlList.length} URLs (${res.status})`);
  }
}

async function urlsFromSitemap() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => !/\.(png|jpe?g|webp|gif|svg)$/i.test(u)); // skip image:loc entries
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  submitIndexNow(args.length ? args : await urlsFromSitemap()).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
