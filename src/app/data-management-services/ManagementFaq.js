'use client';

import { useRef, useState } from 'react';
import s from './dataManagement.module.css';

const groups = [
  { label: 'Service & scope', indices: [0, 1, 2, 3] },
  { label: 'Data quality & systems', indices: [4, 5, 6, 7] },
  { label: 'Scale, results & pricing', indices: [8, 9, 10, 11] },
  { label: 'Delivery & security', indices: [12, 13, 14, 15] },
];

export default function ManagementFaq({items}) {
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
  return <div className={s.faqTabs} data-dm-faq>
    <noscript><style>{'[data-dm-faq-tabs]{display:none!important}[data-dm-faq-panel][hidden]{display:block!important}[data-dm-faq-panel]{margin-bottom:20px}'}</style></noscript>
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-dm-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`dm-faq-tab-${i}`} aria-controls={`dm-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`dm-faq-panel-${i}`} role="tabpanel" aria-labelledby={`dm-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-dm-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / 4 questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`dm-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
  </div>;
}
