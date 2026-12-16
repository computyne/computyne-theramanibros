'use client';
import {useEffect} from 'react';
export default function AboutPageEnhancements(){
 useEffect(()=>{
 const main=document.querySelector('[data-about-page]'); if(!main)return;
 const handler=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return; const a=e.target.closest?.('a'); if(!a||!main.contains(a)||a.closest('header,footer,nav')||a.target&&a.target!=='_self')return; if(!a.hasAttribute('data-about-quote')&&a.dataset.scrollTarget!=='quote-request')return; e.preventDefault(); const t=Array.from(main.querySelectorAll('[data-quote-target],#quote-request,#home-quote,.cs-quoteFormSection')).find(x=>x.getClientRects().length&&(x.matches('form')||x.querySelector('form'))); if(!t){location.assign('/contact-us');return;} const h=document.querySelector('header')?.getBoundingClientRect(); const offset=h&&h.top<=1&&h.bottom>0?h.bottom+24:100; t.setAttribute('tabindex','-1');t.focus({preventScroll:true});window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-offset),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
 main.addEventListener('click',handler,true);return()=>main.removeEventListener('click',handler,true);
 },[]);return null;
}
