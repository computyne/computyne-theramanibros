# Computyne Resume Formatting Services — Master V12 Revision 2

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
- Illustrations use inline SVG and editable HTML/CSS markup in page.js. Styles use the master CSS modules with service-specific additions in resume.module.css. Metadata, JSON-LD, FAQ and solution navigation data are editable. When changing FAQs, update both faq.json and schema.json.

## Validation and limitations
See QA-results.txt. Standalone preview uses demonstration equivalents of shared header/footer/enquiry form; the full Next.js application was not supplied and cannot be built or tested here. Chromium layout checks passed at 13 widths from 320px to 2560px; source JSX parsed successfully. No claim of actual search ranking, live deployment, Lighthouse scores, or functioning production enquiry submission is made.

## Revision 2 — approved design refinements
- Hero uses the existing header/footer-inspired navy and teal palette, subtle radial arcs and dot/grid CSS backgrounds instead of the former purple gradient. Shared production header/footer components are not modified.
- All content sections use a common responsive vertical spacing scale, standard section heading gap and consistent card typography. The operational challenges heading has an explicit 22px desktop / 18px mobile gap before cards.
- All six service illustrations are now compact responsive HTML/CSS scenes: source document, processed record and source-linked review status, with small inline SVG icons. At 1440px, the Resume Parsing graphic height decreased from 302px to 196px and the panel from 725px to 543px in the standalone preview.
- Route-scoped overrides are present in the actual CSS modules and the same rules are included in the standalone preview. Original public wording, all links, metadata, structured data and approved layouts are unchanged. The graphic labels are synthetic.
- The preview uses demonstration header/footer and enquiry components and fallback fonts. Production font rendering, the shared component integration, and live form submission require testing in the full application.


## React list-key hotfix
Fixed missing keys on the 6 top-level JSX elements in the panels array passed to ResumeSolutions. All keys are unique, stable service identifiers. No design, text, CSS, links, schema or other component changes. Replace only page.js or the full route. JSX parse and transpile checks passed; complete Next.js development/production runtime testing still requires the host application.


## Final brand / overview alignment
Based on Computyne_Resume_Formatting_Master_V12_Rev3_KeyFix.zip (preserves React panel keys). Uses the same 85% / 1620px max container and responsive gutters as staffing-and-recruitment, including the existing quotation-form target wrapper. Overview keeps graphic left and copy right above 900px as explicitly requested; below this, copy appears first. The supplied screenshot shows the reverse arrangement; the written instruction takes precedence. Section head gets an orange rule; challenge cards have a separator and subtle corner accents. All non-hero sections retain light backgrounds with a navy/teal-derived CSS pattern. Hero and contextual CTA backgrounds use the header palette; orange primary CTAs retain their existing enquiry intent. No shared header/footer component modifications.
Added contextual CTA(s): solutions — Discuss Your Requirements; process — Start a Free Pilot. No new overview CTA or duplicate closing banner. No original public copy removed; metadata, schema, destinations and scripts remain unchanged. Production build, shared header/footer actual colours and live form handling must be verified in the host application.

Final checks: responsive preview at 13 widths (320–2560px), 6 service panels across all widths, contextual CTA dialog actions, four FAQ categories, and JSX/CSS parsing passed. Replace the entire route folder. Copy included public assets into the application public folder when present.
