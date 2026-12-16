import Link from 'next/link';
import getTestimonials from '@/libs/getTestimonials';
import {getCaseStudyCards} from '@/libs/caseStudies';
import hire from '../../../public/data/service/hire-service-overview-data.json';
import why from '../../../public/data/service/why-choose-us.json';
import pricing from '../../../public/data/hire-service-pricing-data.json';
import tools from '../../../public/data/tools-tech-data.json';
import comparison from '../../../public/data/team-comparison-data.json';
import Icon from './HireIcon';
import s from './hire.module.css';
const key='hire-data-science-specialist';
const features=[{id:1,title:'Specialist expertise',desc:'Access analytics and machine learning skills for scoped projects.'},{id:2,title:'Flexible capacity',desc:'Choose hourly, fractional, full-time or project-based support.'},{id:3,title:'Documented delivery',desc:'Agree on model evaluation, documentation and progress reporting.'}];
const process=[
        {
            id: 1,
            title: "Share Your Requirements",
            desc: "Tell us the role type, tools, hours, and workflows. We ask the right questions to match you with the right specialist.",
            day: "Day 1"
        },
        {
            id: 2,
            title: "Specialist Matching",
            desc: "We identify the right specialist from our trained team based on your stack, industry, and task requirements.",
            day: "Day 1 to 2"
        },
        {
            id: 3,
            title: "Introduce and Align",
            desc: "You meet your specialist, review their profile, and confirm alignment on SOPs, communication, and tools access.",
            day: "Day 2 to 3"
        },
        {
            id: 4,
            title: "Onboarding and Setup",
            desc: "System access, documentation review, and a structured onboarding session to get your specialist fully briefed.",
            day: "Day 3 to 7"
        },
        {
            id: 5,
            title: "Go Live",
            desc: "Your specialist starts working. You receive a weekly report and have a direct line to your account manager.",
            day: "Day 7+"
        },
    ];
