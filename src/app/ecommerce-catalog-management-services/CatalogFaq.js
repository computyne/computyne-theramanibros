'use client';
import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from './CatalogIcon';
import CatalogText from './CatalogText';
import s from './catalog.module.css';
const groups = [
  ['Services & scope', [0, 1, 2, 9, 15]],
  ['Platforms & data', [3, 4, 10, 11, 12]],
  ['Quality & discovery', [6, 8, 13, 14]],
  ['Pricing & delivery', [5, 7, 16, 17]],
];
export default function CatalogFaq({faq, references}) {
  const [active, setActive] = useState(0);
  return <section className={s.faqSection} aria-labelledby="catalog-faq-heading"><div data-cp-wrap className={s.wrap}><div className={s.faqLayout}><aside className={s.faqIntro}><span data-cp-label className={s.eyebrow}>{faq.eyebrow}</span><h2 id="catalog-faq-heading">{faq.title}</h2><p>Explore product data, platform requirements and ongoing catalog support.</p><figure className={s.faqArt}><Image src="/service-images/ecommerce-catalog-faq-v3.webp" alt="Light teal optical glass catalog cards, product variants and a question bubble" width={800} height={500} sizes="(max-width: 1000px) 90vw, 34vw" loading="lazy"/></figure><div className={s.faqContact}><Icon name="support"/><div><h3>Plan your catalog workflow</h3><p>Share your product range, channels and required support.</p><Link href="/contact-us?service=ecommerce-catalog-management&enquiry=quote">Discuss your requirements</Link></div></div></aside><div className={s.faqContent}><div className={s.faqTabs} role="group" aria-label="FAQ categories">{groups.map(([label], i) => <button type="button" key={label} aria-pressed={active === i} onClick={() => setActive(i)}>{label}</button>)}</div><div className={s.faqList}>{faq.items.map(({question, answer}, i) => <details key={question} hidden={!groups[active][1].includes(i)} open={i === 0 || undefined}><summary><h3>{question}</h3><span className={s.faqToggle} aria-hidden="true"/></summary><p><CatalogText text={answer} references={references}/></p></details>)}</div></div></div></div></section>;
}
