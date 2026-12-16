import React from "react";
import c from "./content.json";
import {Icon,TeamArt,BriefArt,RecordArt} from "./Artwork";

export function Hero({Action}){
  return <section className="hr-hero" aria-labelledby="hr-h1"><div className="hr-wrap">
    <nav aria-label="Breadcrumb" className="hr-crumb"><a href="https://www.computyne.com/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Hire Resources</span></nav>
    <div className="hr-herogrid"><div><h1 id="hr-h1">{c.hero.title}</h1><p className="hr-tagline">{c.hero.tagline}</p><p className="hr-intro">{c.hero.description}</p>
    <div className="hr-actions"><Action intent="quote"/><Action intent="pilot" secondary/></div></div><TeamArt/></div>
    <ul className="hr-trust">{c.trust.map(([a,b],i)=><li key={a}><Icon name={['team','clock','brief','review','list'][i]}/><div><strong>{a}</strong><small>{b}</small></div></li>)}</ul>
  </div></section>;
}
function Heading({id,intro}){
  return <div className="hr-heading"><div><span className="hr-label">{c.headings[id][0]}</span><h2 id={'hr-'+id+'-title'}>{c.headings[id][1]}</h2></div>{intro && <p>{intro}</p>}</div>;
}
function Section({id,intro,children,tint=false}){
  return <section className={'hr-section'+(tint?' hr-tint':'')} id={'hr-'+id} aria-labelledby={'hr-'+id+'-title'}><div className="hr-wrap"><Heading id={id} intro={intro}/>{children}</div></section>;
}
const destination = path => 'https://www.computyne.com'+path;
function Tile({name,i=0}){return <span className={'hr-tile hr-tone-'+i%4}><Icon name={name}/></span>}
function Rail({id,items,icons}){
  return <div data-hr-rail="" hidden aria-label={id==='role'?'Specialist roles':'FAQ topics'} className="hr-rail">
    {items.map((s,i)=><button type="button" key={s} data-role-label={id==="role"?s:undefined} id={`hr-${id}-tab-${i}`} aria-controls={`hr-${id}-panel-${i}`}>{icons&&<Tile name={icons[i]} i={i}/>}<span>{s}</span>{icons&&<span className="hr-railarr" aria-hidden="true">›</span>}</button>)}
  </div>;
}
function Solutions({Action}){
  return <div data-hr-tabs="role" className="hr-explorer"><Rail id="role" items={c.roles.map(r=>r.short)} icons={c.roles.map(r=>r.key)}/><div className="hr-panels">
    {c.roles.map((r,i)=><article key={r.key} id={'hr-role-panel-'+i} data-hr-panel="" tabIndex={0} className="hr-rolepanel">
      <div className="hr-roletitle"><Tile name={r.key} i={i}/><h3>{r.title}</h3></div><p>{r.description}</p>
      <ul className="hr-checks">{r.bullets.map(b=><li key={b}><Icon name="check" size={17}/>{b}</li>)}</ul>
      <div className="hr-flow">{[['Example input',r.example],['Deliverable',r.output],['Review',r.review]].map(([s,t])=><div key={s}><small>{s}</small><b>{t}</b></div>)}</div>
      <div className="hr-roleactions" data-hr-role={r.short}><a className="hr-link" href={destination(r.url)}>Explore {r.short.toLowerCase()} <Icon name="arrow" size={16}/></a><Action intent="quote" label="Quote this role" role={r.short}/></div>
    </article>)}</div></div>;
}
function CardGrid({items,icons,columns=3}){
  return <div className={'hr-cards hr-cols-'+columns}>{items.map(([t,p],i)=><article className="hr-card" key={t}><Tile name={icons[i]} i={i}/><h3>{t}</h3><p>{p}</p></article>)}</div>
}
function FAQs(){
  const groups=[...new Set(c.faqs.map(x=>x[0]))];
  return <section id="hr-faq" className="hr-section hr-tint" aria-labelledby="hr-faq-title"><div className="hr-wrap hr-faqgrid">
    <div><Heading id="faq"/><div className="hr-faqart" aria-hidden="true"><span><Icon name="team"/>Your specialist brief</span>{['Role and deliverable','Hours and working window','Review and approvals'].map(a=><div key={a}>{a}<Icon name="check" size={16}/></div>)}</div></div>
    <div data-hr-tabs="faq"><Rail id="faq" items={groups}/>{groups.map((g,i)=><div className="hr-faqlist" data-hr-panel="" key={g} id={'hr-faq-panel-'+i} tabIndex={0}><h3>{g}</h3>{c.faqs.filter(f=>f[0]===g).map(([,q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>)}</div>
  </div></section>;
}
export function PageBody({Action}){
  return <><Hero Action={Action}/>
  <Section id="overview"><div className="hr-overview"><div className="hr-prose">{c.overview.map(p=><p key={p}>{p}</p>)}</div><BriefArt/></div><div className="hr-challenges" id="hr-challenges"><h3>The operational challenges we address</h3><div>{c.challenges.map(([title,body,icon],i)=><article key={title}><Tile name={icon} i={i}/><h4>{title}</h4><p>{body}</p></article>)}</div></div></Section>
  <Section id="solutions" tint><Solutions Action={Action}/><aside className="hr-band"><div><h3>{c.support[0]}</h3><p>{c.support[1]}</p></div><Action intent="consult" label={c.support[2]}/></aside></Section>
  <Section id="pricing" intro={c.pricingIntro}><div className="hr-prices">{c.prices.map(([t,v,unit,p],i)=><article key={t} className={'hr-price'+(i>3?' hr-wideprice':'')}><div className="hr-pricehead"><Tile i={i} name={['clock','assistant','team','science','invoice','review'][i]}/><h3>{t}</h3></div><strong>{v}</strong><small>{unit}</small><p>{p}</p></article>)}</div><div className="hr-budget-example"><strong>Example hourly budget</strong><p>{c.budgetExample}</p></div><div className="hr-priceactions"><Action intent="quote" label="Price My Workload"/></div></Section>
  <Section id="impact" tint><div className="hr-impact">{c.benefits.map(([t,items],i)=><article className="hr-card" key={t}><div className="hr-roletitle"><Tile name={['invoice','clock','review'][i]} i={i}/><h3>{t}</h3></div><ul>{items.map(([s,p])=><li key={s}><Icon name="check" size={17}/><div><b>{s}</b><p>{p}</p></div></li>)}</ul></article>)}</div></Section>
  <Section id="comparison" intro={c.comparisonIntro}><table className="hr-compare"><thead><tr>{['Engagement','Who supervises the work?','When it fits'].map(s=><th key={s} scope="col">{s}</th>)}</tr></thead><tbody>{c.comparison.map(([t,a,b])=><tr key={t}><th scope="row">{t}</th><td data-label="Supervision">{a}</td><td data-label="Best fit">{b}</td></tr>)}</tbody></table></Section>
  <Section id="process" tint><ol className="hr-steps">{c.process.map(([t,p],i)=><li key={t}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{p}</p></li>)}</ol></Section>
  <Section id="delivery"><CardGrid items={c.delivery} icons={['brief','entry','handover']}/></Section>
  <Section id="quality" tint><CardGrid items={c.quality} icons={['list','research','review']}/></Section>
  <Section id="security"><CardGrid items={c.security} icons={['lock','handover','review']}/></Section>
  <Section id="technology" tint><CardGrid columns={4} items={c.technology} icons={['research','entry','prompt','design']}/></Section>
  <Section id="why"><CardGrid items={c.why} icons={['team','brief','handover']}/></Section>
  <Section id="industries" tint><div className="hr-cards hr-cols-4">{c.industries.map(([t,p,u,k],i)=><a className="hr-card hr-cardlink" key={u+t} href={destination(u)}><Tile name={k} i={i}/><h3>{t}</h3><p>{p}</p><Icon name="external" size={16}/></a>)}</div></Section>
  <Section id="cases" intro={c.caseIntro}><div className="hr-casegrid">{c.cases.map(([cat,t,p,n,unit,u,k])=><a className="hr-case" key={u} href={destination(u)}><RecordArt type={k}/><div className="hr-casebody"><small>{cat}</small><h3>{t}</h3><p>{p}</p><div className="hr-result"><b>{n}</b><span>{unit}</span></div><span className="hr-link">Read case study <Icon name="arrow" size={16}/></span></div></a>)}</div></Section>
  <Section id="feedback" tint intro="Summaries of feedback published by Computyne."><div className="hr-cards hr-cols-3">{c.feedback.map(([n,p])=><article className="hr-feedback" key={n}><h3>{n}</h3><p>{p}</p></article>)}</div></Section>
  <Section id="related"><div className="hr-related">{c.related.map(([t,p,u,k])=><a className="hr-relatedcard" key={u} href={destination(u)}><RecordArt type={k}/><div><h3>{t}</h3><p>{p}</p><span className="hr-link">Explore service <Icon name="arrow" size={15}/></span></div></a>)}</div></Section><FAQs/>
  </>;
}
