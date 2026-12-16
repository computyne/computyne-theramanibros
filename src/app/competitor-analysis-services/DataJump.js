'use client';
import s from './competitor.module.css';
const entries=[['Solutions','ca-solutions'],['Monitoring','ca-coverage'],['Matching','ca-matching'],['Delivery','ca-delivery'],['Quality','ca-quality'],['Case study','ca-outcomes'],['Engagement','ca-pricing'],['FAQs','ca-faq']];
export default function DataJump(){function go(id){const target=document.getElementById(id);if(!target)return;target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target.focus({preventScroll:true});}return <nav className={s.jumpMenu} aria-label="On this page"><div data-cp-wrap className={s.wrap}><span>Explore this page</span>{entries.map(([label,id])=><button key={id} onClick={()=>go(id)} type="button">{label}</button>)}</div></nav>}
