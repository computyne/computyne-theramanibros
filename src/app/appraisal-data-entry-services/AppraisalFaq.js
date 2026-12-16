'use client';

import { useRef, useState } from 'react';
import s from './appraisalDataEntry.module.css';

const groups = [
  { label: 'Service & scope', indices: [0, 1, 2] },
  { label: 'Quality & responsibility', indices: [3, 5, 8] },
  { label: 'Delivery & systems', indices: [4, 6, 7] },
  { label: 'Benefits & pricing', indices: [9, 10, 11] },
];

export default function AppraisalFaq({items}) {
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
  return <div className={s.faqTabs} data-appraisal-faq>
    <noscript><style>{'[data-appraisal-faq-tabs]{display:none!important}[data-appraisal-faq-panel][hidden]{display:block!important}[data-appraisal-faq-panel]{margin-bottom:20px}'}</style></noscript>
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-appraisal-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`appraisal-faq-tab-${i}`} aria-controls={`appraisal-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`appraisal-faq-panel-${i}`} role="tabpanel" aria-labelledby={`appraisal-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-appraisal-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`appraisal-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
  </div>;
}
