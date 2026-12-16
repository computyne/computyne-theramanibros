import DocumentHero from '../_document-shared/DocumentHero';
import DocumentOverview from '../_document-shared/DocumentOverview';
import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./DigitisationIcon";
import EnquiryButton from "./EnquiryButton";
import DigitisationFaq from "./DigitisationFaq";
import DigitisationSolutions from "./DigitisationSolutions";
import { CaseGraphic, RelatedGraphic, Tile } from "./DigitisationGraphics";
import c from "./content.json";
import { metadata as pageMetadata, structuredData, breadcrumbs, route } from "./seo";
import s from "./digitisation.module.css";

export const metadata = pageMetadata;
const quoteConfig={service:'Document Digitisation Services',sourcePage:'/document-digitization-services',eyebrow:'GET IN TOUCH',title:c.closing.title,intro:`${c.closing.text} ${c.contact.intro}`,intents:[{value:'quote',label:'Get a quote',description:'Pricing for your document conversion requirements'},{value:'pilot',label:'Start a free pilot',description:'Evaluate a representative sample'},{value:'consult',label:'Discuss requirements',description:'Plan your digitisation workflow'}],defaultIntent:'quote',intentSubmitLabels:{quote:'Request my quote',pilot:'Request my free pilot',consult:'Request a consultation'},conversionEvents:{quote:'document_digitisation_quote_request',pilot:'document_digitisation_pilot_request',consult:'document_digitisation_consultation_request'},nextSteps:[{title:'Share your requirements',description:'Document types, page volumes and intended outputs.'},{title:'Agree capture and indexing rules',description:'Capture settings, custody and acceptance criteria.'},{title:'Evaluate the next step',description:'A tailored quote, consultation or representative pilot.'}],contactPhone:'+1 402-513-7304',contactTel:'tel:+14025137304',messagePlaceholder:'Describe your document types, page volumes and repository requirements. Do not include sensitive information.',privacy:c.contact.privacy};

