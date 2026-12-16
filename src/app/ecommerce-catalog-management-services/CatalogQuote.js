'use client';

import {useEffect, useId, useRef, useState} from 'react';
import s from './catalogQuote.module.css';

const options = ['New catalog', 'Enrichment', 'Images', 'Maintenance', 'Migration', 'Other'];
const limits = {name: 100, email: 254, company: 160, phone: 30, skuCount: 160, platforms: 300, support: 40, requirements: 5000};

function validate(values) {
  const value = name => typeof values[name] === 'string' ? values[name].trim() : '';
  const errors = {};
  if (value('name').length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) errors.email = 'Please enter a valid email address.';
  if (!value('company')) errors.company = 'Please enter your company name.';
  if (value('phone') && (!/^[+\d\s().-]+$/.test(value('phone')) || value('phone').replace(/\D/g, '').length < 7)) errors.phone = 'Please enter a valid phone number or leave this field blank.';
  if (!value('skuCount')) errors.skuCount = 'Please enter an approximate SKU and variant count.';
  if (!value('platforms')) errors.platforms = 'Please enter your target platforms or marketplaces.';
  if (!options.includes(value('support'))) errors.support = 'Please select the support you need.';
  if (value('requirements').length < 10) errors.requirements = 'Please describe your project in at least 10 characters.';
  for (const [name, max] of Object.entries(limits)) {
    if (value(name).length > max) errors[name] = `Please use ${max} characters or fewer.`;
  }
  return errors;
}

export default function CatalogQuote({contact, defaultIntent = 'quote'}) {
  const normalIntent = defaultIntent === 'pilot' ? 'pilot' : 'quote';
  const [intent, setIntent] = useState(normalIntent);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const sending = useRef(false);
  const feedbackRef = useRef(null);
  const instance = useId();
  const fieldId = name => `catalog-quote-${instance}-${name}`;

  useEffect(() => {setIntent(normalIntent);}, [normalIntent]);

  function changeIntent(next) {
    if (sending.current) return;
    setIntent(next);
    if (status === 'success') {setStatus('idle'); setFeedback('');}
  }

  function fieldProps(field) {
    return {
      id: fieldId(field.name),
      name: field.name,
      required: field.required,
      maxLength: limits[field.name],
      autoComplete: field.autoComplete,
      'aria-invalid': errors[field.name] ? true : undefined,
      'aria-describedby': errors[field.name] ? `${fieldId(field.name)}-error` : undefined,
      onChange: () => {
        if (errors[field.name]) setErrors(current => ({...current, [field.name]: undefined}));
        if (status === 'success') {setStatus('idle'); setFeedback('');}
      },
    };
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = {...Object.fromEntries(new FormData(form)), intent};
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFeedback('');
    if (Object.keys(nextErrors).length) {
      setStatus('error');
      form.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    sending.current = true;
    setStatus('sending');
    let focusField = null;
    try {
      const response = await fetch('/api/ecommerce-catalog-quote', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true) {
        if (data.errors) {
          setErrors(data.errors);
          focusField = Object.keys(data.errors).find(name => form.elements.namedItem(name));
        }
        throw new Error(data.error || 'We could not send your request right now. Please try again.');
      }
      form.reset();
      setStatus('success');
      setFeedback(intent === 'pilot'
        ? 'Thank you. Your catalog pilot enquiry has been sent to our team.'
        : 'Thank you. Your catalog quote enquiry has been sent to our team.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send your request right now. Please try again.');
    } finally {
      sending.current = false;
      requestAnimationFrame(() => focusField ? form.elements.namedItem(focusField)?.focus() : feedbackRef.current?.focus());
    }
  }

  return <section className={s.section} aria-labelledby={fieldId('heading')}>
    <div className={s.introPanel}>
      <span data-cp-label className={s.eyebrow}>{contact.eyebrow}</span>
      <h2 id={fieldId('heading')}>{contact.title}</h2>
      <p className={s.intro}>{contact.intro}</p>
      <a className={s.telephone} href="tel:+14025137304"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span>Call +1 402-513-7304</span></a>
      <dl className={s.guidanceList}>
        {contact.groups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.guidance}</dd></div>)}
      </dl>
      <p className={s.notice} id={fieldId('notice')}>{contact.guidance}</p>
    </div>
    <div className={s.formPanel}>
      <div className={s.formHeading}><span>CATALOG ENQUIRY</span><p>Fields marked * are required.</p></div>
      <div className={s.intentSelector} role="group" aria-label="Enquiry type">
        <button type="button" aria-pressed={intent === 'quote'} onClick={() => changeIntent('quote')} disabled={status === 'sending'}>Request a quote</button>
        <button type="button" aria-pressed={intent === 'pilot'} onClick={() => changeIntent('pilot')} disabled={status === 'sending'}>Start a free pilot</button>
      </div>
      <form onSubmit={submit} noValidate aria-describedby={fieldId('notice')} aria-busy={status === 'sending'}>
        <input type="hidden" name="intent" value={intent}/>
        <div className={s.fields}>
          {contact.fields.map(field => <label key={field.name} className={field.type === 'textarea' ? s.messageField : undefined} htmlFor={fieldId(field.name)}>
            <span>{field.label}{field.required ? ' *' : <> <small>(optional)</small></>}</span>
            {field.type === 'textarea'
              ? <textarea {...fieldProps(field)} rows={5} minLength={10} placeholder={field.placeholder}/>
              : field.type === 'select'
                ? <span className={s.selectWrap}><select {...fieldProps(field)} defaultValue=""><option value="" disabled>Select support</option>{field.options.map(option => <option key={option} value={option}>{option}</option>)}</select><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></span>
                : <input {...fieldProps(field)} type={field.type || 'text'} minLength={field.name === 'name' ? 2 : undefined} placeholder={field.name === 'skuCount' ? 'e.g. 1,200 SKUs / 3,400 variants' : undefined}/>}
            {errors[field.name] && <span className={s.fieldError} id={`${fieldId(field.name)}-error`}>{errors[field.name]}</span>}
          </label>)}
        </div>
        <div className={s.honeypot} aria-hidden="true"><label htmlFor={fieldId('website')}>Website<input id={fieldId('website')} name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className={s.submitArea}>
          <p>By submitting, you agree that Computyne may contact you about this enquiry.</p>
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : intent === 'pilot' ? 'Request My Catalog Pilot' : contact.submit}</button>
        </div>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="status" aria-live="polite" className={`${s.feedback} ${status === 'success' ? s.success : s.error}`}>{feedback}</p>}
      </form>
    </div>
  </section>;
}
