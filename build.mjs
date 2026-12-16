/* build.mjs — بيولّد صفحات الموقع الثابتة + sitemap.xml + robots.txt
   شغّله بعد أي تعديل في content.js أو app.js أو النصوص:
     node build.mjs
   كل صفحة بتطلع ملف index.html في مجلدها، وعنوانها ووصفها و canonical و hreflang
   و Open Graph / Twitter جوه الـ head، والمحتوى نفسه مكتوب في الـ HTML (مش بس جافاسكريبت). */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const sandbox = { window: {}, console };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(read('content.js'), sandbox);
vm.runInContext(read('app.js'), sandbox);

const MB = sandbox.window.MB;
if (!MB) throw new Error('app.js did not expose window.MB');

const SITE = MB.SITE;
const routes = MB.routes();
const OG_IMAGE = `${SITE.origin}${SITE.base}media/og-image.jpg`;
const OG_ALT = {
  ar: 'شاشة أول درس مجاني في MedBlocks: مدخل التشريح، المصطلحات والاتجاهات',
  en: 'The first free MedBlocks lesson: Introduction to Anatomy, terminology and planes',
};
const LOCALE = { ar: 'ar_EG', en: 'en_US' };

const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function head(page) {
  const ar = page.alternates.ar;
  const en = page.alternates.en;
  return `<!doctype html>
<html lang="${page.lang}" dir="${page.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${page.canonical}">
<link rel="alternate" hreflang="ar" href="${ar}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${ar}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#f4fafc">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MedBlocks">
<meta property="og:locale" content="${LOCALE[page.lang]}">
<meta property="og:locale:alternate" content="${LOCALE[page.lang === 'ar' ? 'en' : 'ar']}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${page.canonical}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OG_ALT[page.lang])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${OG_IMAGE}">
<meta name="twitter:image:alt" content="${esc(OG_ALT[page.lang])}">
<link rel="stylesheet" href="${SITE.base}styles.css">
<script>(function(){var h=location.hash;if(h.indexOf("#/")!==0)return;var c=h.slice(1).replace(/\/+$/,"");var r=c===""?"":c.slice(1)+"/";var base=${JSON.stringify(SITE.base)};var en=location.pathname.indexOf(base+"en/")===0;location.replace(base+(en?"en/":"")+r);})();</script>
</head>
<body>
<div class="mb-shell" id="app" data-page="${page.page}"${page.block ? ` data-block="${page.block}"` : ''}>${page.body}</div>
<script src="${SITE.base}content.js"></script>
<script src="${SITE.base}app.js"></script>
</body>
</html>
`;
}

let written = 0;
const today = new Date().toISOString().slice(0, 10);

for (const lang of ['ar', 'en']) {
  for (const route of routes) {
    const page = MB.renderPage(lang, route);
    const dir = path.join(root, lang === 'en' ? 'en' : '', route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), head(page), 'utf8');
    written += 1;
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map((route) => {
    const ar = MB.siteUrl(route, 'ar');
    const en = MB.siteUrl(route, 'en');
    return `  <url>
    <loc>${ar}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>
  </url>
  <url>
    <loc>${en}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.origin}${SITE.base}sitemap.xml
`;

fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(root, 'robots.txt'), robots, 'utf8');

console.log(`wrote ${written} pages + sitemap.xml (${routes.length * 2} urls) + robots.txt`);
