import c from "./content.json";
const site="https://www.computyne.com";
const {title,description,canonical}=c.seo;
const organization=site+"/#organization", website=site+"/#website";
const image={url:"/service-images/hire-data-entry-specialists-og.png",width:1200,height:630,alt:c.seo.alt};
export const metadata={metadataBase:new URL(site),title:{absolute:title},description,
 alternates:{canonical},robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
 openGraph:{type:"website",siteName:"Computyne",title,description,url:canonical,locale:"en_GB",images:[image]},
 twitter:{card:"summary_large_image",title,description,images:[image.url]}};
export const structuredData={"@context":"https://schema.org","@graph":[
 {"@type":"Organization","@id":organization,name:"Computyne",url:site+"/"},
 {"@type":"WebSite","@id":website,name:"Computyne",url:site+"/",publisher:{"@id":organization}},
 {"@type":["WebPage","FAQPage"],"@id":canonical+"#webpage",name:title,url:canonical,description,inLanguage:"en",isPartOf:{"@id":website},publisher:{"@id":organization},about:{"@id":canonical+"#service"},breadcrumb:{"@id":canonical+"#breadcrumb"},mainEntity:c.faqs.map(([,name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))},
 {"@type":"Service","@id":canonical+"#service",name:"Dedicated remote data entry specialists",serviceType:"Managed offshore data entry staffing",url:canonical,description:c.hero.description,provider:{"@id":organization},mainEntityOfPage:{"@id":canonical+"#webpage"},audience:{"@type":"BusinessAudience",audienceType:"Businesses requiring dedicated data entry and back-office processing support"}},
 {"@type":"BreadcrumbList","@id":canonical+"#breadcrumb",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:site+"/"},{"@type":"ListItem",position:2,name:"Hire Resources",item:site+"/hire-resources"},{"@type":"ListItem",position:3,name:"Hire Data Entry Specialists",item:canonical}]}
]};
export const quoteConfig={service:"Hire Data Entry Specialists",sourcePage:"/hire-data-entry-specialists",eyebrow:"Get in touch",title:"Tell us about your data entry requirements",intro:"Share your source records, target applications and expected workload. We will help scope an appropriate specialist or team.",
 intents:[{value:"quote",label:"Request a Quote",description:"Price your workload and working schedule"},{value:"pilot",label:"Request a Free Pilot",description:"Assess a representative sample, subject to eligibility"},{value:"consult",label:"Discuss Requirements",description:"Define your specialist and workflow requirements"}],defaultIntent:"quote",intentSubmitLabels:{quote:"Request my quote",pilot:"Request my pilot",consult:"Request a consultation"},
 conversionEvents:{quote:"hire_data_entry_quote_request",pilot:"hire_data_entry_pilot_request",consult:"hire_data_entry_consultation_request"},
 nextSteps:[{title:"Share your requirements",description:"Tell us about your records, systems and delivery expectations."},{title:"Review engagement options",description:"Define the specialist, scope and quality requirements."},{title:"Get started",description:"Confirm terms, onboarding and an eligible pilot."}],contactPhone:"+1 402-513-7304",contactTel:"tel:+14025137304",messagePlaceholder:"Describe your data sources, systems, volume and expected output.",privacy:"Use an anonymised example. Do not include confidential or personal records."};
