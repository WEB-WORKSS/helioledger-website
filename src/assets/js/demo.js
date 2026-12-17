// Helioledger in-browser demo. Runs entirely on sample data from model.js.
// Nothing is fetched, read, analysed or sent. State lives in localStorage only.
import { DEFAULTS, SITES, MONTH, BUSINESS, DEAL, DAYS, siteById, month, alerts, STATUS, statusChip, invoiceCheck, leaseCheck, packFor, letter, kwh, ngn, ngnFull, pctOf, dayChart, promiseTable, savingsLedger } from './model.js';

const KEY = 'helioledger-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  bell: sv('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
  folder: sv('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  receipt: sv('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>')
};
const REASONS = ['Already fixed on site', 'Known and planned (for example, cleaning booked)', 'Site was closed or using less power', 'Disagree with the finding', 'Other'];
const PACK_STATE = { draft: ['s-watch', 'Draft'], sent: ['s-gap', 'Marked as sent'], resolved: ['s-ok', 'Resolved'] };

/* ---------------- State ---------------- */
const fresh = () => ({ v: 1, diesel: DEFAULTS.diesel, grid: DEFAULTS.grid, threshold: DEFAULTS.threshold, weather: DEFAULTS.weather, dismissed: {}, packs: {} });
let st = load();
let flash = null;
let dismissing = null;
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...fresh(), ...s }; } catch (e) { /* ignore */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
const S = () => ({ diesel: st.diesel, genYield: DEFAULTS.genYield, grid: st.grid, threshold: st.threshold, weather: st.weather });
function say(msg, bad = false) { flash = { msg, bad }; }
const aid = (x, a) => `${x.id}-${a.key}`;
const RANK = { ok: 0, gap: 1, watch: 2, under: 3 };
const live = (x) => alerts(x, S()).filter((a) => !st.dismissed[aid(x, a)]);
const statusOf = (x) => live(x).reduce((w, a) => (RANK[a.level] > RANK[w] ? a.level : w), 'ok');

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'site' && siteById(id)) return { view: 'site', id };
  if (view === 'savings') return { view: 'savings' };
  if (view === 'packs') return { view: 'packs' };
  return { view: 'sites' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const open = Object.values(st.packs).filter((p) => p.state !== 'resolved').length;
  const t = (hash, label, on, n) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${label}${n ? `<span class="count" aria-label="${n} open">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/sites', 'Sites', r.view === 'sites' || r.view === 'site', 0)}${t('#/savings', 'Savings', r.view === 'savings', 0)}${t('#/packs', 'Evidence packs', r.view === 'packs', open)}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><label for="s-diesel">Diesel price <span class="hint">₦ a litre</span></label><input id="s-diesel" type="number" inputmode="numeric" min="300" max="5000" step="10" value="${st.diesel}"></div>
    <div class="set"><label for="s-grid">Grid tariff <span class="hint">₦ a kWh</span></label><input id="s-grid" type="number" inputmode="numeric" min="20" max="1000" step="1" value="${st.grid}"></div>
    <div class="set"><label for="s-thr">Alert line <output id="s-thr-out" for="s-thr">${st.threshold}% below</output></label><input id="s-thr" type="range" min="5" max="25" step="1" value="${st.threshold}"></div>
    <div class="set"><span class="lbl" id="s-wx-l">Expected output</span><div class="seg-btns" role="group" aria-labelledby="s-wx-l"><button type="button" class="btn btn-line btn-sm" data-wx="on" aria-pressed="${st.weather}">Weather-adjusted</button><button type="button" class="btn btn-line btn-sm" data-wx="off" aria-pressed="${!st.weather}">Proposal average</button></div></div>
    <p class="small muted set-note">Sample prices. A generator is assumed to make ${DEFAULTS.genYield} kWh per litre of diesel. Weather-adjusted compares each day with what that day's sunshine allowed; proposal average compares it with the proposal's flat monthly figure.</p>
  </div>`;
}
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
const dealShort = { owned: 'Owned', ppa: 'PPA', lease: 'Lease' };

/* ---------------- Views ---------------- */
function viewSites() {
  const s = S();
  const rows = SITES.map((x) => ({ x, m: month(x, s), stt: statusOf(x) }));
  const action = rows.filter((r) => r.stt === 'under').length;
  const net = rows.reduce((a, r) => a + r.m.savings, 0);
  const lost = rows.reduce((a, r) => a + (r.m.cover >= 0.8 && r.m.ratio < 0.95 ? r.m.lost : 0), 0);
  const recover = invoiceCheck(siteById('S2'), s).amount + leaseCheck(siteById('S4'), s).credit;
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${BUSINESS} · ${MONTH}</h2><p class="muted">Seven fictional sites with solar, checked against their proposals, contracts and bills.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi alert"><span class="k">Need action</span><b>${action} of ${SITES.length}</b><span>sites, after dismissed alerts</span></div><div class="kpi good"><span class="k">Net savings</span><b>${ngn(net)}</b><span>this month, all sites</span></div><div class="kpi warn"><span class="k">Savings lost</span><b>${ngn(lost)}</b><span>to underperformance</span></div><div class="kpi"><span class="k">To recover</span><b>${ngn(recover)}</b><span>invoice and lease credit</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Sites</h3><p class="small muted mb-0">Output as a share of expected, ${st.weather ? 'adjusted for each site\'s weather' : 'against the proposal\'s monthly average'}; alert line ${st.threshold}% below.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample solar sites with output against expected, savings and status</caption>
      <thead><tr><th scope="col">Site</th><th scope="col">System</th><th scope="col" class="num">Output</th><th scope="col" class="num">Of expected</th><th scope="col" class="num">Net saving</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.map(({ x, m, stt }) => `<tr${stt === 'under' ? ' class="on"' : ''}><th scope="row">${esc(x.name)}<span class="reg">${esc(x.city)} · ${esc(x.kind)}</span></th><td>${x.kWp} kWp<span class="reg">${dealShort[x.deal]} · ${esc(x.installer)}</span></td><td class="num">${kwh(m.act)}</td><td class="num">${m.cover < 0.8 ? `${m.have}/${DAYS} days` : pctOf(m.ratio)}</td><td class="num">${ngn(m.savings)}</td><td>${statusChip(stt)}</td><td><a class="btn btn-line btn-sm" href="#/site/${x.id}">Open<span class="sr-only"> ${esc(x.name)}</span></a></td></tr>`).join('')}</tbody></table></div></div>`;
}

function contractCard(x) {
  const s = S();
  if (x.deal === 'ppa') {
    const v = invoiceCheck(x, s);
    return `<div class="card"><h3>${ICON.receipt} PPA invoice check</h3><table class="ledger cost"><caption class="sr-only">Invoice against meter for ${esc(x.name)}</caption><tbody>
      <tr><th scope="row">Billed on the ${MONTH} invoice</th><td class="num">${kwh(v.billed)}</td></tr>
      <tr><th scope="row">Recorded by the site meter</th><td class="num">${kwh(v.metered)}</td></tr>
      <tr class="sub"><th scope="row">Billed but not delivered</th><td class="num">${kwh(v.over)}</td></tr>
      <tr><th scope="row">At the PPA rate of ${ngnFull(v.rate)} a kWh</th><td class="num">${ngn(v.amount)}</td></tr></tbody></table>
      <p class="small muted mt-1 mb-0">The meter reading doesn't depend on your settings, so this amount stays the same.</p></div>`;
  }
  if (x.deal === 'lease') {
    const v = leaseCheck(x, s);
    return `<div class="card"><h3>${ICON.receipt} Lease guarantee check</h3><table class="ledger cost"><caption class="sr-only">Lease guarantee for ${esc(x.name)}</caption><tbody>
      <tr><th scope="row">Lease payment</th><td class="num">${ngn(x.leaseFee)}</td></tr>
      <tr><th scope="row">Guaranteed: ${v.pct}% of weather-adjusted expected</th><td class="num">${kwh(v.guaranteed)}</td></tr>
      <tr><th scope="row">Delivered</th><td class="num">${kwh(v.actual)}</td></tr>
      <tr class="sub"><th scope="row">Shortfall</th><td class="num">${kwh(v.short)}</td></tr>
      <tr class="total ${v.credit ? 'neg' : 'pos'}"><th scope="row">Credit due at ${ngnFull(v.rate)} a kWh</th><td class="num">${ngn(v.credit)}</td></tr></tbody></table>
      <p class="small muted mt-1 mb-0">The lease measures its guarantee against weather-adjusted output, whatever you choose above.</p></div>`;
  }
  return `<div class="card"><h3>${ICON.receipt} Contract</h3><p class="small mb-0">${esc(DEAL[x.deal])}, installed by ${esc(x.installer)} in ${esc(x.since)}. No invoices to check: the savings ledger compares diesel and grid costs only.</p></div>`;
}

