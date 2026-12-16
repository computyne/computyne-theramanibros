import c from "./content.json";
const site = "https://www.computyne.com";
const {title,description,canonical}=c.seo;
const organization=site+"/#organization",website=site+"/#website";
const imageAlt="Computyne managed remote staffing: six specialist roles, a client brief and reviewed delivery.";
export const metadata={
  metadataBase:new URL(site), title:{absolute:title}, description,
  alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[{url:"/service-images/hire-resources-social.png",width:1200,height:630,alt:imageAlt}]},
  twitter:{card:"summary_large_image",title,description,images:["/service-images/hire-resources-social.png"]}
};
export const structuredData={"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":organization,name:"Computyne",url:site+"/"},
  {"@type":"WebSite","@id":website,name:"Computyne",url:site+"/",publisher:{"@id":organization}},
  {"@type":"WebPage","@id":canonical+"#webpage",name:title,url:canonical,description,inLanguage:"en",isPartOf:{"@id":website},publisher:{"@id":organization},about:{"@id":canonical+"#service"},breadcrumb:{"@id":canonical+"#breadcrumb"},hasPart:{"@id":canonical+"#faq"}},
  {"@type":"Service","@id":canonical+"#service",name:"Dedicated remote staffing",serviceType:"Managed remote staffing services",url:canonical,description:c.hero.description,provider:{"@id":organization},hasOfferCatalog:{"@type":"OfferCatalog",name:"Dedicated specialist roles",itemListElement:c.roles.map(role=>({"@type":"Offer",url:site+role.url,itemOffered:{"@type":"Service",name:role.title,url:site+role.url}}))}},
  {"@type":"BreadcrumbList","@id":canonical+"#breadcrumb",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:site+"/"},{"@type":"ListItem",position:2,name:"Hire Resources",item:canonical}]},
  {"@type":"FAQPage","@id":canonical+"#faq",mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}
]};
export const quoteConfig={
 service:"Hire Resources", sourcePage:"/hire-resources", eyebrow:"Get in touch", title:c.headings.contact[1], intro:c.contact[0],
 intents:[{value:"quote",label:"Request a Quote",description:"Price a role and working schedule"},{value:"pilot",label:"Start a Free Pilot",description:"Agree a representative sample task"},{value:"consult",label:"Discuss requirements",description:"Find the right role for the workload"}],
 defaultIntent:"quote",intentSubmitLabels:{quote:"Request my quote",pilot:"Request my free pilot",consult:"Request a consultation"},
 conversionEvents:{quote:"hire_resources_quote_request",pilot:"hire_resources_pilot_request",consult:"hire_resources_consultation_request"},
 nextSteps:[{title:"Describe the task",description:"Share the tools, hours and deliverable."},{title:"Match the specialist",description:"Review the role, access and quality checks."},{title:"Agree the next step",description:"Choose a scoped quote or eligible pilot."}],
 contactPhone:"+1 402-513-7304",contactTel:"tel:+14025137304",messagePlaceholder:"Tell us the task, tools, working hours and expected deliverable.",privacy:"Use an anonymised example when describing your task."
};
