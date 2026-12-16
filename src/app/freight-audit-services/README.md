# Computyne Freight Audit Services — Master V12 / Revision 4

Route: `/freight-audit-services`. Design reference: approved Computyne Invoice Processing — Final V12. Content source: Computyne_Freight_Audit_Services.docx, Part A (pages 1–10); metadata and schema from Part B. The invoice route and master archive are unchanged.

## Install
1. Back up the current freight audit route. Place the supplied `freight-audit-services/` folder in the corresponding Next.js App Router directory (for example `app/freight-audit-services/` or `src/app/freight-audit-services/`, following the current project structure). Replace the previous route rather than merging old CSS modules.
2. Copy `public/service-images/freight-audit-services-social.webp` from the archive into the application's public service-images directory. This actual 1200×630 asset is referenced by the page's Open Graph and Twitter metadata.
3. The route uses the same existing alias-based shared Header, Footer, BackToTop, JsonLd, QuoteButton and ServiceQuoteForm imports as Invoice V12. Do not replace those shared components. The existing quote form must accept the same config and intent contract. Confirm the approved phone/contact details, event names, pilot eligibility and financial authority boundaries before publishing.
4. Reconcile Organization/BreadcrumbList IDs with the site-wide structured data, test the shared enquiry form and conversion events, run the production Next.js build, and validate canonical/indexability/schema and mobile performance. Use the original document's private Part B as the release and SEO approval register; it is not published on the page.

## Design and content decisions
- Freight-specific CSS/SVG hero (truck, layered carrier bill, rate card, BOL and sample charge ledger) and overview. The numbers are the document's worked £1,000 / £180 / 15% / £150 / £30 example, not results or guaranteed savings. No invented metrics.
- Inherited V12 typography, content width, light section patterns, pastel icon tiles, orange/navy filled CTAs and outline secondary CTAs. Header/footer stay shared. No added hero kicker or generic illustrative-workflow banner.
- Five trust highlights, four challenge cards, eight service tabs in the approved V12 solution workspace (vertical rail on desktop, horizontally scrollable tab rail on mobile), 32 real list items, all ten benefits in a 2–1 grid, eight icon-only industry cards in four desktop columns, six inputs/deliverable cards, five process steps, six governance cards, six performance measures, six security cards, six why-choose cards, technology cards, six engagement/pricing cards, two full-card case links, five complementary related links and all ten FAQ answers. The three security paragraphs are split into six descriptive cards without changing their sentences. The FAQ order is grouped by topic.
- Four of the eight industry cards link to matching existing logistics, ecommerce or healthcare destinations used in the V12 master and public site navigation; the four remaining categories have no dedicated confirmed destination and remain non-link cards. The case and related destinations are supplied in the source document. Solution cards have no duplicated destination links. All source case figures are specifically attributed to their respective projects; the AP case is expressly adjacent evidence, not a freight audit outcome.
- The original closing CTA heading and copy are used in the shared enquiry form, rather than adding a duplicate closing CTA banner. The hero and commercial cards retain quote/pilot intents. The freight expert support CTA opens the consult intent.
- The overview heading is now “Freight invoice auditing and carrier cost control”. The FAQ artwork uses a CSS freight truck, layered rate card and carrier bill, review panel and compact workflow. No new claims or results were added. The previous 3–3–2 solution card layout is superseded by the user-approved V12 solution explorer. The eight service names and stage labels are in `solutions.json`; the client component is `FreightSolutions.js`, and the descriptions, real bullet lists and panel art are server-rendered in `page.js`. All eight panels have freight-specific labels.
- Public text and metadata are editable in `page.js`; FAQ copy and JSON-LD are in `faq.json` and `schema.json` (update both if FAQ content changes). All other artwork is HTML/CSS/SVG. No external art or new runtime dependencies.

## QA and limitations
The standalone preview was generated from the same page markup and design styles; its header, footer, fonts and form are demonstration equivalents, not the complete production application. Chromium tests ran at 320, 360, 390, 414, 480, 600, 768, 820, 1024, 1280, 1440, 1920 and 2560 px. All widths had no horizontal page overflow, common CTA styling and patterned non-hero sections. The eight solution tabs, desktop/mobile keyboard navigation, four FAQ category tabs and quote dialog passed interaction checks; static checks confirmed content counts, one H1, FAQ text/schema parity, and source CSS class references. TypeScript parsed all four JSX files successfully. Desktop and mobile section screenshots were visually inspected. Full Next.js build, global styling, production schema validation, live enquiry submission, deployed link status and Lighthouse measurements require the full application and deployment. No rankings, index status or performance guarantees are claimed.

