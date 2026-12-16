import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/real-estate-property-listing-services-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "Real Estate Property Listing Services",
  "sourcePage": "/real-estate-property-listing-services",
  "eyebrow": "Get a free quote",
  "title": "Tell us about your property listing data entry requirements",
  "intro": "Share broker-approved listing examples, required MLS/portal fields, publishing permissions, media and update cadence. We can help define a representative sample and delivery plan.",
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
    "consult": "real_estate_property_listing_services_consult_request",
    "quote": "real_estate_property_listing_services_quote_request",
    "pilot": "real_estate_property_listing_services_pilot_request"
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
  "messagePlaceholder": "Describe your property listing data entry requirements, volumes and expected deliverables.",
  "privacy": "Use anonymised examples. Do not include credentials, confidential documents or personal data."
};
