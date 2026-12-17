// Published figures used on the site. Each was checked against the linked page
// on 17 Dec 2026. They describe Nigeria's solar market and its rules, not
// Helioledger's results.

export const URLS = {
  nairametrics: 'https://nairametrics.com/2026/12/10/nigeria-spends-n247-67-billion-importing-solar-panels-china-supplies-93/',
  legit: 'https://www.legit.ng/business-economy/energy/1703439-electricity-woes-push-nigerians-spend-n435bn-29-million-solar-panels-in-2025',
  bdCapacity: 'https://businessday.ng/?p=1099640',
  bdOversight: 'https://businessday.ng/?p=1140008',
  thisday: 'https://www.thisdaylive.com/2026/06/23/infrastructure-gap-casts-gloom-over-new-solar-to-grid-policy/'
};

export const STATS = [
  { figure: '₦247.67bn', text: 'of solar panels imported into Nigeria in the third quarter of 2026, in Nairametrics\' analysis of National Bureau of Statistics data. Legit.ng reported ₦92bn for the third quarter of 2025.', source: 'Nairametrics, Dec 2026; Legit.ng, Mar 2026', url: URLS.nairametrics, url2: URLS.legit },
  { figure: '1.19 GW', text: 'of solar capacity in Nigeria by 2025, up from about 385 MW in 2024, with off-grid, mini-grid, home and commercial rooftop systems making up roughly 96%.', source: 'BusinessDay, Mar 2026', url: URLS.bdCapacity },
  { figure: '20–30%', text: 'energy cost savings against diesel reported by commercial and industrial users with on-site renewables, under power purchase agreements priced below US$0.15 per kWh.', source: 'BusinessDay, Mar 2026', url: URLS.bdCapacity },
  { figure: '50 kWp–1.5 MWp', text: 'systems connected to a distribution company can sell surplus power to the grid under NERC\'s Net Billing Regulations 2026, issued on 3 June 2026. Home users are not yet eligible.', source: 'ThisDay, Jun 2026', url: URLS.thisday }
];

export const OVERSIGHT = {
  text: 'BusinessDay reported in June 2026 that enforcement capacity remains limited relative to the size of Nigeria\'s solar market, and that monitoring tens of thousands of installations is a considerable challenge.',
  source: 'BusinessDay, Jun 2026', url: URLS.bdOversight
};

export const NETBILL = {
  text: 'In the same ThisDay report, the chief executive of a solar company estimated that about 90% of inverters in Nigeria today cannot feed power into the grid.',
  source: 'ThisDay, Jun 2026', url: URLS.thisday
};

export const SOURCE_NOTE = 'These figures describe Nigeria\'s solar market and its rules as reported in 2026. They are not results achieved by Helioledger, which has no customers yet.';
