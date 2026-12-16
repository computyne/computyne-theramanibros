'use client';
import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from './DataIcon';
import s from './solutions.module.css';
const groups=[['General',[0,1,2,10,16]],['Systems & delivery',[3,4,5,8,9]],['Quality & privacy',[6,7,11]],['Engagement',[12,13,14,15,17]]];
export default function DataFaq({faq}){const [active,setActive]=useState(0);return <section data-cp-section data-ds-tone="light" id="ds-faq" tabIndex={-1} className={s.faqSection} aria-labelledby="ds-faq-heading"><div data-cp-wrap className={s.wrap}><div className={s.faqLayout}><aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>FAQ · DATA SOLUTIONS</span><h2 id="ds-faq-heading">{faq.title}</h2><p>Find quick answers about data entry, systems, quality controls and engagement.</p></aside><div className={s.faqContent}><div className={s.faqTabs} role="group" aria-label="FAQ categories">{groups.map(([label],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div><div className={s.faqList}>{faq.items.map(({question,answer},i)=><details key={question} hidden={!groups[active][1].includes(i)} open={i===0||undefined}><summary><h3>{question}</h3><span className={s.faqToggle} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></div></div></section>}
