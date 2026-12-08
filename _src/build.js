#!/usr/bin/env node
/*
 * Gymshan static site builder — no dependencies, just Node.js.
 *
 *   node _src/build.js
 *
 * Reads page content from _src/pages.js and blog posts from _src/posts/*.md,
 * then writes clean-URL HTML pages (e.g. /calisthenics/index.html),
 * sitemap.xml, robots.txt and 404.html into the site root.
 * The _src folder is ignored by GitHub Pages, so it is never published.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = require('./site.config.js');
const { pages, IMG } = require('./pages.js');

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => SITE.url + p;
const write = (rel, content) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};
const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------- tiny markdown -> HTML (headings, lists, quotes, bold, italic, links) ----------
function inline(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, href) => {
      const ext = /^https?:/.test(href) && !href.startsWith(SITE.url);
      return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${txt}</a>`;
    });
}
function markdown(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  let html = '', para = [], list = null, table = null;
  const flushTable = () => { if (table) { html += `<div class="table-wrap"><table><thead><tr>${table.head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>\n`; table = null; } };
  const flushPara = () => { if (para.length) { html += `<p>${inline(para.join(' '))}</p>\n`; para = []; } };
  const flushList = () => { if (list) { html += `<${list.type}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.type}>\n`; list = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    let m;
    if (!line.trim()) { flushPara(); flushList(); flushTable(); continue; }
    if (/^\|.*\|$/.test(line.trim())) {
      flushPara(); flushList();
      const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      if (!table) { table = { head: cells(line), rows: [] }; continue; }
      if (/^\|?\s*:?-{2,}/.test(line.trim())) continue;
      table.rows.push(cells(line)); continue;
    }
    flushTable();
    if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { flushPara(); flushList(); const n = m[1].length; html += `<h${n}>${inline(m[2])}</h${n}>\n`; continue; }
    if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); html += `<blockquote><p>${inline(m[1])}</p></blockquote>\n`; continue; }
    if ((m = line.match(/^[-*]\s+(.*)$/))) { flushPara(); if (!list || list.type !== 'ul') { flushList(); list = { type: 'ul', items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^\d+\.\s+(.*)$/))) { flushPara(); if (!list || list.type !== 'ol') { flushList(); list = { type: 'ol', items: [] }; } list.items.push(m[1]); continue; }
    if (list && /^\s{2,}/.test(raw)) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
    flushList(); para.push(line.trim());
  }
  flushPara(); flushList(); flushTable();
  return html;
}
function readPosts() {
  const dir = path.join(__dirname, 'posts');
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
    const src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '');
    const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error('Missing front matter in ' + f);
    const meta = {};
    m[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^"(.*)"$/, '$1'); });
    meta.slug = meta.slug || f.replace(/\.md$/, '');
    meta.body = markdown(m[2]);
    meta.words = m[2].split(/\s+/).length;
    meta.path = `/blog/${meta.slug}/`;
    return meta;
  }).filter(p => p.draft !== 'true').sort((a, b) => (a.date < b.date ? 1 : -1));
}


const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3h-3.1v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.4a5.9 5.9 0 1 0 5 5.8V9.1a7.6 7.6 0 0 0 4.4 1.4V7.4c-2.4 0-4.4-2-4.4-4.4z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
};
const socialLinks = (cls = '') => SITE.social.length ? `<ul class="social-links ${cls}">${SITE.social.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener me" aria-label="Gymshan on ${esc(s.name)}" title="${esc(s.name)}">${ICONS[s.icon] || esc(s.name)}</a></li>`).join('')}</ul>` : '';

// ---------- shared layout ----------
const NAV = [
  ['/gymnastics/', 'Gymnastics'],
  ['/adult-gymnastics/', 'Adult Gymnastics'],
  ['/calisthenics/', 'Calisthenics'],
  ['/hybrid-training/', 'Hybrid Training'],
  ['/blog/', 'Blog'],
];

function orgSchema() {
  const org = {
    '@type': SITE.address.streetAddress ? 'SportsActivityLocation' : 'SportsOrganization',
    '@id': SITE.url + '/#organization',
    name: SITE.name,
    url: SITE.url + '/',
    logo: abs('/assets/icon-512.png'),
    image: abs('/assets/og-image.jpg'),
    description: SITE.description,
    telephone: SITE.phone,
    areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    sport: ['Gymnastics', 'Calisthenics', 'Hybrid training'],
  };
  if (SITE.address.streetAddress) {
    org.address = { '@type': 'PostalAddress', addressCountry: 'LK', ...SITE.address };
    if (SITE.geo) org.geo = { '@type': 'GeoCoordinates', ...SITE.geo };
  }
  if (SITE.social.length) org.sameAs = SITE.social.map(s => s.url);
  return org;
}

function head(p) {
  const url = abs(p.path);
  const img = p.ogImage || abs('/assets/og-image.jpg');
  const graph = [orgSchema(), { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url + '/', name: SITE.name, publisher: { '@id': SITE.url + '/#organization' }, inLanguage: 'en-LK' }];
  if (p.crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['/', 'Home'], ...p.crumbs].map(([u, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(u) })) });
  if (p.schema) graph.push(...[].concat(p.schema));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  <meta name="theme-color" content="#07111f">
  <meta name="geo.region" content="LK">
  <meta property="og:type" content="${p.ogType || 'website'}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:locale" content="en_LK">
  <meta property="og:title" content="${esc(p.ogTitle || p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${img}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.ogTitle || p.title)}">
  <meta name="twitter:description" content="${esc(p.description)}">
  <meta name="twitter:image" content="${img}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  ${p.preload ? `<link rel="preload" as="image" href="${p.preload}" fetchpriority="high">` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://images.pexels.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css?v=${SITE.version}">
  ${SITE.ga4Id ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga4Id}');</script>` : ''}
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>`;
}

function header(current) {
  return `<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="announcement"><span class="status-dot"></span> TRAIN. TEST. PROGRESS. <span class="announcement-divider">/</span> SRI LANKA</div>
  <header class="site-header">
    <a class="brand" href="/" aria-label="Gymshan home">
      <picture><source srcset="/assets/logo.webp" type="image/webp"><img src="/assets/logo.png" alt="Gymshan" class="brand-logo" width="520" height="123"></picture>
    </a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([u, n]) => `<a href="${u}"${current === u ? ' aria-current="page"' : ''}>${n}</a>`).join('\n      ')}
      <a class="nav-cta" href="/contact/">Start training <span>↗</span></a>
    </nav>
  </header>
  <main id="main">`;
}

function footer() {
  return `  </main>
  <footer class="footer">
    <div class="footer-main"><a class="brand footer-brand" href="/" aria-label="Gymshan home"><picture><source srcset="/assets/logo-footer.webp" type="image/webp"><img src="/assets/logo-footer.png" alt="Gymshan" class="brand-logo" width="520" height="123" loading="lazy"></picture></a><p>GEARS AND HIGH PERFORMANCE.</p><a class="footer-contact" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">LET'S TALK ON WHATSAPP <span>↗</span></a>${socialLinks('footer-social')}</div>
    <div class="footer-mid">
      <p>Gymshan is a human performance brand offering gymnastics for kids and adults, calisthenics and hybrid athlete training in Sri Lanka, plus events and performance gear.${SITE.address.addressLocality ? ' Based in ' + esc(SITE.address.addressLocality) + '.' : ''} Call or WhatsApp <a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a>.</p>
      <div class="footer-links">
        <div><span class="footer-col-title">TRAIN</span><a href="/gymnastics/">Kids' Gymnastics</a><a href="/adult-gymnastics/">Adult Gymnastics</a><a href="/calisthenics/">Calisthenics</a><a href="/hybrid-training/">Hybrid Training</a></div>
        <div><span class="footer-col-title">GYMSHAN</span><a href="/about/">Our approach</a><a href="/events/">Events</a><a href="/gear/">Gear</a><a href="/contact/">Contact</a></div>
        <div><span class="footer-col-title">LEARN</span><a href="/blog/">Blog</a><a href="/blog/adult-gymnastics-sri-lanka-beginners-guide/">Adult beginners</a><a href="/blog/calisthenics-for-beginners-sri-lanka/">Calisthenics plan</a><a href="/blog/what-is-hybrid-training/">Hybrid training</a></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© <span id="year">${new Date().getFullYear()}</span> GYMSHAN. ALL RIGHTS RESERVED.</span><a href="/privacy/">PRIVACY</a><span>BUILT AROUND MOVEMENT.</span><a href="#main">BACK TO TOP ↑</a></div>
  </footer>
  <script src="/script.js?v=${SITE.version}" defer></script>
</body>
</html>
`;
}

const OPTIONS = ['Kids’ Gymnastics', 'Adults’ Gymnastics', 'Calisthenics', 'Hybrid Athlete Program', 'Events & competitions', 'Gymshan Gear & Apparel', 'Something else'];
function contactSection(opts = {}) {
  const sel = opts.select || '';
  return `<section class="contact section-pad page-contact" id="contact">
      <div class="contact-top"><p class="eyebrow"><span class="eyebrow-line"></span> YOUR NEXT STEP STARTS HERE</p><h2>${opts.heading || 'READY TO<br><span>GET MOVING?</span>'}</h2><p>${opts.text || 'Tell us what you want to work on. We’ll help you find the right program, class time, event or gear.'}</p><p>Prefer to call? <a href="tel:${SITE.phone.replace(/\s/g, '')}"><strong>${SITE.phone}</strong></a></p>${SITE.social.length ? `<p class="follow-label">FOLLOW GYMSHAN</p>${socialLinks('contact-social')}` : ''}</div>
      <form class="contact-form" id="contact-form">
        <label for="name">YOUR NAME</label><input id="name" name="name" type="text" placeholder="How should we call you?" autocomplete="name" required>
        <label for="interest">I'M INTERESTED IN</label>
        <select id="interest" name="interest" required><option value=""${sel ? '' : ' selected'} disabled>Select an option</option>${OPTIONS.map(o => `<option${o === sel ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>
        <label for="message">ANYTHING ELSE? <span>(OPTIONAL)</span></label><textarea id="message" name="message" rows="3" placeholder="Your goals, age group, questions or preferred time…"></textarea>
        <button class="button button-blue form-button" type="submit">Enquire on WhatsApp <span>↗</span></button>
        <p class="form-note">Your message opens in WhatsApp so our team can respond directly. Nothing is stored on this website.</p>
      </form>
    </section>`;
}

function postCards(list) {
  return `<div class="post-grid">${list.map(p => `
        <article class="post-card">
          <a href="${p.path}" tabindex="-1" aria-hidden="true"><img src="${IMG(p.image, 800)}" alt="${esc(p.imageAlt || p.title)}" width="800" height="500" loading="lazy" decoding="async"></a>
          <div class="post-card-body"><p class="card-tag">${esc(p.category.toUpperCase())}</p><h3><a href="${p.path}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p><a class="text-link" href="${p.path}">Read article <span>↗</span></a></div>
        </article>`).join('')}
      </div>`;
}

function faqHtml(faqs) {
  return `<div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;
}
function faqSchema(faqs) {
  return { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) };
}

// ---------- build ----------
const posts = readPosts();
const ctx = { SITE, posts, contactSection, postCards, faqHtml, faqSchema, esc, IMG, fmtDate };
const sitemap = [];

for (const page of pages) {
  const p = typeof page === 'function' ? page(ctx) : page;
  const html = head(p) + '\n' + header(p.nav || p.path) + '\n' + p.body + '\n' + footer();
  write(p.file || (p.path === '/' ? 'index.html' : p.path.replace(/^\//, '') + 'index.html'), html);
  if (!p.noindex) sitemap.push({ loc: abs(p.path), lastmod: p.lastmod || SITE.updated, priority: p.priority || '0.7' });
}

// blog posts
for (const post of posts) {
  const related = posts.filter(x => x.slug !== post.slug).slice(0, 3);
  const cover = IMG(post.image, 1400);
  const p = {
    path: post.path, nav: '/blog/', title: post.metaTitle || `${post.title} | Gymshan`, ogTitle: post.title, description: post.description, ogType: 'article', ogImage: cover, preload: cover,
    crumbs: [['/blog/', 'Blog'], [post.path, post.title]],
    schema: {
      '@type': 'BlogPosting', headline: post.title, description: post.description, image: cover,
      datePublished: post.date, dateModified: post.updated || post.date, mainEntityOfPage: abs(post.path),
      author: { '@id': SITE.url + '/#organization' }, publisher: { '@id': SITE.url + '/#organization' },
      inLanguage: 'en-LK', wordCount: post.words, keywords: post.keywords,
    },
  };
  const body = `
    <section class="page-hero plain">
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li><a href="/blog/">Blog</a></li><li>${esc(post.category)}</li></ol>
        <h1 class="post-title">${esc(post.title)}</h1>
        <p class="article-meta">${fmtDate(post.date)} · ${Math.max(3, Math.round(post.words / 220))} min read · By the Gymshan coaching team</p>
      </div>
    </section>
    <section class="content-section section-pad">
      <div class="article-wrap">
        <article class="prose">
          <img class="article-cover" src="${cover}" alt="${esc(post.imageAlt || post.title)}" width="1400" height="700" fetchpriority="high">
          ${post.body}
          <p><em>This article is general training information, not medical advice. If you have an injury or health condition, check with a qualified health professional before starting a new program.</em></p>
        </article>
        <aside class="article-aside">
          <div class="aside-box"><p class="card-tag">TRAIN WITH GYMSHAN</p><h3>${esc(post.ctaTitle || 'Ready to start?')}</h3><p>${esc(post.ctaText || 'Tell us your goals and we’ll point you to the right program.')}</p><a class="button button-blue" href="${post.program || '/contact/'}">${esc(post.ctaButton || 'See the program')} <span>↗</span></a></div>
          <p class="aside-title">PROGRAMS</p>
          <ul class="aside-links">${NAV.slice(0, 4).map(([u, n]) => `<li><a href="${u}">${n} in Sri Lanka</a></li>`).join('')}</ul>
        </aside>
      </div>
    </section>
    <section class="content-section alt section-pad">
      <p class="eyebrow"><span class="eyebrow-line"></span> KEEP READING</p>
      <h2 class="title">MORE FROM THE <span>BLOG</span></h2>
      ${postCards(related)}
    </section>
    ${contactSection({ select: post.select || '' })}`;
  write(post.path.replace(/^\//, '') + 'index.html', head(p) + '\n' + header('/blog/') + body + '\n' + footer());
  sitemap.push({ loc: abs(post.path), lastmod: post.updated || post.date, priority: '0.6' });
}

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url><loc>${s.loc}</loc><lastmod>${s.lastmod}</lastmod><priority>${s.priority}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({ name: 'Gymshan', short_name: 'Gymshan', start_url: '/', display: 'browser', background_color: '#07111f', theme_color: '#07111f', icons: [{ src: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));

console.log(`Built ${pages.length} pages + ${posts.length} blog posts. Sitemap has ${sitemap.length} URLs.`);
