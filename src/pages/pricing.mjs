import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a monthly fee per site, onboarding, and portfolios for lenders',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly fee for each solar site, a one-off onboarding fee to read the contracts and set baselines, and per-portfolio pricing for lenders later. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per site, <em>like the solar itself.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Monthly, per site</h3>
        <p class="for">Businesses with solar at one or more sites, owned, leased or on a PPA.</p>
        <p><b>A monthly fee for each site</b> checked.</p>
        <ul>${li('Daily output against the proposal, adjusted for weather')}${li('Alerts with the likely cause')}${li('Monthly savings ledger from your own bills')}${li('Evidence packs and PPA or lease invoice checks')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=site">Pilot it on your sites</a>
      </article>
      <article class="plan">
        <h3>Onboarding</h3>
        <p class="for">Every new site.</p>
        <p><b>A one-off fee</b> to read the contracts and set the baselines.</p>
        <ul>${li('Proposal, PPA or lease read and checked')}${li('Inverter portals or loggers connected')}${li('Diesel and grid prices set from your bills')}</ul>
        <a class="btn btn-line" href="/contact/?plan=onboarding">Ask about onboarding</a>
      </article>
      <article class="plan">
        <h3>Lenders &amp; investors ${badge('roadmap')}</h3>
        <p class="for">Banks and funds financing commercial solar.</p>
        <p><b>Per portfolio</b>, for independent performance data across the systems they finance.</p>
        <ul>${li('The same checks across every financed site')}${li('Portfolio-level reporting')}${li('Planned after the first business pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=portfolio">Register interest</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first businesses to test ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any data is connected.</p>
        <ul>${li('A small number of sites to start')}${li('Findings compared with site visits')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Site checks</th><td>Businesses with solar</td><td>Per site, per month</td><td>Not set</td></tr>
          <tr><th scope="row">Onboarding</th><td>Businesses with solar</td><td>One-off, per site</td><td>Not set</td></tr>
          <tr><th scope="row">Portfolio data</th><td>Lenders and investors</td><td>Per portfolio</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} is paid by the business that owns or uses the solar, not by installers, so its findings work for the buyer.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Protect the savings <em>you paid for.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: a system quietly delivering less than promised means more diesel and more grid spending every month it goes unnoticed. Checking a site has to cost far less than the savings it protects.</p>
  </div>
</section>

${ctaBand()}
`
});
