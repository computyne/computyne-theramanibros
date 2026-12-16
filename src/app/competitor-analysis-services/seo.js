import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/competitor-analysis-services-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "Competitor Analysis Services",
  "sourcePage": "/competitor-analysis-services",
  "eyebrow": "Get a free quote",
  "title": "Tell us about your competitor analysis requirements",
  "intro": "Share your product universe, approved competitor sources, comparable attributes and reporting cadence. We will help define scope and delivery.",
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
    "consult": "competitor_analysis_services_consult_request",
    "quote": "competitor_analysis_services_quote_request",
    "pilot": "competitor_analysis_services_pilot_request"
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
  "messagePlaceholder": "Describe your competitor analysis requirements, volumes and expected deliverables.",
  "privacy": "Use anonymised examples. Do not include credentials, confidential documents or personal data."
};
