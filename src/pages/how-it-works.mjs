import { icon, esc, ctaBand, sourcesVisual, promiseVisual, soilingVisual, inverterVisual, claimVisual, invoiceVisual } from '../lib.mjs';
import { NETBILL } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from inverter data to evidence',
  crumb: 'How it works',
  description: `How ${c.name} will check a solar system: connect any inverter brand, read the proposal, PPA or lease and the bills, compare daily output with what the weather allowed, explain shortfalls, and build evidence packs.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from data to evidence.</em></h1>
    <p class="lede">This is how a business's solar sites will run through ${esc(c.name)}, from the first connection to a claim the installer has to answer. Everything shown is in development; the visuals come from the demo, with a fictional business, sample readings and sample prices.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Connect every site', 'Each site\'s inverter monitoring portal is linked, or its exported files are uploaded.', ['Any brand: one business, one view.', 'Each site shows its data source and how many days are complete.', 'Sites without internet may need a low-cost data logger.'], sourcesVisual())}
    ${step(2, 'Read the promise', 'The installer\'s proposal, PPA or lease, and the business\'s DisCo bills and diesel receipts, are read.', ['Promised kWh, panel and inverter models, battery backup hours and savings.', 'PPA rates, lease fees and any output guarantee.', 'Diesel and grid prices from your own bills.'], promiseVisual())}
    ${step(3, 'Check every day', 'Each day\'s output is compared with what that day\'s sunshine should have produced.', ['Expected output adjusted for the weather at each site.', 'An alert line you set, such as 10% below expected.', 'Days without data shown as gaps, never filled in.'], soilingVisual())}
    ${step(4, 'Explain the shortfall', 'When a site falls behind, the pattern in the data points to a likely cause.', ['A slow slide: dust or soiling.', 'A sudden step down: an inverter or a string.', 'Low from day one: parts that don\'t match the proposal.'], inverterVisual())}
    ${step(5, 'Build the evidence', 'Each problem gets an evidence pack and a drafted letter, and invoices are checked against the meter.', ['Contract terms, readings, weather, fault logs and photos in one place.', 'A letter to review and send yourself.', 'PPA invoices and lease guarantees reconciled with metered energy.'], claimVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What the data can't settle alone.</h2>
      <p class="lede">${esc(c.name)} is designed around the limits of remote checking, and says so in every finding. How well it separates real faults from bad weather or busy days is what pilots have to show.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Weather and usage move the baseline.</b> A promise depends on sunshine and on how much power the site uses. Expected output is adjusted for each site's weather, and the adjustment is shown, so neither side can argue it away.</span></li>
      <li>${icon('check')}<span><b>Some data is hard to reach.</b> Some inverters have no internet connection or a closed portal. Those sites may need a logger, and gaps are shown as gaps.</span></li>
      <li>${icon('check')}<span><b>Causes need confirming.</b> Shading, wiring and inverter faults can look alike in the numbers. A likely cause is a reason to look, with a confidence level, not a verdict.</span></li>
      <li>${icon('check')}<span><b>Net billing is early.</b> ${esc(NETBILL.text)} (<a class="text-link" href="${NETBILL.url}" rel="noopener" target="_blank">${esc(NETBILL.source)}</a>). Export reconciliation will matter later rather than at launch.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${invoiceVisual()}</div>
    <div>
      <span class="label">What it isn't</span>
      <h2>Evidence for your decisions, <em>not a verdict on your installer.</em></h2>
      <p class="lede">${esc(c.name)} doesn't certify systems, repair them or take sides in a dispute. It gives you the numbers, the likely cause and the documents, so the conversation with your installer, lessor or board starts from facts.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">Every letter, claim and payment decision stays with you. Nothing is sent without your say-so.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you check seven fictional sites for one month, change diesel and grid prices and the alert line, switch weather adjustment off, and build evidence packs.')}
`
});
