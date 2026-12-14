import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run build first.');
  process.exit(1);
}

const walkHtml = (dir) => {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
};

const htmlFiles = walkHtml(distDir);
let errors = 0;
let checkedLinks = 0;
let checkedImages = 0;
let externalSponsoredLinks = 0;

const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');

  // Title & duplicate check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    console.error(`[SEO] Missing <title> in ${rel}`);
    errors++;
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`[SEO] Duplicate <title> "${t}" in ${rel} and ${titles.get(t)}`);
      errors++;
    }
    titles.set(t, rel);
  }

  // Meta description & duplicate check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch) {
    console.error(`[SEO] Missing meta description in ${rel}`);
    errors++;
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) {
      console.error(`[SEO] Duplicate meta description in ${rel} and ${descriptions.get(d)}`);
      errors++;
    }
    descriptions.set(d, rel);
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/airportclash\.blog/i.test(html)) {
    console.error(`[SEO] Missing canonical in ${rel}`);
    errors++;
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    console.error(`[SEO] Expected 1 <h1> in ${rel}, found ${h1Matches.length}`);
    errors++;
  }

  // JSON-LD validity
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch {
      console.error(`[JSON-LD] Invalid JSON-LD in ${rel}`);
      errors++;
    }
  }

  // Image alt check
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgMatches) {
    checkedImages++;
    if (!/\balt="[^"]*"/i.test(m[1])) {
      console.error(`[IMG] Missing alt attribute in ${rel}: ${m[0]}`);
      errors++;
    }
  }

  // Internal link check
  const hrefMatches = [...html.matchAll(/\bhref="(\/[^"#?]*)(?:#[^"]*)?(?:\?[^"]*)?"/gi)];
  for (const m of hrefMatches) {
    const hrefPath = m[1];
    if (hrefPath.startsWith('/pagefind/')) continue;
    checkedLinks++;
    const clean = hrefPath.replace(/^\/+/, '');
    const candidates = [
      path.join(distDir, clean),
      path.join(distDir, clean, 'index.html'),
      path.join(distDir, `${clean}.html`),
    ];
    if (!candidates.some((p) => fs.existsSync(p))) {
      console.error(`[LINK] Broken internal link "${hrefPath}" in ${rel}`);
      errors++;
    }
  }

  // Count sponsored external affiliate links
  const extMatches = html.match(/rel="nofollow sponsored noopener noreferrer"/gi) || [];
  externalSponsoredLinks += extMatches.length;
}

// Required technical SEO files
const requiredFiles = [
  'robots.txt',
  'sitemap.xml',
  'sitemap-index.xml',
  'rss.xml',
  'pagefind/pagefind-ui.js',
  'logo.svg',
  'logo.png',
  'favicon.svg',
  'apple-touch-icon.png',
  'og-default.png',
  'airport-recommendation/index.html',
];
for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, rf))) {
    console.error(`[FILE] Missing required output file: ${rf}`);
    errors++;
  }
}

// Content Chinese character count & similarity check
const articlesDir = path.resolve('src/content/articles');
const articleFiles = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.md'));
const shinglesList = [];
let below10k = 0;

for (const f of articleFiles) {
  const raw = fs.readFileSync(path.join(articlesDir, f), 'utf8').replace(/^---[\s\S]*?---/, '');
  const zhOnly = (raw.match(/[\u4e00-\u9fff]/g) || []).join('');
  if (zhOnly.length < 10000) below10k++;
  const set = new Set();
  for (let i = 0; i <= zhOnly.length - 6; i++) {
    set.add(zhOnly.slice(i, i + 6));
  }
  shinglesList.push({ file: f, count: zhOnly.length, set });
}

let highSimilarityPairs = 0;
for (let i = 0; i < shinglesList.length; i++) {
  for (let j = i + 1; j < shinglesList.length; j++) {
    const a = shinglesList[i];
    const b = shinglesList[j];
    let inter = 0;
    for (const s of a.set) if (b.set.has(s)) inter++;
    const union = a.set.size + b.set.size - inter;
    const jaccard = union > 0 ? inter / union : 0;
    if (jaccard > 0.25) {
      console.warn(`[SIMILARITY] High overlap (${(jaccard * 100).toFixed(1)}%) between ${a.file} and ${b.file}`);
      highSimilarityPairs++;
    }
  }
}

console.log(`Audit Summary: ${htmlFiles.length} HTML pages, ${checkedLinks} internal links, ${externalSponsoredLinks} sponsored links, ${checkedImages} images checked.`);
console.log(`SEO Uniqueness: ${titles.size} unique titles, ${descriptions.size} unique descriptions.`);
console.log(`Content Audit: ${articleFiles.length} markdown articles (${below10k} below 10,000 zh chars), ${highSimilarityPairs} high-similarity pairs (>25%).`);

if (errors > 0) {
  console.error(`Audit FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('Audit PASSED with 0 errors.');
