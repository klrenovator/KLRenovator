# KL Renovator — Website SEO & Growth Audit

**Audit date:** 6 December 2026 (UTC)  
**Website:** https://www.klrenovator.com/  
**Scope:** Public website review, repository/source review, GSC/GA4 CSV exports, supplied analytics screenshots, GBP screenshot and owner-provided business instructions.  
**Status:** Evidence-based audit using supplied GSC exports and GA4/GBP screenshots. Screenshot values are visually read; exported CSV values are directly parsed. No website or code changes have been made.

## Executive summary

The site has a substantial air-conditioning (aircond/HVAC) content and technical foundation: service, price, tool, brand, problem, location and multilingual routes; visible WhatsApp/telephone CTAs; a public XML sitemap and bot-accessible robots.txt; and first-party project imagery. The core opportunity is to protect that investment while resolving factual inconsistency and validating performance against real account data.

The most concrete issue confirmed in this review is that the website presents **88+ reviews and 5.0/5**, while the supplied Google Business Profile screenshot shows **93 reviews and 4.9/5**. The 93 count is owner-confirmed and screenshot-supported. The rating mismatch should not be left as-is in public-facing review statements or structured data; however, the owner has asked that existing public claims remain unchanged. Updating the count to 93 is authorized; changing the rating from 5.0 to 4.9 requires a separate decision unless explicitly approved with the count update.

The sitemap uses one fixed `lastModified` value (`2026-08-05`) for a large set of unrelated pages. This is a source-code finding, and the live sitemap sample showed that same date. Do not bulk-stamp every URL with December's date. Use honest, per-page modification dates after genuine updates.

The website is overwhelmingly aircond-focused in the route structure reviewed. One article about **aircond installation timing during a home renovation** is still an aircond article and must not be deleted just because its URL/content mentions renovation. Remove only demonstrably non-aircond service offers/pages; maintain HVAC content that discusses renovation as context. Repository route inventory did not reveal a standalone home-renovation, plumbing, waterproofing or painting landing page. A full production crawl and sitemap inventory are still needed before deleting or redirecting any URL.

The supplied GSC exports now establish a usable baseline: **6,079 clicks / 452,536 impressions / 1.34% CTR** over 5 Sep–4 Dec 2026 and **9,425 clicks / 651,513 impressions / 1.45% CTR** over 5 Jun–4 Dec 2026. GSC also reports 18 404 URLs, 179 crawled-not-indexed URLs and 48 discovered-not-indexed URLs; individual affected URLs were not supplied. GA4 screenshots for 1 Jul–5 Dec show **20,838 sessions**, including **10,464 Organic Search sessions**, but no key events. The GA4 event helper in the repository intentionally emits legacy and canonical event names for a single WhatsApp/call action, explaining the paired event counts. GA4 is not connected directly, so attribution and event configuration still need live validation. No backlink, Lighthouse/PageSpeed or hosting data was supplied.

## 1. Overall website health

**Provisional assessment:** strong breadth and visible customer pathways; unresolved measurement and factual-consistency risks; page quality and deployed technical status need full crawl/account validation.

### Existing strengths observed

- Aircond-focused structure includes installation and price pages, service pages, service areas, brands, troubleshooting/problems, tools/calculators, gallery, FAQs and a blog.
- Public homepage and contact content expose WhatsApp and telephone links. Contact also provides email, hours, service coverage and a Mont Kiara address.
- Robots.txt is publicly accessible, permits general crawling, names the sitemap and includes explicit crawler access for multiple search/AI bots. Admin/API and several non-content routes are disallowed.
- XML sitemap is accessible and includes language variants and service/location content. The source has trilingual alternates for many entries.
- `/about` presents a founder/team narrative, service practices, project photography and area links. `/contact` presents direct enquiry options.
- Repository comments indicate a generated client-safe site-data projection and a dedicated deployed-crawl script exist; these are useful foundations for controlled auditing.
- Area registry contains specific area descriptions and locally framed FAQs for some places, rather than only a list of city names. The quality and factual sourcing vary and need systematic review.

## 2. Priority findings and recommended action

Effort: S = small, M = medium, L = large. Risk is relative to SEO/business impact.