## Revision 3 — section heading refinement
The four H2 headings listed below replace generic headings. Section labels, copy, graphics, styles, links, metadata and structured data remain unchanged.
- Why choose Computyne → Why choose Computyne for freight audit services?
- Data security and compliance → Protect freight invoice data and maintain payment controls
- Our process → How our freight audit process works in five steps
- Inputs and deliverables → Freight audit inputs and expected deliverables
Revision 3: source/preview text parity checked; responsive heading and page-width checks at 13 widths. No full application build or new search ranking measurement performed.

## Revision 4 — approved commercial and related-service layouts
- Commercial & Onboarding now uses a four-card first row and two half-width cards beneath it (4–2). The four engagement models and two guidance cards retain all existing descriptions and quote/pilot intents. Tablet uses two columns and narrow mobile uses one.
- H2: Engagement models and pricing for freight audit services. A short freight-specific supporting sentence has been added.
- Related Services follows the invoice master card treatment: five equal-width, fully clickable desktop cards with distinct editable SVG art, pastel backgrounds, aligned descriptions and descriptive Explore links. The related H2 is Extend your freight audit and logistics data workflow. The five original freight destinations and descriptions are retained, including Data Validation Services (rather than substituting Data Extraction from the concept image). Document Processing and BOL illustrations reuse the V12 art; invoice, logistics and validation illustrations are freight-specific inline vectors. No generated raster mockup is used.
- The new layout styles are isolated in freight.module.css, and markup is implemented in page.js. The standalone preview is generated from the same revised section trees. Existing shared header, footer, enquiry form, master stylesheet, all other sections, metadata, schema, social asset and invoice master remain unchanged.
- Validation: Chromium checks at 13 widths (320–2560px), 4–2 grid geometry, five visible illustrations, card/page overflow, five commercial CTA preview actions, eight solution tabs and four FAQ categories, content/URL/schema preservation and JSX parser checks passed. Production build, deployment and live enquiry submission were not tested. The preview uses demonstration equivalents for shared site components.


## Latest approved design refinements — Resume Formatting V12 Revision 2 alignment

- Shared header/footer-colour-aligned navy/teal hero with CSS curves, dot/grid texture and service-specific original hero graphics. Production Header and Footer are not edited.
- Consistent responsive vertical spacing, heading/card gaps, font hierarchy and card treatment. Existing content, navigation and section-specific layout retained.
- All 8 solution illustrations compacted using existing HTML/CSS source, record and review-status elements. Existing labels retained; status moved beside output on desktop, beneath on narrower screens.
- Source JSX and preview match; unchanged copy, links, scripts, content JSON and schema. Existing CTA styles and shared form integration retained.
- QA: all 8 service tabs across 13 viewport widths (320–2560px), no page or solution graphic overflow detected; no preview JS page errors. Desktop artwork height 300px to 213px (29% reduction at 1440px). Source JS/JSX and CSS parse checks passed.
- Deployment: replace the entire `freight-audit-services` route folder; retain existing shared application components. Freight package includes its original public social image. Production build, actual theme fonts and live enquiry submission remain untested.


## React list-key hotfix
Fixed missing keys on the 8 top-level JSX elements in the panels array passed to FreightSolutions. All keys are unique, stable service identifiers. No design, text, CSS, links, schema or other component changes. Replace only page.js or the full route. JSX parse and transpile checks passed; complete Next.js development/production runtime testing still requires the host application.


## Final brand / overview alignment
Based on Computyne_Freight_Audit_Master_V12_Rev6_KeyFix.zip (preserves React panel keys). Uses the same 85% / 1620px max container and responsive gutters as staffing-and-recruitment, including the existing quotation-form target wrapper. Overview keeps graphic left and copy right above 900px as explicitly requested; below this, copy appears first. The supplied screenshot shows the reverse arrangement; the written instruction takes precedence. Section head gets an orange rule; challenge cards have a separator and subtle corner accents. All non-hero sections retain light backgrounds with a navy/teal-derived CSS pattern. Hero and contextual CTA backgrounds use the header palette; orange primary CTAs retain their existing enquiry intent. No shared header/footer component modifications.
Added contextual CTA(s): process — Start a Free Pilot. No new overview CTA or duplicate closing banner. No original public copy removed; metadata, schema, destinations and scripts remain unchanged. Production build, shared header/footer actual colours and live form handling must be verified in the host application.

Final checks: responsive preview at 13 widths (320–2560px), 8 service panels across all widths, contextual CTA dialog actions, four FAQ categories, and JSX/CSS parsing passed. Replace the entire route folder. Copy included public assets into the application public folder when present.
