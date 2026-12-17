'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {requiresQuotePhone, validBusinessName, validQuotePhone, validQuoteEmail} from '@/libs/quoteRules';
import {QUOTE_INTENT_EVENT, scrollToQuote, takePendingSection} from './QuoteButton';
import s from './serviceQuoteForm.module.css';

const requests = {
  quote: {title:'Get a custom quote', submit:'Request my quote'},
  consult: {title:'Discuss your requirements', submit:'Request a consultation'},
  pilot: {title:'Request a pilot', submit:'Request my pilot'},
  sample: {title:'Request a sample', submit:'Request my sample'},
  trial: {title:'Request a free trial', submit:'Request my free trial'},
  contact: {title:'Send an enquiry', submit:'Send my enquiry'},
};

const defaultConfig = {
  service: 'Outsourcing Services',
  nextSteps: [
    {title:'Share your requirements', description:'Tell us about your volumes, scope and goals.'},
    {title:'Align on delivery', description:'Discuss the right workflow and delivery expectations.'},
    {title:'Agree the next step', description:'Receive a tailored quote or consultation.'},
  ],
};
const blank = {name:'',email:'',phone:'',businessName:'',message:'',website:''};
const trim = value => String(value ?? '').trim();

function requestTitle(config, intent) {
  const option = config.intents?.find(item => item.value === intent);
  if (config.intentHeadings?.[intent]) return config.intentHeadings[intent];
  if (intent === 'pilot' && option?.label && option.label !== 'Pilot') return option.label;
  return requests[intent].title;
}

export function makeQuotePayload(config, intent, values, context = {}) {
  const sourcePage = typeof window === 'undefined' ? config.sourcePage : window.location.pathname;
  return {
    name:trim(values.name), email:trim(values.email), phone:trim(values.phone), businessName:trim(values.businessName),
    intent, service:config.service,
    requirement:requestTitle(config, intent),
    projectDescription:trim(values.message),
    caseStudy:config.caseStudy, article:config.article, selection:context.selection, button:context.button,
    sourcePage, originPage:context.originPage || sourcePage, website:trim(values.website),
  };
}

export function validateQuote(values, phoneRequired = true) {
  const errors = {};
  if (trim(values.name).length < 2) errors.name = 'Please enter your full name.';
  if (!validQuoteEmail(trim(values.email))) errors.email = 'Please enter a valid email address.';
  const phone = trim(values.phone);
  if (!validQuotePhone(phone, phoneRequired)) errors.phone = 'Please enter a valid phone number, including the country code if applicable.';
  if (!validBusinessName(values.businessName)) errors.businessName = 'Please enter your business name.';
  if (trim(values.message).length < 10) errors.message = 'Please describe your requirements in at least 10 characters.';
  return errors;
}

