import fs from 'node:fs';
import path from 'node:path';

const HOST = 'airportclash.blog';
const KEY = '7bdd5465eeff4f38b2b5d032a22942f2';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function loadUrls() {
  const localSitemap = path.resolve('dist/sitemap.xml');
  let xml;
  if (fs.existsSync(localSitemap)) {
    xml = fs.readFileSync(localSitemap, 'utf8');
  } else {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) throw new Error(`Failed to fetch sitemap.xml: HTTP ${res.status}`);
    xml = await res.text();
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return [...new Set(urls)];
}

async function main() {
  const urlList = await loadUrls();
  if (urlList.length === 0) {
    throw new Error('No URLs found in sitemap.xml');
  }

  // Verify key file is accessible online before submitting
  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
  console.log(`Key check (${KEY_LOCATION}): HTTP ${keyRes.status}, matches=${keyBody === KEY}`);
  if (!keyRes.ok || keyBody !== KEY) {
    throw new Error('Key verification file is not live or does not match yet. Wait for deployment and re-run.');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URL(s) to ${ENDPOINT}...`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(`Response body: ${text}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
