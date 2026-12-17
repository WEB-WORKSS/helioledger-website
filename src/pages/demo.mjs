import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample solar sites',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: seven fictional solar sites, one month of readings, compared with the installer's promises; change diesel and grid prices and the alert line, check a PPA invoice and build evidence packs.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check seven solar sites. <em>On sample data.</em></h1>
    <p class="lede">A fictional business has solar at seven sites across Nigeria. Open a site to see a month of daily output against what the weather allowed, the promise in the proposal, the savings ledger and any alerts; change diesel and grid prices and your alert line; check a PPA invoice; and build evidence packs with drafted letters.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The business, its sites, installers, contracts, readings, weather, invoices and battery tests are fictional; the cities are used only for setting. Diesel and grid prices, generator yield, PPA rates and lease terms are sample figures for illustration, not quotes and not current tariffs. No inverter portal is connected, no document is read and no AI runs: every reading is pre-set and every explanation and letter comes from a fixed template. Nothing is sent to anyone. ${c.name} itself is in development. Your settings and choices are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own sites?</h2><p>We're looking for businesses with solar in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=site">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
