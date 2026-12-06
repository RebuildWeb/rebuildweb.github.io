# RebuildWeb Organization Website

Official organization website for [RebuildWeb](https://github.com/RebuildWeb), published at [https://rebuildweb.github.io/](https://rebuildweb.github.io/).

## Overview

This repository builds the static, SEO-first organization portal for RebuildWeb and its flagship open-source platform, [WebRebuilder](https://github.com/RebuildWeb/webrebuilder).

### Included Routes

- `/` — Organization overview and technology ecosystem
- `/products/webrebuilder/` — WebRebuilder product capabilities and boundaries
- `/website-capture/` — Hybrid capture pipeline and workspace structure
- `/technology-detection/` — Evidence-based detection and confidence model
- `/language-detection/` — Multilingual and RTL localization analysis
- `/developers/` — REST API reference and usage examples
- `/docs/` — Structured documentation portal
- `/security/` — OWASP SSRF prevention and archive safety
- `/contributing/` — Contribution and testing guidelines
- `/about/` — RebuildWeb mission and engineering principles
- `/404.html` — Custom not-found page

## Local Development

```bash
npm run build
npm run validate
npm run preview
```

## Search Engine Verification

The build script automatically generates `dist/sitemap.xml` and `dist/robots.txt` with canonical URLs pointing to `https://rebuildweb.github.io/`.

To submit the site to Google Search Console:

1. Verify domain ownership via DNS or HTML meta/file verification.
2. Submit `https://rebuildweb.github.io/sitemap.xml` in Google Search Console under **Sitemaps**.
3. Monitor indexing and Core Web Vitals via Search Console reports.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds, validates SEO metadata and internal links, and deploys `dist/` to GitHub Pages.

## License

MIT — see [LICENSE](./LICENSE).