function alertCard(x) {
  const s = S(), all = alerts(x, s);
  if (!all.length) return `<div class="card"><h3>${ICON.bell} Alerts</h3><p class="small mb-0">${ICON.check} No alerts this month at your current settings. Output, battery and invoices are in line with the contract.</p></div>`;
  return `<div class="card"><h3>${ICON.bell} Alerts</h3><ul class="alerts mt-1">${all.map((a) => {
    const id = aid(x, a), dis = st.dismissed[id], pk = st.packs[id]?.state, packable = a.level === 'under' || a.level === 'gap';
    if (dis) return `<li class="closed"><span><b class="t">${esc(a.title)}</b><span class="meta">Dismissed: ${esc(dis)}</span></span><span class="act"><button class="btn btn-line btn-sm" type="button" data-undismiss="${id}">Restore<span class="sr-only"> alert ${esc(a.title)}</span></button></span></li>`;
    const form = dismissing === id ? `<form class="dismiss" data-dismiss="${id}" novalidate><label for="dr-${id}">Why dismiss this alert? *</label><select id="dr-${id}" name="reason"><option value="">Choose a reason</option>${REASONS.map((r) => `<option>${esc(r)}</option>`).join('')}</select><span class="err" id="dr-${id}-err" aria-live="polite"></span><div class="btn-row"><button class="btn btn-primary btn-sm" type="submit">Dismiss alert</button><button class="btn btn-line btn-sm" type="button" data-act="cancel-dismiss">Cancel</button></div></form>` : '';
    return `<li class="${a.level === 'under' ? 'high' : a.level === 'watch' ? 'medium' : 'closed'}"><span><b class="t">${esc(a.title)}</b><span class="meta">Likely cause: ${esc(a.cause)} · confidence ${a.conf.toLowerCase()}</span></span>${statusChip(a.level)}<span class="txt">${esc(a.text)}</span><span class="txt"><b>What to do:</b> ${esc(a.action)}</span><span class="act">${pk ? `<a class="btn btn-line btn-sm" href="#/packs">Evidence pack: ${PACK_STATE[pk][1].toLowerCase()}</a>` : packable ? `<button class="btn btn-primary btn-sm" type="button" data-pack="${id}">Build evidence pack</button>` : ''}${dismissing === id ? '' : `<button class="btn btn-line btn-sm" type="button" data-dismissing="${id}">Dismiss…</button>`}</span>${form}</li>`;
  }).join('')}</ul></div>`;
}

