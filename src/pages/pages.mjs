export const SITE = {
  name: 'RebuildWeb',
  url: 'https://rebuildweb.github.io',
  githubOrg: 'https://github.com/RebuildWeb',
  mainRepo: 'https://github.com/RebuildWeb/webrebuilder',
  websiteRepo: 'https://github.com/RebuildWeb/rebuildweb.github.io',
  orgDescription:
    'RebuildWeb develops open-source tools and developer infrastructure for website intelligence, technology detection, website capture and native project reconstruction.'
};

export const pages = [
  {
    route: '/',
    isHome: true,
    title: 'RebuildWeb — Understand the Web. Rebuild with Confidence.',
    description:
      "Explore RebuildWeb's open-source tools for website capture, evidence-based technology detection, multilingual analysis, API synthesis, and native project reconstruction.",
    body: `
    <section class="hero">
      <svg class="hero-hex-bg" viewBox="0 0 400 340" fill="none" aria-hidden="true">
        <defs>
          <pattern id="hex-grid" width="56" height="48" patternUnits="userSpaceOnUse">
            <polygon points="28,2 54,16 54,44 28,58 2,44 2,16" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
          </pattern>
          <radialGradient id="hex-fade" cx="25%" cy="25%" r="65%">
            <stop offset="0%" stop-color="white" stop-opacity="1"/>
            <stop offset="100%" stop-color="white" stop-opacity="0"/>
          </radialGradient>
          <mask id="hex-mask">
            <rect width="400" height="340" fill="url(#hex-fade)"/>
          </mask>
        </defs>
        <rect width="400" height="340" fill="url(#hex-grid)" mask="url(#hex-mask)"/>
      </svg>
      <div class="container hero-grid">
        <div>
          <h1>Understand the Web.<br>Rebuild with Confidence.</h1>
          <p class="hero-lead">
            Open-source developer infrastructure for website capture, evidence-based technology detection,
            multilingual analysis, and native-stack project reconstruction.
          </p>
          <div class="factual-row">Open source &middot; MIT licensed &middot; TypeScript</div>
          <div class="button-row">
            <a class="btn-glow-pill" href="/products/webrebuilder/">Explore WebRebuilder</a>
            <a class="btn-text-arrow" href="/docs/">Read the docs <span aria-hidden="true">&gt;</span></a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="orbit-stage">
            <div class="orbit-ring"><span class="orbit-dot"></span></div>
            <span class="orbit-label orbit-label-1">CAPTURE</span>
            <span class="orbit-label orbit-label-2">DETECT</span>
            <span class="orbit-label orbit-label-3">REBUILD</span>
            <svg width="210" height="210" viewBox="0 0 210 210" fill="none">
              <defs>
                <linearGradient id="facet-a" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.85"/>
                  <stop offset="100%" stop-color="#0B0E16" stop-opacity="0.95"/>
                </linearGradient>
                <linearGradient id="facet-b" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.75"/>
                  <stop offset="100%" stop-color="#111827" stop-opacity="0.95"/>
                </linearGradient>
              </defs>
              <polygon points="105,16 184,60 105,105" fill="url(#facet-a)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
              <polygon points="105,16 26,60 105,105" fill="#0F172A" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
              <polygon points="184,60 184,150 105,105" fill="#0B1120" stroke="rgba(59,130,246,0.4)" stroke-width="1"/>
              <polygon points="26,60 26,150 105,105" fill="url(#facet-b)" stroke="rgba(34,211,238,0.45)" stroke-width="1"/>
              <polygon points="105,194 184,150 105,105" fill="url(#facet-b)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
              <polygon points="105,194 26,150 105,105" fill="#080B12" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
              <circle cx="105" cy="105" r="5" fill="#22D3EE"/>
              <circle cx="105" cy="16" r="3" fill="#F4F4F6"/>
              <circle cx="184" cy="60" r="3" fill="#3B82F6"/>
              <circle cx="26" cy="150" r="3" fill="#22D3EE"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>What WebRebuilder does</h2>
          <p>WebRebuilder separates original captured resources from reconstructed source code and reports every detection with observable evidence.</p>
        </div>
        <div class="grid-3">
          <article class="card">
            <span class="badge badge-available">Available</span>
            <h3>Website Capture</h3>
            <p>Static HTML/CSS/JS crawling with SHA-256 asset deduplication, SSRF protection, and structured manifest generation.</p>
            <a class="card-link" href="/website-capture/">Learn about Capture &rarr;</a>
          </article>
          <article class="card">
            <span class="badge badge-experimental">Experimental</span>
            <h3>Technology Detection</h3>
            <p>Local rule-based fingerprinting across HTTP headers, DOM markers, script bundles, and CSS patterns with observable evidence.</p>
            <a class="card-link" href="/technology-detection/">Explore Detectors &rarr;</a>
          </article>
          <article class="card">
            <span class="badge badge-experimental">Experimental</span>
            <h3>Language Detection</h3>
            <p>Page-level language identification, hreflang discovery, RTL metadata preservation, and locale route mapping.</p>
            <a class="card-link" href="/language-detection/">Inspect Language Engine &rarr;</a>
          </article>
          <article class="card">
            <span class="badge badge-experimental">Experimental</span>
            <h3>API &amp; Backend Synthesis</h3>
            <p>Analyze observed network and form endpoints, redact secrets, generate OpenAPI 3.0.3 specs, and scaffold local mock routes.</p>
            <a class="card-link" href="/developers/">View API Architecture &rarr;</a>
          </article>
          <article class="card">
            <span class="badge badge-experimental">Experimental</span>
            <h3>Native Stack Reconstruction</h3>
            <p>Generate starter project scaffolds that match the detected stack (Vanilla, React + Vite, Next.js, Vue, Nuxt, WordPress theme skeleton).</p>
            <a class="card-link" href="/products/webrebuilder/">See Reconstruction &rarr;</a>
          </article>
          <article class="card">
            <span class="badge badge-available">Available</span>
            <h3>Security &amp; Quality Checks</h3>
            <p>OWASP SSRF guards, Zip Slip prevention, secret redaction, and transparent missing-resource reporting.</p>
            <a class="card-link" href="/security/">Review Security Model &rarr;</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Built for Engineering Transparency</h2>
          <p>A website URL only exposes public client-side and HTTP responses. WebRebuilder never claims to download hidden server-side source code or private databases.</p>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3>Strict Source Separation</h3>
            <p>Every capture workspace separates <code>original/</code> (immutable captured files), <code>offline/</code> (rewritten static archive), and <code>reconstructed/</code> (generated native-stack project).</p>
          </div>
          <div class="card">
            <h3>Honest Uncertainty Reporting</h3>
            <p>When server-side languages, databases, or private APIs lack observable evidence, WebRebuilder reports them as <code>UNKNOWN</code> or <code>UNAVAILABLE</code> rather than guessing.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Open Source &amp; Community</h2>
          <p>RebuildWeb projects are released under permissive open-source licenses with clear third-party notices and no mandatory paid API lock-in.</p>
        </div>
        <div class="button-row">
          <a class="btn btn-primary" href="/contributing/">Contribute to RebuildWeb</a>
          <a class="btn btn-secondary" href="${SITE.githubOrg}" rel="noopener noreferrer">Browse Repositories</a>
        </div>
      </div>
    </section>
    `
  },
  {
    route: '/products/webrebuilder/',
    breadcrumb: 'WebRebuilder',
    title: 'WebRebuilder — Website Capture & Native Project Reconstruction',
    heading: 'WebRebuilder',
    lead: 'An API-first platform that captures accessible website resources, detects technologies and languages with verifiable evidence, synthesizes missing API contracts, and reconstructs projects in their native stack.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>What WebRebuilder Does</h2>
        <p>Given an authorized HTTP or HTTPS URL, WebRebuilder runs a deterministic multi-stage pipeline before any reconstruction step begins:</p>
        <ol>
          <li><strong>Capture:</strong> Discovers pages via sitemaps, robots rules, and internal links while downloading HTML, CSS, JavaScript, fonts, images, and metadata with SHA-256 deduplication.</li>
          <li><strong>Detect:</strong> Evaluates HTTP headers, DOM structure, bundle signatures, and runtime signals to identify frameworks, languages, CSS systems, and build tools.</li>
          <li><strong>Analyze APIs:</strong> Extracts observed REST/GraphQL endpoints, redacts tokens and cookies, and generates OpenAPI 3.x specifications and local mock handlers for missing endpoints.</li>
          <li><strong>Reconstruct:</strong> Selects a matching <code>ProjectGeneratorAdapter</code> for the detected stack and builds an editable project in <code>reconstructed/</code> without modifying <code>original/</code>.</li>
          <li><strong>Validate &amp; Export:</strong> Runs structural, link, and quality checks, then packages the workspace as a streaming ZIP archive.</li>
        </ol>

        <h2>Feature Availability</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Capability</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Static Crawler &amp; Asset Capture</td>
                <td><span class="badge badge-available">Available</span></td>
                <td>Cheerio-based HTML/CSS/JS/asset capture, sitemap discovery, SHA-256 manifest, ZIP export.</td>
              </tr>
              <tr>
                <td>Evidence-Based Technology Detection</td>
                <td><span class="badge badge-experimental">Experimental</span></td>
                <td>Local rule-based fingerprint engine authored for RebuildWeb; covers frontend, meta-frameworks, CSS, build tools, CMS, and hosting signals.</td>
              </tr>
              <tr>
                <td>Multilingual Language Detection</td>
                <td><span class="badge badge-experimental">Experimental</span></td>
                <td>Per-page analysis combining HTML attributes, hreflang, routes, and script/stopword heuristics.</td>
              </tr>
              <tr>
                <td>API Map &amp; OpenAPI Synthesis</td>
                <td><span class="badge badge-experimental">Experimental</span></td>
                <td>Form/script/network endpoint extraction, secret redaction, OpenAPI 3.0.3 generation, and local Hono mock routes.</td>
              </tr>
              <tr>
                <td>Native-Stack Reconstruction</td>
                <td><span class="badge badge-experimental">Experimental</span></td>
                <td>Starter scaffolds for Vanilla HTML/CSS/JS, React + Vite, Next.js, Vue + Vite, Nuxt, and WordPress theme skeletons (no server PHP/DB extraction).</td>
              </tr>
              <tr>
                <td>Playwright Browser Engine</td>
                <td><span class="badge badge-experimental">Experimental</span></td>
                <td>Dynamic DOM, SPA route capture, and multi-viewport screenshots when Chromium is installed; visual pixel-diff comparison is planned.</td>
              </tr>
              <tr>
                <td>Cloud SaaS Multi-Tenant Billing</td>
                <td><span class="badge badge-planned">Planned</span></td>
                <td>Organization workspaces, usage quotas, and distributed queue workers.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>What Cannot Be Reconstructed</h2>
        <div class="callout">
          <strong>Important boundary:</strong> A public URL never grants access to private server-side source code, private databases, payment processors, or production authentication secrets. WebRebuilder marks unobservable backend layers as <code>UNKNOWN</code> and generates clearly labeled local alternatives rather than pretending to recover private server code.
        </div>
      </div>
    </section>
    `
  },
  {
    route: '/technology-detection/',
    breadcrumb: 'Technology Detection',
    title: 'Technology Detection Engine',
    heading: 'Evidence-Based Technology Detection',
    lead: 'WebRebuilder uses a local, extensible fingerprint engine that combines multiple independent signals and attaches verifiable evidence to every finding.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Why Single-Signal Detection Fails</h2>
        <p>Checking only for a library name inside HTML markup produces false positives and misses bundled frameworks. WebRebuilder evaluates HTTP response headers, HTML meta tags, DOM attributes, script filenames, bundle signatures, CSS class patterns, and cookie prefixes together.</p>

        <h2>Confidence Classification</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Score Range</th>
                <th>Status</th>
                <th>Interpretation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>90 &ndash; 100</td>
                <td><code>confirmed</code></td>
                <td>Multiple strong, independent signals observed (for example, <code>__NEXT_DATA__</code> plus <code>/_next/static/</code> chunks).</td>
              </tr>
              <tr>
                <td>75 &ndash; 89</td>
                <td><code>probable</code></td>
                <td>Strong framework or library evidence present, though version or secondary markers may be partial.</td>
              </tr>
              <tr>
                <td>50 &ndash; 74</td>
                <td><code>possible</code></td>
                <td>Weak or ambiguous indicators; requires manual verification before strict stack locking.</td>
              </tr>
              <tr>
                <td>0 &ndash; 49</td>
                <td><code>unknown</code></td>
                <td>Insufficient evidence. Backend languages and databases remain <code>UNKNOWN</code> unless directly evidenced.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Supported Technology Categories</h2>
        <ul>
          <li><strong>Frontend Frameworks:</strong> React, Vue, Angular, Svelte, SolidJS, Preact, Alpine.js, Lit, Qwik, Vanilla JS.</li>
          <li><strong>Meta-Frameworks:</strong> Next.js, Nuxt, SvelteKit, Remix, Astro, Gatsby.</li>
          <li><strong>Languages:</strong> JavaScript, TypeScript, JSX, TSX, HTML, CSS, SCSS, Less; server languages (PHP, Python, Ruby, Java, C#, Go, Rust) only when headers or routes provide evidence.</li>
          <li><strong>CSS &amp; UI Systems:</strong> Tailwind CSS, Bootstrap, Bulma, Material UI, Ant Design, Chakra UI, Shadcn/UI patterns, CSS Modules, Styled Components.</li>
          <li><strong>Build Tools &amp; Infrastructure:</strong> Vite, Webpack, Rollup, Parcel, Turbopack, esbuild, Cloudflare, Vercel, Netlify, AWS.</li>
          <li><strong>CMS &amp; Commerce:</strong> WordPress, Shopify, WooCommerce, Drupal, Joomla, Strapi, Sanity, Contentful.</li>
        </ul>
      </div>
    </section>
    `
  },
  {
    route: '/language-detection/',
    breadcrumb: 'Language Detection',
    title: 'Multilingual Website & Language Detection',
    heading: 'Language & Localization Detection',
    lead: 'Analyze multilingual websites page by page and section by section while preserving hreflang alternates, RTL layouts, and translation resources.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Beyond <code>&lt;html lang&gt;</code></h2>
        <p>Many websites declare a single default <code>lang</code> attribute on the root element while serving localized subpaths (<code>/tr/</code>, <code>/de/</code>, <code>/fr/</code>) or mixed-language sections. WebRebuilder combines multiple signals per page:</p>
        <ul>
          <li>HTML <code>lang</code> and <code>xml:lang</code> attributes</li>
          <li><code>&lt;link rel="alternate" hreflang="..."&gt;</code> mappings and sitemap alternates</li>
          <li>URL path prefixes and subdomain locale patterns</li>
          <li>JSON-LD <code>inLanguage</code> metadata and language switcher links</li>
          <li>Script and trigram/stopword text analysis on extracted visible copy</li>
        </ul>

        <h2>Localization Preservation Rules</h2>
        <p>When reconstructing a multilingual site, WebRebuilder preserves every detected locale route, RTL text direction (such as Arabic and Hebrew), translation JSON payloads, and SEO <code>hreflang</code> links. It never collapses a 12-language site into a single language.</p>
      </div>
    </section>
    `
  },
  {
    route: '/website-capture/',
    breadcrumb: 'Website Capture',
    title: 'Website Capture & Asset Pipeline',
    heading: 'Website Capture Engine',
    lead: 'Two-stage static and browser-driven crawling with canonical URL normalization, SHA-256 content hashing, and immutable source archiving.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Hybrid Crawling Architecture</h2>
        <p>Static HTML pages are fetched directly using Cheerio-based parsing for speed and low memory overhead. When JavaScript rendering is enabled and Playwright Chromium is available, dynamic SPAs, lazy-loaded media, and client-side API calls are captured in an isolated browser context.</p>

        <h2>Workspace Directory Layout</h2>
        <pre><code>website-project/
├── original/         # Immutable captured HTML, CSS, JS, fonts, images, media
├── offline/          # Path-rewritten archive viewable without network access
├── reconstructed/    # Native-stack project generated from detected technologies
├── screenshots/      # Responsive captures (desktop, laptop, tablet, mobile)
├── reports/          # technology-report.json, language-report.json, quality-report.json
├── api/              # openapi.yaml, fixtures/, and generated local backend
└── manifest.json     # Per-resource URL, MIME type, SHA-256, status, and origin</code></pre>
      </div>
    </section>
    `
  },
  {
    route: '/developers/',
    breadcrumb: 'Developers',
    title: 'API & Developer Tools',
    heading: 'API-First Developer Platform',
    lead: 'Integrate website capture, technology detection, API synthesis, and project reconstruction into your own workflows via REST endpoints or the CLI.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Core REST Endpoints</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Method &amp; Path</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>POST /v1/captures</code></td><td>Create and start a new capture job with SSRF validation.</td></tr>
              <tr><td><code>GET /v1/captures/:id</code></td><td>Retrieve capture status, progress metrics, and summary.</td></tr>
              <tr><td><code>GET /v1/captures/:id/pages</code></td><td>List discovered pages with status codes and detected languages.</td></tr>
              <tr><td><code>GET /v1/captures/:id/assets</code></td><td>List captured assets with MIME types, sizes, and SHA-256 hashes.</td></tr>
              <tr><td><code>GET /v1/captures/:id/technologies</code></td><td>Fetch technology detections, confidence scores, and evidence.</td></tr>
              <tr><td><code>GET /v1/captures/:id/languages</code></td><td>Fetch primary language, locales, RTL flags, and per-page breakdown.</td></tr>
              <tr><td><code>GET /v1/captures/:id/api-map</code></td><td>Inspect discovered API endpoints and redacted schemas.</td></tr>
              <tr><td><code>POST /v1/captures/:id/generate-api</code></td><td>Generate OpenAPI 3.x spec and local mock backend routes.</td></tr>
              <tr><td><code>POST /v1/captures/:id/reconstruct</code></td><td>Run the native-stack ProjectGeneratorAdapter.</td></tr>
              <tr><td><code>GET /v1/captures/:id/report</code></td><td>Retrieve the weighted quality and missing-resource report.</td></tr>
              <tr><td><code>GET /v1/captures/:id/export</code></td><td>Download the complete workspace as a ZIP archive.</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Example Capture Request</h2>
        <pre><code>curl -X POST http://localhost:3000/v1/captures \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your-local-api-key" \\
  -d '{
    "url": "https://example.com",
    "maxPages": 25,
    "maxDepth": 2,
    "reconstruct": true
  }'</code></pre>
      </div>
    </section>
    `
  },
  {
    route: '/docs/',
    breadcrumb: 'Documentation',
    title: 'WebRebuilder Documentation',
    heading: 'Documentation Portal',
    lead: 'Installation, configuration, architecture, and troubleshooting guides for WebRebuilder.',
    body: `
    <section class="section">
      <div class="container docs-layout">
        <aside class="docs-sidebar" aria-label="Documentation sections">
          <h2>Contents</h2>
          <ul>
            <li><a href="#introduction">Introduction</a></li>
            <li><a href="#installation">Installation</a></li>
            <li><a href="#quick-start">Quick Start</a></li>
            <li><a href="#configuration">Configuration</a></li>
            <li><a href="#capture">Website Capture</a></li>
            <li><a href="#technology">Technology Detection</a></li>
            <li><a href="#language">Language Detection</a></li>
            <li><a href="#api-gen">API Generation</a></li>
            <li><a href="#reconstruction">Project Reconstruction</a></li>
            <li><a href="#export">Export</a></li>
            <li><a href="#troubleshooting">Troubleshooting</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </aside>
        <div class="prose">
          <h2 id="introduction">Introduction</h2>
          <p>WebRebuilder is an open-source TypeScript platform for capturing accessible website assets, analyzing frameworks and languages with evidence, synthesizing missing API contracts, and generating native-stack projects.</p>

          <h2 id="installation">Installation</h2>
          <pre><code>git clone https://github.com/RebuildWeb/webrebuilder.git
cd webrebuilder
npm install
npm run build</code></pre>

          <h2 id="quick-start">Quick Start</h2>
          <p>Start the REST API server and Dashboard UI, or run a capture directly from the CLI:</p>
          <pre><code>cp .env.example .env
npm run dev
# Or via CLI:
npm run cli -- capture https://example.com --max-pages 10 --reconstruct</code></pre>

          <h2 id="configuration">Configuration</h2>
          <p>Configure port, workspace storage path, API key authentication, rate limits, and crawl bounds in <code>.env</code>. See <code>.env.example</code> in the repository for all supported variables.</p>

          <h2 id="capture">Website Capture</h2>
          <p>The crawler enforces OWASP SSRF protections on every initial URL and redirect target, canonicalizes URLs to avoid query-parameter loops, and writes immutable files into <code>original/</code>.</p>

          <h2 id="technology">Technology Detection</h2>
          <p>Detectors run deterministically against captured headers, HTML, CSS, and JavaScript bundles, outputting <code>technology-report.json</code> with confidence bands and evidence links.</p>

          <h2 id="language">Language Detection</h2>
          <p>Per-page and per-section language detection outputs <code>language-report.json</code> with primary language, supported locales, RTL metadata, and detection confidence.</p>

          <h2 id="api-gen">API Generation</h2>
          <p>Observed endpoints are cataloged in <code>api-map.json</code> with sensitive headers redacted. Missing endpoints are scaffolded with <code>openapi.yaml</code>, JSON fixtures, and a local Hono server.</p>

          <h2 id="reconstruction">Project Reconstruction</h2>
          <p>Adapters map the confirmed stack to an idiomatic project layout inside <code>reconstructed/</code> without altering <code>original/</code>.</p>

          <h2 id="export">Export</h2>
          <p>Use <code>GET /v1/captures/:id/export</code> or the dashboard Export tab to download a ZIP archive containing <code>original/</code>, <code>offline/</code>, <code>reconstructed/</code>, <code>reports/</code>, <code>api/</code>, and <code>manifest.json</code>.</p>

          <h2 id="troubleshooting">Troubleshooting</h2>
          <ul>
            <li><strong>SSRF Blocked Error:</strong> Private IP ranges, localhost, and non-HTTP(S) schemes are blocked by default for security.</li>
            <li><strong>Playwright Not Installed:</strong> Static crawling works out of the box; run <code>npx playwright install chromium</code> to enable browser rendering.</li>
          </ul>

          <h2 id="faq">FAQ</h2>
          <p><strong>Does WebRebuilder download private backend code?</strong> No. Only publicly served HTTP responses and client-side assets can be captured. Missing backend behavior is explicitly marked and locally simulated.</p>
        </div>
      </div>
    </section>
    `
  },
  {
    route: '/security/',
    breadcrumb: 'Security',
    title: 'Security Architecture & SSRF Prevention',
    heading: 'Security Architecture',
    lead: 'Designed around OWASP SSRF prevention, strict path isolation, secret redaction, and safe handling of untrusted web content.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>SSRF &amp; Network Controls</h2>
        <ul>
          <li>Accepts only <code>http://</code> and <code>https://</code> schemes.</li>
          <li>Blocks loopback (<code>127.0.0.0/8</code>, <code>::1</code>), private RFC 1918 ranges (<code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>), link-local and cloud metadata addresses (<code>169.254.169.254</code>), and IPv6 unique-local/link-local ranges.</li>
          <li>Resolves and validates DNS records before connecting and re-validates every HTTP redirect hop.</li>
          <li>Enforces maximum redirect count, response byte limits, and crawl timeouts.</li>
        </ul>

        <h2>Archive &amp; Filesystem Safety</h2>
        <ul>
          <li><strong>Zip Slip &amp; Path Traversal Prevention:</strong> All resolved output paths are canonicalized and verified to stay inside the capture workspace root.</li>
          <li><strong>Secret Redaction:</strong> Authorization headers, cookies, bearer tokens, and API key patterns are redacted before writing <code>api-map.json</code> or logs.</li>
          <li><strong>Untrusted Content Isolation:</strong> Captured JavaScript is never executed in the host Node.js process.</li>
        </ul>

        <h2>Vulnerability Reporting</h2>
        <p>Please report security issues responsibly through GitHub Security Advisories on the <a href="${SITE.mainRepo}" rel="noopener noreferrer">WebRebuilder repository</a> rather than opening public issues for unpatched vulnerabilities.</p>
      </div>
    </section>
    `
  },
  {
    route: '/contributing/',
    breadcrumb: 'Contributing',
    title: 'Contributing to RebuildWeb',
    heading: 'Contributing',
    lead: 'RebuildWeb welcomes contributions across technology fingerprints, language detectors, stack reconstruction adapters, and documentation.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Development Setup</h2>
        <pre><code>git clone https://github.com/RebuildWeb/webrebuilder.git
cd webrebuilder
npm install
npm run typecheck
npm test</code></pre>
        <h2>Contribution Guidelines</h2>
        <ul>
          <li>Use TypeScript strict mode and keep modules focused and testable.</li>
          <li>Add ground-truth unit tests for every new technology fingerprint or language detector.</li>
          <li>Only introduce dependencies with permissive licenses (MIT, Apache-2.0, BSD, ISC).</li>
          <li>Update <code>THIRD-PARTY-NOTICES.md</code> when adding new runtime packages.</li>
        </ul>
      </div>
    </section>
    `
  },
  {
    route: '/about/',
    breadcrumb: 'About',
    title: 'About RebuildWeb',
    heading: 'About RebuildWeb',
    lead: 'An open-source organization building transparent, developer-first tools for understanding and reconstructing web applications.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Mission</h2>
        <p>Modern web applications combine multiple frameworks, localization routes, and client-side APIs. RebuildWeb builds open-source tooling that inspects how public web applications are constructed, documents every finding with verifiable evidence, and generates clean, idiomatic starter projects in the detected technology stack.</p>
        <h2>Core Principles</h2>
        <ul>
          <li><strong>Evidence over guesswork:</strong> Report confidence and observable proof rather than unverified claims.</li>
          <li><strong>Respect the original stack:</strong> Reconstruct in the detected framework instead of forcing a single opinionated template.</li>
          <li><strong>Open-source first:</strong> Permissive licensing, modular adapters, and zero mandatory proprietary lock-in.</li>
        </ul>
      </div>
    </section>
    `
  },
  {
    route: '/privacy/',
    breadcrumb: 'Privacy Policy',
    title: 'Privacy Policy',
    heading: 'Privacy Policy',
    lead: 'How RebuildWeb handles data on its static organization website and within self-hosted WebRebuilder deployments.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Static Organization Website</h2>
        <p><code>https://rebuildweb.github.io/</code> is a static website hosted on GitHub Pages. RebuildWeb does not set advertising cookies, run third-party behavioral trackers, or collect personal accounts on this website.</p>
        <h2>Self-Hosted WebRebuilder Instances</h2>
        <p>When you run WebRebuilder locally or on your own infrastructure, captured files, manifests, and reports are stored in your configured workspace directory (<code>WEBREBUILDER_WORKSPACES_DIR</code>). Sensitive headers, cookies, and bearer tokens are redacted before writing <code>api-map.json</code> or <code>audit-log.jsonl</code>.</p>
        <h2>Retention &amp; Deletion</h2>
        <p>RebuildWeb does not currently operate a hosted multi-tenant SaaS. On self-hosted instances, you retain full control over workspace files and can permanently delete any capture workspace immediately via <code>DELETE /v1/captures/:id</code> or by removing the directory from disk.</p>
        <h2>AI Data Flow Disclosure</h2>
        <p>External LLM integration is currently <strong>Planned</strong> (not active in default builds). When an optional LLM provider is configured in future releases, only explicit per-capture user consent (<code>aiConsent: true</code>) and verified domain ownership will permit sending extracted DOM, visible text, or screenshots to an external provider. Content from unverified domains or sites with restrictive <code>Content-Signal</code> directives is never sent to an LLM.</p>
      </div>
    </section>
    `
  },
  {
    route: '/terms/',
    breadcrumb: 'Terms of Use',
    title: 'Terms of Use',
    heading: 'Terms of Use',
    lead: 'Terms governing the use of RebuildWeb documentation, website, and open-source software.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Open-Source Software</h2>
        <p>WebRebuilder and the RebuildWeb website are provided under the MIT License, "AS IS", without warranty of any kind. You are solely responsible for ensuring that your use of WebRebuilder complies with applicable laws, copyright rules, and target website terms of service.</p>
        <h2>No Guaranteed Accuracy</h2>
        <p>Technology detections, language classifications, and synthesized API contracts are analytical aids based on publicly observable HTTP and client-side signals.</p>
      </div>
    </section>
    `
  },
  {
    route: '/acceptable-use/',
    breadcrumb: 'Acceptable Use Policy',
    title: 'Acceptable Use & Authorization Policy',
    heading: 'Acceptable Use Policy',
    lead: 'WebRebuilder is designed strictly for authorized website analysis, archiving, migration, and developer reconstruction.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Authorized Targets Only</h2>
        <p>You may only run WebRebuilder against websites and domains that you own, maintain, or have explicit authorization to analyze. WebRebuilder supports domain allowlists (<code>WEBREBUILDER_ALLOWED_DOMAINS</code>) and explicit authorization confirmation.</p>
        <h2>Prohibited Activities</h2>
        <ul>
          <li>Phishing, brand impersonation, or credential harvesting.</li>
          <li>Bypassing authentication, paywalls, CAPTCHAs, or access controls.</li>
          <li>Denial-of-service crawling or ignoring rate limits and server capacity.</li>
          <li>Redistributing copyrighted third-party content or proprietary assets without permission.</li>
        </ul>
      </div>
    </section>
    `
  },
  {
    route: '/status/',
    breadcrumb: 'Feature Status',
    title: 'Platform Feature Status',
    heading: 'Feature Status',
    lead: 'Current implementation status across all WebRebuilder modules, verified against automated CI tests.',
    body: `
    <section class="section">
      <div class="container prose">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Module</th><th>Status</th><th>Verification</th></tr>
            </thead>
            <tbody>
              <tr><td>Static Crawler &amp; Asset Capture</td><td><span class="badge badge-available">Available</span></td><td>Tested in CI against local HTTP fixtures</td></tr>
              <tr><td>SSRF, Zip Slip &amp; Allowlist Guards</td><td><span class="badge badge-available">Available</span></td><td>Unit tested in CI (IPv4/IPv6/DNS pinning/path containment)</td></tr>
              <tr><td>REST API &amp; Streaming ZIP Export</td><td><span class="badge badge-available">Available</span></td><td>Tested end-to-end in CI</td></tr>
              <tr><td>Technology Detection Engine</td><td><span class="badge badge-experimental">Experimental</span></td><td>Rule-based local engine; benchmarked on ground-truth fixtures</td></tr>
              <tr><td>Language Detection Engine</td><td><span class="badge badge-experimental">Experimental</span></td><td>Tested across 10 languages + RTL; Lingua adapter planned</td></tr>
              <tr><td>API Map &amp; OpenAPI Synthesis</td><td><span class="badge badge-experimental">Experimental</span></td><td>Form/fetch extraction + Hono mock generation</td></tr>
              <tr><td>Native-Stack Reconstruction</td><td><span class="badge badge-experimental">Experimental</span></td><td>6 adapters tested for file generation; full build verification in progress</td></tr>
              <tr><td>Playwright Browser &amp; Visual Diff</td><td><span class="badge badge-planned">Planned</span></td><td>Adapter scaffolded; pixel-diff comparison not yet implemented</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    `
  },
  {
    route: '/roadmap/',
    breadcrumb: 'Roadmap',
    title: 'RebuildWeb Roadmap',
    heading: 'Project Roadmap',
    lead: 'Phased engineering milestones for WebRebuilder and the RebuildWeb ecosystem.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>Phase 1 &ndash; Core Capture &amp; Security</h2>
        <p>Static crawling, RFC 9309 robots.txt compliance, DNS-pinned SSRF protection, archive limits, and ZIP export.</p>
        <h2>Phase 2 &ndash; Ownership Verification &amp; Auditability</h2>
        <p>DNS TXT / <code>/.well-known/</code> / meta tag verification tokens, sensitive-page blocklists, and append-only audit logs.</p>
        <h2>Phase 3 &ndash; Detection Accuracy &amp; Build Verification</h2>
        <p>Lingua (Apache-2.0) language adapter, precision/recall evaluation reports, and CI build verification for reconstructed projects.</p>
        <h2>Phase 4 &ndash; Persistence &amp; Browser Engine</h2>
        <p>SQLite/PostgreSQL repository layer, Playwright Chromium CI job, and visual regression comparison.</p>
      </div>
    </section>
    `
  },
  {
    route: '/changelog/',
    breadcrumb: 'Changelog',
    title: 'Changelog',
    heading: 'Changelog',
    lead: 'Release history and verified changes across RebuildWeb.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>0.1.0 &ndash; Initial Public Release</h2>
        <ul>
          <li>Published <code>RebuildWeb/webrebuilder</code> core TypeScript platform under the MIT License.</li>
          <li>Published <code>RebuildWeb/rebuildweb.github.io</code> organization website with GitHub Pages workflow deployment.</li>
          <li>Added SSRF DNS pinning, RFC 9309 robots.txt handling, site ownership verification, and 6-stack reconstruction tests.</li>
        </ul>
      </div>
    </section>
    `
  },
  {
    route: '/crawler/',
    breadcrumb: 'WebRebuilderBot',
    title: 'WebRebuilderBot — Crawler Information & Opt-Out',
    heading: 'WebRebuilderBot',
    lead: 'Information for site operators about the fixed WebRebuilderBot User-Agent, RFC 9309 robots.txt compliance, and Content-Signal handling.',
    body: `
    <section class="section">
      <div class="container prose">
        <h2>User-Agent Identification</h2>
        <p>WebRebuilder identifies static HTTP requests with a fixed, non-configurable User-Agent:</p>
        <pre><code>WebRebuilderBot/0.1 (+https://rebuildweb.github.io/crawler/)</code></pre>
        <h2>How to Block WebRebuilderBot</h2>
        <p>Add the following directive to your site's <code>robots.txt</code> file to disallow all crawling:</p>
        <pre><code>User-agent: WebRebuilderBot
Disallow: /</code></pre>
        <h2>Content-Signal &amp; Content-Usage Directives</h2>
        <p>WebRebuilder parses <code>Content-Signal</code> (<code>ai-train</code>, <code>ai-input</code>, <code>search</code>) and IETF AIPREF <code>Content-Usage</code> (<code>train-ai</code>, <code>ai-use</code>) directives in <code>robots.txt</code>. <code>ai-train=no</code> / <code>train-ai=n</code> restricts model training while permitting standard archiving; <code>ai-input=no</code> / <code>ai-use=n</code> disables AI analysis and reconstruction. All decisions and unrecognized directives are recorded in the capture report.</p>
        <h2>Abuse &amp; Takedown Contact</h2>
        <p>To report unauthorized crawling or abuse, contact <code>abuse@rebuildweb.org</code> or review our <a href="/acceptable-use/">Acceptable Use Policy</a>.</p>
      </div>
    </section>
    `
  },
  {
    route: '/404.html',
    noindex: true,
    breadcrumb: 'Not Found',
    title: 'Page Not Found',
    heading: '404 — Page Not Found',
    lead: 'The page you requested could not be found on RebuildWeb.',
    body: `
    <section class="section">
      <div class="container prose">
        <p>Return to the <a href="/">RebuildWeb homepage</a> or browse the <a href="/docs/">documentation portal</a>.</p>
      </div>
    </section>
    `
  }
];
