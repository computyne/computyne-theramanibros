'use client';

import { useRef, useState } from 'react';
import s from './digitisation.module.css';

const groups = [
 {label:'Service & scope',indices:[0,1,7]},
 {label:'Quality & formats',indices:[2,4,10]},
 {label:'Security & records',indices:[3,5,11]},
 {label:'Delivery & pricing',indices:[6,8,9]},
];

export default function DigitisationFaq({items}) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  function move(event, index) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = groups.length - 1;
    else if (event.key === 'ArrowRight') next = (index + 1) % groups.length;
    else if (event.key === 'ArrowLeft') next = (index + groups.length - 1) % groups.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({preventScroll:true});
    tabs.current[next]?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"auto"});
  }
  return <div className={s.faqTabs} data-digitisation-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-digitisation-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`digitisation-faq-tab-${i}`} aria-controls={`digitisation-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`digitisation-faq-panel-${i}`} role="tabpanel" aria-labelledby={`digitisation-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-digitisation-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details className={s.faqItem} key={items[index].question} name={`digitisation-faq-group-${i}`} open={j===0?true:undefined}><summary><span>{items[index].question}</span><i className={s.faqPlus} aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
  </div>;
}