export default function ServiceQuoteForm({config: serviceConfig = {}, id='get-a-quote', endpoint='/api/quote-request', children, introHeadingId, panelId} = {}) {
  const config = {...defaultConfig, ...serviceConfig};
  const uid = useId();
  const initialIntent = config.defaultIntent || config.intents?.[0]?.value;
  const fallbackIntent = Object.hasOwn(requests, initialIntent) ? initialIntent : 'quote';
  const [context,setContext] = useState({});
  const intent = context.intent || fallbackIntent;
  const selected = config.intents?.find(item => item.value === intent);
  const phoneRequired = requiresQuotePhone(config.sourcePage, intent);
  const FormHeading = introHeadingId ? 'h2' : 'h3';
  const title = requestTitle(config, intent);
  const submitLabel = config.intentSubmitLabels?.[intent] || requests[intent].submit;
  const sectionRef = useRef(null);
  const [values,setValues] = useState({...blank});
  const [errors,setErrors] = useState({});
  const [status,setStatus] = useState('idle');
  const [feedback,setFeedback] = useState('');
  const busy = useRef(false);
  const formRef = useRef(null);
  const feedbackRef = useRef(null);

  function update(name,value) {
    setValues(prev=>({...prev,[name]:value}));
    setErrors(prev=>prev[name] ? {...prev,[name]:undefined} : prev);
    setFeedback('');
    if(status==='error') setStatus('idle');
  }
  // The section also receives events from pages that target the inner panel.
  useEffect(()=>{
    const section = sectionRef.current;
    function selectIntent({detail}) {
      if (busy.current || !Object.hasOwn(requests, detail?.intent)) return;
      setContext(previous => ({
        ...detail,
        originPage: previous.originPage && detail.originPage === window.location.pathname
          ? previous.originPage : detail.originPage,
      }));
      setErrors({});
      setFeedback('');
      setStatus('idle');
    }
    section.addEventListener(QUOTE_INTENT_EVENT, selectIntent, true);
    const pending = takePendingSection(true);
    if (pending) {
      selectIntent({detail: pending.context});
      // A regular Contact Us link keeps the page intro in view.
      if (pending.target) scrollToQuote(section);
    }
    return () => section.removeEventListener(QUOTE_INTENT_EVENT, selectIntent, true);
  },[]);

  async function submit(event) {
    event.preventDefault();
    if(busy.current) return;
    const found=validateQuote(values, phoneRequired);
    if(Object.keys(found).length) {
      setErrors(found);
      requestAnimationFrame(()=>formRef.current?.elements.namedItem(Object.keys(found)[0])?.focus());
      return;
    }
    busy.current=true;setStatus('sending');setFeedback('');
    try {
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(makeQuotePayload(config,intent,values,context))});
      const data=await response.json().catch(()=>({}));
      if(!response.ok || data.ok!==true) throw new Error(data.error || 'We could not send your request. Please try again.');
      setStatus('success');setValues({...blank});setErrors({});
      setFeedback('Thank you. Your enquiry has been sent to the Computyne team.');
      if (config.trackLead !== false && !trim(values.website)) {
        // A failed analytics tag must never turn an accepted enquiry into an error.
        try {
          window.dataLayer ??= [];
          window.dataLayer.push({
            event:'generate_lead', service:config.service, enquiry_intent:intent,
            form_path:window.location.pathname, origin_path:context.originPage || window.location.pathname,
          });
        } catch {
          // Tracking may be unavailable when the visitor blocks analytics.
        }
      }
    } catch(error) {
      setStatus('error');setFeedback(error instanceof TypeError ? 'Please check your connection and try again.' : error.message || 'We could not send your request. Please try again.');
    } finally {
      busy.current=false;requestAnimationFrame(()=>feedbackRef.current?.focus());
    }
  }
  function field(name) {
    return {id:`${uid}-${name}`,name,value:values[name],'aria-invalid':errors[name] ? true : undefined,'aria-describedby':errors[name] ? `${uid}-${name}-error` : undefined,onChange:event=>update(name,event.target.value)};
  }
  function errorFor(name) {return errors[name] ? <span className={s.fieldError} id={`${uid}-${name}-error`}>{errors[name]}</span> : null;}
  function reset() {setValues({...blank});setContext({});setErrors({});setFeedback('');setStatus('idle');requestAnimationFrame(()=>formRef.current?.elements.namedItem('name')?.focus());}

  return <section ref={sectionRef} className={s.band} id={config.focusFormPanel ? undefined : id} data-quote-target tabIndex={-1} aria-labelledby={introHeadingId || `${uid}-title`}>
    <div className={s.section}>
    {children ?? <div className={s.introPanel}>
      <span className={s.eyebrow}><i/>PROJECT ENQUIRY</span>
      <h2 id={`${uid}-title`}>{config.title || `Discuss your ${config.service} requirements.`}</h2>
      <p className={s.intro}>{config.intro || 'Tell us your requirements and we will discuss the right scope and delivery model.'}</p>
      <div className={s.serviceBadge}><span className={s.serviceIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6m-6 4 1.5 1.5L15 14"/></svg></span><div><small>YOUR SELECTED SERVICE</small><strong>{config.service}</strong></div></div>
      {config.nextSteps?.length>0 && <div className={s.journey}><span className={s.journeyLabel}>WHAT HAPPENS NEXT</span>{config.nextSteps.map(({title,description},i)=><div key={title} className={s.journeyItem}><span className={s.number}>{String(i+1).padStart(2,'0')}</span><div><strong>{title}</strong><small>{description}</small></div></div>)}</div>}
      {config.contactPhone && <a href={config.contactTel || `tel:${config.contactPhone.replace(/[^\d+]/g,'')}`} className={s.telephone}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span><small>Prefer to talk?</small><strong>{config.contactPhone}</strong></span><b aria-hidden="true">↗</b></a>}
      {config.privacy && <p className={s.notice} id={`${uid}-privacy`}>{config.privacy}</p>}
    </div>}
    <div className={s.formPanel} data-quote-panel id={config.focusFormPanel ? id : panelId}>
      {status==='success' ? <div className={s.successPanel}>
        <span className={s.successIcon} aria-hidden="true">✓</span><FormHeading>Request received</FormHeading><p ref={feedbackRef} tabIndex={-1} role="status">{feedback}</p><button className={s.primary} type="button" onClick={reset}>Send another enquiry <span aria-hidden="true">→</span></button>
      </div> : <>
      <div className={s.formHeader}>
        <div aria-live="polite">
          <span className={s.formEyebrow}>{context.selection || config.service}</span>
          <FormHeading id={uid+'-request'}>{title}</FormHeading>
        </div>
      </div>
      <form ref={formRef} method="post" aria-labelledby={uid+'-request'} onSubmit={submit} noValidate aria-busy={status==='sending'} aria-describedby={config.privacy?`${uid}-privacy`:undefined}>
        <fieldset disabled={status==='sending'} className={s.stage}>
          <p className={s.requiredNote}>Fields marked * are required.</p>
          <div className={s.fields}>
            <label><span>Full Name *</span><input {...field('name')} autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name"/>{errorFor('name')}</label>
            <label><span>Work Email *</span><input {...field('email')} type="email" autoComplete="email" required maxLength={254} placeholder="name@company.com"/>{errorFor('email')}</label>
            <label><span>Phone Number {phoneRequired ? '*' : '(optional)'}</span><input {...field('phone')} type="tel" autoComplete="tel" required={phoneRequired} maxLength={30} placeholder="+1 555 000 0000"/>{errorFor('phone')}</label>
            <label>
              <span>Business Name *</span>
              <input {...field('businessName')} autoComplete="organization" required maxLength={160} placeholder="Your business name"/>
              {errorFor('businessName')}
            </label>
            <label className={s.full}>
              <span>{selected?.messageLabel || (intent === 'contact' ? 'Your Message' : 'Your Requirements')} *</span>
              {selected?.messageHint && <small>{selected.messageHint}</small>}
              <textarea {...field('message')} rows={4} required minLength={10} maxLength={3000} placeholder={selected?.messagePlaceholder || config.messagePlaceholder || 'Tell us about your requirements.'}/>
              {errorFor('message')}
            </label>
          </div>
          <div className={s.honeypot} aria-hidden="true"><label>Website<input {...field('website')} tabIndex={-1} autoComplete="off"/></label></div>
          <p className={s.consent}>We send your enquiry, IP address, page URL and country (when available) to <a href="mailto:info@computyne.com">info@computyne.com</a> so our team can respond. <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Enquiry privacy notice (opens in a new tab)</a></p>
          <div className={s.actions}>
            <button className={s.primary} type="submit">
              {status === 'sending' ? 'Sending request…' : submitLabel}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </fieldset>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="alert" className={s.feedback}>{feedback} You can also email <a href="mailto:info@computyne.com">info@computyne.com</a>.</p>}
      </form>
      </>}
    </div>
    </div>
  </section>;
}
