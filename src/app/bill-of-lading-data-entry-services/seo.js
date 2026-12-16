import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/bill-of-lading-data-entry-services-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "Bill of Lading Data Entry Services",
  "sourcePage": "/bill-of-lading-data-entry-services",
  "eyebrow": "Get a free quote",
  "title": "Tell us about your bill of lading data entry requirements",
  "intro": "Share sanitized BOLs, shipping instructions, required cargo fields, related reference files and destination TMS requirements. We can help define a representative sample and delivery plan.",
  "intents": [
    {
      "value": "consult",
      "label": "Discuss Your Requirements",
      "description": "Review the proposed scope"
    },
    {
      "value": "quote",
      "label": "Request a Quote",
      "description": "Receive a tailored proposal"
    },
    {
      "value": "pilot",
      "label": "Discuss a Sample",
      "description": "Assess representative sample data"
    }
  ],
  "defaultIntent": "quote",
  "intentSubmitLabels": {
    "consult": "Request a consultation",
    "quote": "Request my quote",
    "pilot": "Request sample details"
  },
  "conversionEvents": {
    "consult": "bill_of_lading_data_entry_services_consult_request",
    "quote": "bill_of_lading_data_entry_services_quote_request",
    "pilot": "bill_of_lading_data_entry_services_pilot_request"
  },
  "nextSteps": [
    {
      "title": "Share requirements",
      "description": "Describe your inputs and desired output."
    },
    {
      "title": "Assess feasibility",
      "description": "Confirm source access and review requirements."
    },
    {
      "title": "Agree scope",
      "description": "Confirm schedule, deliverables and commercial terms."
    }
  ],
  "contactPhone": "+1 402-513-7304",
  "contactTel": "tel:+14025137304",
  "messagePlaceholder": "Describe your bill of lading data entry requirements, volumes and expected deliverables.",
  "privacy": "Use anonymised examples. Do not include credentials, confidential documents or personal data."
};