function viewSite(id) {
  const x = siteById(id), s = S(), i = SITES.indexOf(x), m = month(x, s);
  const prev = SITES[(i + SITES.length - 1) % SITES.length], next = SITES[(i + 1) % SITES.length];
  return `<div class="demo-head"><a class="arrow-back" href="#/sites">${ICON.back}All sites</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/site/${prev.id}">Previous site</a><a class="btn btn-line btn-sm" href="#/site/${next.id}">Next site</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${x.id}</span><div><h2 class="demo-h" tabindex="-1">${esc(x.name)}, ${esc(x.city)}</h2><p class="muted">${esc(x.kind)} · ${x.kWp} kWp, ${x.inverters} inverter${x.inverters > 1 ? 's' : ''}${x.battery ? `, ${x.battery.kWh} kWh battery` : ''} · ${esc(DEAL[x.deal].toLowerCase())} · ${esc(x.installer)}, since ${esc(x.since)} · data: ${esc(x.source.charAt(0).toLowerCase() + x.source.slice(1))}</p></div>${statusChip(statusOf(x))}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.sun} Daily output, ${MONTH}</h3><p class="small muted">${m.cover < 0.8 ? `${m.have} of ${DAYS} days have data.` : `${kwh(m.act)} against ${kwh(m.exp)} expected: ${pctOf(m.ratio)}.`} Pre-set readings for the demo; in the product, from the site's inverters.</p>${dayChart(x, s)}</div>
        <div class="card"><h3>Promise vs actual</h3><p class="small muted">Promised figures from the proposal; savings at your prices.</p>${promiseTable(x, s)}</div>
        ${contractCard(x)}
      </div>
      <div class="col">
        ${alertCard(x)}
        <div class="card"><h3>Savings ledger</h3>${savingsLedger(x, s)}</div>
      </div>
    </div>`;
}

