'use client';

import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';
import s from './service.module.css';

const groups = [
  ['Service scope', [0,1,2,3,6]],
  ['Rules & systems', [4,5,7,9,11]],
  ['Quality & privacy', [8,10,12,16]],
  ['Pricing & pilot', [13,14,15,17]],
];

export default function Faq({items}) {
  const [selected, setSelected] = useState(0);
  return <section id="standard-faq" className={s.faqSection} aria-labelledby="standard-faq-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.faqLayout}>
      <aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>Your questions, answered</span>
        <h2 id="standard-faq-heading">Data Standardization FAQs</h2>
        <p>Explore the rules, exceptions and delivery decisions that shape a project.</p>
        <figure className={s.faqArt}><Image src="/service-images/data-standardization-faq.webp" width={800} height={500} unoptimized loading="lazy" alt="Aqua glass FAQ cards with a question mark, field grid and validation check"/></figure>
        <div className={s.faqContact}><Icon name="support"/><div><h3>Have a field-specific question?</h3>
          <p>Describe the source value and the format your target system expects.</p>
          <Link href="/contact-us">Talk to a standardization specialist</Link></div></div>
      </aside>
      <div className={s.faqContent}>
        <div className={s.faqTabs} role="group" aria-label="FAQ topics">{groups.map(([name],i)=>
          <button key={name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{name}</button>)}</div>
        <div className={s.faqList}>{items.map(([q,a],i)=>
          <details key={q} hidden={!groups[selected][1].includes(i)} open={i===0||undefined}>
            <summary><h3>{q}</h3><span aria-hidden="true" className={s.faqToggle}/></summary><p>{a}</p>
          </details>)}</div>
      </div>
    </div>
  </div></section>;
}
