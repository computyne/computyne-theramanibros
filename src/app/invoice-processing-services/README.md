# Computyne — Invoice Processing Services

## Invoice section revision 3 — 10 December 2026

This invoice-only revision redesigns the four sections identified in the user's screenshots: food/hospitality, finance platforms, freight, and Inputs and deliverables. It builds on the delivered consistency revision 2.

- The three application sections use the approved split title/introduction arrangement with the existing opening paragraphs.
- Food and freight pair a compact five-row workflow with an illustration and its related example. Natural row heights remove the unnecessary blank space created by equal-height rows and centred illustrations.
- Food support becomes a full-width dark brand CTA band; freight context becomes a compact full-width light panel.
- Finance platforms pairs its illustration/control note/CTA with four capability cards in a 2×2 grid. The three capture/workflow comparison records remain below.
- Inputs and deliverables uses **4–4–2 desktop rows**: eight original record cards as four plus four, then the two original wider example/compatibility panels. Tablet uses two columns; phones use one.
- Every source word, heading, example, record, link, price and CTA intent is retained. The H1, hero, header/footer integration, source JSON, metadata and FAQ schema are unchanged.

See `REVISION-3-QA.json` for the current build, scoped preservation, responsive layout and interaction evidence. Only the invoice route is included; the hire page remains on revision 2.

## Consistency revision 2 — 9 December 2026

This revision follows the user's first screenshot for the hero and fourth screenshot for main section title/intro layout. Both H1s remain unchanged.

- Five plain trust highlights now sit inside each dark hero beneath a divider; no separate white trust strip or trust icons.
- Main headings with a lead introduction use an eyebrow/H2 column on the left and the existing intro on the right, with a vertical separator on desktop; they stack on tablet/mobile.
- The horizontal navigation strip beneath the hero is removed. Section content and anchor IDs are retained.
- Hero and contextual CTA backgrounds use the same header-reference dark petrol palette and subtle pattern. Buttons follow one light/dark contrast system.
- Existing header/footer integration, body copy, FAQ content, prices, links, metadata and schema are preserved.
- The invoice page's redundant “Pricing and onboarding” subheading is removed; all other headings remain.

The root `Computyne_Website_Design_Standards.md` records the rules for future pages, including the invoice-specific revision 3 requirements. Earlier QA reports remain in their previously delivered packages; this package includes the current `REVISION-3-QA.json`.

Redesigned service page for the existing Computyne Next.js App Router website. The page body, artwork and interaction styling are updated; the original copy and shared header/footer integration are preserved.

## Install in the existing application

1. Copy the included `invoice-processing-services` folder to the route location your project already uses, normally `src/app/invoice-processing-services/` or `app/invoice-processing-services/`.
2. Copy the two `invoice-processing-services-social.*` files from `public/service-images/` into the application's `public/service-images/` directory. The PNG is the active sharing image; the SVG is its editable source.
3. Keep the existing shared Header, Footer, BackToTop, QuoteButton and ServiceQuoteForm components, root layout, theme styles and font configuration.
4. Run your normal build **from the existing project root containing its `package.json`**. This ZIP is a replacement page module, not a standalone npm project. It adds no production dependencies.
5. Verify `/invoice-processing-services` in staging, including the real enquiry form and the application-level search checks described in `SEO-HANDOFF.md`.

Do not append the old `flagship.module.css` or other legacy styles to the new route. The active design is consolidated in `invoice.module.css`. If other routes in your complete project import old files from this folder, keep those separately until their external imports have been checked.

## Content preserved

`flagshipContent.json` is byte-for-byte identical to the uploaded file. The revised render preserves the approved business copy, H1, other substantive headings and destination links. The requested navigation labels/links and redundant “Pricing and onboarding” H3 are the only intentional removals. Preserved content includes:

| Content | Preserved count |
|---|---:|
| Hero trust highlights | 5 |
| Solution areas | 11 |
| Service bullets | 57 |
| Solution workflow steps | 44 |
| Priority applications | 3 |
| Business benefits | 12, in their original 3 groups |
| Industry applications | 12, including the original 8 links |
| Input and deliverable categories | 8 |
| Process steps | 5 |
| Quality controls | 6 |
| Performance measures | 8 |
| Security controls | 6 |
| Why Computyne reasons | 6 |
| Technology and delivery categories | 5 + 3 |
| Commercial cards | 6, including 4 engagement models |
| Case studies | 2 |
| Related services | 5 |
| FAQs | 19, in 4 categories |

