import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, OVERSIGHT, URLS } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source.split(';')[0])}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian energy-tech startup building software that tells businesses whether their solar systems deliver the power and savings they were promised.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Solar should pay back <em>what it promised.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian energy-tech company building software that tells businesses whether their solar systems are delivering the power and savings they were promised, and gives them the evidence to act when they aren't.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigerian businesses are installing solar quickly to escape diesel and unreliable grid power. Nigeria imported ${esc(STATS[0].figure)} of solar panels in the third quarter of 2026 ${src(STATS[0])}, against ₦92bn in the same quarter of 2025 (<a class="text-link" href="${URLS.legit}" rel="noopener" target="_blank">Legit.ng, Mar 2026</a>). Installed capacity reached about ${esc(STATS[1].figure)} in 2025 ${src(STATS[1])}.</p>
      <p>But many systems deliver less than promised, because of poor components or poor installation, and the business that paid has no independent way to check. ${esc(OVERSIGHT.text)} ${src(OVERSIGHT)}.</p>
      <p class="mb-0">Tools already exist for the developers and financiers who build and fund solar, and every inverter maker has an app for its own brand. What's missing is a check that works for the buyer, across every brand, against the installer's own promises and the business's own bills. That's what ${c.name} is building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Give every business that pays for solar an independent, honest record of what it is getting back.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Data intake, promise vs actual, alerts, the savings ledger and evidence packs; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Connect real sites with businesses in Nigeria; compare our findings with site visits and with what installers find; work with quality installers who want to prove their systems perform.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Net-billing export reconciliation, board and portfolio reports, and independent performance data for lenders and investors.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the working</h3><p>Every finding lists the readings, weather, prices and contract terms behind it.</p></div>
      <div class="card reveal"><div class="ico">${icon('sun')}</div><h3>Be fair to both sides</h3><p>Adjust for the weather, show confidence, and never fill in missing data.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>The decision is yours</h3><p>We find and explain. You decide what to send, to whom, and when.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for businesses with solar, facility managers and quality installers in Nigeria to pilot with.')}
`
});
