import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and fair findings',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each business's energy data, contracts and bills private, show the working behind every finding, treat installers fairly, and never send anything on a business's behalf, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your data stays yours. <em>Our findings show their working.</em></h1>
    <p class="lede">Businesses will trust ${esc(c.name)} with their energy data, their contracts and their bills, and will use its findings in conversations with installers and lessors. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your business</h3><p>Readings, contracts, bills and findings belong to your business and are visible only to the people you invite. Installers and lessors see only what you choose to send them.</p></div>
      <div class="card"><div class="ico c">${icon('doc')}</div><h3>Every finding shows its working</h3><p>Each alert and saving lists the readings, weather, prices and contract terms behind it, so you, your installer or your auditor can check it.</p></div>
      <div class="card"><div class="ico">${icon('sun')}</div><h3>Fair to installers</h3><p>Expected output is adjusted for each site's actual weather, a likely cause is shown with its confidence, and missing data is shown as missing, never filled in.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>You decide what is sent</h3><p>${esc(c.name)} drafts letters and evidence packs. It never sends a claim, disputes an invoice or contacts an installer without you choosing to.</p></div>
      <div class="card"><div class="ico">${icon('plug')}</div><h3>Read-only connections</h3><p>Inverter portals and loggers will be connected to read data only. ${esc(c.name)} will not change any setting on your equipment.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Not used to train models</h3><p>Your readings, contracts and bills are not used to train AI models, ours or anyone else's.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read contracts, bills and receipts, and Amazon Bedrock to explain findings and draft letters. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read proposals, PPAs, leases, DisCo bills and diesel receipts.</li><li>Suggest the likely cause of a shortfall from the pattern in the data.</li><li>Explain findings in plain words.</li><li>Draft claim and dispute letters for you to review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Calculate expected output, savings or amounts owed: those are worked out by fixed formulas.</li><li>Fill in readings, prices or contract terms it doesn't have.</li><li>Present a likely cause as a fact, or accuse anyone of fraud.</li><li>Send anything on your behalf.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Account holders' names, emails and phone numbers</th><td>Sign-in and alerts</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Inverter and meter readings</th><td>Daily checks and alerts</td><td>Read-only connections; private to the business</td></tr>
          <tr><th scope="row">Proposals, PPAs and leases</th><td>Promised output, prices and guarantees</td><td>Stored as received, encrypted, private to the business</td></tr>
          <tr><th scope="row">DisCo bills and diesel receipts</th><td>Savings ledger</td><td>Private to the business and encrypted; not shared or used to train models</td></tr>
          <tr><th scope="row">Site photos and fault logs</th><td>Evidence packs</td><td>Kept with the date they were added; shared only when you send a pack</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real system; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Accuracy.</b> How often the suggested causes are right, and how well the weather adjustment holds up in a dispute, hasn't been measured. Pilots will measure it.</span></li>
      <li>${icon('clock')}<span><b>Data connections.</b> Which inverter portals can be connected, and on what terms, is not settled.</span></li>
      <li>${icon('clock')}<span><b>Personal data obligations.</b> What the Nigeria Data Protection Act 2023 requires still has to be reviewed with legal advice.</span></li>
      <li>${icon('clock')}<span><b>Data location and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
