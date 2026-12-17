import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, inverterVisual, promiseVisual, invoiceVisual, soilingVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, OVERSIGHT } from './shared.mjs';

export const statLinks = (s) => `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source.split(';')[0])}</a>${s.url2 ? `; <a href="${s.url2}" rel="noopener" target="_blank">${esc(s.source.split(';')[1].trim())}</a>` : ''}`;

export default (c) => ({
  path: '/',
  title: `${c.name}: proof your solar is paying you back`,
  description: `${c.name} is building an independent check for Nigerian businesses with solar: any-brand inverter data, the installer's promises and your bills, compared every day, with alerts, a savings ledger and evidence for warranty claims and invoice disputes. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Proof your solar is <em>paying you back.</em></h1>
      <p class="lede">${c.name} gives Nigerian businesses an independent record of whether their solar is delivering what was promised. It collects data from any inverter brand, reads the installer's proposal, PPA or lease and your power and diesel bills, then compares the promised output and savings with what actually happened. When a system falls short, it tells you early, explains the likely cause, and builds the evidence for a warranty claim, an invoice dispute or a board report.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional business with seven sites, sample readings and sample prices.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Businesses with many sites</li>
      <li>${icon('receipt')}Businesses on a PPA or lease</li>
      <li>${icon('users')}Facility managers &amp; landlords</li>
      <li>${icon('scale')}Lenders &amp; investors (later)</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Any brand</b><p>Every site and every inverter in one place. ${badge('dev')}</p></div>
      <div class="hl"><b>Against the promise</b><p>Output and savings measured against the proposal. ${badge('dev')}</p></div>
      <div class="hl"><b>Fair to the weather</b><p>Expected output adjusted for each site's sunshine. ${badge('dev')}</p></div>
      <div class="hl"><b>Evidence, ready</b><p>Packs for claims, disputes and board reports. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The market</span><h2>Solar is going up fast. <em>Checking it hasn't kept up.</em></h2>
      <p class="lede">Nigerian businesses are installing solar to cut diesel and grid costs. Whether a system delivers what was promised usually depends on the dashboard of the company that sold it.</p></div>
    <div class="facts-grid f4">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Oversight is thin</h3><p class="muted">${esc(OVERSIGHT.text)} (<a class="text-link" href="${OVERSIGHT.url}" rel="noopener" target="_blank">${esc(OVERSIGHT.source)}</a>). A business can't wait for a regulator to notice its system is underperforming.</p></div>
      <div><h3>A quiet shortfall costs real money</h3><p class="muted">A system that delivers less than promised doesn't switch off; the generator just runs a little longer and the grid bill creeps up. ${esc(c.name)} is built to show that gap in naira, site by site, every month.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>Know what you're getting, <em>not just what you were sold.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Each inverter brand has its own app, and none of them shows every site.</span></li>
        <li>${icon('x')}<span>The proposal's promised output sits in a PDF nobody checks against.</span></li>
        <li>${icon('x')}<span>Problems show up as higher diesel bills, weeks later.</span></li>
        <li>${icon('x')}<span>PPA and lease invoices are paid as billed.</span></li>
        <li>${icon('x')}<span>A warranty claim starts with hunting for documents.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Every site's daily output in one place, whatever the brand.</span></li>
        <li>${icon('check')}<span>Output, backup hours and savings compared with the proposal.</span></li>
        <li>${icon('check')}<span>An alert as soon as a site falls behind, with the likely cause.</span></li>
        <li>${icon('check')}<span>Invoices checked against metered energy.</span></li>
        <li>${icon('check')}<span>An evidence pack and a drafted letter, ready to send.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five checks on every system.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#data-intake"><div class="ico">${icon('plug')}</div><h3>Any-brand data intake</h3><p class="muted">Connects to common inverter monitoring portals or takes exported files, so every site is in one place.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#promise-vs-actual"><div class="ico c">${icon('doc')}</div><h3>Promise vs actual</h3><p class="muted">Reads the proposal or PPA and compares promised kWh, battery backup hours and savings with real output.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#alerts"><div class="ico">${icon('bell')}</div><h3>Underperformance alerts</h3><p class="muted">Flags drops in output and suggests likely causes: dirty panels, shading, a failing battery or inverter, or mismatched parts.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#savings-ledger"><div class="ico c">${icon('fuel')}</div><h3>Savings ledger</h3><p class="muted">Monthly savings against diesel and grid power, worked out from your own fuel and electricity bills.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#claims"><div class="ico">${icon('receipt')}</div><h3>Claims and PPA checks</h3><p class="muted">Evidence packs for warranty claims, and PPA or lease invoices checked against metered energy.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample sites</h3><p class="muted">Seven fictional sites, one month of readings: change the prices and the alert line, and build evidence packs.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From inverter data <em>to evidence you can use.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Connect</h3><p>Link each site's monitoring portal, or upload exported files.</p></li>
      <li><h3>Read the promise</h3><p>The proposal, PPA or lease and your bills set the baseline.</p></li>
      <li><h3>Check daily</h3><p>Output compared with what the weather allowed.</p></li>
      <li><h3>Explain</h3><p>An alert with the likely cause and what to do next.</p></li>
      <li><h3>Act</h3><p>An evidence pack for the installer, the lessor or your board.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Underperformance alerts</span>
      <h2>Catch it the week it happens, <em>not at the year-end review.</em></h2>
      <p class="lede">${esc(c.name)} compares each day's output with what that day's sunshine should have produced. A sudden drop points to an inverter; a slow slide points to dust; a site that has always been low points to the parts. Each alert says which, how sure it is, and what to do.</p>
      <a class="arrow-link" href="/demo/">See the alerts in the demo</a>
    </div>
    <div class="reveal">${inverterVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${promiseVisual()}</div>
    <div>
      <span class="label">Promise vs actual</span>
      <h2>Was it built <em>the way it was sold?</em></h2>
      <p class="lede">The proposal says how many panels of what size, how many kWh a month, how many hours of backup. ${esc(c.name)} reads those promises and holds the system to them, and checks that the parts match their datasheets.</p>
      <a class="arrow-link" href="/product/#promise-vs-actual">How the comparison will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">PPA and lease checks</span>
      <h2>Pay for the power <em>you actually got.</em></h2>
      <p class="lede">On a PPA you pay per kWh; on many leases the provider guarantees a level of output. ${esc(c.name)} checks each invoice against metered energy and works out any credit due. As net billing grows, it will reconcile exported power too.</p>
      <a class="arrow-link" href="/product/#claims">See the claims and PPA checks</a>
    </div>
    <div class="reveal">${invoiceVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How businesses check their solar today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of checking a commercial solar system</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Inverter makers' apps</th><th scope="col">Installer dashboards</th><th scope="col">Platforms for developers and financiers</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Every brand and site in one view</th><td>${no('One brand')}</td><td>${part('Their own sites')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Output compared with the installer's promise</th><td>${no()}</td><td>${part('Varies')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Savings worked out from your own bills</th><td>${no()}</td><td>${part('Varies')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">PPA or lease invoices checked against the meter</th><td>${no()}</td><td>${no('Same company bills')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Independent of the company that sold the system</th><td>${part('Varies')}</td><td>${no()}</td><td>${part('Built for the funder')}</td><td class="col-us">${yes('Works for the buyer')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads the paperwork. <em>The numbers do the judging.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads proposals, PPAs, leases, DisCo bills and diesel receipts.</li><li>Suggests the likely cause of a shortfall from the pattern in the data.</li><li>Explains each finding in plain words.</li><li>Drafts claim and dispute letters for you to review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide the numbers: output, expected output and savings are calculated, not generated.</li><li>Accuse anyone: a cause is a likely explanation, with its confidence shown.</li><li>Send anything for you: every letter is a draft until you send it.</li><li>Fill in missing data: days without readings are shown as gaps.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${soilingVisual()}<p class="mock-caption">Sample data: a fictional site, sample readings and sample weather.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your energy data stays yours.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your business</h3><p class="muted">Readings, contracts, bills and findings are visible only to the people you invite. Installers see only what you choose to send them.</p></div>
      <div class="card reveal"><div class="ico c">${icon('doc')}</div><h3>Every finding shows its working</h3><p class="muted">Each alert lists the readings, weather and contract terms behind it, so anyone can check it.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Obligations under the Nigeria Data Protection Act 2023 will be reviewed before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Monthly, per site</h3><p class="for">A monthly fee for each site, with a one-off onboarding fee to read the contracts and set the baselines. Lenders would pay per portfolio.</p><p class="small muted mb-0">${icon('info')} Prices aren't set yet and will be tested in pilots.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Protect the savings <em>you paid for.</em></h2>
      <p class="lede">A system quietly delivering less than promised means more diesel and grid spending. ${esc(c.name)} plans to charge a monthly fee per site, so the cost of checking grows with the solar you own.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
