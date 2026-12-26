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
import { RecordArt, RelatedServiceArt } from "./DataArtwork";
import { DataHeroPicture, DataOverviewVisual } from "./DataVisuals";

const tones = ["teal", "blue", "violet", "green", "orange", "gold"];
const pathKey = value => (value || "").replace(/^https?:\/\/(?:www\.)?computyne\.com/i, "").split(/[?#]/)[0].replace(/\/+$/, "").toLowerCase();
function Tile({name,index=0}) {return <span className={`${s.tile} ${s[tones[index%tones.length]]}`}><Icon name={name} size={23}/></span>;}
function Section({id,heading,intro,light=false,children}) {
 const [label,title]=heading;
 return <section id={id} data-hire-section={id} aria-labelledby={`${id}-heading`} className={`${s.section} ${light?s.light:""}`}><div className={s.wrap}>
  <div data-cp-heading className={`${s.sectionHeading} ${intro?s.sectionHeadingSplit:""}`}><div className={s.sectionHeadingCopy}><span className={s.eyebrow}>{label.toUpperCase()}</span><h2 id={`${id}-heading`}>{title}</h2></div>{intro&&<div className={s.sectionHeadingDescription}><p>{intro}</p></div>}</div>{children}
 </div></section>;
}
function CtaBand({title,text,intent="consult",label,inline}) {return <aside className={`${s.ctaBand} ${s.solutionsCta}`}><div><h3>{title}</h3>{text && <p>{text}</p>}</div><Action inline={inline} intent={intent} label={label}/></aside>;}

// 4. Benefits of outsourcing: explicit customer challenge -> Computyne's method -> business impact.
function Benefits({c,l}) {
 return <div id="impact" className={s.impactSection}>
   <p className={s.impactIntro}>{l.whyIntro}</p>
   <div className={s.masterBenefits}>{c.benefits.map(([title,items],i)=>{const [proof,description]=c.why[l.whyMap[i]];return <article key={title} className={`${s.masterBenefitCard} ${s[tones[i]]}`}>
     <div className={s.masterBenefitTop}><Tile name={l.benefitIcons[i]} index={i}/><h3>{title}</h3></div>
     <div className={s.impactChallenge}><span className={s.impactLabel}>YOUR CHALLENGE</span><p>{c.benefitChallenges[i]}</p></div>
     <div className={s.masterBenefitProof}><span className={s.impactLabel}>HOW COMPUTYNE SOLVES IT</span><h4>{proof}</h4><p>{description}</p></div>
     <div className={s.impactResults}><span className={s.impactResultLabel}><Icon name="science" size={18}/> THE IMPACT</span><ul className={s.masterBenefitList}>{items.map(([label,text])=><li key={label}><span className={s.impactCheck}><Icon name="check" size={15}/></span><div><strong>{label}</strong>{text&&<p>{text}</p>}</div></li>)}</ul></div>
   </article>})}</div>
 </div>;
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
  </li>})}</ol><CtaBand inline={l.inlineEnquiries} title={title} text={intent === "quote" ? null : text} intent={intent} label={label||c.hero.actions[intent==="quote"?0:1]}/></>;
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
 return <><div className={`${s.commercialGrid} ${l.parent?s.masterParentPricing:s.entryPricingGrid}`}>{c.prices.map(([title,value,unit,text,bullets,cta],i)=><article key={title} className={`${s.commercialCard} ${i>3?s.commercialGuidance:""} ${l.parent&&i===5?s.masterPilotCard:""}`}><div className={s.commercialHeader}><Tile name={["clock","assistant","team","science","invoice","review"][i]} index={i}/><span className={s.smallLabel}>{i===3?"Pilot":"Engagement"}</span></div><h3>{title}</h3><strong className={s.priceValue}>{value}</strong><span className={s.priceUnit}>{unit}</span><p>{text}</p>{Array.isArray(bullets)&&<ul className={s.entryPriceList}>{bullets.map(b=><li key={b}><Icon name="check" size={16}/><span>{b}</span></li>)}</ul>}{(!l.parent||i===5)&&<div className={s.commercialAction}><Action intent={i===3?"pilot":i===1?"consult":"quote"} role={title} label={cta||(l.parent&&i===5?c.hero.actions[1]:"Request a Quote")}/></div>}</article>)}</div>
 <aside className={s.budgetNote}><div><h3>{l.budgetTitle}</h3><p>{c.budgetExample}</p></div><Action label="Get a Quote"/></aside>
 <div id="comparison" className={s.masterComparison}><div className={s.masterComparisonIntro}><span className={s.eyebrow}>COMPARE YOUR OPTIONS</span><h3>{c.headings.comparison[1]}</h3><p>{c.comparisonIntro}</p></div><div className={s.masterCompareGrid}>{c.comparison.map(([title,supervision,bestFit],i)=><article key={title} className={`${s.masterCompareCard} ${i===0?s.masterCompareFeatured:""}`}><div className={s.masterCompareTop}><Tile name={["team","brief","handover","house"][i]} index={i}/><span>{i===0?"MANAGED DELIVERY":"ALTERNATIVE"}</span></div><h4>{title}</h4><dl><div><dt>Who manages delivery?</dt><dd>{supervision}</dd></div><div><dt>When it fits</dt><dd>{bestFit}</dd></div></dl></article>)}</div></div></>;
}

