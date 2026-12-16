# Computyne — Hire Data Entry Specialists

## Consistency revision 2 — 9 December 2026

This revision follows the user's first screenshot for the hero and fourth screenshot for main section title/intro layout. Both H1s remain unchanged.

- Five plain trust highlights now sit inside each dark hero beneath a divider; no separate white trust strip or trust icons.
- Main headings with a lead introduction use an eyebrow/H2 column on the left and the existing intro on the right, with a vertical separator on desktop; they stack on tablet/mobile.
- The horizontal navigation strip beneath the hero is removed. Section content and anchor IDs are retained.
- Hero and contextual CTA backgrounds use the same header-reference dark petrol palette and subtle pattern. Buttons follow one light/dark contrast system.
- Existing header/footer integration, body copy, FAQ content, prices, links, metadata and schema are preserved.
- The invoice page's redundant “Pricing and onboarding” subheading is removed; all other headings remain.

The root `Computyne_Website_Design_Standards.md` records the rules for future pages. See `REVISION-2-QA.json` for checks performed specifically on this revision. The original `QA-results.json` records the earlier full redesign baseline.

## Installation in your existing Next.js project

1. Copy the included `hire-data-entry-specialists` folder into `src/app/hire-data-entry-specialists/` (or the equivalent App Router location already used by your project).
2. Copy the two `hire-data-entry-specialists-social.*` files in `public/service-images/` into your existing `public/service-images/` directory. The PNG is the active Open Graph/Twitter image; the SVG is its editable source.
3. Run your normal project build from the project root, where your existing `package.json` is located. This deliverable is a replacement route module for that application and adds no production package dependencies.
4. Open `/hire-data-entry-specialists` in staging and check the existing shared enquiry form against its real submission service before publishing.

## Preserved

The Header and Footer imports, props and render calls are exactly the same as the supplied route. Their source files and designs are not replaced. Existing BackToTop and ServiceQuoteForm integrations remain.

`content.json` is byte-for-byte unchanged. All approved business copy and headings are preserved, including six capabilities and 29 service bullets, ten benefits, eight industry cards plus three additional use cases, five input/output pairs, five process steps, five quality controls, seven platform categories, four engagement models, seven comparison factors, two case studies, five related services and all twelve FAQs. Prices, qualifications, case-study caveats and business destination links are retained. Only the requested horizontal navigation strip and its repeated labels/links are removed.

## Design and user experience

- Header-reference dark petrol and aqua palette, inherited Mona Sans/theme fonts and consistent type hierarchy.
- New hero dashboard and route-local overview, delivery, quality, case-study and related-service graphics. All artwork uses editable SVG/CSS, with no stock imagery or external image dependency.
- Consistent section rhythm, aligned containers, service tabs, complete benefits layout, industry links, process timeline, platform cards, pricing and comparison layouts.
- Responsive desktop, tablet and mobile layouts, native FAQ disclosures, keyboard-operated tabs, visible focus states, a skip link and reduced-motion support.
- Native enquiry anchors, enhanced intent handling and no-JavaScript access to every service and FAQ category.

## SEO, AEO and GEO

`seo.js` centralises canonical, title, description, robots, Open Graph and Twitter metadata. The original title and description wording is retained.

The server-rendered, safely escaped JSON-LD graph links Organization, Service, OfferCatalog, WebPage, BreadcrumbList and FAQPage. All twelve FAQ answers are generated from the same data used for the page. Source copy remains in the rendered HTML, including inactive service panels and FAQ categories. Internal links, a single H1, section heading hierarchy, table semantics and section anchors support accessible navigation and machine-readable structure.

Read `SEO-HANDOFF.md` for current search guidance and the application-level sitemap, robots, canonical and language checks that require the complete site.

## Shared application dependencies

The existing project must continue to provide:

- `@/components/layout/header/Header`
- `@/components/layout/footer/Footer`
- `@/components/shared/others/BackToTop`
- `@/components/shared/ServiceQuoteForm/ServiceQuoteForm`
- Its root layout, global theme styles, fonts and form-submission configuration.

The former `_computyne-standard` visual imports are replaced by route-local equivalents. JSON-LD is now rendered safely inside this server page, so the route does not depend on a separate shared JsonLd component.

The supplied `HireSections.js` and `ExploreButton.js` were unreferenced by the active route. They are omitted from this delivery; none of their unused legacy copy has been introduced. If other routes in your full repository import those files, retain those unrelated imports/files when installing this route.

## Validation

See `REVISION-2-QA.json` for this revision's measured checks and the distinction between this route and the unavailable full application. The earlier full redesign's checks remain in `QA-results.json` as a baseline. Validation uses the real revised JSX and CSS, diagnostic theme/header/footer fixtures, and a local form fixture. Production header menus, backend enquiry delivery, Search Console status and real-world Core Web Vitals require verification in the installed application.

No site-wide files are overwritten and this archive does not publish the page.
