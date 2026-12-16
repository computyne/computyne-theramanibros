'use client';
import {useState} from 'react';
import EntryGraphic from './EntryGraphic';
import Link from 'next/link';
import Icon from './Icon';
import s from './service.module.css';
const groups=[['About the service',[0,1,2,13,15]],['Methods & systems',[3,4,7,8]],['Quality & privacy',[5,6,12,14]],['Planning & pricing',[9,10,11,16,17]]];
export default function Faq({items,heading='Data Entry FAQs'}){
 const [active,setActive]=useState(0);
 return <section id="entry-faq" className={s.faqSection} aria-labelledby="entry-faq-heading"><div data-cp-wrap className={s.wrap}>
  <div className={s.faqLayout}><aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>YOUR QUESTIONS, ANSWERED</span><h2 id="entry-faq-heading">{heading}</h2><p>Find quick answers about source formats, field checks, delivery and pricing.</p><figure className={s.faqArt}><EntryGraphic variant="faq"/></figure><div className={s.faqContact}><Icon name="support"/><div><h3>Still have questions?</h3><p>Our team can help you find the right data entry workflow.</p><Link href="/contact-us">Talk to a Data Entry Specialist</Link></div></div></aside>
   <div className={s.faqContent}><div className={s.faqTabs} role="group" aria-label="FAQ categories">{groups.map(([label],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div>
    <div className={s.faqList}>{items.map(([question,answer],i)=><details key={question} hidden={!groups[active][1].includes(i)} open={i===0||undefined}><summary><h3>{question}</h3><span className={s.faqToggle} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
   </div>
  </div>
 </div></section>;
}