function Section({label,title,children,tint=false}){return <section className={`${s.section} ${tint?s.tint:''}`}><div className={s.container}><div data-cp-heading className={s.heading}><span data-cp-label className={s.eyebrow}>{label}</span><h2>{title}</h2></div>{children}</div></section>}
function Cards({items}){return <div data-cp-grid className={s.horizontalGrid}>{items.map((x,i)=><article className={s.horizontalCard} key={x.id||x.title}><Icon name={['cost','speed','accuracy','security','scale','experts','validate'][i%7]}/><div><h3>{x.title}</h3><p>{x.desc}</p></div></article>)}</div>}
export function Metrics(){return <div className={s.stats}><div className={s.container}>{hire[key].counter.map(x=><div key={x.label}><strong>{x.value}{x.symbol}</strong><span>{x.label}</span></div>)}</div></div>}
export function Benefits(){return <Section label="Benefits for you" title="What You Get When You Hire Through Computyne"><Cards items={features}/></Section>}
export function Advantage(){return <Section label="Why choose us" title="Benefits of hiring dedicated data science specialists" tint><Cards items={why[key].data}/></Section>}
export function Pricing(){const d=pricing[key];return <Section label={d.span} title={d.h2}><div data-cp-grid className={s.pricingGrid}>{[...d.engagementModels,{model:"Fractional Data Scientist",indicativeRate:"$1,200 to $2,500/month",bestFor:"Ongoing part-time analytics projects",commitment:"Typically 10 to 20 hours per week"}].map(x=><article data-cp-card key={x.model} className={`${s.card} ${s.priceCard} ${x.isActive?s.featured:''}`}><span className={s.planBadge}>{x.isActive?'Dedicated capacity':'Flexible engagement'}</span><h3>{x.model}</h3><strong className={s.rate}>{x.indicativeRate}</strong><dl className={s.planDetails}><div><dt>Best for</dt><dd>{x.bestFor}</dd></div><div><dt>Commitment</dt><dd>{x.commitment}</dd></div></dl><Link className={s.planButton} href="/contact-us" data-scroll-target="quote-request">{d.cta} ↗</Link></article>)}</div><p className={s.note}>Dedicated specialist, code review, documentation and progress reporting as agreed in your service plan.</p></Section>}
export function Workflow(){return <Section label="Our process" title="Seamless Process, Great Results." tint><ol className={s.workflow}>{process.map((x,i)=><li key={x.id}><div className={s.processNode}><Icon name={["focus","experts","validate","technology","speed"][i]}/><span>{String(i+1).padStart(2,"0")}</span></div><div className={s.processBody}><span className={s.number}>{x.day}</span><h3>{x.title}</h3><p>{x.desc}</p></div></li>)}</ol></Section>}
export function Technology(){return <Section label="Tools & technologies" title="Tools and platforms our specialists support"><div data-cp-grid className={s.horizontalGrid}>{tools[key].platformCategories.map(x=><article data-cp-card className={s.card} key={x.category}><h3>{x.category}</h3><div className={s.tags}>{x.tools.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></Section>}
export function Comparison(){const d=comparison[key];const independent=['Salary, benefits and infrastructure costs','Recruitment and onboarding required','Depends on internal expertise','Fixed headcount and staffing plans','Employment and retention obligations','Ongoing core analytics and product ownership']; const managed=['Depends on scope and engagement model','Depends on access and project readiness','Python, R, TensorFlow, PyTorch, SQL and BI','Capacity changes subject to agreement','Contractual delivery and security obligations','Scoped projects, specialist gaps and proofs of concept'];return <Section label="Delivery models" title="Build in-house versus hire data scientists externally" tint><p>Compare the costs, skills and delivery arrangements of internal and managed data science teams.</p><div data-cp-table className={s.tableWrap}><table className={s.table}><thead><tr><th scope="col">Factor</th><th scope="col">In-house team</th><th scope="col">Computyne</th></tr></thead><tbody>{d.comparisonData.map((x,i)=><tr key={x.factor}><th scope="row">{x.factor}</th><td>{independent[i]}</td><td>{managed[i]}</td></tr>)}</tbody></table></div></Section>}
export function Testimonials(){return <Section label="Client feedback" title="What our clients say" tint><div className={s.grid}>{getTestimonials().slice(0,3).map((x,i)=><article data-cp-card className={s.card} key={i}><span className={s.quoteMark} aria-hidden="true">“</span><blockquote>{x.desc2}</blockquote><strong>{x.authorName}</strong><span>{x.authorDesig}</span></article>)}</div></Section>}
// Match explicit hiring tags and exact service categories, not unrelated industry names.
const hiringTags = new Set(['hire data science specialist','hire data science specialists','data science','data science services','machine learning','predictive analytics','business intelligence','natural language processing','computer vision','data engineering']);
const normalizeTag = value => String(value).toLowerCase().replace(/[-_]+/g,' ').trim();
export function getHiringCases(){return getCaseStudyCards().filter(x=>x.categories?.some(t=>hiringTags.has(normalizeTag(t)))).slice(0,1);}
export function Outcomes({cases=getHiringCases()}){if(!cases.length)return null;const review=getTestimonials().find(x=>x.authorName?.trim()==="Markus Weber") || getTestimonials().find(x=>x.authorName?.trim()==="Devin Leary") || getTestimonials().find(x=>x.desc2 && x.authorName);return <Section label="Client outcomes" title="Explore our data science client work"><p>Reported outcomes from individual client projects, not guaranteed results.</p><div className={s.outcomes}>{cases.map(x=><article data-cp-card className={s.caseCard} key={x.slug}><div className={s.caseMeta}><span>{x.industry}</span>{x.location&&<span>{x.location}</span>}</div>{x.img&&<img src={encodeURI(x.img)} alt={x.imageAlt||x.title} width="870" height="450" loading="lazy" decoding="async"/>}<div className={s.caseBody}><div className={s.tags}>{x.categories.map(t=><span key={t}>{t}</span>)}</div><h3><Link href={'/case-studies/'+x.slug}>{x.title}</Link></h3>{x.kpis.length>0&&<dl className={s.caseKpis}>{x.kpis.map(k=><div key={k.label}><dt>{k.label}</dt><dd>{k.value}{k.symbol}</dd></div>)}</dl>}<Link prefetch={false} className={s.caseLink} href={'/case-studies/'+x.slug}>View case study <span aria-hidden="true">↗</span></Link></div></article>)}{review&&<aside className={s.review}><span className={s.quoteMark} aria-hidden="true">“</span><p className={s.reviewContext}>Client testimonial · Cross-industry feedback</p><p className={s.reviewText}>{review.desc2}</p><div className={s.reviewAuthor}><span className={s.avatar}>{review.authorName.split(" ").map(n=>n[0]).join("")}</span><div><strong>{review.authorName}</strong><span>{review.authorDesig}</span></div></div></aside>}</div><Link className={s.moreCases} href="/case-studies">View all case studies ↗</Link></Section>}
