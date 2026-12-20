# Helioledger website: handoff

This site was built from *Helioledger: Business concept* (dated 17 Dec 2026). The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | Oyinkansola Adeboye, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. The concept document is credited to a different author, who is not listed as a founder; add anyone else who should be. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Domain** | `helioledger.top` | In your Spaceship account (registered 17 Dec 2026; auto-renew **off**, expires 17 Dec 2027). It has no web records yet, so the address does not open a site until it is connected to a host such as Vercel. `helioledger.site` was only a working value and was not bought. |
| **Business email** | `oyinkansola@helioledger.top` | Chosen by you on 20 Dec 2026. Not set up yet: create the mailbox (or forwarding) on `helioledger.top` before using it on forms or the AWS application. |
| **Company LinkedIn** | none | The concept mentions LinkedIn pages; none was verified, so none is linked. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |
| **Name** | Helioledger | Similar names exist (for example Helio Corporation, and Helio, a crypto payments product). A trademark check is advisable. |

## 2. Decisions and checks

- **Findings are evidence, not certification (most important).** Businesses may use findings in warranty claims, invoice disputes and lease credits. The site says throughout that expected output is a weather-adjusted estimate, that a likely cause is shown with its confidence and is not a confirmed fault, that missing data is shown as missing, and that Helioledger drafts letters but never sends anything itself. The Terms have a section "Findings are evidence; the decisions are yours", which advises confirming faults on site with a qualified engineer. Have a lawyer review this, along with the Privacy Policy and the rest of the Terms.
- **Data access (biggest risk).** The product depends on reading each site's inverter portal, logger or meter. Check each inverter maker's terms and API access, and what loggers older sites have, before promising "any brand". The site says connections will be read-only.
- **Installer pushback and baselines.** Installers may dispute the expected-output baseline. The site commits to weather adjustment and showing the working; agree how the baseline is set (proposal figures, irradiance source, losses) with pilot customers.
- **Accuracy.** The site claims no accuracy figure. It says weather adjustment and cause detection will be measured against site visits in pilots. The open questions on `/technology` say the same.
- **Net billing is early.** The Net Billing Regulations 2026 were issued in June 2026. Export reconciliation is marked *Roadmap*.
- **Prices.** The concept's prices are assumptions, and the site says **prices are not set**. Four plans are shown:
  - monthly per site (`?plan=site`), the featured plan
  - onboarding and contract reading (`?plan=onboarding`)
  - lenders and investors, portfolio data, marked *Roadmap* (`?plan=portfolio`)
  - pilot partners (`?plan=pilot`)
- **AWS status.** The concept's services are all marked *Proposed*:
  - IoT Core
  - Textract
  - Bedrock
  - Lambda
  - DynamoDB
  - S3
  - API Gateway

  I added five more, also *Proposed*:
  - Cognito (sign-in for each business's staff)
  - KMS (encryption keys)
  - EventBridge Scheduler (daily checks and monthly savings reports)
  - SES (alert and report emails)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Commitments not in the concept.** These are labelled on `/security` as design commitments. Confirm you are happy to stand behind them:
  - readings, contracts, bills and findings are private to the business; installers and lessors see only what the business chooses to send
  - every finding lists the readings, weather, prices and contract terms behind it
  - expected output is weather-adjusted, causes show confidence, and missing data is never filled in
  - Helioledger never sends a claim, disputes an invoice or contacts an installer without the business choosing to
  - inverter and logger connections are read-only
  - readings, contracts and bills are not used to train AI models
- **Roadmap items.** Net-billing export reconciliation, board and portfolio reports, and performance data for lenders and investors are marked *Roadmap*.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 17 Dec 2026, and the site says they describe the industry, not Helioledger:

- **₦247.67bn** of solar panel imports in Q3 2026 (Nairametrics, Dec 2026), against **₦92bn** in Q3 2025 (Legit.ng, Mar 2026).
- Installed solar capacity of about **1.19 GW** in 2025, up from 385 MW, with **20–30%** savings against diesel and PPAs below **US$0.15/kWh** (BusinessDay, Mar 2026; reporter's narration, no named source).
- Regulators' limited capacity to oversee tens of thousands of installations (BusinessDay, Jun 2026).
- The Net Billing Regulations 2026, issued 3 June 2026, covering Disco-connected systems of **50 kWp–1.5 MWp**, with home users not yet eligible; and one company CEO's estimate that about 90% of installed inverters cannot export, quoted as that person's estimate (ThisDay, Jun 2026).

**Not used:**

- A SaharaReporters article that timed out and a Guardian article that refused access, so neither could be checked.
- Competitor names. The comparison table compares ways of working instead: inverter makers' apps, installer dashboards, and platforms for developers and financiers.

**The demo** says on screen that everything in it is fictional:

- a fictional business (Palmview Group) with seven sites in Lagos, Abuja, Ibadan, Port Harcourt, Kano and Enugu, the cities used only for setting
- **sample prices**: diesel ₦1,150 a litre, grid power ₦210 a kWh and a generator yield of 3.2 kWh a litre, with diesel, grid and the alert line changeable; a PPA rate of ₦165 a kWh; a ₦4.2m lease with a 90% output guarantee and a ₦160 a kWh credit; none are quotes or current tariffs
- pre-set readings and weather, with fixed causes: dust (Abuja), a failed inverter (Ibadan), panels that don't match the proposal (Kano), a short battery (Port Harcourt), an invoice billed on the estimate (Lekki) and a logger gap (Enugu)
- no portal connected, no document read and no AI; explanations and letters come from fixed templates
- nothing sent to anyone

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Helioledger · www.helioledger.top · oyinkansola@helioledger.top
- founded 2026 · product in development · no customers · first market Nigeria
- AWS services proposed only · prices not set · findings are evidence; decisions are the business's

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
