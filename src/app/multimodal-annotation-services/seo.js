import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/multimodal-annotation-services-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "Multimodal Annotation Services",
  "sourcePage": "/multimodal-annotation-services",
  "eyebrow": "Get a free quote",
  "title": "Tell us about your multimodal annotation requirements",
  "intro": "Share redacted paired examples, the source IDs and alignment metadata, target relationship schema, timing tolerances and required export. We can help assess the pilot, reviewer coverage and delivery options.",
  "intents": [
    {
      "value": "consult",
      "label": "Discuss Your Requirements",
      "description": "Review the proposed annotation scope"
    },
    {
      "value": "quote",
      "label": "Request a Quote",
      "description": "Receive a tailored proposal"
    },
    {
      "value": "pilot",
      "label": "Discuss a Pilot",
      "description": "Assess representative sample data"
    }
  ],
  "defaultIntent": "quote",
  "intentSubmitLabels": {
    "consult": "Request a consultation",
    "quote": "Request my quote",
    "pilot": "Request pilot details"
  },
  "conversionEvents": {
    "consult": "multimodal_annotation_services_consult_request",
    "quote": "multimodal_annotation_services_quote_request",
    "pilot": "multimodal_annotation_services_pilot_request"
  },
  "nextSteps": [
    {
      "title": "Share requirements",
      "description": "Describe your model task, annotation units and expected outputs."
    },
    {
      "title": "Assess feasibility",
      "description": "Confirm approved tooling, review rules and sample requirements."
    },
    {
      "title": "Agree scope",
      "description": "Confirm accepted deliverables, schedule and commercial terms."
    }
  ],
  "contactPhone": "+1 402-513-7304",
  "contactTel": "tel:+14025137304",
  "messagePlaceholder": "Describe your multimodal annotation task, classes, data volume and required format.",
  "privacy": "Use anonymised examples. Do not include credentials, confidential media, clinical records or personal data."
};
