# Computyne Resume Formatting Services — Master V12

Route: `/resume-formatting-services`. Source: `Computyne_Resume_Formatting_Services.docx`, public Part A (pages 1–10); SEO metadata and structured data are drawn from Part B. Design reference: approved Invoice Processing Final V12, including Freight Audit Revision 4 layout refinements. Both original master routes remain unchanged.

## Installation
1. Back up your existing resume-formatting-services route and replace it with this entire route folder in your existing Next.js App Router directory, following your project convention.
2. Copy the supplied `public/service-images/resume-formatting-services-social.webp` to the corresponding public directory.
3. Existing shared imports follow the V12 route contract: Header, Footer, BackToTop, JsonLd, QuoteButton and ServiceQuoteForm via the existing `@/components/` alias. The source requires these existing shared components. Confirm the quote/pilot intent and config contract, contact information and conversion tracking. No new runtime libraries are required.
4. Review the document's private Part B publication register before deployment; verify case permissions, privacy and service terms, pilot eligibility, canonical, robots, indexing, schema, production links and mobile performance. Do not expose private candidate information.

## Design and content
- Service-specific vector CV hero, before/after overview, five trust highlights, four challenge cards, six interactive solutions (all 24 original bullets), ten benefits in 2–1 layout, eight industry cards in four columns, six inputs/deliverables, five process steps, six QA cards, six performance measures, six security cards, six differentiators, five technology cards, 4–2 pricing/onboarding grid, two clickable evidence cards, five clickable illustrated related services, eleven FAQs in four tabs and shared enquiry form.
- The process, security, why-Computyne and technology H2s were refined for semantic specificity. The hero and service copy are retained; pricing table cells are combined into card paragraphs, and security paragraphs are split at sentence boundaries. The closing CTA heading and text are placed in the enquiry section instead of a duplicate banner. All art uses synthetic labels and no private personal data. No additional performance promises.
- Four recruitment segment cards link to the existing `/staffing-and-recruitment` route shown in the user's local application; public deployment of this destination could not be verified. Other specialised segment cards are not linked to unrelated industry pages. All five related-service links and both case URLs are taken from the document.
- Desktop uses a vertical solution rail; mobile uses the approved V12 horizontal scrolling tab rail instead of the document's suggested stacked accordion. Tabs support keyboard arrows, Home and End. Source panels contain HTML text and real lists; a no-script fallback exposes all panels. FAQ schema is generated from exactly the public Q/A pairs.
- The two case studies report project-specific results only. No research-client names, private research, invented KPIs, fixed service timing or unverified guarantees are published.
- SVGs are inline, editable markup in page.js. Styles use the master CSS modules with service-specific additions in resume.module.css. Metadata, JSON-LD, FAQ and solution navigation data are editable. When changing FAQs, update both faq.json and schema.json.

## Validation and limitations
See QA-results.txt. Standalone preview uses demonstration equivalents of shared header/footer/enquiry form; the full Next.js application was not supplied and cannot be built or tested here. Chromium layout checks passed at 13 widths from 320px to 2560px; source JSX parsed successfully. No claim of actual search ranking, live deployment, Lighthouse scores, or functioning production enquiry submission is made.