| Priority | Finding / evidence | Recommendation and benefit | Effort / risk / status |
|---|---|---|---|
| **P1** | Homepage, About and Contact source/public content use `88+` review messaging. `config/reviews.ts` sets `totalReviews: 88`; generated `config/site-public.ts` also contains 88 and an `88+` label. | Update the single source of truth to the owner-confirmed 93 and regenerate derived public data. Check every language, static page, metadata and API fallback; this improves trust and consistency without inventing reviews. | S / Low / **Authorized; not yet implemented** |
| **P1** | Screenshot supplied by the owner shows GBP **4.9 stars and 93 reviews**. Site copy says **5.0 / 5** in homepage and contact content; source `config/reviews.ts` sets `averageRating: 5.0`. | Review rating mismatch requires correction or approved treatment. Do not represent GBP as 5.0 if current profile is 4.9. Audit rating schema/API response; do not mark up ratings unless eligible and accurately supported. | S–M / Medium / **Approval needed for rating change; count authorization does not automatically alter it** |
| **P1** | Contact page's extracted live content rendered the map button target as `about:invalid#zClosurez`. Owner supplied a Google share link, but it could not be opened by the page-fetch tool (HTTP 500). | Verify the actual link in a browser/build and point the map CTA to the verified GBP/Maps destination. Keep the owner-supplied link as a candidate, not yet technically verified. Avoid broken navigation that blocks location checks. | S / Low / Verify before edit |
| **P1** | `robots.txt` blocks `/review`, `/ms/review` and `/zh/review`; route comments indicate these pages are `noindex`. | Confirm rendered robots meta and index status. If pages rely on `noindex`, allow search crawlers to fetch them so the directive is visible; exclude them from the sitemap as appropriate. Keep Google review-policy compliance in mind. | S / Medium / Verify with live headers and GSC before changing |
| **P1** | Area registry and FAQs include strong operational claims (e.g., response/dispatch times, hours, same-day availability, insurance, coverage “all” areas). Public hours in Contact show 9am–10pm; some area FAQs say 9am–6pm. | Treat as factual consistency checks, not generic SEO edits. The owner asked to leave public claims unchanged; retain pending business verification and flag contradictions for owner review. Incorrect hours/availability can cause missed leads and trust loss. | M / Medium / Owner confirmation required |
| **P1** | GSC Indexing report export lists **18 Not found (404)** URLs with validation **Failed**; also **179 Crawled – currently not indexed** and **48 Discovered – currently not indexed**. Indexed count shown in the chart is about 2,092 at 30 Nov (252 not indexed). | Get the 404 URL list and check traffic, internal links and backlinks before action. Restore a valuable aircond page or use a genuinely relevant 301; otherwise retain an intentional 404/410. Review 179/48 URLs by page type, sitemap inclusion and internal links; do not submit every URL for indexing or mass-delete. | M / Medium–High / URL list needed before fixes |
| **P1** | GA4 1 Jul–5 Dec snapshot shows **20,838 sessions**, **10,464 Organic Search sessions**, **6,962 engaged sessions** (6,043 organic), **0 key events**, and paired WhatsApp events. Code intentionally sends both `click_whatsapp` and legacy `whatsapp_click` for one CTA click. | Keep one canonical event for reporting and mark only qualified enquiry submissions/bookings as key events after GA4 DebugView testing. Do not sum aliases. Current click activity is not a confirmed lead or customer count; add success events for quote/booking forms, then validate organic source attribution. | M / Medium / Measurement setup; no site design change needed |
| **P1** | GA4 screenshot covers 1 Jul–5 Dec, but does not establish paid customers/revenue from those contacts; current key-event report has no data. | Create a reliable lead funnel: distinct WhatsApp/call click, confirmed booking/contact submit, and offline qualified/won lead totals. Keep personal customer data out of analytics exports. This allows business ROI to be measured rather than equating clicks with customers. | M / Medium / Business process + analytics configuration |
| **P1** | GSC 3-month device CSV: Mobile 4,922 clicks / 348,295 impressions / 1.41% CTR / avg position 5.86; Desktop 1,114 / 101,397 / 1.10% / 10.72. | Prioritize mobile page usability and mobile high-intent landing paths; separately review desktop pages/query rankings, as desktop average position is materially lower. Run actual CWV/Lighthouse before performance changes. | M / Low–Medium / PageSpeed evidence still needed |
| **P2** | GSC query export shows high-intent generic demand but low CTR: `aircond service near me` 45 clicks / 5,356 impressions / 0.84% CTR / pos 4.98; `aircond service` 18 / 1,934 / 0.93% / pos 5.79; `upah pasang aircond` 19 / 1,523 / 1.25% / pos 4.35. | Inspect exact ranking URL, SERP appearance, local intent and mobile snippet before making small, testable title/description or internal-link changes. Do not assume all queries should map to homepage; keep price/service intent on the matching landing page. | M / Low–Medium / GSC evidence available, page-query mapping to follow |
| **P2** | Generic `aircond installation` query shows 7 clicks / 714 impressions / 0.98% CTR / average position 17.31 in the 3-month export, while price-intent `harga pemasangan aircond 2026` shows 44 / 355 / 12.39% / position 1.19. | Protect the strong pricing result; separately strengthen the right installation-service page for generic installation intent only after query-to-URL comparison. Avoid changing the price page URL or broad content. | M / Medium / Preserve existing URL |
| **P2** | GSC shows Malaysia with 5,799 clicks / 417,063 impressions / 1.39% CTR / position 6.75; mobile has 4,922 clicks / position 5.86 vs desktop 1,114 / position 10.72. | Keep Malaysia/Klang Valley as the business target. Prioritize mobile experience; inspect desktop-specific queries/page rendering separately. International impressions/clicks should not distract from local commercial demand. | M / Low–Medium / Desktop/mobile CWV data still needed |
| **P2** | GSC rising-content card shows the PJ area page title as **“Aircond Service Petaling Jaya November 2026 — RM 99 Same…”**, while current month is December; this page gained 56 clicks (+350%) in that insight. | Refresh the month label to December 2026 only if it is intended as the current price-period label; keep URL, current rates and substance unchanged. Prefer a controlled dynamic month label so it does not become stale next month; confirm page title and schema output before deploying. | S–M / Low / Previously authorized date-label update |
| **P2** | Sitemap generator has a global fixed date `2026-08-05` and applies it widely; live sample reflected that date. | Replace blanket timestamping with truthful per-page dates, updated only when the relevant content changes. For newly revised pricing/location/review pages use the actual deployment/content date; do not make untouched articles look newly revised. | M / Low–Medium / Proposed, no bulk date update |
| **P2** | December 2026 pricing context is not consistent: many pages say “2026,” some say “as of July 2026,” prices appear in FAQs, blog articles, calculators and schema. Existing price data is spread across multiple source modules. | Keep all selling amounts unchanged, per owner direction. Inventory price-bearing templates and update *period wording only* where it genuinely describes a current price list (e.g., “December 2026”), including EN/MS/ZH and metadata/schema. Preserve historical article dates and historical “as of” facts unless content is substantively refreshed. | L / Medium / **Approval to change rates not requested; no rates will be changed** |
| **P2** | Location program is broad (source comments document 40 area pages and 162 kampung pages) and contains area-specific prose, landmarks, building types, weather/humidity references and localized FAQs. | Do not mass-delete or mass-create. Audit all location content for unique, useful facts and substantiated local context, including the user-requested weather/building differences. Remove unsupported demographics or qualify/source them. Prioritize actual dispatched service coverage and useful building-access context. | L / Medium / GSC demand + actual coverage required |
| **P2** | Repository contains an aircond article `/blog/aircond-installation-before-renovation-malaysia` discussing installation timing, piping and coordination. It is HVAC-relevant despite “renovation” wording. | Preserve this page and any comparable aircond-relevant URLs. Remove only dedicated non-aircond service content after complete route/backlink/traffic check and redirect mapping. The inspected route inventory did not show an independent renovation-service landing page. | M / High if deleting / **No HVAC URL deletion authorized** |
| **P2** | SEO breadth and duplicate/cannibalization risks cannot be determined without query/page performance. Several price guides and service pages target overlapping 2026 pricing and installation intent. | Use GSC query/page exports to map intent, impressions and clicks before merging, rewriting or redirecting. Possible topical overlap is not enough evidence to alter established URLs. | M / Medium / GSC pending |
| **P2** | Page performance, crawl status, canonical/hreflang behavior, broken-link counts, form success and Core Web Vitals were not measurable with available access. | Run route-by-route deployed crawl and mobile/desktop Lighthouse/PageSpeed tests; check HTTP status, canonical, robots, title, description, H1, hreflang, schema, links, image dimensions/ALT, and conversion actions. | L / Low–Medium / Access/tool data pending |
| **P3** | Competitor rankings, market pricing, backlink profile and local grid rankings were not independently measured. | Use a dated, defined keyword/competitor set and evidence-backed pricing comparison before recommendations. No price changes are recommended here. | M–L / Medium / Research pending |
| **P3** | AI crawler access exists in robots.txt, but access alone does not establish AI citation/visibility. | Improve concise service definitions, accurate business entity information, direct answer sections and internal links after content verification. Measure referral/mentions where analytics permit; avoid “AI ranking” claims. | M / Low / Ongoing |

