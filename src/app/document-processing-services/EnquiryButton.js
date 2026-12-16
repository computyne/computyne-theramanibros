'use client';
import {enquiryContext, findQuoteTarget, rememberSection, scrollToQuote} from '@/components/shared/ServiceQuoteForm/QuoteButton';
import s from './documentProcessing.module.css';
import Icon from './DocumentIcon';
export default function EnquiryButton({children,intent='quote',secondary=false}){
 const className=`${s.cta} ${secondary?s.secondary:s.primary}`;
 function go(event){
  try{(window.dataLayer=window.dataLayer||[]).push({event:'document_processing_cta_click',service:'Document Processing Services',enquiry_type:intent,page_path:location.pathname});}catch{}
  const context=enquiryContext(event.currentTarget,intent);
  if(!scrollToQuote(findQuoteTarget('service-enquiry'),context)){
   rememberSection('/contact-us','quote-request',context);
   window.location.assign('/contact-us');
  }
 }
 return <><button data-cp-button={typeof secondary!=="undefined"&&secondary?"secondary":"primary"} type="button" className={className} data-doc-enquiry data-intent={intent} onClick={go}><span>{children}</span><Icon name="arrow" size={18}/></button><noscript><style>{'[data-doc-enquiry]{display:none!important}'}</style><a data-cp-button={typeof secondary!=="undefined"&&secondary?"secondary":"primary"} className={className} href="/contact-us">{children}<Icon name="arrow" size={18}/></a></noscript></>;
}
