'use client';

import { useRef, useState } from 'react';
import s from './enrichment.module.css';

const groups = [
 {label:'Service & value',indices:[0,1,3]},
 {label:'Data & applications',indices:[2,8,11]},
 {label:'Privacy & systems',indices:[4,5,6]},
 {label:'Pricing & onboarding',indices:[7,9,10]},
];

export default function EnrichmentFaq({items}) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  function move(event, index) {
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = groups.length - 1;
    else if (event.key === 'ArrowRight') next = (index + 1) % groups.length;
    else if (event.key === 'ArrowLeft') next = (index + groups.length - 1) % groups.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({preventScroll:true});
  }
  return <div className={s.faqTabs} data-enrichment-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-enrichment-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`enrichment-faq-tab-${i}`} aria-controls={`enrichment-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`enrichment-faq-panel-${i}`} role="tabpanel" aria-labelledby={`enrichment-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-enrichment-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`enrichment-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
  </div>;
}