function JsonLd() {
  return <script id="digitisation-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />;
}
function Copy({ items }) {
  return <div data-cp-copy className={s.copy}>{items.map(text => <p key={text}>{text}</p>)}</div>;
}
function SectionHeading({ id, label, title, intro }) {
  return <div data-cp-heading className={`${s.sectionHeading} ${intro ? s.sectionHeadingSplit : ""}`}>
    <div className={s.sectionHeadingCopy}><span data-cp-label className={s.eyebrow}>{label}</span><h2 id={id}>{title}</h2></div>
    {intro && <div className={s.sectionHeadingDescription}><p>{intro}</p></div>}
  </div>;
}
function Section({ id, label, title, intro, light = false, children }) {
  return <section id={id} data-cp-section className={`${s.section} ${light ? s.light : ""}`} aria-labelledby={`${id}-heading`}>
    <div data-cp-wrap className={s.wrap}><SectionHeading id={`${id}-heading`} label={label} title={title} intro={intro}/>{children}</div>
  </section>;
}
function Banner({ label, title, text, action = "Discuss Your Requirements", intent = "consult" }) {
  return <aside data-cp-cta className={`${s.ctaBand} ${s.solutionsCta}`}>
    <div><span data-cp-label className={s.bannerLabel}>{label}</span><h3>{title}</h3>{text && <p>{text}</p>}</div>
    <EnquiryButton intent={intent}>{action}</EnquiryButton>
  </aside>;
}
function Hero() {
  return (
    <DocumentHero slug="document-digitization-services" id="digitisation-title" crumbs={breadcrumbs} hero={c.hero}>
      <EnquiryButton>Request a Quote</EnquiryButton>
      <EnquiryButton intent="pilot" secondary>Start a Free Pilot</EnquiryButton>
    </DocumentHero>
  );
}
function Overview() {
  return <Section id="overview" label="OVERVIEW" title={c.overview.title}>
    <DocumentOverview slug="document-digitization-services" paragraphs={c.overview.paragraphs} />
    <div data-cp-subblock className={s.definitionBand}>
      <h3>{c.overview.definitionTitle}</h3>
      <div data-cp-grid className={s.definitionGrid}>{c.overview.definitions.map(([title, text], index) => <article key={title}><Tile name={["image", "ai", "layers", "entry"][index]} index={index}/><h4>{title}</h4><p>{text}</p></article>)}</div>
      <p className={s.scopeNote}><Icon name="verify" size={19}/><span>{c.overview.note}</span></p>
    </div>
  </Section>;
}
function Services() {
  return <Section id="services" label="OUR SOLUTIONS" title={c.services.title} intro={c.services.intro} light>
    <DigitisationSolutions items={c.services.items}/><Banner label="CONNECTED DOCUMENT WORKFLOWS" title="Build the right document digitisation workflow."/>
  </Section>;
}
function Benefits() {
  return <Section id="benefits" label="BUSINESS BENEFITS" title={c.benefits.title} intro={c.benefits.intro}>
    <div id="why" data-cp-grid className={s.benefitGrid}>{c.benefits.items.map((item, index) => <article data-cp-card className={s.benefitCard} key={item.title}><Tile name={["card", "clock", "verify", "lock", "layers", "database", "link", "user"][index]} index={index}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
  </Section>;
}
function Workflow() {
  return <Section id="workflow" label="OUR PROCESS" title={c.workflow.title} intro={c.workflow.intro} light>
    <ol data-cp-grid className={s.processTrack}>{c.workflow.steps.map((item, index) => <li key={item.title}><div className={s.processNode}><Tile name={["search", "po", "entry", "verify", "download"][index]} index={index}/><span>{String(index + 1).padStart(2, "0")}</span></div><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
  </Section>;
}
function Quality() {
  return <Section id="quality" label="QUALITY AND INFORMATION SECURITY" title={c.security.title}>
    <div data-cp-flexlayout className={s.qualityLayout}>
      <div className={s.qualityPanel}>
        <div className={s.recordHead}><Tile name="verify" size={25}/><div><span className={s.smallLabel}>DOCUMENT ACCEPTANCE</span><h3>{c.security.qualityTitle}</h3></div></div>
        <div className={s.qualityChecks}>{c.security.checks.map((item, index) => <article key={item.title}><Tile name={["image", "layers", "ai", "download"][index]} index={index}/><div><h4>{item.title}</h4><p>{item.text}</p></div></article>)}</div>
      </div>
      <div className={s.informationPanel}>
        <div className={s.handlingVisual}><span className={s.smallLabel}>INFORMATION HANDLING</span><h3>From controlled intake to archive handover</h3>
          <ol className={s.handlingSteps} aria-label="Document handling workflow">{[["lock", "Agreed custody", "Authorised transfer"], ["verify", "Review files", "Record exceptions"], ["database", "Archive handover", "Agreed retention"]].map(([icon, title, detail], index) => <li key={title}><Tile name={icon} index={index} size={23}/><strong>{title}</strong><span>{detail}</span>{index < 2 && <i className={s.handlingArrow} aria-hidden="true"><Icon name="arrow" size={17}/></i>}</li>)}</ol>
        </div>
        <div className={s.informationCopy}><h3>{c.security.subtitle}</h3><Copy items={c.security.paragraphs}/></div>
      </div>
    </div>
  </Section>;
}
function Delivery() {
  const icons = ["invoice", "layers", "image", "search", "lock", "entry", "database"];
  return <Section id="delivery" label="SYSTEMS AND DATA DELIVERY" title="Document digitisation inputs and expected deliverables" intro={c.delivery.intro} light>
    <div className={s.deliveryHandoff}><div><span data-cp-label className={s.smallLabel}>DOCUMENT HANDOFF</span><h3>From physical pages to digital access</h3></div><div className={s.handoffFlow} aria-hidden="true">{[["invoice", "Source records"], ["verify", "Capture & check"], ["database", "Agreed archive"]].map(([icon, label], index) => <div key={label}><Tile name={icon} index={index}/><span>{label}</span>{index < 2 && <Icon name="arrow" size={17}/>}</div>)}</div></div>
    <div data-cp-grid className={s.deliveryColumns}>{[[0, 3, "What you provide", "SOURCE COLLECTION"], [3, 7, "What you receive", "DIGITAL OUTPUT"]].map(([start, end, title, label]) => <div className={s.deliveryColumn} key={title}><div className={s.deliveryColumnHead}><span data-cp-label className={s.smallLabel}>{label}</span><h3>{title}</h3></div>{c.delivery.fields.slice(start, end).map(([name, text], index) => <article key={name}><Tile name={icons[start + index]} index={start + index}/><div><h4>{name}</h4><p>{text}</p></div></article>)}</div>)}</div>
    <div className={s.acceptanceBand}><div><span data-cp-label className={s.eyebrow}>QUALITY AT HANDOVER</span><h3>{c.delivery.acceptTitle}</h3></div><ul className={s.checkList}>{c.delivery.acceptance.map(text => <li key={text}><Icon name="check" size={17}/><span>{text}</span></li>)}</ul></div>
  </Section>;
}
function Industries() {
  return <Section id="industries" label="INDUSTRIES WE SUPPORT" title={c.industries.title} intro={c.industries.intro}>
    <div data-cp-grid className={s.industryGrid}>{c.industries.items.map((item, index) => <Link data-cp-card prefetch={false} href={item.href} key={item.title} className={`${s.industryCard} ${s.linkCard}`}><div className={s.cardTop}><Tile name={item.icon} index={index}/><Icon name="arrow" size={17}/></div><h3>{item.title}</h3><p>{item.text}</p></Link>)}</div>
    <details className={s.additionalIndustryCases}><summary><span>Additional document digitisation use cases</span><span className={s.faqPlus} aria-hidden="true"/></summary><div data-cp-grid className={s.additionalIndustryGrid}>{c.industries.additionalUseCases.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></details>
  </Section>;
}
function Cases() {
  return <Section id="cases" label="PROJECT EVIDENCE" title={c.cases.title} intro={c.cases.intro} light>
    <div data-cp-grid data-cp-case-grid className={s.caseGrid}>{c.cases.items.slice(0, 2).map((item, index) => <Link data-cp-card data-cp-case-card data-cp-case-link prefetch={false} href={item.href} className={s.caseCard} key={item.title}>
      <CaseGraphic index={index} className={s.caseArt}/>
      <div className={s.caseBody}><span className={s.caseCategory}>{index === 0 ? "RELATED INVOICE PROCESSING PROJECT" : "RELATED RESUME FORMATTING PROJECT"}</span><h3>{item.title}</h3><p>{item.text}</p>
        {item.metrics.length > 0 && <div className={s.caseResults}><span data-cp-label className={s.smallLabel}>REPORTED PROJECT OUTCOMES</span><dl>{item.metrics.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>}
        <span className={s.textLink}>{item.link}<Icon name="arrow" size={17}/></span>
      </div>
    </Link>)}</div>
  </Section>;
}
function Pricing() {
  const models = [
    ["SCOPED PROJECT", "One-off archive backlog", "Agree page volumes, source condition, formats and acceptance checks for a defined collection.", ["Assess collection", "Scan & index", "Deliver files"], ["search", "image", "download"]],
    ["STAGED MIGRATION", "Prioritised archive conversion", "Plan batches around business priorities and repository acceptance requirements.", ["Set priorities", "Review batches", "Handover"], ["layers", "verify", "database"]],
    ["RECURRING SUPPORT", "Ongoing document batches", "Agree incoming volumes, processing rules and delivery schedules in the quotation.", ["Intake", "Validate", "Deliver"], ["invoice", "verify", "clock"]],
  ];
  return <section id="pricing" data-cp-commercial data-cp-section className={`${s.section} ${s.light}`} aria-labelledby="pricing-heading"><div data-cp-wrap className={s.wrap}>
    <SectionHeading id="pricing-heading" label="COMMERCIAL & ONBOARDING" title="Document digitisation engagement models and pricing" intro={c.pricing.intro}/>
    <div data-cp-grid className={s.pricingGrid}>{models.map(([label, title, text, steps, icons], index) => <article data-cp-card className={s.pricingModel} key={title}>
      <div className={s.pricingModelHead}><span className={s.pricingModelLabel}><Icon name={["layers", "clock", "user"][index]} size={20}/>{label}</span><h3>{title}</h3><p>{text}</p></div>
      <ol className={s.pricingSteps}>{steps.map((step, stepIndex) => <li key={step}><Tile name={icons[stepIndex]} index={stepIndex} size={20}/><span>{step}</span>{stepIndex < 2 && <i aria-hidden="true"><Icon name="arrow" size={16}/></i>}</li>)}</ol>
      <div className={s.pricingAction}><EnquiryButton>Request a Quote</EnquiryButton></div>
    </article>)}</div>
    <Banner label="FREE PILOT" title={c.pricing.acceptTitle} text={c.pricing.acceptance} action="Start a Free Pilot" intent="pilot"/>
  </div></section>;
}
function Related() {
  return <Section id="related" label="RELATED SERVICES" title="Support your connected document workflow">
    <div data-cp-grid className={s.relatedGrid}>{c.related.map((item, index) => <Link data-cp-card prefetch={false} href={item.href} key={item.href} className={s.relatedCard}><RelatedGraphic index={index} className={s.relatedArt}/><div className={s.relatedBody}><h3>{item.title}</h3><p>{item.text}</p><span className={s.textLink}>Explore {item.title}<Icon name="arrow" size={15}/></span></div></Link>)}</div>
  </Section>;
}
function Faq() {
  return <section id="faq" data-cp-section className={`${s.section} ${s.light}`} aria-labelledby="faq-heading"><div data-cp-wrap className={`${s.wrap} ${s.faqLayout}`}><div className={s.faqLead}><SectionHeading id="faq-heading" label="FREQUENTLY ASKED QUESTIONS" title="Document Digitisation Services FAQs"/></div><DigitisationFaq items={c.faq}/></div></section>;
}
export default function DocumentDigitisation() {
  return <><JsonLd/><BackToTop/><a className={s.skipLink} href="#digitisation-main" data-scroll-target="digitisation-main">Skip to page content</a><div className={s.headerScope}><Header headerType={5}/><Header headerType={5} isStickyHeader/></div>
    <main className={s.scope} data-cp-route id="digitisation-main" tabIndex={-1}>
      <noscript><style>{'[data-digitisation-service-tabs],[data-digitisation-faq-tabs],[data-digitisation-enquiry]{display:none!important}[data-digitisation-service-panel][hidden]{display:flex!important}[data-digitisation-faq-panel][hidden]{display:block!important}[data-digitisation-service-panel]{margin-bottom:24px}[data-digitisation-service-workspace]{display:block!important}'}</style></noscript>
      <div className={s.shell}><Hero/><Overview/><Services/><Benefits/><Workflow/><Quality/><Delivery/><Industries/><Cases/><Pricing/><Related/><Faq/></div>
      <div className={s.enquiryBackdrop}><ServiceQuoteForm config={quoteConfig} id="service-enquiry"/></div>
    </main><Footer currentPath={route}/>
  </>;
}
