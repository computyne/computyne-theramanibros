import Link from 'next/link';
import {getCaseStudyCards} from '@/libs/caseStudies';
import hire from '../../../public/data/service/service-overview-data.json';
import why from '../../../public/data/service/why-choose-us.json';
import process from '../../../public/data/service/process-data.json';
import tools from '../../../public/data/tools-tech-data.json';
import Icon from './HireIcon';
import s from './hire.module.css';
const key='data-management-services';
function Section({label,title,children,tint=false}){return <section className={`${s.section} ${tint?s.tint:''}`}><div className={s.container}><div data-cp-heading className={s.heading}><span data-cp-label className={s.eyebrow}>{label}</span><h2>{title}</h2></div>{children}</div></section>}
function Cards({items}){return <div data-cp-grid className={s.horizontalGrid}>{items.map((x,i)=><article className={s.horizontalCard} key={x.id||x.title}><Icon name={['cost','speed','accuracy','security','scale','experts','validate'][i%7]}/><div><h3>{x.title}</h3><p>{x.desc}</p></div></article>)}</div>}
export function Metrics({serviceCount}){const facts=hire[key].counter;return <div className={`${s.stats} ${s.facts}`} aria-label="Key facts"><div className={s.container}>{facts.map((x,i)=><div className={s.fact} key={x.label}><Icon name={['accuracy','experts','support','security'][i]}/><div><strong>{x.value}{x.symbol}</strong><span>{x.label}</span></div></div>)}</div></div>}
export function Advantage(){return <Section label="Why choose us" title="Benefits of outsourcing data management services" tint><Cards items={why[key].data}/></Section>}
// Match explicit hiring tags and exact service categories, not unrelated industry names.
const hiringTags = new Set(['data management','data management services','data cleansing','data enrichment','data validation','data appending','data hygiene','data standardisation','data standardization','ecommerce catalogue management','catalog management','catalogue management']);
const normalizeTag = value => String(value).toLowerCase().replace(/[-_]+/g,' ').trim();
export function getHiringCases(){return getCaseStudyCards().filter(x=>x.categories?.some(t=>hiringTags.has(normalizeTag(t)))).slice(0,1);}
export function Outcomes({cases=getHiringCases()}){if(!cases.length)return null;return <Section label="Client outcomes" title="Explore our client work"><div data-cp-grid className={s.outcomesGrid}>{cases.slice(0,1).map(x=><article data-cp-card className={s.caseCard} key={x.slug}><div className={s.caseVisual}>{x.img&&<img src={encodeURI(x.img)} alt={x.imageAlt||x.title} width="870" height="450" loading="lazy" decoding="async"/>}<div className={s.caseMeta}><span>{x.industry}</span>{x.location&&<span>{x.location}</span>}</div></div><div className={s.caseBody}><div className={s.tags}>{x.categories.map(t=><span key={t}>{t}</span>)}</div><h3><Link href={'/case-studies/'+x.slug}>{x.title}</Link></h3>{x.kpis.length>0&&<dl className={s.caseKpis}>{x.kpis.map(k=><div key={k.label}><dt>{k.label}</dt><dd>{k.value}{k.symbol}</dd></div>)}</dl>}<Link prefetch={false} className={s.caseLink} href={'/case-studies/'+x.slug}>View case study <span aria-hidden="true">↗</span></Link></div></article>)}<aside className={s.feedbackPanel} aria-label="Client testimonial"><span data-cp-label className={s.eyebrow}>Client testimonial · general feedback</span><h3>Responsive service and collaboration.</h3><figure><blockquote>I appreciate that Computyne is putting in long hours on short notice with being very flexible and responsive. I continue to be impressed with your work ethic and desire to build a strong relationship.</blockquote><figcaption><strong>Devin Leary</strong></figcaption></figure><Link className={s.experienceLink} href="/contact-us">Discuss your data management needs ↗</Link></aside></div>{cases.length>0&&<><p className={s.note}>Reported outcomes from individual client projects, not guaranteed results.</p><Link className={s.moreCases} href="/case-studies">View all case studies ↗</Link></>}</Section>}

export function Platforms(){
  const d=tools[key];
  const icons=['experts','cost','order','marketing','database','analytics','server'];
  return <section className={s.platformSection} aria-labelledby="management-platforms">
    <div className={s.container}>
      <div className={s.platformHeading}><span data-cp-label className={s.eyebrow}>{d.span}</span><h2 id="management-platforms">Data Management Across Enterprise Platforms and Systems</h2><p>Data management support across CRM, ERP, eCommerce, marketing, data warehouses, analytics and databases.</p></div>
      <div data-cp-grid className={s.platformGrid}>{d.platformCategories.map((x,i)=><article data-cp-card key={x.category} className={s.platformCard}><div className={s.platformCardHead}><Icon name={icons[i]}/><h3>{x.category}</h3></div><ul className={s.platformList}>{x.tools.map(t=><li key={t}>{t}</li>)}</ul></article>)}</div>
    </div>
  </section>
}
export function ProcessSteps(){
  const d=process[key];
  const icons=['visibility','define','database','validate','analytics'];
  return <section className={s.processSection} aria-labelledby="management-process">
    <div className={s.container}>
      <div className={s.processHeading}><span data-cp-label className={s.eyebrow}>Our process</span><h2 id="management-process">{d.h2}</h2></div>
      <ol data-cp-grid className={s.processTrack}>
        {d.steps.map((x,i)=><li key={x.id} className={s.processStage}>
          <div className={s.processNode} aria-hidden="true"><Icon name={icons[i]}/><span>{String(i+1).padStart(2,'0')}</span></div>
          <div className={s.processBody}><span className={s.processTime}>Step {x.id} · {x.timeline}</span><h3>{x.title}</h3><p>{x.desc}</p></div>
        </li>)}
      </ol>
      <p className={s.processNote}><Icon name="speed"/>Indicative timelines depend on project scope.</p>
    </div>
  </section>
}
