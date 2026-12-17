// Helioledger demo model, shared by the site build (Node) and the in-browser demo.
// Everything here is SAMPLE DATA. The business, its sites, installers, contracts,
// readings, weather, invoices and battery tests are fictional. The diesel price,
// generator yield, grid tariff, PPA and lease terms are illustrative assumptions,
// not quotes and not current tariffs. No inverter portal is connected, no
// document is read and no AI runs: every reading and explanation is pre-set.

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const MONTH = 'November 2026';
export const DAYS = 30;
export const BUSINESS = 'Palmview Group';
export const DEFAULTS = { diesel: 1150, genYield: 3.2, grid: 210, threshold: 10, weather: true };

/* ---------------- Deterministic sample noise ---------------- */
function h(seed, d) {
  let x = (Math.imul(seed, 374761393) + Math.imul(d, 668265263)) | 0;
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/* ---------------- Sample sites ---------------- */
// yield: the proposal's promised kWh per kWp per day at its reference sunshine (refIrr, kWh/m²/day).
// irr: this month's average measured sunshine. dieselShare: share of solar energy that replaced diesel (the rest replaced grid power).
export const SITES = [
  { id: 'S1', seed: 11, name: 'Ikeja supermarket', city: 'Lagos', kind: 'Supermarket', kWp: 120, inverters: 2, deal: 'owned', installer: 'Installer A', since: 'March 2025', source: 'Inverter portal (brand A)', yield: 4.3, refIrr: 5.2, irr: 5.05, dieselShare: 0.6, cause: 'ok' },
  { id: 'S2', seed: 23, name: 'Lekki hotel', city: 'Lagos', kind: 'Hotel', kWp: 250, inverters: 3, deal: 'ppa', installer: 'Developer B', since: 'January 2026', source: 'Inverter portal (brand B) and site meter', yield: 4.3, refIrr: 5.2, irr: 5.0, dieselShare: 0.7, cause: 'ok', ppaRate: 165, invoiceKWh: 32250 },
  { id: 'S3', seed: 37, name: 'Wuse branch', city: 'Abuja', kind: 'Retail branch', kWp: 80, inverters: 1, deal: 'owned', installer: 'Installer C', since: 'June 2025', source: 'Exported CSV, uploaded weekly', yield: 4.6, refIrr: 5.6, irr: 4.8, dieselShare: 0.5, cause: 'soiling' },
  { id: 'S4', seed: 41, name: 'Ibadan factory', city: 'Ibadan', kind: 'Factory', kWp: 400, inverters: 4, deal: 'lease', installer: 'Lessor D', since: 'September 2025', source: 'Inverter portal (brand A)', yield: 4.3, refIrr: 5.3, irr: 5.1, dieselShare: 0.5, cause: 'inverter', leaseFee: 4200000, guarantee: 0.9, creditRate: 160 },
  { id: 'S5', seed: 53, name: 'Trans-Amadi clinic', city: 'Port Harcourt', kind: 'Private clinic', kWp: 60, inverters: 1, deal: 'owned', installer: 'Installer E', since: 'April 2026', source: 'Inverter portal (brand C)', yield: 4.0, refIrr: 4.8, irr: 4.6, dieselShare: 0.8, cause: 'battery', battery: { kWh: 200, load: 25, promisedH: 6, measuredH: 3.1, test: '14 November' } },
  { id: 'S6', seed: 67, name: 'Kano depot', city: 'Kano', kind: 'Distribution depot', kWp: 149.6, inverters: 2, deal: 'owned', installer: 'Installer F', since: 'February 2026', source: 'Inverter portal (brand B)', yield: 4.8, refIrr: 6.0, irr: 5.4, dieselShare: 0.9, cause: 'mismatch', panels: { promised: '272 × 550 W', seen: '272 × 450 W' } },
  { id: 'S7', seed: 79, name: 'Independence Layout school', city: 'Enugu', kind: 'School', kWp: 40, inverters: 1, deal: 'owned', installer: 'Installer G', since: 'August 2025', source: 'Data logger on site', yield: 4.2, refIrr: 5.0, irr: 4.9, dieselShare: 0.4, cause: 'gap', gapFrom: 20 }
];
export const siteById = (id) => SITES.find((x) => x.id === id);
export const DEAL = { owned: 'Owned outright', ppa: 'Power purchase agreement', lease: 'Lease' };

/* ---------------- Daily readings ---------------- */
function perf(site, d) {
  const n = (h(site.seed + 100, d) - 0.5) * 0.03;
  switch (site.cause) {
    case 'soiling': return 0.97 - 0.0072 * d + n;
    case 'inverter': return (d < 18 ? 0.975 : 0.73) + n;
    case 'mismatch': return 0.97 * 450 / 550 + n;
    default: return 0.975 + n;
  }
}
const cache = new Map();
export function days(site) {
  if (cache.has(site.id)) return cache.get(site.id);
  const out = [];
  for (let d = 1; d <= DAYS; d++) {
    const irr = site.irr * (0.82 + 0.36 * h(site.seed, d));
    const exp = site.kWp * site.yield * irr / site.refIrr;
    const has = !(site.gapFrom && d >= site.gapFrom);
    out.push({ d, irr, exp, plain: site.kWp * site.yield, act: has ? exp * perf(site, d) : null });
  }
  cache.set(site.id, out);
  return out;
}

/* ---------------- Monthly figures ---------------- */
export const avoidedPerKWh = (site, s) => site.dieselShare * (s.diesel / s.genYield) + (1 - site.dieselShare) * s.grid;

export function month(site, s) {
  const ds = days(site), have = ds.filter((x) => x.act !== null);
  const act = have.reduce((a, x) => a + x.act, 0);
  const expAdj = have.reduce((a, x) => a + x.exp, 0);
  const expPlain = have.reduce((a, x) => a + x.plain, 0);
  const exp = s.weather ? expAdj : expPlain;
  const promised = site.kWp * site.yield * DAYS;
  const cover = have.length / DAYS;
  const ratio = act / exp;
  const avoided = avoidedPerKWh(site, s);
  const gross = act * avoided;
  const paid = site.deal === 'ppa' ? site.invoiceKWh * site.ppaRate : site.deal === 'lease' ? site.leaseFee : 0;
  const promisedPaid = site.deal === 'ppa' ? promised * site.ppaRate : paid;
  const savings = gross - paid;
  const promisedSavings = promised * avoided - promisedPaid;
  const lost = Math.max(0, exp - act) * avoided;
  return { act, exp, expAdj, expPlain, promised, cover, have: have.length, ratio, avoided, gross, paid, savings, promisedSavings, lost };
}

/* ---------------- Contract checks ---------------- */
export function invoiceCheck(site, s) {
  if (site.deal !== 'ppa') return null;
  const m = month(site, s);
  const metered = Math.round(m.act);
  const over = site.invoiceKWh - metered;
  return { billed: site.invoiceKWh, metered, over, rate: site.ppaRate, amount: over * site.ppaRate, billedNgn: site.invoiceKWh * site.ppaRate, fairNgn: metered * site.ppaRate };
}
export function leaseCheck(site, s) {
  if (site.deal !== 'lease') return null;
  const m = month(site, { ...s, weather: true });
  const guaranteed = m.expAdj * site.guarantee;
  const short = Math.max(0, guaranteed - m.act);
  return { guaranteed, actual: m.act, short, rate: site.creditRate, credit: Math.round(short) * site.creditRate, pct: site.guarantee * 100 };
}

/* ---------------- Alerts and status ---------------- */
export const STATUS = {
  ok: ['s-ok', 'On track'],
  watch: ['s-watch', 'Watch'],
  under: ['s-under', 'Needs action'],
  gap: ['s-gap', 'Not enough data']
};
const RANK = { ok: 0, gap: 1, watch: 2, under: 3 };
const fmtDay = (d) => `${d} November`;

export function alerts(site, s) {
  const m = month(site, s), out = [];
  const thr = s.threshold / 100;
  if (m.cover < 0.8) {
    out.push({ key: 'gap', level: 'gap', title: 'Data stopped arriving', cause: 'Logger or internet connection down', conf: 'High',
      text: `The site's data logger stopped reporting on ${fmtDay(site.gapFrom)}. Only ${m.have} of ${DAYS} days have readings, so this month can't be judged fairly.`,
      action: 'Ask the school to check the logger\'s power and internet connection, then upload the missing days from the inverter\'s own memory.' });
    return out;
  }
  if (m.ratio < 1 - thr) {
    const pct = Math.round(m.ratio * 100);
    const c = {
      soiling: () => ({ title: 'Output falling day by day', cause: 'Dust on the panels', conf: 'Medium',
        text: `Output slid steadily through the month, from about 96% to about 76% of what the weather allowed, with no sudden drop. That pattern usually means dust building up on the panels; it is harmattan season. Overall the site made ${pct}% of the expected energy.`,
        action: 'Ask the maintenance contractor to clean the panels, then compare the next seven days with this week.' }),
      inverter: () => ({ title: 'Sudden drop from 18 November', cause: 'One inverter not producing', conf: 'High',
        text: `Output dropped by about a quarter on 18 November and stayed down. Inverter 3 of ${site.inverters} has reported no output since that day. Overall the site made ${pct}% of the expected energy.`,
        action: 'Raise a warranty claim for the inverter and claim the lease\'s performance credit for the shortfall.' }),
      mismatch: () => ({ title: 'Low every day since commissioning', cause: 'Panels don\'t match the proposal', conf: 'High',
        text: `Output has been about 80% of expected on sunny and cloudy days alike, from the first month. Nameplate photos show ${site.panels.seen} panels where the proposal lists ${site.panels.promised}. Overall the site made ${pct}% of the expected energy.`,
        action: 'Send the installer the proposal page, the nameplate photos and the daily readings, and ask for the panels to be replaced or the price adjusted.' })
    }[site.cause]?.() || { title: 'Output below expected', cause: 'Not yet clear', conf: 'Low', text: `The site made ${pct}% of the expected energy.`, action: 'Ask the installer to inspect the site.' };
    out.push({ key: 'energy', level: 'under', ...c });
  } else if (m.ratio < 1 - thr / 2) {
    out.push({ key: 'energy', level: 'watch', title: 'Slightly below expected', cause: 'Too early to say', conf: 'Low',
      text: `The site made ${Math.round(m.ratio * 100)}% of the expected energy: below normal, but not yet past your ${s.threshold}% alert line.`, action: 'Keep watching for another week.' });
  }
  if (site.battery && site.battery.measuredH < site.battery.promisedH * 0.8) {
    const b = site.battery;
    out.push({ key: 'battery', level: 'under', title: 'Battery backup much shorter than promised', cause: 'Battery failing or smaller than specified', conf: 'Medium',
      text: `Solar output is on track, but in the ${b.test} power cut the battery carried the ${b.load} kW night load for ${b.measuredH} hours. The proposal promised ${b.promisedH} hours.`,
      action: 'Raise a warranty claim for the battery with the test log, and ask the installer for the battery\'s own health report.' });
  }
  const inv = invoiceCheck(site, s);
  if (inv && inv.over > inv.metered * 0.02) {
    out.push({ key: 'invoice', level: 'under', title: 'Invoice above the meter', cause: 'Billed on the estimate, not the meter', conf: 'High',
      text: `The ${MONTH} invoice bills ${kwh(inv.billed)}, the proposal's monthly estimate. The site's meter recorded ${kwh(inv.metered)}. At ${ngnFull(inv.rate)} per kWh, that is ${ngn(inv.amount)} more than the energy delivered.`,
      action: 'Dispute the invoice with the meter readings and ask for a corrected invoice.' });
  }
  const lease = leaseCheck(site, s);
  if (lease && lease.short > 0) {
    out.push({ key: 'lease', level: 'under', title: 'Lease performance credit due', cause: 'Output below the lease guarantee', conf: 'High',
      text: `The lease guarantees ${lease.pct}% of weather-adjusted expected output: ${kwh(lease.guaranteed)} this month. The site made ${kwh(lease.actual)}. At ${ngnFull(lease.rate)} per kWh of shortfall, the credit due is ${ngn(lease.credit)}.`,
      action: 'Claim the credit against next month\'s lease invoice.' });
  }
  return out;
}

export function status(site, s) {
  const a = alerts(site, s);
  return a.reduce((w, x) => (RANK[x.level] > RANK[w] ? x.level : w), 'ok');
}
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Evidence packs ---------------- */
export function packFor(site, a, s) {
  const m = month(site, s);
  const base = [
    ['Proposal or contract', `${site.installer}, the pages with the promised output and terms`],
    ['Daily readings', `${MONTH}, ${m.have} days from ${site.source.charAt(0).toLowerCase() + site.source.slice(1)}`],
    ['Weather for the site', 'Daily sunshine for the month, used to adjust the expected output']
  ];
  const extra = {
    energy: site.cause === 'mismatch' ? [['Nameplate photos', `Panel labels showing ${site.panels.seen}`], ['Panel datasheet', 'The datasheet named in the proposal']] : site.cause === 'inverter' ? [['Inverter fault log', `Inverter 3 of ${site.inverters}, no output from 18 November`], ['Warranty card', 'Inverter serial number and warranty dates']] : [['Site photos', 'Recent photos of the panels']],
    battery: [['Outage test log', `${site.battery?.test || ''}: load, start and end time, state of charge`], ['Battery datasheet', 'Rated capacity and warranty terms']],
    invoice: [['The invoice', `${MONTH}, as received`], ['Meter readings', 'Start and end of the billing period']],
    lease: [['Lease guarantee clause', 'The guaranteed share of output and the credit rate']]
  }[a.key] || [];
  const amount = a.key === 'invoice' ? invoiceCheck(site, s).amount : a.key === 'lease' ? leaseCheck(site, s).credit : (a.key === 'battery' || a.key === 'gap') ? null : Math.round(m.lost);
  const kind = { energy: site.cause === 'soiling' ? 'Cleaning request' : site.cause === 'mismatch' ? 'Installer dispute' : 'Warranty claim', battery: 'Warranty claim', invoice: 'Invoice dispute', lease: 'Performance credit', gap: 'Data request' }[a.key];
  const amountLabel = { invoice: 'Billed above the meter', lease: 'Credit due' }[a.key] || 'Savings lost';
  return { id: `${site.id}-${a.key}`, site, a, kind, docs: [...base, ...extra], amount, amountLabel };
}

function askFor(site, a) {
  if (a.key === 'energy') return {
    soiling: 'clean the panels under the maintenance contract and confirm the date they were cleaned.',
    inverter: 'repair or replace inverter 3 under warranty and confirm when it will be back in service.',
    mismatch: `replace the panels with the ${site.panels?.promised} panels in the proposal, or adjust the price to match what was installed.`
  }[site.cause] || 'inspect the site and tell us what is causing the shortfall.';
  return {
    gap: 'help restore the data logger\'s connection and send the inverter\'s stored readings for the missing days.',
    battery: 'test the battery bank and repair or replace it under warranty, so it gives the backup in the proposal. Please also send the battery\'s own health report.',
    invoice: 'reissue the invoice for the metered energy.',
    lease: 'apply the credit to the next lease invoice.'
  }[a.key];
}

export function letter(p, s) {
  const { site, a } = p, to = site.installer;
  const amt = p.amount ? `\n\n${p.amountLabel} this month: ${ngnFull(p.amount)}.` : '';
  return `To: ${to}
Re: ${site.name}, ${site.city}: ${p.kind.toLowerCase()}, ${MONTH}

Dear ${to},

${a.text}${amt}

Please ${askFor(site, a)}

The attached evidence pack has ${p.docs.length} items: ${p.docs.map((d) => d[0].toLowerCase()).join(', ')}.

Please reply within 14 days.

${BUSINESS}`;
}

/* ---------------- Formatting ---------------- */
const commas = (n) => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const kwh = (n) => `${commas(n)} kWh`;
export const ngnFull = (n) => `${n < 0 ? '−' : ''}₦${commas(n)}`;
export const ngn = (n) => {
  const a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e6) return `${s}₦${(a / 1e6).toFixed(2)}m`;
  return `${s}₦${Math.round(a / 1000)}k`;
};
export const pctOf = (r) => `${Math.round(r * 100)}%`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
export function dayChart(site, s) {
  const ds = days(site), thr = 1 - s.threshold / 100;
  const W = 320, H = 130, top = Math.max(...ds.map((x) => Math.max(x.exp, x.plain, x.act || 0))) * 1.08;
  const bw = W / DAYS, y = (v) => H - (v / top) * H;
  const ref = (x) => (s.weather ? x.exp : x.plain);
  const bars = ds.map((x, i) => {
    if (x.act === null) return `<rect x="${(i * bw + 1).toFixed(1)}" y="0" width="${(bw - 2).toFixed(1)}" height="${H}" class="d-gap"/>`;
    const low = x.act < ref(x) * thr;
    return `<rect x="${(i * bw + 1).toFixed(1)}" y="${y(x.act).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - y(x.act)).toFixed(1)}" class="${low ? 'd-low' : 'd-ok'}"/>`;
  }).join('');
  const line = ds.map((x, i) => `${i ? 'L' : 'M'}${(i * bw + bw / 2).toFixed(1)} ${y(ref(x)).toFixed(1)}`).join(' ');
  const tline = ds.map((x, i) => `${i ? 'L' : 'M'}${(i * bw + bw / 2).toFixed(1)} ${y(ref(x) * thr).toFixed(1)}`).join(' ');
  const m = month(site, s);
  return `<svg class="dchart" viewBox="0 0 ${W} ${H + 16}" role="img" aria-label="Daily solar output for ${esc(site.name)} in ${MONTH}: ${kwh(m.act)} against ${kwh(m.exp)} expected${s.weather ? ' after adjusting for weather' : ''}, ${pctOf(m.ratio)}.">
    ${bars}<path d="${line}" class="d-exp"/><path d="${tline}" class="d-thr"/>
    <text x="0" y="${H + 13}" class="d-t">1 Nov</text><text x="${W / 2}" y="${H + 13}" class="d-t" text-anchor="middle">15 Nov</text><text x="${W}" y="${H + 13}" class="d-t" text-anchor="end">30 Nov</text>
  </svg><div class="key"><span><i class="k-ok"></i>Daily output</span><span><i class="k-low"></i>Below alert line</span><span><i class="k-exp"></i>Expected${s.weather ? ', weather-adjusted' : ', proposal average'}</span><span><i class="k-thr"></i>Alert line (−${s.threshold}%)</span>${site.gapFrom ? '<span><i class="k-gap"></i>No data</span>' : ''}</div>`;
}

