'use client';
import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from './HireIcon';
import s from './invoice.module.css';
const groups=[['General',[0,1,2,3,4]],['Systems & automation',[5,6,10]],['Quality & controls',[7,8,9,11,12]],['Engagement & reporting',[13,14,15,16,17]]];
export default function InvoiceFaq({items,heading='Invoice Processing FAQs'}){
 const [active,setActive]=useState(0);
 return <section className={s.faqSection} aria-labelledby="invoice-faq-heading"><div data-cp-wrap className={s.wrap}>
  <div className={s.faqLayout}><aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>YOUR QUESTIONS, ANSWERED</span><h2 id="invoice-faq-heading">{heading}</h2><p>Find quick answers about invoice matching, accuracy, security and delivery.</p><figure className={s.faqArt}><Image src="/service-images/invoice-processing-faq.webp" alt="Light teal glass invoice documents and review controls" width={800} height={500} sizes="(max-width: 900px) 90vw, 32vw" loading="lazy"/></figure><div className={s.faqContact}><Icon name="support"/><div><h3>Still have questions?</h3><p>Our team can help you find the right invoice processing solution.</p><Link href="/contact-us">Talk to an Invoice Specialist</Link></div></div></aside>
   <div className={s.faqContent}><div className={s.faqTabs} role="group" aria-label="FAQ categories">{groups.map(([label],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div>
    <div className={s.faqList}>{items.map(([question,answer],i)=><details key={question} hidden={!groups[active][1].includes(i)} open={i===0||undefined}><summary><h3>{question}</h3><span className={s.faqToggle} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
   </div>
  </div>
 </div></section>;
}
