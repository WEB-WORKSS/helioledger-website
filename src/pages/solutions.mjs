import { icon, esc, ctaBand, heroCard, invoiceVisual, sourcesVisual, savingsVisual } from '../lib.mjs';
import { STATS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const imports = STATS[0], saving = STATS[2];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: multi-site businesses, PPA and lease customers, facility managers and lenders',
  crumb: 'Who it\'s for',
  description: `${c.name} is for businesses with solar at several sites, such as banks, telecom sites, retail chains and fuel stations; factories, hotels, hospitals and schools on solar PPAs or leases; facility managers and landlords; and later, lenders financing commercial solar.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For whoever paid <em>for the solar.</em></h1>
    <p class="lede">Tools exist for the developers and financiers who build and fund solar. ${esc(c.name)} works for the buyer: the business that pays for the system and expects the savings. Jump to: <a class="text-link" href="#multi-site">businesses with many sites</a>, <a class="text-link" href="#ppa-lease">PPA and lease customers</a>, <a class="text-link" href="#facility-managers">facility managers and landlords</a>, <a class="text-link" href="#lenders">lenders and investors</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'multi-site', 'building', 'Businesses with many sites',
      'Banks, telecom tower operators, retail chains and fuel-station networks with solar at many locations, often from several installers.',
      `Every installer and inverter brand has its own dashboard, and solar is spreading fast: ${esc(imports.figure)} of solar panels were imported in the third quarter of 2026 alone (<a class="text-link" href="${imports.url}" rel="noopener" target="_blank">Nairametrics, Dec 2026</a>). Nobody sees which sites are falling behind.`,
      'Connect every site once, rank them by how close they are to their promise, and send the right evidence to the right installer.',
      'One view of the whole estate, and problems found while they are cheap to fix.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=site">Pilot it across your sites</a>`)}
    ${seg(c, 'ppa-lease', 'receipt', 'Businesses on a PPA or lease',
      'Factories, hotels, private hospitals and schools that pay for solar power per kWh or by monthly lease instead of buying the system.',
      `They pay the invoice the provider sends. Commercial users report savings of ${esc(saving.figure)} against diesel under PPAs (<a class="text-link" href="${saving.url}" rel="noopener" target="_blank">${esc(saving.source)}</a>), but only if the invoice matches the power delivered.`,
      'Check each invoice against metered energy, and turn any output guarantee in the lease into the credit due.',
      'Invoices they can trust, and credits they would otherwise miss.',
      invoiceVisual(), `<a class="arrow-link" href="/contact/?plan=site">Check your PPA invoices</a>`)}
    ${seg(c, 'facility-managers', 'users', 'Facility managers &amp; landlords',
      'Facility managers and commercial landlords who run solar for tenants or for several buildings.',
      'They answer to owners and tenants for what the system delivers, using data from whichever app the installer left behind.',
      'Report each building\'s output and savings from one place, with the working shown.',
      'Clear monthly numbers for owners and tenants, and less time chasing installers.',
      savingsVisual(), `<a class="arrow-link" href="/contact/?plan=site">Talk to us about your buildings</a>`)}
    ${seg(c, 'lenders', 'scale', 'Lenders &amp; investors',
      'Banks and funds that finance commercial solar and want to know the systems they paid for are performing.',
      'Performance data usually comes from the developer or installer they financed.',
      'Independent performance data across a financed portfolio, with the same checks as the business itself.',
      'An independent view of risk across the portfolio. This is a later stage of the product.',
      sourcesVisual(), `<a class="arrow-link" href="/contact/?plan=portfolio">Talk to us about portfolio data</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe Nigeria's solar market, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional business, sample readings and sample prices.</p></div>
  </div>
</section>

${ctaBand()}
`
});
