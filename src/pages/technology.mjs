import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['AWS IoT Core', 'Receives inverter and meter readings from sites, data loggers and monitoring portals.'],
  ['Amazon Textract', 'Reads installer proposals, PPAs, leases, lease and PPA invoices, DisCo bills and diesel receipts.'],
  ['Amazon Bedrock', 'Compares promised and actual performance, explains likely causes in plain words and drafts claim letters for review.'],
  ['AWS Lambda', 'Runs the daily performance checks, weather adjustment, savings calculations, invoice checks and alerts.'],
  ['Amazon DynamoDB', 'Stores sites, contracts, readings, tariffs, prices and alert history.'],
  ['Amazon S3', 'Stores contracts, bills, photos and evidence packs as received.'],
  ['Amazon API Gateway', 'Serves the business dashboard and file uploads, and later lender integrations.'],
  ['Amazon Cognito', 'Sign-in for each business and the people it invites, with each business\'s data kept private.'],
  ['AWS KMS', 'Manages the keys that encrypt stored data.'],
  ['Amazon EventBridge Scheduler', 'Runs the daily checks and monthly savings reports.'],
  ['Amazon SES', 'Sends alert and report emails.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 7;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: AWS IoT Core for inverter data, Amazon Textract for contracts and bills, Amazon Bedrock to explain shortfalls and draft letters, AWS Lambda for daily checks, and DynamoDB, S3 and API Gateway behind the dashboard. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking solar.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no inverter portal is connected, no document is read, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a site would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 520" role="img" aria-labelledby="arch-t arch-d" font-family="Source Sans 3, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Inverter monitoring portals and on-site data loggers send readings to AWS IoT Core. The business web app, and later lenders, connect through Amazon API Gateway, with sign-in through Amazon Cognito. AWS Lambda runs the daily checks, using daily sunshine data for each site from an outside weather source. Lambda uses Amazon Textract to read proposals, contracts, bills and receipts, and Amazon Bedrock to explain likely causes and draft letters. Documents and evidence packs are stored in Amazon S3, encrypted with AWS KMS, and sites, contracts, readings, tariffs and alerts are kept in Amazon DynamoDB. Amazon EventBridge Scheduler runs the daily checks and Amazon SES emails alerts and reports. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5b6b66"/></marker></defs>
        <g fill="#fff" stroke="#b5c2bc" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="260" width="160" height="66" rx="10"/><rect x="20" y="380" width="160" height="66" rx="10" stroke-dasharray="5 4"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="290" width="170" height="66" rx="10"/>
          <rect x="425" y="20" width="170" height="66" rx="10" fill="#e1f2ea"/>
          <rect x="425" y="146" width="170" height="70" rx="10"/>
          <rect x="640" y="20" width="320" height="62" rx="10"/><rect x="640" y="104" width="320" height="62" rx="10"/><rect x="640" y="188" width="320" height="62" rx="10"/><rect x="640" y="272" width="320" height="62" rx="10"/>
          <rect x="220" y="400" width="375" height="62" rx="10"/><rect x="640" y="400" width="320" height="62" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#14211f">
          <text x="100" y="70" text-anchor="middle">Inverter portals</text><text x="100" y="180" text-anchor="middle">Site data loggers</text><text x="100" y="290" text-anchor="middle">Business web app</text><text x="100" y="410" text-anchor="middle">Lenders</text>
          <text x="305" y="125" text-anchor="middle">AWS IoT Core</text><text x="305" y="320" text-anchor="middle">API Gateway</text>
          <text x="510" y="48" text-anchor="middle">Weather data</text>
          <text x="510" y="178" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="132" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="216" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="300" text-anchor="middle">Amazon DynamoDB</text>
          <text x="407" y="428" text-anchor="middle">EventBridge Scheduler + Amazon SES</text>
          <text x="800" y="428" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5b6b66">
          <text x="100" y="90" text-anchor="middle">any brand, via APIs</text>
          <text x="100" y="200" text-anchor="middle">for offline inverters</text>
          <text x="100" y="310" text-anchor="middle">sites, contracts, bills</text>
          <text x="100" y="430" text-anchor="middle">portfolio data, later</text>
          <text x="305" y="145" text-anchor="middle">readings from sites</text>
          <text x="305" y="340" text-anchor="middle">app, uploads, API</text>
          <text x="510" y="68" text-anchor="middle">daily sunshine per site</text>
          <text x="510" y="198" text-anchor="middle">daily checks · savings</text>
          <text x="800" y="68" text-anchor="middle">proposals, PPAs, leases, bills, receipts</text>
          <text x="800" y="152" text-anchor="middle">likely causes, explanations, draft letters</text>
          <text x="800" y="236" text-anchor="middle">contracts, bills, photos, evidence packs</text>
          <text x="800" y="320" text-anchor="middle">sites, contracts, readings, tariffs, alerts</text>
          <text x="407" y="448" text-anchor="middle">daily checks, alert and report emails</text>
          <text x="800" y="448" text-anchor="middle">sign-in, monitoring, audit</text>
        </g>
        <g stroke="#5b6b66" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 183 C200 183 200 136 218 136"/>
          <path d="M180 293 C200 293 200 318 218 318"/>
          <path d="M180 413 C200 413 200 334 218 334" stroke-dasharray="5 4"/>
          <path d="M390 128 C408 128 405 170 423 170"/>
          <path d="M390 323 C408 323 405 200 423 200"/>
          <path d="M510 86 L510 144"/>
          <path d="M595 160 C618 160 618 51 638 51"/><path d="M595 170 C620 170 620 135 638 135"/><path d="M595 190 C620 190 620 219 638 219"/><path d="M595 204 C618 204 618 303 638 303"/>
          <path d="M510 398 L510 218"/>
        </g>
        <g fill="#0f7b5f" font-size="11" font-weight="700"><text x="20" y="500">All services: Proposed · Shaded: outside data source · Dashed: future connection · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover sign-in, encryption, scheduling, email and monitoring.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('chart')}</div><h3>Arithmetic isn't AI</h3><p>Expected output, the weather adjustment, savings and invoice checks are calculated in Lambda. Bedrock explains the result and drafts letters; it doesn't produce the numbers.</p></div>
      <div class="card reveal"><div class="ico">${icon('sun')}</div><h3>Fair to both sides</h3><p>Every comparison is adjusted for the site's actual sunshine, and the adjustment is shown, so a cloudy month isn't blamed on the installer.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>You send the letter</h3><p>${esc(c.name)} drafts claims and disputes. It never sends one, or contacts an installer, without the business choosing to.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Data access</h3><p class="muted mb-0">Some inverters have no internet connection or a closed portal. Which portals can be connected, and which loggers to support for the rest, is still to be tested.</p></div>
      <div class="card"><h3>Fair baselines</h3><p class="muted mb-0">Promised output depends on weather and on how much power the site uses. How well the adjustment holds up when an installer disputes it is something pilots have to show.</p></div>
      <div class="card"><h3>Cause accuracy</h3><p class="muted mb-0">We haven't measured how often the suggested cause turns out to be right. Until we have, every cause is shown with a confidence level and a suggestion to confirm on site.</p></div>
      <div class="card"><h3>Net billing</h3><p class="muted mb-0">Net billing under NERC's 2026 regulations is new, and many inverters can't export yet. Export reconciliation is on the roadmap, and the AWS Region for data isn't chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for businesses in Nigeria willing to connect their solar data and contracts and compare our findings with what their sites really delivered.')}
`
});