function viewSavings() {
  const s = S();
  let tAct = 0, tGross = 0, tPaid = 0, tNet = 0, tProm = 0, tLitres = 0;
  const rows = SITES.map((x) => {
    const m = month(x, s), litres = m.act * x.dieselShare / s.genYield;
    tAct += m.act; tGross += m.gross; tPaid += m.paid; tNet += m.savings; tProm += m.promisedSavings; tLitres += litres;
    const gap = m.savings - m.promisedSavings;
    return `<tr><th scope="row"><a href="#/site/${x.id}">${esc(x.name)}</a><span class="reg">${esc(x.city)} · ${dealShort[x.deal]}${m.cover < 1 ? ` · ${m.have} of ${DAYS} days` : ''}</span></th><td class="num">${kwh(m.act)}</td><td class="num">${Math.round(litres).toLocaleString('en-US')} L</td><td class="num">${ngn(m.gross)}</td><td class="num">${m.paid ? `−${ngn(m.paid)}` : '—'}</td><td class="num">${ngn(m.savings)}</td><td class="num">${ngn(m.promisedSavings)}</td><td class="num ${gap < 0 ? 'neg' : 'pos'}">${ngn(gap)}</td></tr>`;
  }).join('');
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Savings, ${MONTH}</h2><p class="muted">What solar saved each site against diesel and grid power, after PPA and lease payments, compared with the proposals.</p></div></div>
    ${flashHtml()}
    <div class="kpis"><div class="kpi"><span class="k">Solar energy used</span><b>${Math.round(tAct / 1000).toLocaleString('en-US')} MWh</b><span>all sites</span></div><div class="kpi"><span class="k">Diesel not burnt</span><b>${Math.round(tLitres).toLocaleString('en-US')} L</b><span>at ${DEFAULTS.genYield} kWh a litre</span></div><div class="kpi good"><span class="k">Net savings</span><b>${ngn(tNet)}</b><span>after ${ngn(tPaid)} in payments</span></div><div class="kpi ${tNet < tProm ? 'warn' : 'good'}"><span class="k">Against promise</span><b>${ngn(tNet - tProm)}</b><span>vs ${ngn(tProm)} promised</span></div></div>
    <div class="card flush"><div class="card-h"><h3>By site</h3><p class="small muted mb-0">At your prices: diesel ${ngnFull(st.diesel)} a litre, grid ${ngnFull(st.grid)} a kWh. Promised savings use the proposal's output at the same prices.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Savings by site against the proposals</caption>
      <thead><tr><th scope="col">Site</th><th scope="col" class="num">Solar used</th><th scope="col" class="num">Diesel saved</th><th scope="col" class="num">Gross saving</th><th scope="col" class="num">Payments</th><th scope="col" class="num">Net saving</th><th scope="col" class="num">Promised</th><th scope="col" class="num">Difference</th></tr></thead>
      <tbody>${rows}</tbody><tfoot><tr><th scope="row">All sites</th><td class="num">${kwh(tAct)}</td><td class="num">${Math.round(tLitres).toLocaleString('en-US')} L</td><td class="num">${ngn(tGross)}</td><td class="num">−${ngn(tPaid)}</td><td class="num">${ngn(tNet)}</td><td class="num">${ngn(tProm)}</td><td class="num ${tNet < tProm ? 'neg' : 'pos'}">${ngn(tNet - tProm)}</td></tr></tfoot></table></div></div>
    <p class="small muted">The school in Enugu has only ${month(siteById('S7'), s).have} days of data this month, so its saving looks lower than it really is.</p>`;
}

function findAlert(id) {
  const [sid, key] = id.split('-'), x = siteById(sid), saved = st.packs[id]?.s || DEFAULTS;
  const now = alerts(x, S()).find((y) => y.key === key);
  return { x, a: now || alerts(x, saved).find((y) => y.key === key), current: !!now };
}

function viewPacks() {
  const ids = Object.keys(st.packs);
  const cards = ids.map((id) => {
    const { x, a, current } = findAlert(id);
    if (!a) return '';
    const p = packFor(x, a, S()), state = st.packs[id].state;
    return `<article class="card pack"><div class="plot-head"><div><b>${esc(p.kind)}: ${esc(x.name)}, ${esc(x.city)}</b><span class="reg">${esc(a.title)} · to ${esc(x.installer)}${p.amount ? ` · ${esc(p.amountLabel.toLowerCase())}: ${ngn(p.amount)}` : ''}</span></div><span class="verdict ${PACK_STATE[state][0]}">${PACK_STATE[state][1]}</span></div>
      ${current ? '' : '<p class="flash bad">This alert doesn\'t appear at your current settings. The pack shows the finding as it was when you built the pack.</p>'}
      <div class="demo-grid"><div class="col"><div><h4>In the pack</h4><ul class="checklist">${p.docs.map(([d, n]) => `<li><span><b>${esc(d)}</b>${esc(n)}</span></li>`).join('')}</ul></div></div>
      <div class="col"><div><h4>Drafted letter</h4><pre class="letter">${esc(letter(p, S()))}</pre></div></div></div>
      <div class="btn-row mt-1">${state === 'draft' ? `<button class="btn btn-primary btn-sm" type="button" data-sent="${id}">Mark as sent</button>` : ''}${state !== 'resolved' ? `<button class="btn btn-line btn-sm" type="button" data-resolve="${id}">Mark resolved</button>` : `<button class="btn btn-line btn-sm" type="button" data-reopen="${id}">Reopen</button>`}<a class="btn btn-line btn-sm" href="#/site/${x.id}">Open site</a><button class="btn btn-line btn-sm" type="button" data-delpack="${id}">Delete pack</button></div>
      <p class="small muted mt-1 mb-0">Nothing is sent from the demo. In the product, you review the letter and send it yourself.</p></article>`;
  }).join('');
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Evidence packs</h2><p class="muted">Packs you've built from alerts, with the documents to attach and a drafted letter to review.</p></div></div>
    ${flashHtml()}
    ${ids.length ? cards : `<div class="card"><p class="mb-0">No evidence packs yet. Open a site with an alert, such as the <a class="text-link" href="#/site/S4">Ibadan factory</a> or the <a class="text-link" href="#/site/S2">Lekki hotel</a>, and choose <b>Build evidence pack</b>.</p></div>`}`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'site' ? viewSite(r.id) : r.view === 'savings' ? viewSavings() : r.view === 'packs' ? viewPacks() : viewSites();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => app.querySelector(sel)?.focus();

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;
  if (d.act === 'reset') { st = fresh(); dismissing = null; save(); say('Demo reset. Prices, settings, dismissed alerts and evidence packs are back to the start.'); render(true); return; }
  if (d.wx) { st.weather = d.wx === 'on'; save(); say(st.weather ? 'Expected output now adjusts for each site\'s weather.' : 'Expected output now uses the proposal\'s flat monthly average, with no weather adjustment.'); render(); keepFocus(`[data-wx="${d.wx}"]`); return; }
  if (d.pack) { st.packs[d.pack] = { state: 'draft', s: S() }; const { x, a } = findAlert(d.pack); save(); say(`Evidence pack started for ${x.name}: “${a.title}”. See the Evidence packs tab.`); render(true); return; }
  if (d.dismissing) { dismissing = d.dismissing; render(); keepFocus(`#dr-${d.dismissing}`); return; }
  if (d.act === 'cancel-dismiss') { const id = dismissing; dismissing = null; render(); keepFocus(`[data-dismissing="${id}"]`); return; }
  if (d.undismiss) { delete st.dismissed[d.undismiss]; save(); say('Alert restored.'); render(true); return; }
  if (d.sent) { st.packs[d.sent].state = 'sent'; save(); say('Marked as sent. Nothing was sent from the demo.'); render(true); return; }
  if (d.resolve) { st.packs[d.resolve].state = 'resolved'; save(); say('Marked as resolved.'); render(true); return; }
  if (d.reopen) { st.packs[d.reopen].state = 'draft'; save(); say('Reopened as a draft.'); render(true); return; }
  if (d.delpack) { delete st.packs[d.delpack]; save(); say('Evidence pack deleted.'); render(true); }
});

