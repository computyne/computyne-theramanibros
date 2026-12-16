import c from "./content.json";
import schema from "./schema.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const image={url:"/service-images/ai-agents-workflow-automation-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image.url]}};
// Derive FAQ schema from the visible content on every build.
export const structuredData={...schema,"@graph":schema["@graph"].map(node=>Array.isArray(node["@type"])&&node["@type"].includes("FAQPage")?{...node,mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}:node)};
export const quoteConfig={
  "service": "AI Agents & Workflow Automation",
  "sourcePage": "/ai-agents-workflow-automation",
  "eyebrow": "Get in touch",
  "title": "Tell us which workflow you want to automate",
  "intro": "Share your current process, systems, workload and approval requirements. We will help assess feasibility and scope the right automation approach.",
  "intents": [
    {
      "value": "consult",
      "label": "Book a Free Consultation",
      "description": "Map your automation opportunity"
    },
    {
      "value": "quote",
      "label": "Request a Quote",
      "description": "Scope a production build or team"
    },
    {
      "value": "pilot",
      "label": "Request a Scoped Pilot",
      "description": "Discuss a paid proof of concept"
    }
  ],
  "defaultIntent": "consult",
  "intentSubmitLabels": {
    "consult": "Request my consultation",
    "quote": "Request my quote",
    "pilot": "Request pilot details"
  },
  "conversionEvents": {
    "consult": "ai_automation_consultation_request",
    "quote": "ai_automation_quote_request",
    "pilot": "ai_automation_pilot_request"
  },
  "nextSteps": [
    {
      "title": "Share your process",
      "description": "Describe the trigger, applications and expected outcome."
    },
    {
      "title": "Assess feasibility",
      "description": "Review sample cases, access, risks and acceptance criteria."
    },
    {
      "title": "Agree the scope",
      "description": "Confirm the pilot or build, schedule and commercial terms."
    }
  ],
  "contactPhone": "+1 402-513-7304",
  "contactTel": "tel:+14025137304",
  "messagePlaceholder": "Describe the process, connected systems, workload and expected results.",
  "privacy": "Use anonymised examples. Do not include credentials, confidential documents or personal data."
};
