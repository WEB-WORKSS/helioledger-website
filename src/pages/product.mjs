import { icon, esc, badge, ctaBand, sourcesVisual, promiseVisual, inverterVisual, savingsVisual, claimVisual } from '../lib.mjs';
import { URLS } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When it runs:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: data intake, promise vs actual, alerts, savings ledger and claims',
  crumb: 'Product',
  description: `The ${c.name} product in detail: any-brand inverter data intake, a comparison of promised and actual output, underperformance alerts with likely causes, a savings ledger from your own bills, and evidence packs and PPA invoice checks. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>An independent check <em>on every system.</em></h1>
    <p class="lede">${c.name} is software for businesses in Nigeria that have installed or leased solar. All five parts below are in development and have not been used on a real system yet. The visuals on this page come from the in-browser demo: a fictional business, sample readings, sample weather and sample prices.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('data-intake', 1, 'Any-brand data intake', 'dev',
      `<p>${c.name} connects to common inverter monitoring portals, or takes the files they export, so a business with several brands across several sites sees them all in one place. Each site shows where its data comes from and how many days are complete.</p><p>Some inverters have no internet connection or a closed portal. For those sites a low-cost data logger may be needed; which loggers to support is one of the things pilots will settle.</p>`,
      'you can\'t compare sites, or spot the one falling behind, when each lives in a different app.',
      'continuously, as each portal or logger reports.',
      sourcesVisual())}
    ${F('promise-vs-actual', 2, 'Promise vs actual', 'dev',
      `<p>${c.name} reads the installer's proposal, PPA or lease and takes out what was promised: system size, panel and inverter models, expected kWh a month, battery backup hours and the savings forecast.</p><p>Real output is then compared with that promise, adjusted for each site's actual sunshine so a cloudy month isn't blamed on the installer, and a sunny one doesn't hide a fault. Parts are checked against their datasheets where photos or serial numbers are available.</p>`,
      'the proposal is the only written record of what you paid for.',
      'once when a contract is added, then every day.',
      promiseVisual())}
    ${F('alerts', 3, 'Underperformance alerts', 'dev',
      `<p>When a site falls below the line you set, ${c.name} raises an alert and suggests the likely cause from the pattern in the data: a slow slide usually means dust; a sudden step down points to an inverter or a string; a site low from day one points to the parts; a battery that empties early shows in outage tests.</p><p>Each alert says how confident the suggestion is and what to do next. Shading and wiring faults can look alike, so some causes will need a site visit to confirm.</p>`,
      'a shortfall caught in a week costs far less than one found at the year-end review.',
      'every day, on every site with data.',
      inverterVisual())}
    ${F('savings-ledger', 4, 'Savings ledger', 'dev',
      `<p>${c.name} works out each month's savings from the business's own fuel receipts and electricity bills: the diesel not burnt, the grid power not bought, and the PPA or lease payments made. The result is set against the savings promised in the proposal.</p><p>Reported savings for commercial users with on-site renewables are 20–30% against diesel (<a class="text-link" href="${URLS.bdCapacity}" rel="noopener" target="_blank">BusinessDay, Mar 2026</a>); the ledger shows what your own sites actually achieve.</p>`,
      'the savings are why you bought solar, and the number your board will ask for.',
      'monthly, as bills and receipts come in.',
      savingsVisual())}
    ${F('claims', 5, 'Claims and PPA checks', 'dev',
      `<p>For each problem, ${c.name} gathers the evidence into a pack: the contract terms, the daily readings, the weather, fault logs, photos and datasheets, with a drafted letter for you to review and send.</p><p>PPA and lease invoices are checked against metered energy, and lease output guarantees are turned into the credit due. Under NERC's Net Billing Regulations 2026, systems of 50 kWp to 1.5 MWp can now sell surplus power to their distribution company (<a class="text-link" href="${URLS.thisday}" rel="noopener" target="_blank">ThisDay, Jun 2026</a>); reconciling those export credits is on the roadmap.</p>`,
      'a claim with the evidence attached gets answered; one without it gets argued.',
      'whenever an alert or an invoice needs action.',
      claimVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Any-brand data intake</th><td>${badge('dev')}</td><td>Demo, on seven fictional sites; no portal is connected and the readings are pre-set</td></tr>
          <tr><th scope="row">Promise vs actual</th><td>${badge('dev')}</td><td>Demo, with weather adjustment you can switch off; no contract is read</td></tr>
          <tr><th scope="row">Underperformance alerts</th><td>${badge('dev')}</td><td>Demo, with an alert line you can change; causes come from fixed templates</td></tr>
          <tr><th scope="row">Savings ledger</th><td>${badge('dev')}</td><td>Demo, with diesel and grid prices you can change</td></tr>
          <tr><th scope="row">Claims and PPA checks</th><td>${badge('dev')}</td><td>Demo; evidence packs and letters are built from templates and nothing is sent</td></tr>
          <tr><th scope="row">Net-billing export reconciliation</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Board and portfolio reports</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Performance data for lenders and investors</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
