# Computyne Hire Web Researchers — V12 Revision 4

## Deployment
Replace `src/app/hire-web-researchers/` with the supplied route folder. Keep the installed shared Header, Footer, BackToTop, JsonLd and ServiceQuoteForm components. Copy the supplied social image to `public/service-images/` if required. No additional runtime dependencies.

## Revision 4
The Engagement Comparison uses the Platforms & Standards reference: left-aligned split heading, five equal-height illustrated cards on desktop, individually expandable comparison details, and a contextual enquiry panel. All seven original comparison factors remain available without a table. Graphics are native SVG/HTML/CSS. The three plan cards and specialist-rate panel use the existing navy/teal visual system and the standard enquiry-button component. All other rendered sections, links, metadata and JSON-LD are unchanged from Revision 3. The two previously removed commercial support blocks remain absent.

## Pricing
The revised indicative USD ranges were supplied by the user, not independently verified against the live website. Part-time $350–$400/month; full-time $600–$700/month; flexible hourly research $6–$9/hour; Data Entry $4–$7/hour; Virtual Assistants $600–$700/month; fractional Data Science $1,200–$1,500/month. Existing indicative 20/40-hour weekly schedules are retained; monthly packages use a separate commercial basis from flexible hourly rates. Confirm capacity, minimum terms, inclusions, tools and quality requirements in a written quote before publishing. The outdated cross-specialist pricing bands and pricing-page link have been removed from this section. `pricingReference.json` is the display source for the new rates. Review any other public pricing pages for consistency before launch.

## Verification
The standalone preview is rendered from the actual route JSX with stand-ins for shared application components. JSX parsing/transpilation, CSS parsing, 13 responsive widths (320–2560px), all five solution tabs, four FAQ categories, seven comparison factors, individual detail toggles, simulated enquiry actions, equal desktop card heights and button alignment, and no tested horizontal overflow passed. See QA-results.json. Production build, theme font rendering, live routing and shared enquiry submission remain to be verified within the complete application. The preview form does not submit information.
