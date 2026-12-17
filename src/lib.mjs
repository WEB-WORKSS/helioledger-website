// Shared layout, icons and product visuals for the Helioledger site build.
import { DEFAULTS, SITES, MONTH, BUSINESS, DEAL, siteById, month, alerts, status, statusChip, invoiceCheck, leaseCheck, packFor, letter, kwh, ngn, ngnFull, pctOf, dayChart, promiseTable, savingsLedger, alertList } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  panel: '<path d="M4 6h16l-2 10H2z"/><path d="M3 11h16M8 6l-2 10M14 6l-2 10M10 16v4M6 20h8"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 9h6"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a sun rising over ledger lines ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#0f2a26"/><path d="M9.5 18a6.5 6.5 0 0 1 13 0z" fill="#ff8a3d"/><path d="M16 6.2v2.2M8.3 9.6l1.5 1.5M23.7 9.6l-1.5 1.5M5.6 15.4h2M24.4 15.4h2" stroke="#ff8a3d" stroke-width="1.6" stroke-linecap="round"/><path d="M6 21h20M9 25h14" stroke="#7fd8b6" stroke-width="1.8" stroke-linecap="round"/>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Helio<b>ledger</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Proof your solar is paying you back. ${esc(c.name)} gives businesses in ${esc(c.firstMarket)} an independent check on whether their solar delivers the power and savings they were promised.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#data-intake">Any-brand data intake</a></li><li><a href="/product/#promise-vs-actual">Promise vs actual</a></li><li><a href="/product/#alerts">Underperformance alerts</a></li><li><a href="/product/#savings-ledger">Savings ledger</a></li><li><a href="/product/#claims">Claims and PPA checks</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#multi-site">Businesses with many sites</a></li><li><a href="/solutions/#ppa-lease">Businesses on a PPA or lease</a></li><li><a href="/solutions/#facility-managers">Facility managers &amp; landlords</a></li><li><a href="/solutions/#lenders">Lenders &amp; investors</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. Its findings are evidence for your own decisions and conversations with installers, not engineering certification or legal advice. The demo runs on a fictional business, sample readings and sample prices.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Proof your solar is paying you back.',
    description: 'Helioledger is building software that gives Nigerian businesses an independent check on their solar systems. It collects data from any inverter brand, reads the installer\'s proposal, PPA or lease and the business\'s power and diesel bills, compares promised output and savings with what actually happened, flags underperformance with its likely cause, and builds evidence for warranty claims and invoice disputes.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f2a26">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Source+Sans+3:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Check your solar with us in a pilot', text = 'We are looking for businesses with solar at one or more sites in Nigeria, on a PPA, a lease or owned outright, to connect their data and contracts and tell us where our findings are wrong.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const S = DEFAULTS;
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const siteHead = (x) => `<div class="site-head"><span class="site-no">${x.id}</span><div><b>${esc(x.name)}, ${esc(x.city)}</b><span class="reg">${x.kWp} kWp · ${esc(DEAL[x.deal].toLowerCase())} · ${esc(x.installer)}</span></div></div>`;

export function portfolio() {
  const rows = SITES.map((x) => ({ x, m: month(x, S), st: status(x, S) }));
  const action = rows.filter((r) => r.st === 'under').length;
  const lost = rows.reduce((a, r) => a + (r.m.cover >= 0.8 && r.m.ratio < 0.95 ? r.m.lost : 0), 0);
  const recover = invoiceCheck(siteById('S2'), S).amount + leaseCheck(siteById('S4'), S).credit;
  return { rows, action, lost, recover };
}

