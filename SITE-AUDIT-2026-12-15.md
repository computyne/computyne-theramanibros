# Computyne website audit

**15 December 2026 · Local Next.js project**

The sitemap contains 101 unique pages. The design review covered 57 pages. The blog and case study listings, 25 articles and 17 case studies were included in the technical and form checks only.

## Findings and changes

| Area | Evidence and action |
| --- | --- |
| Quote delivery | The quote endpoint required Resend credentials while the site had SMTP settings. The endpoint now uses the configured SMTP account when Resend is absent. A provider failure returns an error and keeps the visitor’s entries. |
| Enquiry routing | The shared service and industry buttons now scroll to their page’s form and select the enquiry type. The contact URL remains available when script navigation cannot run. The automation tools page now has its own quote form. |
| Layout | Removed duplicate section padding around forms. Standardised content gutters, section spacing, heading sizes, body copy and mobile form controls. The homepage keeps its larger display heading. |
| Technical search | The initial crawl found no duplicate titles or descriptions. All 101 pages had one H1, a matching canonical URL and parseable structured data. The homepage domain and domain with a trailing slash are equivalent. |
| Search previews | Added the missing social preview to the automation tools page. Improved the homepage description and eight industry titles. |
| Buyer questions | Added specific questions on 17 pages, two on the homepage and three on the automation tools page. The FAQ components and structured answers use the page content. |
| AI reference file | The expanded directory at /llms-full.txt links to all 101 page URLs. Project-specific results should be interpreted in their original context. Search engines can read the main content directly in HTML. |

## Verification

- The first crawl checked sitemap routes, internal page links, local image paths, duplicate IDs, metadata, schema parsing and FAQ text in the returned HTML. The later checks used updated source files, compiled CSS and 13 freshly rendered routes. A slow development server limited the repeat crawl. The production build remains unverified.
- Chromium measurements used the captured page markup and compiled styles at 320, 390, 768, 1024, 1440 and 1920 pixels. All 342 measurements showed the main heading, aligned form layout and no horizontal page overflow. Interactive form tests ran separately. These are layout checks, not manual reviews of every interactive state.
- Form checks used the shared component, validation rules and API with synthetic records. No external enquiry was sent. In an isolated Chromium test, the shared React form was loaded with 101 page configurations. All 254 page and intent combinations produced the expected payloads. The actual quote API and Nodemailer passed all 254 messages to a temporary local TLS SMTP receiver. Separate tests covered invalid fields, optional phone handling, honeypot behaviour, missing configuration, rejected mail, and simulated Resend responses.
- The configured SMTP host could not be resolved in the workspace. Inbox receipt and public domain mail authentication remain unverified. HTML link checks exclude external websites. No production changes were published.

## Coverage and limits

- The contact page source, robots.txt and llms.txt did not permit writes in this workspace. The existing contact page uses the repaired form. Existing default robots rules allow public content to be crawled. The updated full directory is supplementary. Main content, internal links and structured data remain the primary source for search.
- The initial scan found no missing local images in HTML or social metadata, no missing image alt attributes and no duplicate IDs. It does not establish that every alt description is informative or that every image embedded in a stylesheet loads.
- The site uses Google Tag Manager. A successful shared form submission now emits generate_lead except when disabled in the form configuration. No visitor names, emails, phone numbers or message bodies are added to this event.
- The crawl identified 53 pages with Service structured data. Source checks confirm that the 17 new service and industry answers are read from the same content as their FAQ schema.

## Release checks

1. Run the production build in the deployment environment. Confirm the production mail settings, then send one authorised test and check the inbox and reply address.
2. After deployment, verify the sitemap, robots rules, canonical links and rendered pages on the public host. Review changed URLs in Google Search Console and Bing Webmaster Tools.
3. Compare landing-page impressions, clicks and successful enquiries by service and enquiry type. Check whether existing analytics triggers already count form success before adding any new trigger.
4. Review source examples, client outcomes and service commitments periodically. Structured data and crawler access do not guarantee indexing, rankings or AI citations.

## Buyer queries to monitor

