import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/content/articles');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
const rows = [
  'url,title,category,current_zh_chars,current_faq_count,h2_count,h3_count,primary_keyword,search_intent,duplication_risk,todo_expansion',
];

for (const f of files) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = fmMatch ? fmMatch[1] : '';
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '');
  const getField = (k) => {
    const m = fm.match(new RegExp(`^${k}:\\s*"?([^"\\r\\n]+)"?`, 'm'));
    return m ? m[1].replace(/,/g, '，') : '';
  };
  const slug = f.replace(/\.md$/, '');
  const zh = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const h2 = (body.match(/^##\s+/gm) || []).length;
  const h3 = (body.match(/^###\s+/gm) || []).length;
  const faqMatches = body.match(/^###?\s+.*[?？]/gm) || [];
  const cat = getField('category');
  const pk = getField('primaryKeyword');
  const risk = slug.includes('timeout') || slug.includes('annual') || slug.includes('recommend') ? 'medium-overlap' : 'low';
  rows.push(
    [
      `/articles/${slug}/`,
      getField('h1'),
      cat,
      zh,
      faqMatches.length,
      h2,
      h3,
      pk,
      `${pk}深度解答`,
      risk,
      '扩写至10000+字并补充15-25条FAQ',
    ].join(',')
  );
}

fs.writeFileSync('research/article-content-audit.csv', rows.join('\n'), 'utf8');
console.log(`Generated research/article-content-audit.csv with ${files.length} articles.`);
