import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function resolveInternalPath(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return path.join(distDir, 'index.html');
  const trimmed = clean.replace(/^\//, '');
  const direct = path.join(distDir, trimmed);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const indexTarget = path.join(distDir, trimmed, 'index.html');
  if (fs.existsSync(indexTarget)) return indexTarget;
  return null;
}

function validate() {
  const errors = [];
  const htmlFiles = walkHtml(distDir);
  const seenTitles = new Set();
  const seenDescriptions = new Set();

  if (htmlFiles.length === 0) {
    errors.push('No HTML files found in dist/');
  }

  for (const file of htmlFiles) {
    const rel = path.relative(distDir, file);
    const html = fs.readFileSync(file, 'utf8');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    if (!titleMatch) {
      errors.push(`${rel}: missing <title>`);
    } else if (seenTitles.has(titleMatch[1])) {
      errors.push(`${rel}: duplicate <title> "${titleMatch[1]}"`);
    } else {
      seenTitles.add(titleMatch[1]);
    }

    const descMatch = html.match(/<meta name="description" content="([^"]+)">/);
    if (!descMatch) {
      errors.push(`${rel}: missing meta description`);
    } else if (seenDescriptions.has(descMatch[1])) {
      errors.push(`${rel}: duplicate meta description`);
    } else {
      seenDescriptions.add(descMatch[1]);
    }

    if (!html.includes('<link rel="canonical" href="https://rebuildweb.github.io/')) {
      errors.push(`${rel}: missing or invalid canonical URL`);
    }

    const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    for (const match of jsonLdMatches) {
      try {
        JSON.parse(match[1]);
      } catch (err) {
        errors.push(`${rel}: invalid JSON-LD (${err.message})`);
      }
    }

    const hrefMatches = [...html.matchAll(/href="([^"]+)"/g)];
    for (const match of hrefMatches) {
      const href = match[1];
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('#')
      ) {
        continue;
      }
      const target = resolveInternalPath(href);
      if (!target) {
        errors.push(`${rel}: broken internal link "${href}"`);
      }
    }
  }

  for (const requiredFile of ['sitemap.xml', 'robots.txt', '404.html', 'favicon.svg', 'assets/og-image.png', 'styles/main.css']) {
    if (!fs.existsSync(path.join(distDir, requiredFile))) {
      errors.push(`Missing required file: ${requiredFile}`);
    }
  }

  if (errors.length > 0) {
    console.error('Validation failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log(`Validated ${htmlFiles.length} HTML files, SEO metadata, JSON-LD, sitemap, robots.txt, and internal links.`);
}

validate();
