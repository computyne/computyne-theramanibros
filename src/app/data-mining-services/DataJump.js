'use client';
import s from './mining.module.css';
const entries=[['Solutions','mn-solutions'],['Sources & methods','mn-coverage'],['Workflow','mn-process'],['Quality','mn-quality'],['Client results','mn-outcomes'],['Engagement','mn-pricing'],['FAQs','mn-faq']];
export default function DataJump(){function go(id){const target=document.getElementById(id);if(!target)return;target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target.focus({preventScroll:true});}return <nav className={s.jumpMenu} aria-label="On this page"><div data-cp-wrap className={s.wrap}><span>Explore this page</span>{entries.map(([label,id])=><button key={id} onClick={()=>go(id)} type="button">{label}</button>)}</div></nav>}
