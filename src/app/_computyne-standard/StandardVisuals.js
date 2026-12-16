import React from 'react';
import Link from 'next/link';
import profiles from './overviewProfiles.json';
import OverviewArtwork from './OverviewArtwork';
import overviewArtLabels from './overviewArtLabels.json';
import u from './standard.module.css';

// All visual examples are editorial illustrations, not live client records or performance claims.
function Mark({kind='record',size=20}) {
 const paths={record:'M6 3h8l4 4v14H6z M14 3v5h5 M9 12h6 M9 16h6',review:'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z M8.5 12l2.5 2.5 4.5-5',data:'M4 5h16v14H4z M4 10h16 M9 10v9 M15 10v9',arrow:'M4 12h15 M13 6l6 6-6 6',building:'M4 21V8l8-5 8 5v13 M9 21v-5h6v5 M8 10h1 M15 10h1 M8 13h1 M15 13h1',truck:'M3 6h12v11H3z M15 10h4l3 4v3h-7 M7 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M18 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4',retail:'M3 4h3l3 12h10l3-9H7 M10 21h.1 M18 21h.1',health:'M12 21S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12 M8 11h8 M12 7v8',finance:'M3 9h18 M5 9v9 M10 9v9 M14 9v9 M19 9v9 M3 20h18 M3 7l9-4 9 4',tech:'M3 4h18v13H3z M8 21h8 M12 17v4 M8 8l-2 3 2 3 M16 8l2 3-2 3',energy:'M13 2L4 14h7l-1 8 10-13h-8z',users:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-2a7 7 0 0 1 14 0v2 M16 4a4 4 0 0 1 0 8 M18 14a5 5 0 0 1 4 5v2',layers:'M12 3l9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5'};
 return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[kind]||paths.record}/></svg>;
}
export function OverviewVisual({route}) {
 const p=profiles[route]; if(!p)return null;
 const label=overviewArtLabels[route];
 return <figure className={u.overviewArt} data-cp-overview-art={route} aria-label={`${label}. ${p.source} through ${p.action} to ${p.output}.`}>
  <OverviewArtwork route={route} className={u.overviewArtwork}/>
  <figcaption className={u.overviewArtCaption}><span>{p.source}</span><Mark kind="arrow" size={17}/><span>{p.output}</span></figcaption>
 </figure>;
}

const routes=[
 ['real-estate','building',/real estate|property|appraisal|mortgage|valuation|estate agenc|proptech|\bmls\b|brokerage|foreclosure/i],
 ['logistics-and-transportation','truck',/logistic|transportation|freight|shipping|carrier|courier|cargo|trucking|supply chain|\b3pl\b|\b4pl\b|warehous/i],
 ['ecommerce','retail',/e.?commerce|retail|marketplace|online seller|online selling|direct.to.consumer|omnichannel/i],
 ['finance-and-accounting','finance',/financ|accounting|banking|\bbanks?\b|fintech|lending|bookkeeping|payroll/i],
 ['healthcare','health',/healthcare|health care|medical|hospital|physician|pharmaceut|life sciences|clinical|diagnostic/i],
 ['staffing-and-recruitment','users',/recruitment|staffing|\bhr\b|talent acquisition|executive search|\brpo\b|candidate|job portal/i],
 ['energy-and-utilities','energy',/energy|utilit|electricity|renewable|water and wastewater/i],
 ['ites','tech',/\bites\b|\bit services\b|technology|\bsaas\b|software|digital platform|bpo provider/i]
];
function industryMatch(title,route,href){
 const original=typeof href==='string'?href.replace(/^https?:\/\/(?:www\.)?computyne\.com/i,'').replace(/\/$/,''):'';
 const exact=routes.find(x=>`/${x[0]}`===original);
 if(exact&&exact[0]!==route)return {href:original,kind:exact[1]};
 // Recruitment segment names take priority over the sector that recruits them.
 const hr=routes.find(x=>x[0]==='staffing-and-recruitment');
 const m=hr[2].test(title)?hr:routes.find(x=>x[2].test(title));
 return {href:m&&m[0]!==route?`/${m[0]}`:null,kind:m?m[1]:'layers'};
}
export function IndustryCards({items=[],route}){
 if(!Array.isArray(items))return null;
 return <div className={u.industryGrid} data-cp-industry-grid>{items.map((item,i)=>{
 const title=Array.isArray(item)?item[0]:item.title||item.name||item.heading;
 const text=Array.isArray(item)?item[1]:item.text||item.description||item.detail||item.copy;
 const {href,kind}=industryMatch(title||'',route,item.url||item.href);
 const body=<><span className={u.industryIcon}><Mark kind={kind}/></span><h3>{title}</h3>{text&&<p>{text}</p>}{href&&<span className={u.cardLink}>Explore industry <Mark kind="arrow" size={17}/></span>}</>;
 return href?<Link key={`${title}-${i}`} href={href} prefetch={false} className={u.industryCard}>{body}</Link>:<article key={`${title}-${i}`} className={u.industryCard}>{body}</article>;
 })}</div>;
}
export function EvidenceCards({items=[]}){
 return <div className={u.evidenceGrid} data-cp-case-grid>{items.slice(0,2).map((item,i)=>{
 const href=item.url||item.href;
 const metrics=item.metrics||[];
 const body=<><div className={u.caseTop}><span className={u.industryIcon}><Mark kind="data"/></span><span>{item.category||'Project evidence'}</span></div><h3>{item.title}</h3><p>{item.text}</p>{metrics.length>0&&<dl className={u.caseResults}>{metrics.map((m,j)=><div key={j}><dt>{Array.isArray(m)?m[0]:m.value}</dt><dd>{Array.isArray(m)?m[1]:m.label}</dd></div>)}</dl>}{item.result&&<p>{item.result}</p>}{(item.caption||item.note)&&<p className={u.caseNote}>{item.caption||item.note}</p>}{href&&<span className={u.cardLink}>{item.label||'Read case study'} <Mark kind="arrow" size={17}/></span>}</>;
 return href?<Link href={href} prefetch={false} className={u.evidenceCard} key={href+i}>{body}</Link>:<article className={u.evidenceCard} key={i}>{body}</article>;
 })}</div>;
}