## 3. Review count and Google Business Profile

### Evidence

- Owner supplied a screenshot of the Google Maps business panel showing **KL Renovator**, **4.9**, and **(93)** reviews.
- The public GBP share link provided by the owner returned HTTP 500 in the available page-fetch tool. I therefore could not independently load that listing through this tool.
- The site source baseline lists 88 reviews and 5.0 rating. Live homepage content also displays 88+ and 5.0; Contact shows 88+ and 5.0.
- Screenshot is sufficient to record the count as owner-confirmed and screenshot-supported, but it is not a live API verification or full profile audit.

### Safe next steps

1. Update the published review **count** to 93 only after confirming all website references and derived build data use one source of truth.
2. Resolve the **4.9 versus 5.0** mismatch. Because the owner said not to change public claims, seek explicit approval before changing the displayed rating. Do not claim 5.0 in newly generated content while screenshot evidence shows 4.9.
3. Inspect `config/reviews.ts`, generated `config/site-public.ts`, homepage/contact/review widgets, `app/api/google-reviews`, language variants and structured data for any rating/count output.
4. Do not fabricate aggregate ratings or present individually selected testimonials as an aggregate-review rich result. Do not make a LocalBusiness/Organization self-serving review snippet claim without validating search eligibility and applicable Google policy.
5. Full GBP audit (categories, services, attributes, hours, NAP, photos, review response quality) awaits GBP listing/dashboard access or screenshots. No GBP settings will be changed.

## 4. Sitemap and technical crawlability

### Observed

- `https://www.klrenovator.com/sitemap.xml` is reachable; it contains a large number of entries and multilingual alternates. The source generator uses a static date for many routes.
- `robots.txt` is reachable and names the sitemap. It allows main search and AI crawlers and disallows admin/API and review routes.
- The site uses Next.js 16 in source, has generated public content data and a source sitemap function.

### Not yet verified

No complete deployed crawl was run, so this report cannot assert exact URL count, status-code distribution, redirect correctness, canonical/hreflang validity, sitemap inclusion/indexability agreement, orphan URLs, duplicate metadata, structured-data validity, broken internal links or rendering behavior across every route. Sitemap presence is not evidence that Google indexed every URL.

### Safe crawl plan

- Export the complete deployed sitemap, resolve all sitemap indexes and enumerate every URL.
- Crawl with JavaScript rendering and record status, redirect chain, robots directives, canonical, title/description, H1, word/content patterns, hreflang, image ALT, internal inlinks and JSON-LD.
- Compare crawl URL set with GSC indexed/not-indexed URL exports.
- Preserve established URLs and backlinks. No deletion, canonical change, mass redirect or content merge without GSC/backlink evidence and explicit review.

## 5. Dates and December pricing presentation

The site has multiple 2026-oriented price guides and some article content explicitly anchored to dates such as “July 2026.” The right treatment is not a blanket replace of every year/date. Historical publication dates and statements of what was true “as of July 2026” must remain historical unless the actual article is updated with a meaningful review.

**Owner instruction recorded:** no rate changes; show the applicable current pricing as December 2026. Before implementation, create a price-reference inventory covering:

- Main installation and servicing price pages, homepage tables and service cards.
- Blog price guides and FAQ answers in English, Malay and Chinese.
- Calculator labels, explanatory copy and any generated SEO metadata.
- Structured data validity dates (`priceValidUntil`) where present.

Amounts, inclusions, discounts, conditions and historical facts must not change without approval. Any refreshed article should get a modification date only if the content itself has been genuinely reviewed and improved. The site’s “2026” labels are not automatically wrong in December 2026; a “December 2026 price list” label should be limited to a current monthly price reference, not every resource containing a historical price.

## 6. Local SEO and location-page quality

The public About page links to many named areas; source configuration documents approximately 40 primary area pages and 162 neighbourhood/kampung pages. The source already has locality-specific descriptions for major places (examples observed include Kuala Lumpur, Shah Alam and Subang Jaya), building/property references, landmarks, HVAC usage context, and FAQs. This is a meaningful foundation, but some content also makes broad, hard-to-substantiate claims about local equipment age, demand, response times, building stock, population and coverage.

### Recommendation

- Preserve currently useful aircond area URLs pending GSC and backlink review.
- Review each page for unique, verifiable information: actual service availability, typical property/building types, booking/access constraints, climate/use implications for aircond maintenance, neighbourhoods genuinely covered, and real project evidence.
- Avoid population/demographic claims unless sourced and necessary. Weather-related advice should be expressed as general regional climate context and not unsupported precise local statistics.
- Remove repeated blanket passages and generated FAQs that merely rotate landmarks or promise unverified dispatch times.
- Do not add new location pages until service coverage and Search Console demand justify them.

