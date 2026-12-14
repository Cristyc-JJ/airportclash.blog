import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="bg-grad" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F4F7FB"/>
      <stop offset="50%" stop-color="#EAF2FC"/>
      <stop offset="100%" stop-color="#F0F9FF"/>
    </linearGradient>
    <radialGradient id="glow-cyan" cx="20%" cy="20%" r="50%">
      <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#06B6D4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow-violet" cx="85%" cy="75%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="50%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg-grad)"/>
  <rect width="1200" height="630" fill="url(#glow-cyan)"/>
  <rect width="1200" height="630" fill="url(#glow-violet)"/>
  <!-- Tech Grid -->
  <g stroke="#0284C7" stroke-opacity="0.06" stroke-width="1">
    <path d="M0 120H1200M0 240H1200M0 360H1200M0 480H1200"/>
    <path d="M200 0V630M400 0V630M600 0V630M800 0V630M1000 0V630"/>
  </g>
  <!-- Orbital Rings on Right -->
  <g transform="translate(880, 315)">
    <circle r="210" stroke="url(#orbit-stroke)" stroke-width="2" stroke-dasharray="8 8" opacity="0.4"/>
    <circle r="145" stroke="#0EA5E9" stroke-width="2.5" opacity="0.55"/>
    <circle r="68" fill="#FFFFFF" fill-opacity="0.9" stroke="#FF5A36" stroke-width="4"/>
    <text x="0" y="6" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="800" fill="#0F172A">边缘节点</text>
    <circle cx="145" cy="0" r="14" fill="#0284C7" stroke="#FFF" stroke-width="3"/>
    <circle cx="-102" cy="-102" r="14" fill="#7C3AED" stroke="#FFF" stroke-width="3"/>
    <circle cx="-102" cy="102" r="14" fill="#10B981" stroke="#FFF" stroke-width="3"/>
    <circle cx="0" cy="-210" r="12" fill="#06B6D4" stroke="#FFF" stroke-width="3"/>
    <circle cx="180" cy="110" r="12" fill="#FF5A36" stroke="#FFF" stroke-width="3"/>
  </g>
  <!-- Left Brand & Headline -->
  <g transform="translate(84, 130)">
    <rect x="0" y="0" width="230" height="40" rx="20" fill="#0284C7" fill-opacity="0.1" stroke="#0284C7" stroke-opacity="0.3"/>
    <text x="20" y="26" font-family="sans-serif" font-size="16" font-weight="700" fill="#0369A1">AIRPORTCLASH.BLOG</text>
    <text x="0" y="125" font-family="sans-serif" font-size="56" font-weight="900" fill="#0F172A">机场clash</text>
    <text x="0" y="195" font-family="sans-serif" font-size="34" font-weight="800" fill="#1E293B">2026-2027 机场推荐与评测中心</text>
    <text x="0" y="255" font-family="sans-serif" font-size="22" font-weight="500" fill="#475569">高速 · 稳定 · 性价比机场指南 &amp; Clash Verge Rev 教程</text>
    <rect x="0" y="305" width="250" height="52" rx="26" fill="#FF5A36"/>
    <text x="125" y="338" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">12 家品牌档案 · 30+ 深度教程</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'og-default.svg'), ogSvg, 'utf8');

try {
  const sharp = (await import('sharp')).default;
  await sharp(path.join(publicDir, 'logo.svg')).resize(520, 112).png().toFile(path.join(publicDir, 'logo.png'));
  await sharp(path.join(publicDir, 'logo-icon.svg')).resize(256, 256).png().toFile(path.join(publicDir, 'logo-icon.png'));
  await sharp(path.join(publicDir, 'favicon.svg')).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(path.join(publicDir, 'favicon.svg')).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
  await sharp(path.join(publicDir, 'og-default.svg')).resize(1200, 630).png().toFile(path.join(publicDir, 'og-default.png'));
  console.log('Generated PNG brand assets via sharp.');
} catch (err) {
  console.warn('Sharp conversion skipped or failed:', err.message);
}
