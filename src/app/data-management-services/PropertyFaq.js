'use client';
import {useState} from 'react';
import Image from 'next/image';
import HomeQuoteButton from './HomeQuoteButton';
import Icon from './HireIcon';
import h from './homepage.module.css';
const groups=[['General','catalog',[0,1,2,3]],['Platforms','listing',[2,4]],['Data & Quality','inventory',[3,5,8,9]],['Security','accuracy',[6]],['Projects','management',[7,10,11]]];
export default function PropertyFaq({items}){
 const [active,setActive]=useState(0);
 return <div className={h.propertyFaq}><div className={h.propertyFaqHeading}><span data-cp-label className={h.eyebrow}>FAQ · DATA MANAGEMENT</span><h2>Frequently Asked Questions</h2><p>Find quick answers about data quality, platforms, security and delivery.</p></div><div className={h.propertyFaqLayout}><div><div className={h.propertyFaqTabs} role="group" aria-label="FAQ categories">{groups.map(([label,icon],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}><Icon name={icon}/>{label}</button>)}</div><div data-cp-grid className={h.faqCards}>{items.map(([q,a],i)=><details key={q} hidden={!groups[active][2].includes(i)} open={i===0||undefined}><summary><span>{q}</span><span className={h.faqToggle} aria-hidden="true"/></summary><p>{a}</p></details>)}</div></div><aside className={h.propertyFaqAside}><Image src="/service-images/data-management-faq.webp" alt="" unoptimized width={575} height={438} sizes="(max-width: 850px) 80vw, 30vw" loading="lazy"/><div className={h.propertyFaqContact}><span className={h.propertyFaqSupport}><Icon name="support"/></span><div><h3>Still have questions?</h3><p>Our team can help you find the right data management solution.</p></div><HomeQuoteButton targetId="data-management-quote" className={h.button}>Talk to a Data Specialist ↗</HomeQuoteButton></div></aside></div></div>
}