## 7. Content, EEAT and service focus

The inspected public content presents the business primarily as an aircond/HVAC provider. Core content includes service definitions, price tables, installation details, customer review quotations, job imagery, team profiles and contact options. These are useful trust/content assets if claims and image provenance are accurate.

The owner confirms **100% aircond** is the business scope and says not to alter existing public claims. For implementation:

- Do not remove the “KL Renovator” brand name or AC installation/service material because it mentions home renovation as a setting.
- In the inspected repository, the `/blog/aircond-installation-before-renovation-malaysia` article is clearly about aircond installation sequence. It must be preserved. Some paragraphs/title language use “Renovation Coordination Service”; assess and remove only if it implies a non-aircond service the business does not offer, while retaining relevant AC advice.
- The repository route inventory did not identify a standalone home renovation/plumbing/waterproofing/painting landing page. This is not proof no such URL exists in production, so verify the entire live sitemap and crawl before any deletion.
- If a truly non-aircond page is found, preserve evidence first (GSC traffic, links, leads, canonical and current status); remove only with a relevant redirect or intentional 404/410 decision after approval. Never redirect a non-aircond URL to an unrelated aircond page merely to retain link equity.
- No unsupported experience, qualifications, warranty, “best,” speed or customer-number claims were rewritten in this audit.

## 8. Keyword map (initial intent map; demand/rankings pending)

| Search intent / topic | Candidate primary destination | Notes |
|---|---|---|
| Aircond service/servicing Kuala Lumpur | Relevant `/services/...` hub plus Kuala Lumpur area page | GSC should choose based on current query/page winners; avoid two pages competing for same head term. |
| Aircond service / repair / chemical wash by neighbourhood | Existing `/areas/{slug}` page, only if genuinely useful and covered | Confirm location query impressions and distinct content. |
| Aircond installation KL & Selangor | `/aircond-installation-kl` or `/installation` | Pick one dominant transactional landing page after query mapping; support with installation price, unit type and brand pages. |
| Aircond installation price Malaysia | `/installation-price-malaysia` | Keep rates unchanged; avoid duplicate price-guide pages targeting identical intent. |
| Aircond servicing price Malaysia | `/aircond-service-price-malaysia` | Primary price/booking destination; determine blog overlap via GSC. |
| Chemical wash / cuci aircond KL | `/cuci-aircond-kl` | English/Malay/Chinese routing and intent should be reviewed for appropriate language targeting. |
| Specific symptoms (not cooling, leaking, smell, noise) | `/problems/{slug}` or troubleshooting content | Informational intent; link to appropriate paid service, not keyword-stuffed city variants. |
| Brand-specific aircond service/installation | Existing `/brands/{slug}` content | Use only where the page provides genuinely brand-relevant guidance/service. |
| Calculator/tool searches | Relevant calculator page | Track tool usage and subsequent enquiry conversion. |
| “Aircond service near me” | Service-area hub and GBP | Organic page cannot replace proximity/GBP relevance; local rankings require GBP and grid evidence. |

GSC screenshot evidence does exist for the visible queries/pages listed in Section 16, but query-level average positions and a complete/exported query-to-page matrix were not available. No search-volume, difficulty or definitive cannibalization conclusion is asserted; use the GSC export to assign primary intent and check cross-page overlap.

## 9. Competitors, backlink authority and market pricing

These items remain **not audited** in a verifiable way. No backlink export, ranking dataset, competitor URLs, competitor price pages or dated market evidence was provided or retrieved. I will not invent competitor pricing, domain-authority scores, backlink losses or keyword volumes. Once the report is supplemented with a defined search/location set, competitor comparison should capture page purpose, content/coverage, local proof/reviews, page experience, link sources and booking friction—not copy competitor claims.

## 10. Performance, conversion, accessibility and reliability

No PageSpeed Insights/Lighthouse run or field CrUX data is available in this report. Therefore LCP/INP/CLS, TTFB, mobile/desktop score, image transfer, JS/CSS impact and before/after figures are **unknown**. No optimization is claimed.

Visible CTAs: WhatsApp and telephone links appear on the homepage and contact page; contact also provides an email link and service-specific WhatsApp prompts. The contact page's map link should be validated because its extracted target was invalid. Forms, WhatsApp click tracking, click-to-call events, form completions, consent, mobile keyboard behavior and actual lead outcomes were not tested.

The repository has booking/contact API routes and conversion-tracking components, but source presence does not prove production events are firing or being attributed correctly. Verify in GA4 DebugView/tag diagnostics after access is provided. Security, backup, CMS/plugin, hosting and form spam controls require production-owner or Vercel/project checks; do not infer their status from this source checkout.

## 11. Multilingual / international readiness

The public sitemap and code show English, Malay and Chinese variants, with `en-MY`, `ms-MY`, `zh-MY` and `x-default` alternates in generated metadata for many paths. This is good structural intent. Full alternate/canonical validation was not performed. Crawl each language URL and ensure reciprocal hreflang, self-canonical to the correct language URL, translated title/description/body, functioning language navigation and no missing/incorrect sitemap alternates. Targeting is Malaysia/Klang Valley; no unnecessary international expansion is recommended.

## 12. Implementation and approval register

### Safe/authorized in principle (not yet implemented; after report acceptance)

- Correct website review count from 88 to 93, consistently and from one source of truth, using owner screenshot/confirmation.
- Validate and repair the broken Google Maps button destination if the invalid target is confirmed in rendered production/build.
- Replace blanket sitemap last-modified timestamping with truthful content-specific dates as affected content is genuinely updated.
- Update current-price **date labels only** to December 2026 where they refer to a current monthly price list. No amount changes.
- Remove clearly non-aircond service offers/pages only after full URL inventory, and preserve all aircond-relevant content and URLs.
- Enrich existing location pages with verified local context after data and page-by-page review.