export function promiseTable(site, s) {
  const m = month(site, s);
  const row = (k, p, a, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${k}</th><td class="num">${p}</td><td class="num">${a}</td></tr>`;
  const rows = [
    row('Energy this month', kwh(m.promised), m.cover < 0.8 ? `${kwh(m.act)}<br><span class="muted">${m.have} of ${DAYS} days</span>` : kwh(m.act), m.ratio < 1 - s.threshold / 100 && m.cover >= 0.8 ? 'bad' : ''),
    row(s.weather ? 'Expected, given this month\'s weather' : 'Expected, proposal average', '', kwh(m.exp)),
    row('Share of expected', '', m.cover < 0.8 ? '—' : pctOf(m.ratio), m.ratio < 1 - s.threshold / 100 && m.cover >= 0.8 ? 'bad' : '')
  ];
  if (site.battery) rows.push(row('Battery backup at night load', `${site.battery.promisedH} h`, `${site.battery.measuredH} h`, 'bad'));
  if (site.panels) rows.push(row('Panels', site.panels.promised, site.panels.seen, 'bad'));
  rows.push(row('Savings this month', ngn(m.promisedSavings), ngn(m.savings), m.savings < m.promisedSavings * 0.9 ? 'bad' : ''));
  return `<table class="ledger cmp-pa"><caption class="sr-only">Promised and actual for ${esc(site.name)}, ${MONTH}</caption><thead><tr><th scope="col"></th><th scope="col" class="num">Promised</th><th scope="col" class="num">Actual</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
}

export function savingsLedger(site, s) {
  const m = month(site, s);
  const row = (label, val, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${label}</th><td class="num">${val}</td></tr>`;
  const dieselKWh = m.act * site.dieselShare, gridKWh = m.act - dieselKWh;
  const litres = dieselKWh / s.genYield;
  return `<table class="ledger cost"><caption class="sr-only">Savings ledger for ${esc(site.name)}, ${MONTH}</caption><tbody>
    ${row(m.cover < 1 ? `Solar energy used (${m.have} of ${DAYS} days with data)` : 'Solar energy used', kwh(m.act))}
    ${row(`Diesel not burnt (${Math.round(site.dieselShare * 100)}% of solar, at ${s.genYield} kWh a litre)`, `${commas(litres)} L`)}
    ${row(`Diesel saved at ${ngnFull(s.diesel)} a litre`, ngn(litres * s.diesel))}
    ${row(`Grid power not bought (${commas(gridKWh)} kWh at ${ngnFull(s.grid)})`, ngn(gridKWh * s.grid))}
    ${row('Gross saving', ngn(m.gross), 'sub')}
    ${row(site.deal === 'ppa' ? `PPA invoice (${kwh(site.invoiceKWh)} at ${ngnFull(site.ppaRate)})` : site.deal === 'lease' ? 'Lease payment' : 'Contract payments', site.deal === 'owned' ? '—' : `−${ngn(m.paid)}`)}
    ${row('Net saving', ngn(m.savings), `total ${m.savings < m.promisedSavings * 0.9 ? 'thin' : 'pos'}`)}
    ${row('Promised in the proposal, at these prices', ngn(m.promisedSavings))}
    ${m.ratio < 0.95 && m.cover >= 0.8 ? row('Saving lost to underperformance', ngn(m.lost), 'total neg') : ''}
  </tbody></table>`;
}

export function alertList(site, s) {
  const a = alerts(site, s);
  if (!a.length) return `<ul class="alerts"><li class="closed"><span><b class="t">No alerts this month</b><span class="meta">Output, battery and invoices are in line with the contract.</span></span>${statusChip('ok')}</li></ul>`;
  return `<ul class="alerts">${a.map((x) => `<li class="${x.level === 'under' ? 'high' : x.level === 'watch' ? 'medium' : 'closed'}"><span><b class="t">${esc(x.title)}</b><span class="meta">Likely cause: ${esc(x.cause)} · confidence ${x.conf.toLowerCase()}</span></span>${statusChip(x.level)}<span class="txt">${esc(x.text)}</span></li>`).join('')}</ul>`;
}
