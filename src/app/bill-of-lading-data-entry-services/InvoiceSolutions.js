'use client';
import {useRef,useState} from 'react';
import Link from 'next/link';
import Icon from './HireIcon';
import s from './service.module.css';
const stages = [
 ['Source BOL', 'Field checks', 'Shipment record'],
 ['Scan or PDF', 'OCR and review', 'Structured fields'],
 ['Source records', 'Compare references', 'Exception log'],
 ['Shipment IDs', 'Map status updates', 'Tracking records'],
 ['Freight bill', 'Match references', 'Billing data'],
];
const icons=['capture','validate','entry','management','visibility','technology','analytics'];
export default function InvoiceSolutions({items}) {
 const [active,setActive]=useState(0);const tabs=useRef([]);
 function move(event,index){let next=index;if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%items.length;else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index+items.length-1)%items.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=items.length-1;else return;event.preventDefault();setActive(next);tabs.current[next]?.focus();}
 return <div className={s.solutionsWorkspace}>
  <div className={s.solutionsRail} role="tablist" aria-label="Bill of lading services" aria-orientation="vertical">{items.map(([title],i)=><button key={title} type="button" role="tab" id={`bol-solution-tab-${i}`} aria-selected={active===i} aria-controls={`bol-solution-panel-${i}`} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={e=>move(e,i)}><Icon name={icons[i]}/><span>{title}</span><span className={s.tabIndicator} aria-hidden="true"/></button>)}</div>
  <div className={s.solutionPanels}>{items.map(([title,body,bullets,href],i)=><section data-cp-compact-panel key={title} role="tabpanel" id={`bol-solution-panel-${i}`} aria-labelledby={`bol-solution-tab-${i}`} hidden={active!==i} tabIndex={0} className={s.solutionPanel}>
   <div className={s.solutionTitle}><span className={s.panelIcon}><Icon name={icons[i]}/></span><div><span className={s.microLabel}>SHIPMENT WORKFLOW</span><h3>{title}</h3></div></div>
   <p className={s.solutionDescription}>{body}</p>
   <ul className={s.solutionBullets}>{bullets.map(text=><li key={text}><span aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>{text}</li>)}</ul>
   <div className={s.solutionFlow} aria-label="Service workflow">{stages[i].map((label,j)=><div key={label}><span className={s.flowSymbol}><Icon name={j===0?'documents':j===1?icons[i]:'deliver'}/></span><span>{label}</span></div>)}</div>
   {href&&<Link className={s.solutionLink} href={href}>Explore {title}</Link>}
  </section>)}</div>
 </div>;
}