### Approval required / unresolved

- Whether to change the site’s stated **5.0** rating to the screenshot-supported **4.9** (recommend correcting the mismatch; do not claim a rating not currently verified).
- Removal/redirect handling for any production URL not present in the inspected route list.
- Changes to public operating hours, availability/response promises, insurance/licensing, prices/inclusions, warranty, service coverage, experience or customer claims.
- Major rewrites, noindex/indexing changes, canonical changes, URL changes, navigation changes or broad page consolidation.
- GBP setting changes.

### Do not implement

Fake reviews/ratings/qualifications, fabricated local demographics, artificial link schemes, mass doorway pages, unverified business details, keyword stuffing, or deletion of HVAC-relevant pages because “renovation” appears in an aircond context.

## 13. 30-day plan (audit-dependent, no publishing before approval)

**Week 1 — Baseline, crawl, safety**
- Import GSC and GA4 exports; record 12–16 month clicks, impressions, CTR, positions, landing pages, organic sessions and tracked enquiries.
- Export full sitemap; crawl all production URLs and capture metadata, index directives, canonicals, hreflang, status/redirects, links and schema.
- Back up/export the relevant deployed data and route/content inventory before deletions.
- Confirm the Google Maps link, review rating/count display and contact events.

**Week 2 — Intent and content**
- Build query-to-page map from GSC; identify pages with demonstrated demand, overlap or decline.
- Audit current-price mentions and produce a December 2026 wording-only change list; preserve rates and historical statements.
- Review area content for factual, useful uniqueness; validate coverage and remove unsupported claims only with owner approval.
- Inventory any non-aircond content and separate it from AC content; protect all HVAC-related URLs.

**Week 3 — Safe improvements and QA**
- After approval, apply review count correction, verified Maps link fix and truthful per-page sitemap dates.
- Apply only agreed December price-period labels (no amount changes).
- Test mobile/desktop critical routes, form submission, WhatsApp/tel links, schema, sitemap, canonicals, language alternates and indexing directives.
- Run Lighthouse/PageSpeed before/after on homepage, main service/pricing pages and top GSC landing pages.

**Week 4 — Growth foundation**
- Prioritize service-page and location improvements from actual query/conversion evidence.
- Compare selected local competitors and backlink opportunities using verified sources.
- Establish monthly reporting for organic leads, not just visits; plan next content tests and review-response process.

## 14. 90-day roadmap and measurement

**Days 1–30:** establish trustworthy baseline; correct verified count and technical link/date issues once accepted; map valuable pages/queries and build no-delete URL inventory.  
**Days 31–60:** improve the highest-impact aircond service/pricing and location pages selected by GSC and lead data; update only genuinely refreshed page dates; validate language alternates and structured data.  
**Days 61–90:** expand useful content around proven profitable intents; pursue relevant local/editorial links and real project evidence; iterate enquiry journey and review response process; repeat crawl and performance tests.

### KPIs (baseline to be populated from user exports)

- GSC: non-brand and brand clicks/impressions/CTR/position by query, page and local intent.
- GA4: organic sessions and engaged sessions by landing page; WhatsApp, call and form events; qualified enquiries; lead-to-customer rate where CRM/booking data permits.
- Local: GBP interactions and calls, review count/rating trend, profile completeness, and consistent geo-grid rank checks (where a tool/data source is available).
- Technical: valid/indexable canonical URLs, sitemap/index coverage, broken internal links, CWV field status, Lighthouse lab results, successful form and CTA tests.
- Content: priority-page query coverage, relevant local-page engagement and assisted conversions.

Targets should be set after the baseline is supplied; no guaranteed ranking or lead numbers are promised.

## 15. Final quality-control checklist (to complete after approved changes)

- Re-crawl all sitemap URLs; check 200/redirect/404 outcomes and internal links.
- Verify robots meta/header, canonical, hreflang and sitemap agreement.
- Validate JSON-LD syntax and factual values; remove unsupported aggregate review claims.
- Check review count/rating across all languages and widgets.
- Confirm no aircond page, URL, image or internal link was removed during non-aircond cleanup.
- Test desktop/mobile navigation, WhatsApp, tel, email, map, booking and contact submissions.
- Test pricing labels and ensure every existing numeric price remains unchanged.
- Compare before/after mobile and desktop PageSpeed/Lighthouse and field CWV when data is available.
- Reconcile with GSC indexing and monitor clicks/enquiries over subsequent weeks.

## 16. GSC and GA4 analysis from the supplied exports and screenshots

### GSC performance baseline

The supplied CSVs identify Web text search and two periods:

| Period | Clicks | Impressions | CTR | Notes |
|---|---:|---:|---:|---|
| 5 Sep–4 Dec 2026 (3 months) | 6,079 | 452,536 | 1.34% | 91 daily rows; GSC screenshot rounded to 6.08K / 453K / 1.3%, average position 7 |
| 5 Jun–4 Dec 2026 (6 months) | 9,425 | 651,513 | 1.45% | 183 daily rows |

The 3-month and 6-month values are not to be compared as equal-length periods. The daily 3-month export shows September 1,792 clicks / 127,404 impressions; October 2,037 / 154,390; November 1,945 / 147,625; and 1–4 December 305 / 23,117. No seasonality or causal explanation is inferred from these monthly totals.

### Query performance and trends

Top visible exact queries from `Queries-2.csv` (last 3 months):

| Query | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| `kl renovator` | 53 | 159 | 33.33% | 1.01 |
| `aircond service near me` | 45 | 5,356 | 0.84% | 4.98 |
| `harga pemasangan aircond 2026` | 44 | 355 | 12.39% | 1.19 |
| `upah pasang aircond` | 19 | 1,523 | 1.25% | 4.35 |
| `aircond service` | 18 | 1,934 | 0.93% | 5.79 |
| `aircon service near me` | 9 | 946 | 0.95% | 8.78 |
| `service aircond near me` | 7 | 913 | 0.77% | 5.91 |
| `aircond installation` | 7 | 714 | 0.98% | 17.31 |
| `harga pasang aircond` | 16 | 497 | 3.22% | 3.49 |