export function heroCard() {
  const { rows, action, lost, recover } = portfolio();
  return mock(`${BUSINESS} · ${MONTH}`, `Sample portfolio of ${rows.length} solar sites for a fictional business: ${action} need action, ${ngn(lost)} of savings lost to underperformance this month and ${ngn(recover)} to recover from an invoice and a lease credit.`,
    `<div class="counts"><div class="c-f"><b>${action} of ${rows.length}</b><span>sites need action</span></div><div class="c-g"><b>${ngn(lost)}</b><span>savings lost this month</span></div><div class="c-r"><b>${ngn(recover)}</b><span>to recover on invoices</span></div></div>
    <ul class="site-list">${rows.map(({ x, m, st }) => `<li><span><b>${esc(x.name)}</b><span class="meta">${esc(x.city)} · ${x.kWp} kWp</span></span><span class="num">${m.cover < 0.8 ? '—' : pctOf(m.ratio)}</span>${statusChip(st)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Share of expected output, adjusted for each site's weather.</p>`);
}

export function sourcesVisual() {
  return mock(`Data sources · ${BUSINESS}`, 'Sample data sources for seven fictional sites: three inverter brands through their portals, one weekly file upload and one on-site logger that stopped reporting on 20 November.',
    `<ul class="site-list src-list">${SITES.map((x) => { const m = month(x, S); return `<li><span><b>${esc(x.name)}</b><span class="meta">${esc(x.source)}</span></span><span class="num">${m.have}/30 days</span><span class="verdict ${m.cover < 0.8 ? 's-gap' : 's-ok'}">${m.cover < 0.8 ? 'Gap' : 'Complete'}</span></li>`; }).join('')}</ul>`);
}

export function inverterVisual() {
  const x = siteById('S4'), m = month(x, S);
  return mock(`Promise vs actual · ${esc(x.name)}`, `Sample daily output for a fictional 400 kWp factory system: output drops by about a quarter from 18 November when one of four inverters stops producing; ${pctOf(m.ratio)} of expected for the month.`,
    `${siteHead(x)}${dayChart(x, S)}<div class="mt-1">${alertList(x, S)}</div>`);
}

export function soilingVisual() {
  const x = siteById('S3');
  return mock(`Alert · ${esc(x.name)}`, 'Sample alert for a fictional 80 kWp site in Abuja: output slides steadily through November, a pattern that usually means dust on the panels.',
    `${siteHead(x)}${dayChart(x, S)}${alertList(x, S)}`);
}

export function promiseVisual() {
  const x = siteById('S6');
  return mock(`Promise vs actual · ${esc(x.name)}`, `Sample promise-versus-actual check for a fictional depot: nameplate photos show ${x.panels.seen} panels where the proposal lists ${x.panels.promised}, and output has been about 80% of expected since commissioning.`,
    `${siteHead(x)}${promiseTable(x, S)}<p class="plain"><b>In plain words</b>${esc(alerts(x, S)[0].text)}</p>`);
}

export function savingsVisual() {
  const x = siteById('S1');
  return mock(`Savings ledger · ${esc(x.name)} · ${MONTH}`, 'Sample savings ledger for a fictional supermarket: solar energy used, diesel and grid power not bought, net saving and the saving promised in the proposal.',
    `${siteHead(x)}${savingsLedger(x, S)}<p class="small muted" style="margin:10px 0 0">Sample prices: diesel ${ngnFull(S.diesel)} a litre, grid power ${ngnFull(S.grid)} a kWh.</p>`);
}

export function invoiceVisual() {
  const x = siteById('S2'), v = invoiceCheck(x, S);
  return mock(`PPA invoice check · ${esc(x.name)}`, `Sample PPA invoice check: the invoice bills ${kwh(v.billed)} but the meter recorded ${kwh(v.metered)}, ${ngn(v.amount)} more than the energy delivered.`,
    `${siteHead(x)}<table class="ledger cost"><caption class="sr-only">Invoice against meter</caption><tbody>
      <tr><th scope="row">Billed on the ${MONTH} invoice</th><td class="num">${kwh(v.billed)}</td></tr>
      <tr><th scope="row">Recorded by the site meter</th><td class="num">${kwh(v.metered)}</td></tr>
      <tr class="sub"><th scope="row">Billed but not delivered</th><td class="num">${kwh(v.over)}</td></tr>
      <tr><th scope="row">PPA rate</th><td class="num">${ngnFull(v.rate)} / kWh</td></tr>
      <tr><th scope="row">Invoice total</th><td class="num">${ngn(v.billedNgn)}</td></tr>
      <tr><th scope="row">Due for metered energy</th><td class="num">${ngn(v.fairNgn)}</td></tr>
      <tr class="total neg"><th scope="row">To dispute</th><td class="num">${ngn(v.amount)}</td></tr></tbody></table>
    <p class="plain"><b>In plain words</b>The invoice uses the proposal's monthly estimate instead of the meter reading.</p>`);
}

export function claimVisual() {
  const x = siteById('S5'), a = alerts(x, S).find((y) => y.key === 'battery'), p = packFor(x, a, S);
  return mock(`Evidence pack · ${esc(x.name)}`, 'Sample evidence pack for a battery warranty claim: the proposal, readings, weather, outage test log and battery datasheet, with a drafted letter.',
    `${siteHead(x)}<div class="pack-head"><b>${esc(p.kind)}</b>${statusChip('under')}</div><ul class="checklist">${p.docs.map(([d, n]) => `<li><span><b>${esc(d)}</b>${esc(n)}</span></li>`).join('')}</ul><pre class="letter mt-1">${esc(letter(p, S).split('\n\n').slice(0, 4).join('\n\n'))}\n…</pre>`);
}

export { DEFAULTS, SITES, MONTH, BUSINESS, siteById, month, status, kwh, ngn, ngnFull, pctOf };
