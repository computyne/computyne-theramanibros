import DocumentHero from '../_document-shared/DocumentHero';
import DocumentOverview from '../_document-shared/DocumentOverview';
import u from '../_computyne-standard/standard.module.css';
import { IndustryCards } from '../_computyne-standard/StandardVisuals';
import Link from 'next/link';
import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import BackToTop from '@/components/shared/others/BackToTop';
import JsonLd from '@/components/seo/JsonLd';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import Icon from './DocumentIcon';
import EnquiryButton from './EnquiryButton';
import DocumentFaq from './DocumentFaq';
import DocumentSolutions from './DocumentSolutions';
import {AutomationGraphic, DeliveryGraphic, SecureDeliveryGraphic, Tile} from './DocumentGraphics';
import c from './content.json';
import schemaBase from './schemaBase.json';
import s from './documentProcessing.module.css';
const base='https://www.computyne.com';
const {title,description,url}=c.meta;
const socialImage=`${base}/service-images/document-processing-hero-v1.webp`;
const socialAlt='Invoices and forms passing through recognition, specialist verification and structured delivery';
export const metadata={metadataBase:new URL(base),title,description,alternates:{canonical:url},robots:{index:true,follow:true,'max-snippet':-1,'max-image-preview':'large',googleBot:{index:true,follow:true,'max-snippet':-1,'max-image-preview':'large'}},openGraph:{title,description,url,type:'website',siteName:'Computyne',images:[{url:socialImage,width:1280,height:800,alt:socialAlt}]},twitter:{card:'summary_large_image',title,description,images:[socialImage]}};
const crumbs=[['Home','/'],['Document Processing Services','/document-processing-services']];
const schema={'@context':'https://schema.org','@graph':[
 ...schemaBase['@graph'].map(n=>n['@type']==='WebPage'?{...n,inLanguage:'en',breadcrumb:{'@id':`${url}#breadcrumb`},primaryImageOfPage:{'@type':'ImageObject',url:socialImage,width:1280,height:800}}:n['@type']==='Service'?{...n,hasOfferCatalog:{'@type':'OfferCatalog',name:c.services.title,itemListElement:c.services.items.map(item=>({'@type':'Offer',itemOffered:{'@type':'Service',name:item.title,...(item.href?{url:new URL(item.href,base).href}:{})}}))}}:n),
 {'@type':'BreadcrumbList','@id':`${url}#breadcrumb`,itemListElement:crumbs.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:new URL(path,base).href}))},
 {'@type':'FAQPage','@id':`${url}#faq`,mainEntity:c.faq.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))}
]};
const quoteConfig={service:'Document Processing Services',sourcePage:'/document-processing-services',eyebrow:'GET A QUOTE',title:'Discuss Your Document Processing Requirements',intro:'Share your document types, volumes, output formats and review requirements. Request a tailored quote or start with a representative free pilot.',intents:[{value:'quote',label:'Get a quote',description:'Tailored document processing pricing'},{value:'pilot',label:'Start a free pilot',description:'Evaluate a representative sample'},{value:'consult',label:'Discuss requirements',description:'Plan your document workflow'}],defaultIntent:'quote',intentSubmitLabels:{quote:'Request my quote',pilot:'Request my free pilot',consult:'Request a consultation'},conversionEvents:{quote:'document_processing_quote_request',pilot:'document_processing_pilot_request',consult:'document_processing_consultation_request'},nextSteps:[{title:'Share your requirements',description:'Document types, volumes and outputs.'},{title:'Agree capture and review rules',description:'Critical fields, quality and exceptions.'},{title:'Evaluate the next step',description:'A tailored quote, consultation or representative pilot.'}],contactPhone:'+1 402-513-7304',contactTel:'tel:+14025137304',messagePlaceholder:'Tell us about your document types, volumes, review requirements and destination systems.',privacy:'Please do not submit private documents, personal records or account logins through this public enquiry form. Arrange an approved exchange for sample records.'};
function Copy({items}){return <div data-cp-copy className={s.copy}>{items.map(t=><p key={t}>{t}</p>)}</div>}
function Heading({id,label,title,intro,split=false}){return <div data-cp-heading className={`${s.heading} ${split?s.headingSplit:''}`}><div><span data-cp-label className={s.eyebrow}>{label}</span><h2 id={id}>{title}</h2></div>{intro&&<p>{intro}</p>}</div>}
function Section({id,label,title,intro,light=false,dark=false,split=false,children}){return <section data-cp-commercial={/FLEXIBLE ENGAGEMENT|COMMERCIAL & ONBOARDING/.test(label||"")?true:undefined} data-cp-section data-cp-dark={dark||undefined} className={`${s.section} ${light?s.light:''} ${dark?s.dark:''}`} aria-labelledby={`${id}-heading`}><div data-cp-wrap className={s.wrap}><Heading id={`${id}-heading`} label={label} title={title} intro={intro} split={split}/>{children}</div></section>}
function Banner({label,title,text,action='Discuss Your Requirements',intent='consult'}){return <aside data-cp-cta className={s.banner}><div><span data-cp-label className={s.bannerLabel}>{label}</span><h3>{title}</h3>{text&&<p>{text}</p>}</div><EnquiryButton intent={intent}>{action}</EnquiryButton></aside>}
function Hero() {
  return (
    <DocumentHero slug="document-processing-services" id="document-title" crumbs={crumbs} hero={c.hero}>
      <EnquiryButton>Request a Quote</EnquiryButton>
      <EnquiryButton intent="pilot" secondary>Start a Free Pilot</EnquiryButton>
    </DocumentHero>
  );
}
function Overview(){return <section data-cp-section className={s.section} aria-labelledby="overview-heading"><div data-cp-wrap><Heading id="overview-heading" label="OVERVIEW" title={c.overview.title}/><DocumentOverview slug="document-processing-services" paragraphs={c.overview.paragraphs} /></div></section>}
function Services(){return <Section id="services" label="OUR SOLUTIONS" title={c.services.title} intro={c.services.intro} split light><DocumentSolutions items={c.services.items}/><Banner label="MANAGED DOCUMENT WORKFLOWS" title="Build the right document processing workflow."/></Section>}
function Related(){return <section data-cp-section className={s.relatedSection} aria-labelledby="related-heading"><div data-cp-wrap className={s.wrap}><Heading id="related-heading" label="RELATED SERVICES" title="Related data services"/><div data-cp-grid className={s.relatedGrid}>{c.related.map((item,i)=><Link data-cp-card prefetch={false} href={item.href} key={item.href} className={s.relatedCard}><Tile name={item.icon} index={i}/><h3>{item.title}</h3><p>{item.text}</p><span className={s.explore}>Explore service <Icon name="arrow" size={15}/></span></Link>)}</div></div></section>}
function Automation(){return <Section id="automation" label="INTELLIGENT DOCUMENT PROCESSING" title={c.automation.title} split light><div data-cp-grid className={s.automationGrid}><AutomationGraphic/><Copy items={c.automation.paragraphs}/></div></Section>}
function Workflow(){return <Section id="workflow" label="OUR PROCESS" title={c.workflow.title} intro={c.workflow.intro} dark split><ol data-cp-grid className={s.workflowGrid}>{c.workflow.steps.map((item,i)=><li key={item.title}><div className={s.qualityTop}><Tile name={['search','po','entry','verify','download'][i]} index={i}/><span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol><p className={s.darkNote}>{c.workflow.note}</p></Section>}
function Quality(){return <Section id="quality" label="QUALITY AND EXCEPTION HANDLING" title={c.quality.title} intro={c.quality.text} split><div className={s.qualityMeasures}>{[['target','Field accuracy','Sampled field checks'],['verify','Accepted documents','Agreed passing rules'],['alert','Exception rate','Unclear or failed records'],['clock','Turnaround','By document type']].map(([icon,title,text],i)=><article data-cp-card className={s.qualityCard} key={title}><Tile name={icon} index={i}/><h3>{title}</h3><p>{text}</p></article>)}</div><Banner label="EVALUATE QUALITY FIRST" title="Assess the output before scaling." action="Start a Free Pilot" intent="pilot"/></Section>}
function Delivery(){return <Section id="delivery" label="SYSTEMS AND DATA DELIVERY" title={c.delivery.title} light><div data-cp-grid className={s.deliveryGrid}><DeliveryGraphic/><div className={s.deliveryInfo}>{[['invoice','Inputs',c.delivery.inputs],['download','Deliverables',c.delivery.outputs]].map(([icon,title,text],i)=><article data-cp-card className={s.featureCard} key={title}><Tile name={icon} index={i}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div><div data-cp-subblock className={s.platformBlock}><h3>{c.delivery.platformTitle}</h3><p>{c.delivery.platformText}</p><div data-cp-regular-grid data-cp-grid className={s.platformGrid}>{[['card','Accounting & ERP','Approved accounting records'],['user','Applicant tracking','Formatted candidate profiles'],['layers','Document management','Searchable files and indexes']].map(([icon,title,text],i)=><article data-cp-card key={title} className={s.itemCard}><Tile name={icon} index={i}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className={s.formatStrip} aria-label="Output formats">{['CSV','Excel','XML','JSON','Word','PDF'].map(f=><span key={f}><Icon name="invoice" size={15}/>{f}</span>)}</div></div></Section>}
function Benefits(){return <Section id="benefits" label="WHY COMPUTYNE" title={c.benefits.title}><div data-cp-grid className={s.threeGrid}>{c.benefits.items.map((item,i)=><article data-cp-card className={s.itemCard} key={item.title}><Tile name={['clock','verify','layers'][i]} index={i}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></Section>}
function Industries(){return <Section id="industries" label="INDUSTRIES WE SUPPORT" title={c.industries.title} light><IndustryCards items={c.industries.items} route="document-processing-services"/><article className={s.exceptionPanel}><div className={s.exceptionGraphic} aria-hidden="true"><div><Tile name="invoice" index={1}/><b>Extracted invoice</b><span>Low-confidence fields</span></div><Icon name="arrow" size={20}/><div><Tile name="search" index={2}/><b>Source check</b><span>PO & receipt records</span></div><Icon name="arrow" size={20}/><div><Tile name="verify" index={4}/><b>Review-ready output</b><span>Exceptions retained</span></div></div><div><h3>{c.industries.example.title}</h3><p>{c.industries.example.text}</p></div></article></Section>}
function Cases(){return <Section id="cases" label="CLIENT RESULTS" title={c.cases.title}><div data-cp-grid data-cp-case-grid className={s.casePair}>{c.cases.items.slice(0,2).map((item,i)=><article data-cp-card data-cp-case-card className={s.caseCard} key={item.href}><div className={`${s.caseHead} ${i===1?s.caseBlue:s.caseTeal}`}><Tile name={i?'box':'food'} index={i}/><span>PROJECT 0{i+1}</span><h3>{item.title}</h3></div><div className={s.cardBody}><p>{item.text}</p><span data-cp-label className={s.smallLabel}>REPORTED PROJECT OUTCOMES</span><dl className={s.caseMetrics}>{item.metrics.map(([value,label])=><div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl><Link data-cp-case-link prefetch={false} className={s.explore} href={item.href}>Read the case study<Icon name="arrow" size={17}/></Link></div></article>)}</div></Section>}
function GlobalSecurity() {
  return (
    <Section id="global" label="GLOBAL DELIVERY AND INFORMATION SECURITY" title="Secure document processing delivery from India" light>
      <div className={s.secureDeliveryGrid}>
        <div>
          <div className={s.secureCopyGroup}>
            <h3>{c.global.title}</h3>
            <Copy items={c.global.paragraphs}/>
          </div>
          <div className={s.secureCopyGroup}>
            <h3 id="security-heading">{c.security.title}</h3>
            <Copy items={c.security.paragraphs}/>
          </div>
        </div>
        <div className={s.secureDeliveryVisual}>
          <SecureDeliveryGraphic/>
          <div className={s.secureModes}>
            <div>
              <Tile name="lock" index={1} size={22}/>
              <b>Approved remote access</b>
              <span>Within your own system</span>
            </div>
            <div>
              <Tile name="database" index={0} size={22}/>
              <b>Managed environment</b>
              <span>At Computyne, as agreed</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
function Pricing(){return <Section id="pricing" label="COMMERCIAL & ONBOARDING" title={c.pricing.title} intro={c.pricing.paragraphs[0]} split light><div data-cp-plan-grid data-cp-grid className={s.pricingModels}>{[['invoice','Per-document or per-page','Document and page-based workloads'],['user','Per-resume','Agreed candidate formatting'],['clock','Recurring workloads','Scoped ongoing processing']].map(([icon,title,text],i)=><article data-cp-card key={title} className={s.itemCard}><Tile name={icon} index={i}/><h3>{title}</h3><p>{text}</p></article>)}</div><div data-cp-flexlayout className={s.engagementActions}><article className={s.costPanel}><div><span data-cp-label className={s.eyebrow}>TAILORED QUOTATION</span><h3>How pricing is determined</h3><p>{c.pricing.paragraphs[1]}</p></div><EnquiryButton>Request a Quote</EnquiryButton></article><article className={s.pilotPanel}><div><span data-cp-label className={s.eyebrow}>FREE PILOT</span><h3>{c.pricing.pilot.title}</h3><p>{c.pricing.pilot.text}</p></div><EnquiryButton intent="pilot">Start a Free Pilot</EnquiryButton></article></div><div className={s.support}><Tile name="clock"/><div><h3>{c.pricing.support.title}</h3><p>{c.pricing.support.text}</p></div></div></Section>}
function Faq(){return <section data-cp-section className={s.section} aria-labelledby="faq-heading"><div data-cp-wrap className={`${s.wrap} ${s.faqGrid} ${s.compactFaq}`}><div><Heading id="faq-heading" label="FREQUENTLY ASKED QUESTIONS" title="Document Processing Services FAQs"/></div><DocumentFaq items={c.faq}/></div></section>}
export default function DocumentProcessing(){return <><JsonLd id="document-processing-schema" schema={schema}/><BackToTop/><div className={s.headerScope}><Header headerType={5}/><Header headerType={5} isStickyHeader/></div><main className={u.scope} data-cp-route id="document-processing-main"><div className={s.shell}><Hero/><Overview/><Services/><Automation/><Workflow/><Quality/><Delivery/><Benefits/><Industries/><Cases/><GlobalSecurity/><Pricing/><Related/><Faq/></div><div className={s.quoteScope}><ServiceQuoteForm config={quoteConfig} id="service-enquiry"/></div></main><Footer currentPath="/document-processing-services"/></>}