GSC's “Queries leading to your site” insight screenshot groups related variants and shows `aircond service near me` up 260% (+91 clicks) and `upah pasang aircond` up 467% (+56); those are trend-card grouped query values, not the exact-query row totals above. The insight also flags the branded `kl renovator` query down 78% (53 clicks). This brand-query trend warrants checking the comparison dates and query variants, not immediate title changes. Positive local/service themes include `aircond service cyberjaya` (+125%, +20) and `aircond service cheras` (+233%, +7) in that insight.

**Action:** protect the strong installation-price query result (position 1.19, 12.39% CTR). For generic “near me” and “aircond service” queries at positions around 5–9 with high impressions/low CTR, map queries to their actual landing URLs, device, snippet and local intent before testing any copy. Generic `aircond installation` sits at average position 17.31; investigate its matching page separately from the high-performing price-intent page.

### Top pages and pages trending

Top rows of the last-3-month page export show:

| Landing page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| `/ms/blog/aircond-installation-cost-malaysia-2026` | 449 | 18,629 | 2.41% | 3.76 |
| `/ms/aircond-size-calculator` | 240 | 10,338 | 2.32% | 4.93 |
| `/zh/blog/best-aircond-brands-malaysia-2026` | 225 | 6,143 | 3.66% | 3.71 |
| `/zh/aircond-electricity-cost-calculator` | 190 | 16,747 | 1.13% | 5.82 |
| `/ms/btu-calculator` | 177 | 7,933 | 2.23% | 5.61 |
| `/ms/aircond-electricity-cost-calculator` | 166 | 10,014 | 1.66% | 4.18 |
| `/btu-calculator` | 134 | 8,080 | 1.66% | 6.89 |
| `/aircond-electricity-cost-calculator` | 101 | 15,396 | 0.66% | 6.12 |
| `/` | 82 | 772 | 10.62% | 4.16 |
| `/areas/petaling-jaya` | 72 | 9,436 | 0.76% | 9.59 |

Informational, tool and translated pages are important organic entry points. Preserve them and improve contextual internal links to relevant commercial aircond services/calculators/booking routes. Do not replace or devalue them because they are not service pages.

The GSC “Trending up” page insight highlights gains for the Malay installation-cost guide (+302 clicks, +205%), Malay size calculator (+183, +321%), Malay BTU calculator (+155, +705%), Chinese electricity calculator (+139, +273%) and Malay electricity calculator (+123, +286%). The Petaling Jaya local page is listed at +56 clicks (+350%) and its displayed title contains **“November 2026”**. Since it is now December, update only the current monthly label to December 2026 (or use a truthful dynamic month label), preserving the URL, existing price amount and high-performing local page. Historical article dates must not be reset.

### Country and device distribution (last 3 months)

- Malaysia: **5,799 clicks / 417,063 impressions / 1.39% CTR / average position 6.75**; about 95.4% of the 6,079 clicks in this exported country table.
- Singapore: 121 clicks / 6,607 impressions / 1.83% CTR / position 8.37. Other international traffic is much smaller; this does not justify changing the Malaysia-first strategy.
- Mobile: **4,922 clicks / 348,295 impressions / 1.41% CTR / position 5.86**.
- Desktop: **1,114 clicks / 101,397 impressions / 1.10% CTR / position 10.72**.
- Tablet: 43 clicks / 2,844 impressions / 1.51% CTR / position 7.16.

**Action:** mobile is the priority device for customer journey testing. Desktop average position is weaker in this dataset; use query/page/device pivots to distinguish ranking differences from content or layout issues. No CWV result is included in these exports.

### Search appearance / AI search

- Supplied GSC screenshot labels a report **“Generative AI features (Beta)”**: 1.82K clicks, 110K impressions, 1.7% CTR over the selected 3-month UI range. Treat this as Google Search Console's reported Generative AI feature traffic only, not AI visibility across other assistants. A separate six-month daily CSV without an average-position field has 2,645 clicks / 149,563 impressions, but its filter label is not identifiable from the provided CSV metadata, so I do not attribute those totals to the AI report.
- Search Appearance export lists Product snippets: 80 clicks / 6,047 impressions / 1.32% CTR / position 9.22 for one filter and 148 / 12,148 / 1.22% / 11.05 in the other period export. Validate date/filter labels before comparing. These numbers do not establish which exact markup caused appearances; schema testing and page-level eligibility are needed.

### GSC indexing status

The supplied issue export shows:

| Indexing reason | Pages | Validation |
|---|---:|---|
| Not found (404) | 18 | Failed |
| Page with redirect | 2 | Not started |
| Alternative page with proper canonical tag | 2 | Not started |
| Crawled – currently not indexed | 179 | Not started |
| Excluded by `noindex` tag | 3 | Passed |
| Discovered – currently not indexed | 48 | Passed |

The date chart has 2,110 indexed / 204 not indexed URLs on 14 Sep and 2,092 indexed / 252 not indexed on 30 Nov. This is a modest net index-count decrease and increase in non-indexed totals over the chart window; it is not enough to infer that 18 particular valuable pages were lost. `noindex`, redirects and canonical alternatives can be intentional. **The 18 URLs classified 404 with failed validation are the highest immediate crawl check**, but their URLs were not included. Export the issue's affected URL list and compare each URL with site links, sitemap, GSC clicks/impressions and external backlinks before deciding restore/redirect/410. Review crawled/discovered-not-indexed by page type; thin or low-value URLs should not be force-indexed, and strong AC pages should be checked for internal links/canonical/rendering.

### GA4 baseline (1 July–5 December 2026 screenshots)

The overview screenshot displays **18.1K active users**, **17.8K new users**, **25,958 views**, **83,264 total events** and **30 seconds average engagement time** for the selected period. Channel cards show:

- **20,838 sessions total**; Organic Search **10,464 sessions**, Direct **9,743**, Unassigned 465, AI Assistant 140, Referral 89, Organic Social 35 (visible channel rows do not fully reconcile to the headline total, likely due to the card's visible-row/filter context; use GA4 export for exact reconciliation).
- **6,962 engaged sessions total**, of which Organic Search **6,043**, Direct 786, AI Assistant 76 and Referral 37 are visible. Do not infer lead quality or a precise engagement rate from incomplete channel rows.
- New users by first-user channel screenshot shows Organic Search 8,310 and Direct 9,323.
- Event count by name screenshot shows `page_view` 25,958, `session_start` 20,146, `first_visit` 17,776, `user_engagement` 7,812, `scroll` 5,773, `tool_use` 2,852, generic `click` 942, `whatsapp_click` 806, `click_whatsapp` 677 and `call_click` 159.
- The Key events card says **No data available** for the selected 1 Jul–5 Dec range.
- Top page titles by views include homepage 1,483; Malay installation-cost guide 639; Malay size calculator 606; booking page 543; English size calculator 445; Chinese BTU calculator 424; Chinese electricity calculator 381; Malay size calculator 375; Chinese brand guide 354; Malay electricity calculator 274.

The repository's `lib/analytics.ts` explicitly sends both canonical `click_whatsapp` and legacy `whatsapp_click` from one WhatsApp click, and both `click_phone` and legacy `call_click` from a phone click. Therefore the GA4 counts are **aliases for continuity, not two independent customer actions**; never add them together. The source also sends `generate_lead`, `submit_booking` and `submit_quote` on successful booking/quote submissions, but the screenshot shows no configured/reported key events. Confirm the deployed code version, whether these events fired in this date range, and GA4 key-event configuration in DebugView/Admin. Recommended reporting: use one canonical event name per action; retain historical aliases for trend continuity but exclude them from combined totals. Mark confirmed form/booking completion as the key conversion, and treat WhatsApp/call taps as contact-intent events rather than completed customers.

## 17. Recommended next steps from the combined evidence

1. **Protect pages and resolve the 18 failed 404s safely.** Get URL-level issue export; assess previous clicks, internal links and backlinks; only restore or redirect to a genuinely matching aircond destination. Do not remove HVAC-relevant URLs.
2. **Fix measurement before assessing ROI.** In GA4 confirm canonical event names, key-event setup, booking/contact completion, and event source/page. QA using DebugView. The code currently emits aliases, explaining paired WhatsApp counts.
3. **Preserve and improve current winners.** Keep top Malay/Chinese installation guides, calculators, brand guide and PJ page. Add contextual CTAs/internal links; measure clicks to quote/booking rather than rewriting the pages wholesale.
4. **Run a controlled CTR opportunity review.** Start with “aircond service near me” (position 4.98, 5,356 impressions, 0.84% CTR) and other generic service terms. Identify the exact URL and SERP before editing; separately protect “harga pemasangan aircond 2026” (position 1.19, 12.39% CTR).
5. **Update only demonstrably stale month labels.** GSC still shows a Petaling Jaya title with November 2026, and the owner authorized December price-period wording. Keep prices, URLs and historical article dates unchanged; use genuine dynamic/current month display only where the content is a current price listing.
6. **Prioritize mobile QA and investigate desktop visibility.** Mobile contributes most clicks; desktop average position is lower. Run mobile/desktop Lighthouse and GSC pivots before CSS/JS changes.
7. **Keep local authority Malaysia-first.** Malaysia produces most GSC clicks, while international countries are minor. Focus local pages and GBP; avoid adding international versions or broad non-Malaysia targeting without business rationale.

### What remains needed

The CSVs and screenshots give query/page/device/country trends and GA4 channel/event snapshots. Still required for full URL-level implementation planning: the 18 affected 404 URLs; GSC sitemap status and URL-level indexing issue lists; GA4 source/medium + event parameter export and Admin key-event view; GBP owner dashboard; PageSpeed/Lighthouse and CrUX; backlink/lead-to-customer records. No credentials are needed in chat.
---

**Change log:** No code or live website changes made. This report was updated after reviewing the supplied PDF, GSC CSV exports and GA4 screenshots.  
**Source baseline checked:** public homepage, About, Contact, sitemap and robots.txt; repository route inventory, review data config, sitemap generator, area data, pricing references, analytics event source; supplied GSC exports, GA4 screenshots and GBP screenshot.  
**Important limitation:** GSC/GA4 evidence is user-supplied exports/screenshots, not direct account access. The GSC issue export does not contain the 18 individual 404 URLs; GBP settings, backlinks, Lighthouse/CrUX and Vercel/production diagnostics remain pending.
### Microsoft Clarity and crawl-audit screenshots (received 7 December 2026)

Clarity's selected **last 150 days** dashboard shows 12,021 sessions, 9,960 unique users, 1.50 pages/session, 32.83% average scroll depth and 1.1 minutes active time (2.5 minutes total time). User-intent insights show rage clicks 0.30% (36 sessions), dead clicks 11.03% (1,326 sessions), excessive scrolling 0%, and quick backs 3.41% (410 sessions). Treat dead clicks as a triage signal, not proof every target is broken: inspect recordings and element/page breakdown before changing UI. Smart-event cards show outbound click 848 sessions, contact us 183, book 35 and submit form 30; these are session counts, not necessarily unique leads or successful bookings. Funnel panel is empty, so configure a simple funnel (landing page → contact/WhatsApp or booking → successful submit) in Clarity and compare mobile/desktop.

The Clarity performance card reports **83/100 from 2,415 pageviews**, with LCP 2 seconds, INP 220 ms and CLS 0. These are dashboard aggregates and not a substitute for field data; the supplied speed report is still pending, so no performance code changes are made. Bot traffic is reported as 39.61% (7,884 sessions), a major caveat for interpreting aggregate engagement and pageview totals; use Clarity's bot filtering/segments and compare with GA4/GSC rather than treating these as human sessions. JavaScript error panel reports 32 total errors; visible categories include script errors, minified React errors, maximum call stack size exceeded and invalid/unexpected tokens. Prioritize only after exporting affected URLs, browser/device and stack details; screenshots do not establish the source or impact.

The crawl-email screenshots appear to show two different crawl runs (4,142 analyzed URLs, health score 45 with 2,290 errors in one; health score 70 with 716 errors in another). These counts are crawler-specific, not GSC indexing totals. Prominent flags include reciprocal/multiple-language hreflang problems, links to broken pages, redirecting internal links, short meta descriptions, and some noindex/nofollow pages. Since the user explicitly instructed us to leave the 18 GSC 404 URLs alone, do not use the generic “broken page” count as authorization to redirect/restore them. Triage hreflang by template and verify rendered canonical + reciprocal language alternates on representative EN/MS/ZH pages before bulk edits; inspect crawl exports for URLs and examples first. Short descriptions and redirecting links are lower-priority crawl hygiene and should be addressed only with page-level evidence, without changing winning URLs.

**Correction from owner:** keep the 30-minute WhatsApp reply promise; the owner confirms it is met. The near-me hero retains this promise. Same-day slot wording remains availability-dependent rather than guaranteed.

### Bing Webmaster Tools and new exports (6 December 2026)

- Bing search performance export contains 90 daily rows (6 Sep–4 Dec) totaling **90 clicks and 3,222 impressions**. The Bing dashboard screenshot rounds this to **90 clicks / 3.2K impressions**. Bing's home recommendations flag short meta descriptions on **246 pages** and a need for stronger inbound links; the link recommendation is qualitative and does not identify a specific link gap or justify buying links.
- IndexNow coverage export reports **254 indexed**, **6 content-quality**, **4 discovered-not-indexed**, and **1 crawl-error** URL. IndexNow coverage is a separate Bing report and must not be conflated with GSC's 18 not-found URLs. The crawl error is not enough detail to identify a URL; user direction to leave the 18 GSC 404s alone remains in force.
- Bing sitemap export: `https://www.klrenovator.com/sitemap.xml` processed 3 Dec 2026, success, 2,211 discovered; the non-www sitemap entry shows 2,208 discovered and last processed 7 Sep. Keep the canonical host consistent in future Bing Webmaster Tools maintenance; do not infer an indexing failure from the difference alone.
- Bing AI citations report installation-cost and technical guidance pages as the leading cited pages. Top examples include `/blog/aircond-installation-cost-malaysia-2026` (109 citations), `/blog/ac-unit-installation-cost-malaysia` (89), `/blog/aircond-installation-electrical-requirements-malaysia` (72), and the Malay installation-cost page (66). A query export includes “cost to install ac in house” (54 citations) and “hisense repairs and installation” (20). These are Bing's AI citation metrics, not leads, Google rankings, or proof of traffic. Protect these cited pages and improve their helpfulness/internal linking without duplicating or changing their URLs.
- The new Bing page/query exports are a 90-day view with small counts; they are useful directional signals, not a replacement for the larger GSC export. The English installation-electrical page had 44 impressions and no clicks at average position 4.48; inspect its snippet/title and query intent before testing a change. Existing installation-cost winners remain protected.

**Small implementation from this evidence:** refreshed `/near-me` metadata to state the verified 30-minute WhatsApp response promise and upfront pricing while making appointment availability explicit. Kept the chemical-wash starting price unchanged; no URL or performance-code changes.

### PageSpeed Insights (report generated 6 December 2026)

The supplied URLs resolve to the canonical homepage `https://www.klrenovator.com/`. PSI's rendered extraction returned the **mobile** Lighthouse panel for both provided links, so desktop lab metrics could not be independently confirmed from the page text. For mobile, origin-level CrUX passes Core Web Vitals (28-day p75: LCP 1.7 s, INP 131 ms, CLS 0; field FCP 1.5 s, TTFB 0.7 s), but the specific URL lacks its own field sample. The single simulated Moto G Power / slow-4G lab run scores **71**: FCP 2.7 s, LCP 6.1 s, TBT 60 ms, CLS 0, Speed Index 4.7 s. Do not conflate the good origin field p75 with the slower single-run lab LCP.

Largest actionable signals in that lab trace:

- The same GA4 measurement ID loaded twice: direct `gtag.js` (179 KiB) and GTM's Google tag version (another 179 KiB), plus GTM (113 KiB). This duplicates vendor payload and risks duplicate page views. The first-party layout was changed to keep GTM as the sole loader and initialize the standard gtag command queue in its data layer. Existing conversion helper calls continue to queue through that interface. **Verify in GA4 DebugView/Tag Assistant after deployment** that one page view and one event per interaction are received; no GTM container settings were changed.
- PSI estimated 296 KiB unused JavaScript, mostly vendor scripts; reducing GTM's own unused tags requires GTM account/container access and is not safely fixable in repository code. The 1st-party scripts add about 254.9 KiB. Keep further code splitting measurement-led.
- Critical CSS was 55.9 KiB with about 300 ms render-blocking savings estimated; CSS unused estimate 39.5 KiB. The measured LCP breakdown attributes 1.61 s to element render delay after 640 ms resource load. The hero already has eager/high-priority LCP image discovery; avoid adding a duplicate preload. Further LCP work needs a fresh post-change trace and LCP-element identification.
- Accessibility score was 94; PSI called out contrast on the homepage green WhatsApp CTA, small sky-blue text/prices and calculator link in installation spotlight. Darkened that CTA green and the affected spotlight text from sky-600 to sky-700. These local changes do not alter prices or links.
- Clarity was already lazy-loaded. The trace reported about 937 KiB total transferred, main-thread JS execution around 0.6 s, 5 long tasks, and several decorative non-composited animations. These are follow-up opportunities, not reasons to remove analytics or user-facing controls without evidence.

The PSI report showed 100 SEO, 96 best practices, 94 accessibility, and a mobile performance score of 71. The dashboard values are the snapshot's results, not post-change results. Re-run PSI after a production deploy before claiming a score improvement. No deployment was made in this work session.