These examples describe the intended search audience. They are not measured rankings or search volumes.

| Buyer question | Landing page |
| --- | --- |
| Can a team verify website directory data without calls or emails? | [Web research](https://www.computyne.com/web-research-services) |
| Who can check only the invoice fields that OCR flags? | [Invoice processing](https://www.computyne.com/invoice-processing-services) |
| Can someone verify AI-generated product attributes against supplier files? | [Ecommerce](https://www.computyne.com/ecommerce) |
| What evidence do we need to dispute a carrier charge? | [Logistics](https://www.computyne.com/logistics-and-transportation) |
| Should we outsource a defined process or hire a dedicated specialist? | [Hire resources](https://www.computyne.com/hire-resources) |

## Guidance

- [Google Search Central on generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Search Central on visible content and structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)

## Route inventory

The FAQ column counts structured questions from the initial crawl plus the new source entries. Zero indicates no FAQ schema in this inventory. The layout column reports tested widths. “Excluded” follows the requested design scope.

| Page | Layout | Enquiry options | FAQ |
| --- | --- | --- | ---: |
| [/](https://www.computyne.com/) | 6/6 | quote, consult | 6 |
| [/about-us](https://www.computyne.com/about-us) | 6/6 | consult, pilot | 8 |
| [/ai-agents-workflow-automation](https://www.computyne.com/ai-agents-workflow-automation) | 6/6 | consult, quote, pilot | 13 |
| [/appraisal-data-entry-services](https://www.computyne.com/appraisal-data-entry-services) | 6/6 | consult, quote, pilot | 10 |
| [/automation-stack](https://www.computyne.com/automation-stack) | 6/6 | quote, consult | 3 |
| [/bill-of-lading-data-entry-services](https://www.computyne.com/bill-of-lading-data-entry-services) | 6/6 | consult, quote, pilot | 10 |
| [/blog](https://www.computyne.com/blog) | Excluded | quote, consult | 0 |
| [/case-studies](https://www.computyne.com/case-studies) | Excluded | quote, consult | 4 |
| [/competitor-analysis-services](https://www.computyne.com/competitor-analysis-services) | 6/6 | consult, quote, pilot | 10 |
| [/contact-us](https://www.computyne.com/contact-us) | 6/6 | quote, consult | 0 |
| [/data-annotation-services](https://www.computyne.com/data-annotation-services) | 6/6 | consult, quote, pilot | 12 |
| [/data-appending-services](https://www.computyne.com/data-appending-services) | 6/6 | consult, quote, pilot | 10 |
| [/data-cleansing-services](https://www.computyne.com/data-cleansing-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-collection-services](https://www.computyne.com/data-collection-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-enrichment-services](https://www.computyne.com/data-enrichment-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-entry-services](https://www.computyne.com/data-entry-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-extraction-services](https://www.computyne.com/data-extraction-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-hygiene-services](https://www.computyne.com/data-hygiene-services) | 6/6 | consult, quote, pilot | 10 |
| [/data-labeling-services](https://www.computyne.com/data-labeling-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-management-services](https://www.computyne.com/data-management-services) | 6/6 | consult, quote, pilot | 11 |
| [/data-mining-services](https://www.computyne.com/data-mining-services) | 6/6 | consult, quote, pilot | 10 |
| [/data-solutions-services](https://www.computyne.com/data-solutions-services) | 6/6 | consult, quote, pilot | 10 |
| [/data-standarization-services](https://www.computyne.com/data-standarization-services) | 6/6 | consult, quote, pilot | 10 |
| [/data-validation-services](https://www.computyne.com/data-validation-services) | 6/6 | pilot, quote, consult | 14 |
| [/document-digitization-services](https://www.computyne.com/document-digitization-services) | 6/6 | quote, pilot, consult | 12 |
| [/document-processing-services](https://www.computyne.com/document-processing-services) | 6/6 | quote, pilot, consult | 14 |
| [/ecommerce](https://www.computyne.com/ecommerce) | 6/6 | consult, quote, pilot | 11 |
| [/ecommerce-catalog-management-services](https://www.computyne.com/ecommerce-catalog-management-services) | 6/6 | pilot, quote, consult | 15 |
| [/ecommerce-product-data-entry-services](https://www.computyne.com/ecommerce-product-data-entry-services) | 6/6 | pilot, quote, consult | 16 |
| [/energy-and-utilities](https://www.computyne.com/energy-and-utilities) | 6/6 | consult, quote, pilot | 10 |
| [/finance-and-accounting](https://www.computyne.com/finance-and-accounting) | 6/6 | consult, quote, pilot | 11 |
| [/forms-processing-services](https://www.computyne.com/forms-processing-services) | 6/6 | quote, pilot, consult | 12 |
| [/freight-audit-services](https://www.computyne.com/freight-audit-services) | 6/6 | quote, pilot, consult | 10 |
| [/healthcare](https://www.computyne.com/healthcare) | 6/6 | consult, quote, pilot | 10 |
| [/hire-data-entry-specialists](https://www.computyne.com/hire-data-entry-specialists) | 6/6 | quote, pilot, consult | 11 |
| [/hire-data-science-specialist](https://www.computyne.com/hire-data-science-specialist) | 6/6 | quote, consult | 11 |
| [/hire-graphic-designers](https://www.computyne.com/hire-graphic-designers) | 6/6 | quote, pilot, consult | 11 |
| [/hire-prompt-engineers](https://www.computyne.com/hire-prompt-engineers) | 6/6 | quote, consult | 11 |
| [/hire-resources](https://www.computyne.com/hire-resources) | 6/6 | quote, pilot, consult | 12 |
| [/hire-virtual-assistants](https://www.computyne.com/hire-virtual-assistants) | 6/6 | quote, pilot, consult | 11 |
| [/hire-web-researchers](https://www.computyne.com/hire-web-researchers) | 6/6 | quote, pilot, consult | 11 |
| [/image-annotation-services](https://www.computyne.com/image-annotation-services) | 6/6 | consult, quote, pilot | 12 |
| [/image-data-entry-services](https://www.computyne.com/image-data-entry-services) | 6/6 | consult, quote, pilot | 10 |
| [/invoice-processing-services](https://www.computyne.com/invoice-processing-services) | 6/6 | sample, quote, pilot, consult | 15 |
| [/ites](https://www.computyne.com/ites) | 6/6 | consult, quote, pilot | 10 |
| [/list-building-services](https://www.computyne.com/list-building-services) | 6/6 | consult, quote, pilot | 10 |
| [/logistics-and-transportation](https://www.computyne.com/logistics-and-transportation) | 6/6 | consult, quote, pilot | 11 |
| [/logistics-data-entry-services](https://www.computyne.com/logistics-data-entry-services) | 6/6 | consult, quote, pilot | 10 |
| [/mortgage-data-entry-support](https://www.computyne.com/mortgage-data-entry-support) | 6/6 | consult, quote, pilot | 10 |
| [/multimodal-annotation-services](https://www.computyne.com/multimodal-annotation-services) | 6/6 | consult, quote, pilot | 11 |
| [/property-data-collection-services](https://www.computyne.com/property-data-collection-services) | 6/6 | consult, quote, pilot | 11 |
| [/real-estate](https://www.computyne.com/real-estate) | 6/6 | consult, quote, pilot | 11 |
| [/real-estate-property-listing-services](https://www.computyne.com/real-estate-property-listing-services) | 6/6 | consult, quote, pilot | 10 |
| [/resume-formatting-services](https://www.computyne.com/resume-formatting-services) | 6/6 | quote, pilot, consult | 11 |
| [/staffing-and-recruitment](https://www.computyne.com/staffing-and-recruitment) | 6/6 | consult, quote, pilot | 11 |
| [/text-annotation-services](https://www.computyne.com/text-annotation-services) | 6/6 | consult, quote, pilot | 11 |
| [/video-annotation-services](https://www.computyne.com/video-annotation-services) | 6/6 | consult, quote, pilot | 11 |
| [/web-research-services](https://www.computyne.com/web-research-services) | 6/6 | consult, quote, pilot | 11 |
| [/web-scraping-services](https://www.computyne.com/web-scraping-services) | 6/6 | consult, quote, pilot | 11 |
| [/blog/time-recruiters-waste-on-cv-formatting](https://www.computyne.com/blog/time-recruiters-waste-on-cv-formatting) | Excluded | quote, consult | 4 |
| [/blog/manage-ecommerce-product-catalog](https://www.computyne.com/blog/manage-ecommerce-product-catalog) | Excluded | quote, consult | 5 |
| [/blog/freight-invoice-audit-checklist](https://www.computyne.com/blog/freight-invoice-audit-checklist) | Excluded | quote, consult | 5 |
| [/blog/invoice-processing-outsourcing-month-end-close](https://www.computyne.com/blog/invoice-processing-outsourcing-month-end-close) | Excluded | quote, consult | 5 |
| [/blog/ecommerce-invoice-processing](https://www.computyne.com/blog/ecommerce-invoice-processing) | Excluded | quote, consult | 5 |
| [/blog/finance-and-accounting-bpo-benefits](https://www.computyne.com/blog/finance-and-accounting-bpo-benefits) | Excluded | quote, consult | 8 |
| [/blog/bulk-invoice-validation-guide](https://www.computyne.com/blog/bulk-invoice-validation-guide) | Excluded | quote, consult | 6 |
| [/blog/resume-formatting-services-guide](https://www.computyne.com/blog/resume-formatting-services-guide) | Excluded | quote, consult | 6 |
| [/blog/best-virtual-assistant-services-businesses-2026](https://www.computyne.com/blog/best-virtual-assistant-services-businesses-2026) | Excluded | quote, consult | 6 |
| [/blog/best-resume-processing-services-bulk-volumes](https://www.computyne.com/blog/best-resume-processing-services-bulk-volumes) | Excluded | quote, consult | 6 |
| [/blog/why-startups-hire-virtual-assistants](https://www.computyne.com/blog/why-startups-hire-virtual-assistants) | Excluded | quote, consult | 0 |
| [/blog/how-invoice-validation-works](https://www.computyne.com/blog/how-invoice-validation-works) | Excluded | quote, consult | 0 |
| [/blog/data-entry-outsourcing-what-businesses-should-know](https://www.computyne.com/blog/data-entry-outsourcing-what-businesses-should-know) | Excluded | quote, consult | 0 |
| [/blog/real-estate-data-collection-due-diligence](https://www.computyne.com/blog/real-estate-data-collection-due-diligence) | Excluded | quote, consult | 0 |
| [/blog/consent-gap-ai-data-enrichment-services-2026](https://www.computyne.com/blog/consent-gap-ai-data-enrichment-services-2026) | Excluded | quote, consult | 0 |
| [/blog/what-is-a-prompt-engineer-and-why-hire-one](https://www.computyne.com/blog/what-is-a-prompt-engineer-and-why-hire-one) | Excluded | quote, consult | 5 |
| [/blog/human-oversight-in-automated-invoice-processing](https://www.computyne.com/blog/human-oversight-in-automated-invoice-processing) | Excluded | quote, consult | 0 |
| [/blog/how-to-cleanse-data-in-excel](https://www.computyne.com/blog/how-to-cleanse-data-in-excel) | Excluded | quote, consult | 0 |
| [/blog/human-in-the-loop-real-estate-data-entry](https://www.computyne.com/blog/human-in-the-loop-real-estate-data-entry) | Excluded | quote, consult | 0 |
| [/blog/ai-ocr-invoice-processing-automation-2026](https://www.computyne.com/blog/ai-ocr-invoice-processing-automation-2026) | Excluded | quote, consult | 0 |
| [/blog/what-is-resume-parsing-a-beginners-guide](https://www.computyne.com/blog/what-is-resume-parsing-a-beginners-guide) | Excluded | quote, consult | 0 |
| [/blog/pre-vs-post-freight-audit-cost-savings](https://www.computyne.com/blog/pre-vs-post-freight-audit-cost-savings) | Excluded | quote, consult | 0 |
| [/blog/outsource-vs-inhouse-freight-audit-roi-comparison](https://www.computyne.com/blog/outsource-vs-inhouse-freight-audit-roi-comparison) | Excluded | quote, consult | 0 |
| [/blog/real-estate-data-collection-use-cases-and-sources](https://www.computyne.com/blog/real-estate-data-collection-use-cases-and-sources) | Excluded | quote, consult | 0 |
| [/blog/outsource-real-estate-data-entry](https://www.computyne.com/blog/outsource-real-estate-data-entry) | Excluded | quote, consult | 0 |
| [/case-studies/resume-formatting-services-staffing-recruitment](https://www.computyne.com/case-studies/resume-formatting-services-staffing-recruitment) | Excluded | quote, consult | 3 |
| [/case-studies/invoice-processing-automation-for-global-logistics-company](https://www.computyne.com/case-studies/invoice-processing-automation-for-global-logistics-company) | Excluded | quote, consult | 3 |
| [/case-studies/real-estate-property-data-collection-and-market-research](https://www.computyne.com/case-studies/real-estate-property-data-collection-and-market-research) | Excluded | quote, consult | 3 |
| [/case-studies/transforming-raw-resume-into-structure-resume](https://www.computyne.com/case-studies/transforming-raw-resume-into-structure-resume) | Excluded | quote, consult | 3 |
| [/case-studies/automating-resume-data-collection-from-handshake](https://www.computyne.com/case-studies/automating-resume-data-collection-from-handshake) | Excluded | quote, consult | 3 |
| [/case-studies/business-listing-data-extraction-services-for-consulting-firm](https://www.computyne.com/case-studies/business-listing-data-extraction-services-for-consulting-firm) | Excluded | quote, consult | 3 |
| [/case-studies/appraisal-valuation-data-mining-for-canadian-cre-intelligence-company](https://www.computyne.com/case-studies/appraisal-valuation-data-mining-for-canadian-cre-intelligence-company) | Excluded | quote, consult | 3 |
| [/case-studies/foreclosure-data-entry-collection-services-usa-real-estate](https://www.computyne.com/case-studies/foreclosure-data-entry-collection-services-usa-real-estate) | Excluded | quote, consult | 3 |
| [/case-studies/freight-audit-invoice-validation-global-logistics-company](https://www.computyne.com/case-studies/freight-audit-invoice-validation-global-logistics-company) | Excluded | quote, consult | 3 |
| [/case-studies/how-data-mining-helped-build-us-physicians-database](https://www.computyne.com/case-studies/how-data-mining-helped-build-us-physicians-database) | Excluded | quote, consult | 3 |
| [/case-studies/ai-ml-driven-data-cleansing-telecommunications-enterprise](https://www.computyne.com/case-studies/ai-ml-driven-data-cleansing-telecommunications-enterprise) | Excluded | quote, consult | 3 |
| [/case-studies/automated-competitor-price-benchmarking-web-research](https://www.computyne.com/case-studies/automated-competitor-price-benchmarking-web-research) | Excluded | quote, consult | 3 |
| [/case-studies/gcc-ecommerce-catalogue-management-seo-product-listing](https://www.computyne.com/case-studies/gcc-ecommerce-catalogue-management-seo-product-listing) | Excluded | quote, consult | 3 |
| [/case-studies/improving-freight-billing-accuracy-standardized-data-integration](https://www.computyne.com/case-studies/improving-freight-billing-accuracy-standardized-data-integration) | Excluded | quote, consult | 3 |
| [/case-studies/invoice-processing-food-cost-management-software](https://www.computyne.com/case-studies/invoice-processing-food-cost-management-software) | Excluded | quote, consult | 3 |
| [/case-studies/salesforce-data-cleansing-enrichment](https://www.computyne.com/case-studies/salesforce-data-cleansing-enrichment) | Excluded | quote, consult | 3 |
| [/case-studies/real-estate-property-listing-services](https://www.computyne.com/case-studies/real-estate-property-listing-services) | Excluded | quote, consult | 3 |
