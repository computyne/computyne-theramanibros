import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/ecommerce-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "eCommerce Outsourcing",
  "sourcePage": "/ecommerce",
  "eyebrow": "Get a free quote",
  "title": "Tell us about your ecommerce requirements",
  "intro": "Share channel names, SKU count, example product files, update frequency, order volumes and the approval rules for prices, refunds and publishing.",
  "intents": [
    {
      "value": "consult",
      "label": "Discuss Your Requirements",
      "description": "Review your proposed workflow"
    },
    {
      "value": "quote",
      "label": "Request a Quote",
      "description": "Receive a scoped proposal"
    },
    {
      "value": "pilot",
      "label": "Discuss a Sample",
      "description": "Assess representative anonymized examples"
    }
  ],
  "defaultIntent": "quote",
  "intentSubmitLabels": {
    "consult": "Request a consultation",
    "quote": "Request my quote",
    "pilot": "Request sample details"
  },
  "conversionEvents": {
    "consult": "ecommerce_consult_request",
    "quote": "ecommerce_quote_request",
    "pilot": "ecommerce_pilot_request"
  },
  "nextSteps": [
    {
      "title": "Share requirements",
      "description": "Describe your operational workload and expected outputs."
    },
    {
      "title": "Assess feasibility",
      "description": "Confirm systems, access, review and resource needs."
    },
    {
      "title": "Agree scope",
      "description": "Confirm deliverables, schedule and commercial terms."
    }
  ],
  "contactPhone": "+1 402-513-7304",
  "contactTel": "tel:+14025137304",
  "messagePlaceholder": "Describe your ecommerce workflows, volumes and expected outcomes.",
  "privacy": "Use anonymized examples. Do not include credentials, confidential records, candidate details or health information."
};
