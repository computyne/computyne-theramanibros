import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import { Action, FooterQuote } from "./QuoteExperience";
import HireSolutions from "./HireSolutions";
import HireFaq from "./HireFaq";
import HireAnalytics from "./HireAnalytics";
import Icon from "./HireIcon";
import s from "./design.module.css";
import {HireHeroPicture, HireOverviewVisual} from "../_hire-shared/HireVisuals";

const tones = ["teal", "blue", "violet", "green", "orange", "gold"];
const pathKey = value => (value || "").replace(/^https?:\/\/(?:www\.)?computyne\.com/i, "").split(/[?#]/)[0].replace(/\/+$/, "").toLowerCase();
function Tile({name,index=0}) {return <span className={`${s.tile} ${s[tones[index%tones.length]]}`}><Icon name={name} size={23}/></span>;}
function Section({id,heading,intro,light=false,children}) {
 const [label,title]=heading;
 return <section id={id} data-hire-section={id} aria-labelledby={`${id}-heading`} className={`${s.section} ${light?s.light:""}`}><div className={s.wrap}>
  <div data-cp-heading className={`${s.sectionHeading} ${intro?s.sectionHeadingSplit:""}`}><div className={s.sectionHeadingCopy}><span className={s.eyebrow}>{label.toUpperCase()}</span><h2 id={`${id}-heading`}>{title}</h2></div>{intro&&<div className={s.sectionHeadingDescription}><p>{intro}</p></div>}</div>{children}
 </div></section>;
}
function CtaBand({title,text,intent="consult",label}) {return <aside className={`${s.ctaBand} ${s.solutionsCta}`}><div><h3>{title}</h3><p>{text}</p></div><Action intent={intent} label={label}/></aside>;}

// 4. One set of outcome cards: each buyer benefit is supported by a specific delivery strength.
function Benefits({c,l}) {
 return <div id="impact" className={s.masterBenefits}>{c.benefits.map(([title,items],i)=>{const [proof,description]=c.why[l.whyMap[i]];return <article key={title} className={`${s.masterBenefitCard} ${s[tones[i]]}`}>
   <div className={s.masterBenefitTop}><Tile name={["review","team","brief"][i]} index={i}/><h3>{title}</h3></div>
   <div className={s.masterBenefitProof}><h4>{proof}</h4><p>{description}</p></div>
   <ul className={s.masterBenefitList}>{items.map(([label,text])=><li key={label}><Icon name="check" size={17}/><div><strong>{label}</strong><p>{text}</p></div></li>)}</ul>
 </article>})}</div>;
}
// 6. Each stage explains the work and tangible client output, not a second card section.
function Process({c,l}) {
 const [title,text,intent,label]=l.processCta;
 return <><ol id="delivery" className={s.masterProcess}>{c.process.map(([step,description],i)=>{
  const detail=l.outputDetails[i];
  return <li key={step} className={s.masterProcessRow}>
    <div className={s.masterStepMarker}><Tile name={["brief","team","research","review","handover"][i]} index={i}/><span>STEP {String(i+1).padStart(2,"0")}</span></div>
    <div className={s.masterStepCopy}><h3>{step}</h3><p>{description}</p></div>
    <div className={s.masterStepOutput}><span className={s.masterMiniLabel}><Icon name="check" size={15}/> YOU RECEIVE</span><h4>{l.outputs[i]}</h4>{detail&&<p>{detail}</p>}</div>
  </li>})}</ol><CtaBand title={title} text={text} intent={intent} label={label||c.hero.actions[intent==="quote"?0:1]}/></>;
}
// 7. Shared quality and security layout; role-specific workflows, controls and ownership copy.
function QualityAndSecurity({c,l}) {
 const qualityIcons=["list","research","review"],securityIcons=["lock","handover","review"];
 return <div className={s.assuranceBoard}><div className={s.assuranceColumns}>
  <div className={s.assuranceQuality} aria-labelledby="quality-checks-title"><div className={s.assuranceHead}><span className={s.assuranceEmblem}><Icon name="review" size={27}/></span><div><span className={s.assuranceKicker}>DELIVERY WORKFLOW</span><h3 id="quality-checks-title">{l.qualityHeadings[0]}</h3></div></div>
  <ol className={s.assuranceSteps}>{c.quality.map(([title,text],i)=><li key={title}><div className={s.assuranceNode}><Icon name={qualityIcons[i]} size={22}/></div><div className={s.assuranceStepCopy}><div className={s.assuranceStepTitle}><h4>{title}</h4><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span></div><p>{text}</p></div></li>)}</ol><div className={s.assuranceOutcome}><Icon name="check" size={20}/><span>{l.qualityOutcomes[0]}</span></div></div>
  <div id="security" className={s.assuranceSecurity} aria-labelledby="security-controls-title"><div className={s.assuranceHead}><span className={s.assuranceEmblem}><Icon name="lock" size={27}/></span><div><span className={s.assuranceKicker}>INFORMATION GOVERNANCE</span><h3 id="security-controls-title">{l.qualityHeadings[1]}</h3></div></div>
  <ul className={s.assuranceControls}>{c.security.map(([title,text],i)=><li key={title}><Tile name={securityIcons[i]} index={i}/><div><h4>{title}</h4><p>{text}</p></div></li>)}</ul><div className={s.assuranceSecurityOutcome}><Icon name="review" size={20}/><span>{l.qualityOutcomes[1]}</span></div></div>
 </div><div className={s.assuranceOwnership}><div><span className={s.ownershipIcon}><Icon name="team" size={23}/></span><div><span className={s.assuranceKicker}>COMPUTYNE</span><p>{l.ownership[0]}</p></div></div><span className={s.ownershipConnector} aria-hidden="true"><Icon name="handover" size={22}/></span><div><span className={s.ownershipIcon}><Icon name="brief" size={23}/></span><div><span className={s.assuranceKicker}>YOUR TEAM</span><p>{l.ownership[1]}</p></div></div></div></div>;
}
// 8. Pricing and alternative hiring models are one buying-decision section.
function Pricing({c,l}) {
 return <><div className={`${s.commercialGrid} ${l.parent?s.masterParentPricing:s.entryPricingGrid}`}>{c.prices.map(([title,value,unit,text,bullets,cta],i)=><article key={title} className={`${s.commercialCard} ${i>3?s.commercialGuidance:""} ${l.parent&&i===5?s.masterPilotCard:""}`}><div className={s.commercialHeader}><Tile name={["clock","assistant","team","science","invoice","review"][i]} index={i}/><span className={s.smallLabel}>{i===5?"Pilot":i===4?"Project":"Engagement"}</span></div><h3>{title}</h3><strong className={s.priceValue}>{value}</strong><span className={s.priceUnit}>{unit}</span><p>{text}</p>{Array.isArray(bullets)&&<ul className={s.entryPriceList}>{bullets.map(b=><li key={b}><Icon name="check" size={16}/><span>{b}</span></li>)}</ul>}{(!l.parent||i===5)&&<div className={s.commercialAction}><Action intent={i===0||i===3?"consult":i===1?"pilot":"quote"} role={title} label={cta||(l.parent&&i===5?c.hero.actions[1]:"Request a Quote")}/></div>}</article>)}</div>
 <aside className={s.budgetNote}><div><h3>{l.budgetTitle}</h3><p>{c.budgetExample}</p></div><Action label="Get a Quote"/></aside>
 <div id="comparison" className={s.masterComparison}><div className={s.masterComparisonIntro}><span className={s.eyebrow}>COMPARE YOUR OPTIONS</span><h3>{c.headings.comparison[1]}</h3><p>{c.comparisonIntro}</p></div><div className={s.masterCompareGrid}>{c.comparison.map(([title,supervision,bestFit],i)=><article key={title} className={`${s.masterCompareCard} ${i===0?s.masterCompareFeatured:""}`}><div className={s.masterCompareTop}><Tile name={["team","brief","handover","house"][i]} index={i}/><span>{i===0?"CUSTOM DELIVERY":"ALTERNATIVE"}</span></div><h4>{title}</h4><dl><div><dt>Who manages delivery?</dt><dd>{supervision}</dd></div><div><dt>When it fits</dt><dd>{bestFit}</dd></div></dl></article>)}</div></div></>;
}

// Page-specific content is passed from server routes; every role/FAQ stays in the initial markup.
export default function HirePage({content:c,layout:l,artwork,structuredData,quoteConfig}) {
 const route="/"+l.slug;
 const {RecordArt}=artwork;
 const rolePaths=new Set(c.roles.filter(r=>r.url).map(r=>pathKey(r.url)));
 const related=c.related.filter(([,,url],i,all)=>url&&pathKey(url)!==route&&!rolePaths.has(pathKey(url))&&all.findIndex(r=>pathKey(r[2])===pathKey(url))===i);
 const relatedPaths=new Set(related.map(r=>pathKey(r[2])));
 const items=c.roles.map(r=>({...r,flow:[r.example,r.output,r.review]}));
 const faqItems=c.faqs.map(([group,title,text])=>({group,title,text}));
 const panels=c.roles.map((r,i)=><div className={s.solutionCopy} key={r.key}><p>{r.description}</p><ul className={s.checkList}>{r.bullets.map(b=><li key={b}><Icon name="check" size={16}/><span>{b}</span></li>)}</ul><div className={s.masterSolutionTools}><h4>Tools &amp; technologies</h4><ul>{l.tools[i].map(tool=><li key={tool}>{tool}</li>)}</ul></div></div>);
 const actions=c.roles.map(r=><div key={r.key} className={s.roleActions}>{r.url&&<Link href={r.url} className={s.textLink}>{r.link||(l.parent?`Explore ${r.short.toLowerCase()}`:"Explore service")} <Icon name="arrow" size={17}/></Link>}<Action intent={l.parent?"quote":"consult"} label={l.parent?"Quote this role":"Discuss this workflow"} role={r.short}/></div>);
 return <div className={s.scope} data-visual-route={l.slug}><BackToTop/><a href="#hire-main" data-scroll-target="hire-main" className={s.skipLink}>Skip to main content</a><div className={s.headerScope}><Header headerType={5}/><Header headerType={5} isStickyHeader/></div>
 <main id="hire-main" tabIndex={-1} className={s.shell} data-cp-route data-hire-page data-hire-slug={l.slug}>
  <script id={`${l.slug}-structured-data`} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
  {/* 01 — Hero: responsive image artwork; all original content remains live HTML */}
  <section className={`${s.hero} ${s.newImageHero}`} data-hire-section="hero" aria-labelledby="hire-title">
   <div className={s.newHeroScene}><HireHeroPicture slug={l.slug} s={s}/><div className={`${s.wrap} ${s.newHeroInner}`}>
   <nav className={s.breadcrumb} aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><span aria-current="page">{l.breadcrumb}</span></li></ol></nav><div className={`${s.heroCopy} ${s.newHeroCopy}`}><span className={s.newHeroEyebrow}>AI AGENTS & WORKFLOW AUTOMATION</span><h1 id="hire-title">{c.hero.title}</h1><p className={s.tagline}>{c.hero.tagline}</p><p className={s.heroText}>{c.hero.description}</p><div className={s.actions}><Action intent="consult" label={c.hero.actions[0]}/><Action intent={l.heroSecondaryIntent} label={c.hero.actions[1]} secondary/></div></div></div></div>
   <div className={`${s.heroTrust} ${s.newHeroTrust}`}><div className={s.wrap}><ul className={s.heroTrustList} aria-label="Engagement highlights">{c.trust.map(([title,text])=><li key={title}>{title}<small className={s.trustDetail}>{text}</small></li>)}</ul></div></div>
  </section>
  {/* 02 — Overview + challenges */}
  <Section id="overview" heading={c.headings.overview}><div className={`${s.overviewGrid} ${s.newOverviewGrid}`} data-overview-grid><div className={`${s.copy} ${s.newOverviewCopy}`} data-overview-copy>{c.overview.map(text=><p key={text}>{text}</p>)}</div><div className={s.newOverviewVisual}><HireOverviewVisual slug={l.slug} s={s}/></div></div><div className={`${s.challengeBlock} ${s.newOverviewChallenge}`}><h3>Where automation can reduce manual work</h3><div className={s.challengeGrid}>{c.challenges.map(([title,text,icon],i)=><article key={title}><Tile name={icon} index={i}/><h4>{title}</h4><p>{text}</p></article>)}</div></div></Section>
  {/* 03 — Solutions + technical capabilities */}
  <Section id="solutions" heading={c.headings.solutions} light><HireSolutions items={items} panels={panels} actions={actions} explorerLabel={l.label}/><p id="technology" className={s.masterTechnologyNote}><Icon name="lock" size={18}/> Platform expertise, licences and access are confirmed during scoping. We design integrations for your approved technology environment. <Link href="/automation-stack">Explore our automation stack</Link>.{l.collaborationNote&&` ${l.collaborationNote}`}</p><CtaBand title={c.support[0]} text={c.support[1]} label={c.support[2]}/></Section>
  {/* 04 — Benefits + why choose */}
  <Section id="why" heading={["Why choose Computyne",l.whyTitle]}><Benefits c={c} l={l}/></Section>
  {/* 05 — Industry applications */}
  <Section id="industries" heading={c.headings.industries} light><div className={`${s.industryGrid} ${s.hireIndustryGrid}`}>{c.industries.map(([title,text,url,icon],i)=>{const linkable=Boolean(url)&&pathKey(url)!==route&&!rolePaths.has(pathKey(url))&&!relatedPaths.has(pathKey(url));const body=<><div className={s.cardTop}><Tile name={icon} index={i}/>{linkable&&<Icon name="arrow" size={17}/>}</div><h3>{title}</h3><p>{text}</p></>;return linkable?<Link key={title} href={url} className={`${s.industryCard} ${s.linkCard}`}>{body}</Link>:<article key={title} className={s.industryCard}>{body}</article>})}</div></Section>
  {/* 06 — Process and deliverables */}
  <Section id="process" heading={["Our process & deliverables",l.processTitle]}><Process c={c} l={l}/></Section>
  {/* 07 — Assurance and security */}
  <Section id="quality" heading={["Quality, security & compliance",c.headings.quality[1]]} intro={l.qualityIntro} light><QualityAndSecurity c={c} l={l}/></Section>
  {/* 08 — Pricing and comparison */}
  <Section id="pricing" heading={["Engagement models & pricing",c.headings.pricing[1]]} intro={c.pricingIntro}><Pricing c={c} l={l}/></Section>
  {/* 09 — Verified project outcomes (original cases and numbers) */}
  <Section id="cases" heading={["Client outcomes",c.headings.cases[1]]} intro={c.caseIntro} light><div className={s.caseGrid}>{c.cases.map(record=>{const [cat,title,text]=record;const results=record.length===7?[[record[3],record[4]]]:record[3];const url=record[record.length-2],type=record[record.length-1];return <Link href={url} key={url} className={s.caseCard}><RecordArt type={type} large/><div className={s.caseBody}><div className={s.caseCategory}><span>{cat}</span><span>CASE STUDY</span></div><h3>{title}</h3><p>{text}</p><div className={`${s.caseResults} ${s.hireCaseResults}`}><span className={s.smallLabel}>REPORTED PROJECT RESULT</span><dl>{results.map(([value,unit])=><div key={unit}><dt>{value}</dt><dd>{unit}</dd></div>)}</dl></div><span className={s.textLink}>Read case study <Icon name="arrow" size={17}/></span></div></Link>})}</div></Section>
  {/* 10 — Related services, deduplicated by normalized destination */}
  {related.length>0&&<Section id="related" heading={c.headings.related}><div className={`${s.relatedGrid} ${related.length===4?s.masterRelatedFour:s.masterRelatedFive}`}>{related.map(([title,text,url,type])=><Link key={url} href={url} className={s.relatedCard}><RecordArt type={type}/><div className={s.relatedBody}><h3>{title}</h3><p>{text}</p><span className={s.textLink}>Explore service <Icon name="arrow" size={17}/></span></div></Link>)}</div></Section>}
  {/* 11 — Full-width FAQ heading with original topic-specific illustration */}
  <Section id="faq" heading={c.headings.faq} light><div className={s.faqLayout}><div className={s.faqLead}><div className={s.faqGraphic} aria-hidden="true"><div className={s.faqGraphicTop}><Icon name="team" size={30}/><span>{l.faqTitle}</span><Icon name="review" size={24}/></div>{l.faqLabels.map(([icon,label])=><div key={label}><Icon name={icon} size={19}/><span>{label}</span><Icon name="check" size={17}/></div>)}</div></div><HireFaq items={faqItems}/></div></Section>
  {/* 12 — Original shared enquiry form; no separate final CTA or testimonials */}
  <HireAnalytics workflowEvent={l.events[0]} enquiryEvent={l.events[1]}/><FooterQuote config={quoteConfig}/>
 </main><Footer currentPath={route}/></div>;
}