// Page-specific content is passed from server routes; every role/FAQ stays in the initial markup.
export default function DataServicePage({content:c,layout:l,structuredData,quoteConfig,opening,pricing,pageClassName}) {
 const route="/"+l.slug;

 const rolePaths=new Set(c.roles.filter(r=>r.url).map(r=>pathKey(r.url)));
 const related=c.related.filter(([,,url],i,all)=>url&&pathKey(url)!==route&&!rolePaths.has(pathKey(url))&&all.findIndex(r=>pathKey(r[2])===pathKey(url))===i);
 const items=c.roles.map(r=>({...r,flow:[r.example,r.output,r.review]}));
 const faqItems=c.faqs.map(([group,title,text])=>({group,title,text}));
 const panels=c.roles.map((r,i)=><div className={s.solutionCopy} key={r.title}><p>{r.description}</p>{r.detail&&<p className={s.solutionDetail}>{r.detail}</p>}<ul className={s.checkList}>{r.bullets.map(b=><li key={b}><Icon name="check" size={16}/><span>{b}</span></li>)}</ul><div className={s.masterSolutionTools}><h4>Tools &amp; technologies</h4><ul>{l.tools[i].map(tool=><li key={tool}>{tool}</li>)}</ul></div></div>);
 const actions=c.roles.map(r=><div key={r.title} className={s.roleActions}>{r.url&&<Link href={r.url} className={s.textLink}>{r.link||(l.parent?`Explore ${r.short.toLowerCase()}`:"Explore service")} <Icon name="arrow" size={17}/></Link>}<Action inline={l.inlineEnquiries} intent={l.solutionIntent || "consult"} label={l.solutionAction || "Discuss this solution"} role={r.short}/></div>);
 return <div className={s.scope} data-visual-route={l.slug}><BackToTop/><a href="#hire-main" data-scroll-target="hire-main" className={s.skipLink}>Skip to main content</a><div className={s.headerScope}><Header headerType={5}/><Header headerType={5} isStickyHeader/></div>
 <main id="hire-main" tabIndex={-1} className={[s.shell,pageClassName].filter(Boolean).join(" ")} data-cp-route data-hire-page data-hire-slug={l.slug}>
  <script id={`${l.slug}-structured-data`} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
  {opening ?? <>
  {/* 01 - Hero: existing copy and actions, responsive image background. */}
  <section className={`${s.hero} ${s.newImageHero}`} data-hire-section="hero" aria-labelledby="hire-title"><div className={s.newHeroScene}><DataHeroPicture slug={l.heroAsset || l.slug} s={s}/><div className={`${s.wrap} ${s.newHeroInner}`}><nav className={s.breadcrumb} aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li>{l.slug!=="data-management-services"&&<li><Link href="/data-management-services">Data Management</Link></li>}<li><span aria-current="page">{l.breadcrumb}</span></li></ol></nav><div className={`${s.heroCopy} ${s.newHeroCopy}`}><span className={s.newHeroEyebrow}>MANAGED DATA SERVICES</span><h1 id="hire-title">{c.hero.title}</h1><p className={s.tagline}>{c.hero.tagline}</p><p className={s.heroText}>{c.hero.description}</p><div className={s.actions}><Action intent="quote" label={c.hero.actions[0]}/><Action intent={l.heroSecondaryIntent} label={c.hero.actions[1]} secondary/></div></div></div></div><div className={`${s.heroTrust} ${s.newHeroTrust}`}><div className={s.wrap}><ul className={s.heroTrustList} aria-label="Engagement highlights">{c.trust.map(([title,text])=><li key={title}>{title}<small className={s.trustDetail}>{text}</small></li>)}</ul></div></div></section>
  {/* 02 - Overview: top-aligned live copy, inline vector objects, existing buyer guidance and challenges. */}
  <Section id="overview" heading={c.headings.overview}><div className={`${s.overviewGrid} ${s.newOverviewGrid}`} data-overview-grid><div className={`${s.copy} ${s.newOverviewCopy}`} data-overview-copy>{c.overview.map(text=><p key={text}>{text}</p>)}</div><div className={s.newOverviewVisual}><DataOverviewVisual slug={l.slug} art={l.art} s={s}/></div></div><aside className={`${s.overviewFit} ${s.newOverviewFit}`}><div className={s.overviewFitTitle}><Tile name="brief"/><div><h3>{l.fit.title}</h3></div></div><ul>{l.fit.items.map(item=><li key={item}><Icon name="check" size={17}/><span>{item}</span></li>)}</ul><div className={s.overviewBrief}><span>To get started</span><p>{l.fit.brief}</p></div></aside><div className={s.challengeBlock} data-cp-challenges><div className={s.challengeIntro}><span className={s.eyebrow}>BUSINESS CHALLENGES</span><h3>{l.challengeTitle}</h3><p>{l.challengeIntro}</p></div><div className={s.challengeGrid}>{c.challenges.map(([title,text,icon],i)=><article key={title} className={s.challengeCard}><div className={s.challengeCardHead}><Tile name={icon} index={i}/><span>CHALLENGE {String(i+1).padStart(2,"0")}</span></div><div className={s.challengeCardBody}><h4>{title}</h4><p>{text}</p></div><div className={s.challengeConsequence}><span><Icon name="science" size={17}/> BUSINESS CONSEQUENCE</span><p>{l.challengeImpact[i]}</p></div></article>)}</div></div></Section>
  </>}
  {/* 03 — Solutions + technical capabilities */}
  <Section id="solutions" heading={c.headings.solutions} light><HireSolutions items={items} panels={panels} actions={actions} explorerLabel={l.label}/><p id="technology" className={s.masterTechnologyNote}><Icon name="lock" size={18}/> Tools, source licences and access are confirmed during scoping.{l.collaborationNote&&` ${l.collaborationNote}`}</p>{l.marketCoverage&&<div className={s.marketCoverage}><h3>Property data sources by market</h3><p>Coverage is confirmed per market, source licence and data type. Access and redistribution rights must be confirmed for each source.</p><div className={s.marketGrid}>{l.marketCoverage.map(([market,sources,fields])=><article key={market}><h4>{market}</h4><p>{sources}</p><small>{fields}</small></article>)}</div></div>}{l.processCta[2] !== "quote" && <CtaBand inline={l.inlineEnquiries} title={c.support[0]} text={c.support[1]} label={c.support[2]}/>}</Section>
  {/* 04 — Benefits + why choose */}
  <Section id="why" heading={["Why choose Computyne",l.whyTitle]}><Benefits c={c} l={l}/></Section>
  {/* 05 — Industry applications; eight curated industry applications per service. */}
  <Section id="industries" heading={c.headings.industries} light>
   <div className={s.industryCoverageIntro}><p>{l.industryIntro || "Explore practical applications across the sectors below. Each project is scoped around your data sources, requirements and industry-specific controls."}</p></div>
   <div className={`${s.industryGrid} ${s.industryCoverageGrid}`}>
    {c.industries.map(([title,text,url,icon],i)=>{
     const linkable=Boolean(url)&&pathKey(url)!==route;
     const body=<><div className={s.industryCoverageHead}><Tile name={icon} index={i}/><h3>{title}</h3></div><p>{text}</p>{linkable&&<span className={s.industryCoverageLink}>Explore industry <Icon name="arrow" size={15}/></span>}</>;
     return linkable?<Link key={title} href={url} className={`${s.industryCard} ${s.industryCoverageCard} ${s.linkCard}`}>{body}</Link>:<article key={title} className={`${s.industryCard} ${s.industryCoverageCard}`}>{body}</article>;
    })}
   </div>
  </Section>
  {/* 06 — Process and deliverables */}
  <Section id="process" heading={["Our process & deliverables",l.processTitle]}><Process c={c} l={l}/></Section>
  {/* 07 — Assurance and security */}
  <Section id="quality" heading={["Quality, security & compliance",c.headings.quality[1]]} intro={l.qualityIntro} light><QualityAndSecurity c={c} l={l}/></Section>
  {/* 08 — Pricing and comparison */}
  <Section id="pricing" heading={["Engagement models & pricing",c.headings.pricing[1]]} intro={c.pricingIntro}>{pricing ?? <Pricing c={c} l={l}/>}</Section>
  {/* 09 — Verified project outcomes (original cases and numbers) */}
  <Section id="cases" heading={["Client outcomes",c.headings.cases[1]]} intro={c.caseIntro} light><div className={s.caseGrid}>{c.cases.map(record=>{const [cat,title,text]=record;const results=record.length===7?[[record[3],record[4]]]:record[3];const url=record[record.length-2],type=record[record.length-1];return <Link href={url} key={url} className={s.caseCard}><RecordArt type={type} large/><div className={s.caseBody}><div className={s.caseCategory}><span>{cat}</span><span>CASE STUDY</span></div><h3>{title}</h3><p>{text}</p><div className={`${s.caseResults} ${s.hireCaseResults}`}><span className={s.smallLabel}>REPORTED PROJECT RESULT</span><dl>{results.map(([value,unit])=><div key={unit}><dt>{value}</dt><dd>{unit}</dd></div>)}</dl></div><span className={s.textLink}>Read case study <Icon name="arrow" size={17}/></span></div></Link>})}</div></Section>
  {/* 10 — Related services, deduplicated by normalized destination */}
  {related.length>0&&<Section id="related" heading={c.headings.related}><div className={`${s.relatedGrid} ${related.length===4?s.masterRelatedFour:s.masterRelatedFive}`}>{related.map(([title,text,url,type])=><Link key={url} href={url} className={s.relatedCard}><RelatedServiceArt url={pathKey(url)}/><div className={s.relatedBody}><h3>{title}</h3><p>{text}</p><span className={s.textLink}>Explore service <Icon name="arrow" size={17}/></span></div></Link>)}</div></Section>}
  {/* 11 — Full-width FAQ heading with original topic-specific illustration */}
  <Section id="faq" heading={c.headings.faq} light><div className={s.faqLayout}><div className={s.faqLead}><div className={s.faqGraphic} aria-hidden="true"><div className={s.faqGraphicTop}><Icon name="team" size={30}/><span>{l.faqTitle}</span><Icon name="review" size={24}/></div>{l.faqLabels.map(([icon,label])=><div key={label}><Icon name={icon} size={19}/><span>{label}</span><Icon name="check" size={17}/></div>)}</div></div><HireFaq items={faqItems}/></div></Section>
  {/* 12 — Original shared enquiry form; no separate final CTA or testimonials */}
  <HireAnalytics workflowEvent={l.events[0]} enquiryEvent={l.events[1]}/><FooterQuote config={quoteConfig}/>
 </main><Footer currentPath={route}/></div>;
}
