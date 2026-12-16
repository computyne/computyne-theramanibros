'use client';
import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from './HireIcon';
import s from './service.module.css';
const groups=[['About the service',[0,1,2,7,9]],['Documents & systems',[3,10,11,12,14]],['Quality & controls',[4,6,8,13]],['Volume & pricing',[5,15,16,17]]];
export default function InvoiceFaq({items,heading='Bill of Lading FAQs'}){
 const [active,setActive]=useState(0);
 return <section className={s.faqSection} aria-labelledby="bol-faq-heading"><div data-cp-wrap className={s.wrap}>
  <div className={s.faqLayout}><aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>YOUR QUESTIONS, ANSWERED</span><h2 id="bol-faq-heading">{heading}</h2><p>Find quick answers about freight documents, field checks, system handoffs and pricing.</p><figure className={s.faqArt}><Image src="/service-images/bill-of-lading-overview.webp" alt="Freight documents and a container seal" width={960} height={600} sizes="(max-width: 900px) 90vw, 32vw" loading="lazy"/></figure><div className={s.faqContact}><Icon name="support"/><div><h3>Still have questions?</h3><p>Our team can help you find the right freight documentation workflow.</p><Link href="/contact-us">Talk to a Freight Data Specialist</Link></div></div></aside>
   <div className={s.faqContent}><div className={s.faqTabs} role="group" aria-label="FAQ categories">{groups.map(([label],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div>
    <div className={s.faqList}>{items.map(([question,answer],i)=><details key={question} hidden={!groups[active][1].includes(i)} open={i===0||undefined}><summary><h3>{question}</h3><span className={s.faqToggle} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
   </div>
  </div>
 </div></section>;
}
