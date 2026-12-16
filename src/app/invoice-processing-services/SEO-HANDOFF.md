# Invoice processing — search implementation handoff

## Included in the page module

- The H1, Open Graph title, social card and linked service entity use **AI Invoice Processing Services with Human Verification**. The search title is **AI Invoice Processing Services & Validation | Computyne**.
- Canonical, Open Graph and structured-data URLs consistently use `https://www.computyne.com/invoice-processing-services`.
- Open Graph and Twitter metadata reference the 1200 × 630 PNG at `/service-images/invoice-processing-services-social.png`. Its editable SVG source is beside it.
- Production metadata sets index/follow and allows full snippets and large image previews. These directives do not override site-level robots.txt rules, HTTP `X-Robots-Tag` headers, authentication or CDN restrictions.
- The linked JSON-LD graph contains Organization, Service, OfferCatalog, WebPage, BreadcrumbList and FAQPage. The original graph lacked a WebPage entity; the new graph connects it to the service, breadcrumbs and FAQ section.
- All nine service names and descriptions and all 14 FAQ answers come from `flagshipContent.json`. The first service, first FAQ category and default overview example cover verification of AI and OCR results.
- The sample shows 12 cases at £24.00 each. The source supports £288.00. The reviewer corrects an extracted amount of £2,880.00. The separate matching example illustrates when the buyer must decide.
- Computyne supplied the 99.99% field accuracy and one-hour exception turnaround figures. Retain supporting measurement records for those claims and distinguish them from the project-specific results in the case studies.
- The graph uses the active page's minimal organisation identity. It does not import old geographical coverage, contact or capability claims from the unused legacy schema file. No ratings, certifications, fixed prices, office locations or universal performance commitments are added.
- Language metadata is `en-GB`, with `en_GB` for Open Graph. This is a language declaration, not a geographical presence claim. No unsupported translated/country variants or hreflang alternates are emitted.

## Integration

Keep `seo.js` beside `page.js` and `flagshipContent.json`. The page imports its metadata, structured data and breadcrumbs. The local server JSON-LD renderer emits one `<script type="application/ld+json">` and escapes `<` as `\u003c`; no external JSON-LD helper is required.

Keep the `solutions` and `faq` section IDs used by the graph. The server renders the complete service panels and FAQ answers, including those initially collapsed or inactive.

If a shared layout also describes the organisation, use the same `https://www.computyne.com/#organization` identifier and consistent values. Avoid emitting a second conflicting route graph or two different canonical tags.

## Checks in the complete application

Check the following items when publishing the page.

1. Include this canonical URL in the existing sitemap. If `lastModified` is provided, use a real content-modification date rather than changing it on every request.
2. Confirm that the production page and its CSS, JavaScript and social image return successful responses and are accessible under the current robots.txt, HTTP headers and CDN/WAF rules. Keep staging environments excluded from indexing.
3. Keep an accurate language declaration and responsive viewport in the existing root layout. Do not introduce nested `<html>` or `<head>` elements in the route.
4. Check that canonical host and slash conventions match deployment, and that alternative URLs redirect consistently. Verify the original service, industry and case-study destinations.
5. Test the real shared QuoteButton and ServiceQuoteForm integration, including all quote, pilot and consultation intents and confirmation behaviour. The redesigned route preserves their existing configuration and integration.
6. Validate the rendered graph with [Schema Markup Validator](https://validator.schema.org/). Use [Google Rich Results Test](https://search.google.com/test/rich-results) for features Google currently supports; it is not a validator for every Schema.org type.
7. Inspect the deployed page with Search Console URL Inspection. Confirm the final title, description, canonical, accessible body text and schema in the crawled HTML. Check the social PNG returns `200` and `image/png`; local checks cannot establish third-party cache state or production crawler access.

## SEO, AEO and GEO scope

Clear headings, readable source text, relevant internal links, stable entity identities and exact FAQ/schema parity support search engines and systems interpreting the page. Appearance in search results, AI answers or any particular ranking is not guaranteed by markup.

Google's official guidance, checked on 9 December 2026, keeps normal SEO foundations relevant to generative AI search. Special AI schema, invented AI ranking meta tags and llms.txt are not requirements for Google Search. No such additions are included here.

FAQPage markup is provided as requested to describe the visible questions and answers. Google stopped displaying FAQ rich results on 7 May 2026 and removed the feature documentation in June. This page does not promise a Google FAQ rich result.

## Historical checks from the original import

The counts and preservation checks below describe earlier versions and predate the human verification redesign. Use the page module summary above for the current version.

The final route was compared against a server render of the supplied page. All 530 expected primary text strings and all 705 matching source values remain present. The source content file is byte-identical, all original heading text and link destinations are retained, and the complete 14-key shared enquiry configuration is unchanged. Inactive solution panels and collapsed FAQ answers were included in the comparison; decorative artwork was excluded from primary-copy string matching.

The revised render contains all 11 solution areas and 57 service bullets, 12 benefits, 12 industry applications, 8 input/output records, 5 process stages, 6 quality controls, 8 performance measures, 6 security controls, 6 reasons to choose Computyne, 8 technology/delivery categories, 6 commercial cards, 2 case studies, 5 related services and 19 FAQs. There is one H1, with no duplicate IDs or unresolved ARIA ID references. The trust highlights use direct `dt`/`dd` grouping within their definition list.

One JSON-LD script was rendered and parsed successfully. Its 19 FAQ pairs and 11 capability descriptions exactly match the content source. All 43 entity references resolve to 28 unique definitions. The title, description, Open Graph wording and canonical are unchanged, while the social image reference points to the included PNG.

Header and Footer import paths, rendered calls and props match the original page. The original header compatibility rule and all its values and `!important` flags are retained; only formatting differs. The consolidated CSS parses successfully, and all static and known dynamic CSS-module class references resolve across the page, service tabs, FAQ tabs and artwork.

These checks used adapters for shared application components that were not supplied in the ZIP. They verify route content and integration contracts, not the actual site's header/footer rendering, shared form submission, root metadata, production crawler access or third-party social caching. Complete-application deployment checks remain listed above.

## Official references

- [Next.js metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) — metadata exports, canonical links, robots and absolute titles.
- [Next.js JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld) — server-rendered markup and safe serialisation.
- [Google general structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) — relevant, accurate markup corresponding to visible content.
- [Google generative AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) — SEO foundations and AI search considerations.
- [Google documentation updates](https://developers.google.com/search/updates) — FAQ rich-result deprecation and documentation removal in May/June 2026.
- [Schema.org Service](https://schema.org/Service), [OfferCatalog](https://schema.org/OfferCatalog), [FAQPage](https://schema.org/FAQPage) and [hasPart](https://schema.org/hasPart) — types and graph relationships.

## Consistency revision 2

The page's H1, content source, SEO metadata and JSON-LD remain unchanged in this presentation revision. The horizontal jump-navigation strip is removed, while section IDs and all original service/industry/case destinations remain. Main section introductions use the approved split heading layout. Invoice's redundant “Pricing and onboarding” H3 is removed; it was not a schema source. See `REVISION-3-QA.json` for the current regression checks.

## Invoice section revision 3 — 10 December 2026

This revision changes presentation only in the food/hospitality, finance-platform, freight and Inputs/deliverables sections. Original opening paragraphs are moved into the existing split-heading component; workflow records, examples, capabilities and CTA content remain intact. Inputs/deliverables uses eight records in two desktop rows of four plus the two original wider support panels. Metadata, canonical URLs, linked JSON-LD, all FAQ pairs and source content JSON remain unchanged. See `REVISION-3-QA.json` for current preservation and scoped responsive checks.
