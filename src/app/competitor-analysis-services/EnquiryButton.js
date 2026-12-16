'use client';
import {useEffect,useState} from 'react';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import s from './competitor.module.css';
import Icon from './CompetitorIcon';
export default function EnquiryButton({children,intent='quote',secondary=false}){
 const className=`${s.cta} ${secondary?s.secondary:s.primary}`;
 function go(){
  try{(window.dataLayer=window.dataLayer||[]).push({event:'competitor_analysis_cta_click',service:'Competitor Analysis Services',enquiry_type:intent,page_path:location.pathname});}catch{}
  const target=document.getElementById('service-enquiry');
  if(!target||!target.getClientRects().length){window.location.assign('/contact-us');return;}
  target.dispatchEvent(new CustomEvent('computyne:quote-intent',{detail:{intent}}));
  if(location.hash||location.href.endsWith('#'))history.replaceState(history.state,'',location.pathname+location.search);
  const headerBottom=[...document.querySelectorAll('header,[data-computyne-header]')].reduce((max,h)=>{const r=h.getBoundingClientRect();return ['fixed','sticky'].includes(getComputedStyle(h).position)&&r.top<=1&&r.bottom>0&&h.getClientRects().length?Math.max(max,r.bottom):max},0);
  const field=target.querySelector('input[name="name"]')||target.querySelector('input[autocomplete="name"]')||target.querySelector('h2')||target;
  if(!field.matches('input,textarea,select,button,a'))field.setAttribute('tabindex','-1');
  field.focus({preventScroll:true});
  window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-Math.max(100,headerBottom+20,parseFloat(getComputedStyle(target).scrollMarginTop)||0)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 return <><button data-cp-button={typeof secondary!=="undefined"&&secondary?"secondary":"primary"} type="button" className={className} data-competitor-enquiry data-intent={intent} onClick={go}><span>{children}</span><Icon name="arrow" size={18}/></button><noscript><a data-cp-button={typeof secondary!=="undefined"&&secondary?"secondary":"primary"} className={className} href="/contact-us">{children}<Icon name="arrow" size={18}/></a></noscript></>;
}

// Backward-compatible submit labels for the installed shared enquiry component.
export function CompetitorQuote({config}){
 const [intent,setIntent]=useState(config.defaultIntent || 'quote');
 useEffect(()=>{
  const target=document.getElementById('service-enquiry');
  if(!target)return;
  const valid=value=>config.intents.some(item=>item.value===value);
  const choose=event=>{if(valid(event.detail?.intent))setIntent(event.detail.intent);};
  const change=event=>{if(event.target.matches('input[type="radio"]')&&valid(event.target.value))setIntent(event.target.value);};
  target.addEventListener('computyne:quote-intent',choose);
  target.addEventListener('change',change);
  return()=>{target.removeEventListener('computyne:quote-intent',choose);target.removeEventListener('change',change);};
 },[config]);
 return <ServiceQuoteForm id="service-enquiry" config={{...config,submitLabel:config.intentSubmitLabels?.[intent] || 'Request my quote'}}/>;
}