The exact shared enquiry configuration is preserved, including quote, pilot and consultation intent values, labels, conversion event names, contact details, next steps and the existing privacy text. The source's previously excluded legacy food-project summary and closing banner remain excluded. No unused manuscript copy has been introduced.

Header/Footer imports, props and render calls remain the same. Their source files are not replaced. The original route's header compatibility CSS is retained, with formatting changes only.

## Design and user experience

The body uses the existing theme's Mona Sans/font variables, the header-reference dark petrol and aqua palette, restrained blue/violet accents, light section backgrounds and consistent heading, card, border and spacing rules. Buttons share a single visual system and retain the existing enquiry intents.

The new editable SVG graphics describe invoice review, PO/receipt matching, authorised handover, food-service processing, finance-platform review and freight evidence. Hero, overview, application, case-study and related-service illustrations are route-local, responsive and decorative. They introduce no external image service or additional performance claim.

Layouts include a compact hero with two actions and five plain trust highlights inside the same dark hero, an overview with its graphic on the left, a service selector retaining all bullets, the original 2–1 benefits arrangement, four-column desktop industry cards, a process timeline, three-column desktop security cards and six commercial cards. Five related-service links and two full-card case-study links remain.

Responsive layouts cover desktop, tablet and mobile. Service and FAQ tabs support arrow keys, Home/End, visible focus and appropriate ARIA relationships. Native FAQ disclosures continue to work without JavaScript; all service panels and FAQ categories become visible when JavaScript is disabled. A skip link, reduced-motion styling, valid trust-list semantics and print styles are included.

## SEO, AEO and GEO implementation

`seo.js` centralises the original title and description, absolute canonical, index/follow and snippet controls, Open Graph/Twitter metadata, social-image dimensions/alt text and the linked JSON-LD graph.

The graph contains **Organization, Service, OfferCatalog, WebPage, BreadcrumbList and FAQPage**. All 11 solution descriptions and all 19 FAQ pairs come from the same unchanged data used on the page. One H1, labelled sections, meaningful headings, existing internal links and server-rendered source content support accessible navigation and interpretation by search systems.

The included social PNG is 1200 × 630 pixels and resolves the missing image referenced by the original route's metadata. Keep its deployed public URL unchanged unless you update `seo.js` as well.

Read `SEO-HANDOFF.md` for official references, current FAQ/search guidance and the sitemap, robots, canonical, language and deployed-page checks that require the full application. Page markup does not guarantee ranking or appearance in AI-generated answers.

## Required shared modules

The existing application must provide:

- `@/components/layout/header/Header`
- `@/components/layout/footer/Footer`
- `@/components/shared/others/BackToTop`
- `@/components/shared/ServiceQuoteForm/QuoteButton`
- `@/components/shared/ServiceQuoteForm/ServiceQuoteForm`

The former `_computyne-standard` visual imports are replaced by route-local equivalents. JSON-LD is safely rendered by this server page; a separate shared JsonLd helper is no longer required.

## Files in this package

The route folder contains `page.js`, `invoice.module.css`, `flagshipContent.json`, `InvoiceSolutions.js`, `InvoiceFaq.js`, `InvoiceIcon.js`, `DesignArt.js` and `seo.js`, plus this guide, `SEO-HANDOFF.md` and `REVISION-3-QA.json`. The `public/service-images` folder contains the invoice page's PNG and editable SVG social assets.

Only files used by this route and its handoff are included. Unreferenced legacy components, duplicate styles, stale schema, alternate content files, testing fixtures, node_modules and build output are omitted.

## Validation scope

`REVISION-3-QA.json` records this invoice revision's build, content-preservation, metadata/schema, responsive layout and interaction checks. The isolated build runs the real revised page code against diagnostic header/footer/theme fixtures and a clearly separated enquiry fixture because the complete application was not supplied.

Production header menu behaviour, real enquiry delivery, existing analytics, live URL responses, Search Console status and real-world Core Web Vitals must be checked after installing the route in the full application. No live website is published or changed by this ZIP.
