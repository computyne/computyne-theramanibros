# Search and structured-data handoff

## Implemented in this route

- The approved meta title and description remain unchanged. The title is absolute so a parent Next.js title template does not append “Computyne” twice.
- The canonical URL, Open Graph URL, social metadata and structured data use `https://www.computyne.com/hire-data-entry-specialists` consistently.
- Open Graph and Twitter metadata reference the included 1200 × 630 PNG. Deploy it at `/service-images/hire-data-entry-specialists-social.png`.
- Index/follow and unrestricted snippet/large-image preview directives are explicitly set. These do not override a blocked robots.txt path, an HTTP `X-Robots-Tag`, authentication or another deployment restriction.
- `Organization`, `Service`, `OfferCatalog`, `WebPage`, `BreadcrumbList` and `FAQPage` form one linked JSON-LD graph. The FAQ section is a part of the service page; its questions are not incorrectly treated as service offers.
- All 12 FAQ questions and answers are generated from the same content data as the page. The four engagement models reference the same provider and service. The indicative hourly range is not presented as an unconditional fixed-price offer.
- Existing company, service, benefit, pricing and case-study wording is preserved. No office locations, ratings, endorsements, certifications or delivery guarantees have been added to structured data.
- English language metadata uses `en-GB`; Open Graph uses `en_GB`. This describes language, not an office or service location. No invented country variants or hreflang alternates are emitted.

## Page integration

`page.js` uses the exports from `seo.js` for metadata and the JSON-LD graph. Keep this module in the route folder. Its local server component emits one `<script type="application/ld+json">` and escapes `<` as `\u003c` when serialising JSON. No external JSON-LD renderer is required. If the application already emits an Organization entity, retain the existing canonical `https://www.computyne.com/#organization` identifier and ensure the values agree; avoid adding a second conflicting route graph in a shared layout.

The visible FAQ section should have `id="faq"`. Answers in expandable controls must remain present in server-rendered HTML and accessible to visitors. All six solution panels and all FAQs should be available without waiting for an API request or user interaction to fetch their text.

## Deployment checks in the full application

The uploaded ZIP contains a route module rather than the full application. These shared-site settings should be checked where they already live, without replacing the site's existing configuration:

1. Include the canonical page in the existing sitemap. Use an actual content-modification date when supplying `lastModified`; do not refresh every page's date on every request.
2. Ensure the production route and its CSS, JavaScript and social image can be fetched. Check the current robots.txt, CDN/WAF rules, HTTP status and `X-Robots-Tag` response. Keep staging environments excluded from indexing.
3. Confirm the root document uses an accurate `lang` value, normally `en` or `en-GB`, and retains a responsive viewport. Do not add another `<html>` or `<head>` inside this route.
4. Check that the canonical host and slash convention match the deployed URL. Redirect alternative URLs consistently; avoid advertising redirected or 404 destinations in the sitemap.
5. Verify local navigation, case-study destinations, the existing quote form and its confirmation behaviour against the real application. Header and footer integration is unchanged.
6. Validate the rendered JSON-LD with [Schema Markup Validator](https://validator.schema.org/). Google’s [Rich Results Test](https://search.google.com/test/rich-results) checks Google-supported features rather than every valid Schema.org type. Use Search Console URL Inspection after deployment to check the actual crawled page and indexability.
7. Verify the deployed social PNG returns `200` with `image/png`, and inspect the rendered title, description, canonical and sharing tags. A local markup check cannot confirm social-network caching or production crawler access.

## SEO, AEO and GEO expectations

The implementation supports ordinary search and machine-readable interpretation with clear page structure, crawlable text and links, stable entity identifiers and exact FAQ answer parity. Search visibility, inclusion in AI answers and rankings are decided by the relevant services; markup does not guarantee them.

As checked on 9 December 2026, Google's current guidance says normal SEO foundations remain relevant to generative AI search. It does not require special AI markup or an llms.txt file. This route therefore avoids adding unsupported “AI ranking” meta tags or extra AI files.

The requested FAQPage schema is included as valid semantic description of the visible FAQ content. Google discontinued FAQ rich results on 7 May 2026 and removed the related documentation in June 2026. This implementation does not promise a Google FAQ rich result.

## Official references

- [Next.js metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) — metadata exports, canonical links, robots directives and `title.absolute`.
- [Next.js JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld) — server-rendered JSON-LD and safe serialisation.
- [Google general structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) — relevant, accurate markup and visible content.
- [Google generative AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) — SEO foundations and AI search considerations.
- [Google documentation updates](https://developers.google.com/search/updates) — 8 May 2026 FAQ deprecation announcement and 15 June documentation removal.
- [Schema.org Service](https://schema.org/Service), [OfferCatalog](https://schema.org/OfferCatalog), [FAQPage](https://schema.org/FAQPage) and [hasPart](https://schema.org/hasPart) — entity types and relationships.

## Consistency revision 2

The page's H1, content source, SEO metadata and JSON-LD remain unchanged in this presentation revision. The horizontal jump-navigation strip is removed, while section IDs and all original service/industry/case destinations remain. Main section introductions use the approved split heading layout. Invoice's redundant “Pricing and onboarding” H3 is removed; it was not a schema source. See `REVISION-2-QA.json` for the current regression checks.