app.addEventListener('input', (e) => {
  if (e.target.id === 's-thr') app.querySelector('#s-thr-out').textContent = `${e.target.value}% below`;
});

app.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 's-thr') { st.threshold = Number(t.value); save(); say(`Alert line set to ${st.threshold}% below expected.`); render(); keepFocus('#s-thr'); return; }
  if (t.id === 's-diesel') {
    const v = Math.round(Number(t.value));
    if (!(v >= 300 && v <= 5000)) { say('Enter a diesel price between ₦300 and ₦5,000 a litre.', true); render(); keepFocus('#s-diesel'); return; }
    st.diesel = v; save(); say(`Diesel price set to ${ngnFull(v)} a litre. Every saving has been recalculated.`); render(); keepFocus('#s-diesel'); return;
  }
  if (t.id === 's-grid') {
    const v = Math.round(Number(t.value));
    if (!(v >= 20 && v <= 1000)) { say('Enter a grid tariff between ₦20 and ₦1,000 a kWh.', true); render(); keepFocus('#s-grid'); return; }
    st.grid = v; save(); say(`Grid tariff set to ${ngnFull(v)} a kWh. Every saving has been recalculated.`); render(); keepFocus('#s-grid');
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, id = f.dataset.dismiss;
  if (!id) return;
  const reason = f.reason.value, err = f.querySelector('.err');
  if (!reason) { err.textContent = 'Choose a reason, so the record shows why.'; f.reason.setAttribute('aria-invalid', 'true'); f.reason.focus(); return; }
  st.dismissed[id] = reason; dismissing = null; save(); say(`Alert dismissed. Reason recorded: ${reason}. You can restore it at any time.`); render(true);
});

window.addEventListener('hashchange', () => { dismissing = null; render(true); });
render(false);
