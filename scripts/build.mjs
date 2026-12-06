import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, SITE } from '../src/pages/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderNav(currentPath) {
  const navItems = [
    { href: '/products/webrebuilder/', label: 'WebRebuilder' },
    { href: '/website-capture/', label: 'Capture' },
    { href: '/technology-detection/', label: 'Technology' },
    { href: '/language-detection/', label: 'Languages' },
    { href: '/developers/', label: 'Developers' },
    { href: '/docs/', label: 'Docs' },
    { href: '/security/', label: 'Security' }
  ];

  return navItems
    .map((item) => {
      const active = currentPath === item.href ? ' aria-current="page"' : '';
      return `<a href="${item.href}"${active}>${escapeHtml(item.label)}</a>`;
    })
    .join('\n          ');
}

function renderBreadcrumbs(page) {
  if (page.route === '/' || page.route === '/404.html') return '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(page.breadcrumb || page.title)}</span>
        </nav>`;
}

function renderJsonLd(page) {
  const graphs = [];

  if (page.route === '/') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'RebuildWeb',
      url: SITE.url,
      logo: `${SITE.url}/favicon.svg`,
      sameAs: [SITE.githubOrg],
      description: SITE.orgDescription
    });
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RebuildWeb',
      url: SITE.url,
      description: SITE.orgDescription
    });
  } else if (page.route === '/products/webrebuilder/') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'WebRebuilder',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      url: `${SITE.url}/products/webrebuilder/`,
      codeRepository: SITE.mainRepo,
      license: 'https://opensource.org/licenses/MIT',
      publisher: {
        '@type': 'Organization',
        name: 'RebuildWeb',
        url: SITE.url
      },
      description: page.description || page.lead || ''
    });
  } else if (page.route !== '/404.html') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: page.title,
      description: page.description || page.lead || '',
      url: `${SITE.url}${page.route}`,
      publisher: {
        '@type': 'Organization',
        name: 'RebuildWeb',
        url: SITE.url
      }
    });
  }

  if (page.route !== '/' && page.route !== '/404.html') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE.url}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.breadcrumb || page.title,
          item: `${SITE.url}${page.route}`
        }
      ]
    });
  }

  return graphs
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n  ');
}

function renderPage(page) {
  const canonicalUrl = `${SITE.url}${page.route === '/404.html' ? '/404.html' : page.route}`;
  const fullTitle = page.route === '/' ? page.title : `${page.title} — RebuildWeb`;
  const metaDesc = page.description || page.lead || '';
  const robotsMeta = page.noindex
    ? '<meta name="robots" content="noindex, follow">'
    : '<meta name="robots" content="index, follow">';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}">
  ${robotsMeta}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta property="og:site_name" content="RebuildWeb">
  <meta property="og:type" content="${page.route === '/' ? 'website' : 'article'}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(metaDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${SITE.url}/assets/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(metaDesc)}">
  <meta name="twitter:image" content="${SITE.url}/assets/og-image.png">
  <link rel="stylesheet" href="/styles/main.css">
  ${renderJsonLd(page)}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img class="brand-mark" src="/favicon.svg" alt="RebuildWeb logo" width="32" height="32">
        <span>RebuildWeb</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>
      <nav id="primary-nav" class="main-nav" aria-label="Primary navigation">
          ${renderNav(page.route)}
          <a class="nav-cta" href="${SITE.githubOrg}" rel="noopener noreferrer">GitHub</a>
      </nav>
    </div>
  </header>
  <main id="main-content">
    ${page.isHome ? page.body : `<section class="page-hero"><div class="container">${renderBreadcrumbs(page)}<h1>${escapeHtml(page.heading || page.title)}</h1><p>${escapeHtml(page.lead || page.description)}</p></div></section>${page.body}`}
  </main>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h3>RebuildWeb</h3>
          <p>Discover. Analyze. Rebuild. Open-source developer infrastructure for website capture, evidence-based technology detection, multilingual analysis, and native project reconstruction.</p>
        </div>
        <div class="footer-col">
          <h3>Platform</h3>
          <ul>
            <li><a href="/products/webrebuilder/">WebRebuilder</a></li>
            <li><a href="/website-capture/">Website Capture</a></li>
            <li><a href="/technology-detection/">Technology Detection</a></li>
            <li><a href="/language-detection/">Language Detection</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Developers</h3>
          <ul>
            <li><a href="/developers/">API &amp; SDK</a></li>
            <li><a href="/docs/">Documentation</a></li>
            <li><a href="/security/">Security</a></li>
            <li><a href="/contributing/">Contributing</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Organization</h3>
          <ul>
            <li><a href="/about/">About RebuildWeb</a></li>
            <li><a href="${SITE.githubOrg}" rel="noopener noreferrer">GitHub Organization</a></li>
            <li><a href="${SITE.mainRepo}" rel="noopener noreferrer">WebRebuilder Repository</a></li>
            <li><a href="${SITE.websiteRepo}" rel="noopener noreferrer">Website Repository</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 RebuildWeb. Released under the MIT License.</span>
        <span><a href="/privacy/">Privacy</a> &middot; <a href="/terms/">Terms</a> &middot; <a href="/acceptable-use/">Acceptable Use</a> &middot; <a href="/sitemap.xml">Sitemap</a> &middot; <a href="/robots.txt">robots.txt</a></span>
      </div>
    </div>
  </footer>
  <script>
    (function () {
      var btn = document.querySelector('.nav-toggle');
      var nav = document.getElementById('primary-nav');
      if (btn && nav) {
        btn.addEventListener('click', function () {
          var expanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!expanded));
          nav.classList.toggle('open');
        });
      }
    })();
  </script>
</body>
</html>
`;
}

function build() {
  fs.rmSync(distDir, { recursive: true, force: true });
  ensureDir(distDir);
  ensureDir(path.join(distDir, 'styles'));
  ensureDir(path.join(distDir, 'assets'));

  fs.copyFileSync(
    path.join(rootDir, 'src', 'styles', 'main.css'),
    path.join(distDir, 'styles', 'main.css')
  );
  fs.copyFileSync(
    path.join(rootDir, 'src', 'assets', 'favicon.svg'),
    path.join(distDir, 'favicon.svg')
  );
  fs.copyFileSync(
    path.join(rootDir, 'src', 'assets', 'og-image.svg'),
    path.join(distDir, 'assets', 'og-image.svg')
  );
  fs.copyFileSync(
    path.join(rootDir, 'src', 'assets', 'og-image.png'),
    path.join(distDir, 'assets', 'og-image.png')
  );

  const sitemapEntries = [];
  const today = new Date().toISOString().slice(0, 10);

  for (const page of pages) {
    const html = renderPage(page);
    let outPath;
    if (page.route === '/') {
      outPath = path.join(distDir, 'index.html');
    } else if (page.route === '/404.html') {
      outPath = path.join(distDir, '404.html');
    } else {
      const cleanRoute = page.route.replace(/^\/|\/$/g, '');
      outPath = path.join(distDir, cleanRoute, 'index.html');
    }
    ensureDir(path.dirname(outPath));
    fs.writeFileSync(outPath, html, 'utf8');

    if (!page.noindex) {
      sitemapEntries.push(
        `  <url>\n    <loc>${SITE.url}${page.route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
      );
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Built ${pages.length} pages to ${distDir}`);
}

build();
