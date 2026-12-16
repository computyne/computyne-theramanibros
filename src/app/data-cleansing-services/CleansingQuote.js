'use client';

import {useEffect, useId, useRef, useState} from 'react';
import s from './cleansingQuote.module.css';

const limits = {name: 100, email: 254, company: 160, system: 300, volume: 160, phone: 30, requirements: 5000};

function validate(values) {
  const value = name => typeof values[name] === 'string' ? values[name].trim() : '';
  const errors = {};
  if (value('name').length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) errors.email = 'Please enter a valid email address.';
  if (!value('company')) errors.company = 'Please enter your company name.';
  if (!value('system')) errors.system = 'Please enter your data type or source system.';
  if (value('phone') && (!/^[+\d\s().-]+$/.test(value('phone')) || value('phone').replace(/\D/g, '').length < 7)) errors.phone = 'Please enter a valid phone number or leave this field blank.';
  if (value('requirements').length < 10) errors.requirements = 'Please describe your project in at least 10 characters.';
  for (const [name, max] of Object.entries(limits)) {
    if (value(name).length > max) errors[name] = `Please use ${max} characters or fewer.`;
  }
  return errors;
}

function ScopeGraphic() {
  return <div className={s.scopeGraphic} aria-hidden="true">
    <div className={s.scopeNode}>
      <svg viewBox="0 0 56 56"><ellipse cx="28" cy="14" rx="17" ry="7"/><path d="M11 14v13c0 4 8 7 17 7s17-3 17-7V14M11 27v13c0 4 8 7 17 7s17-3 17-7V27"/></svg>
      <span>Your source</span>
    </div>
    <i/>
    <div className={s.scopeNode}>
      <svg viewBox="0 0 56 56"><path d="M13 10h26v23M13 10v34h16M20 19h12M20 26h9"/><circle cx="36" cy="36" r="10"/><path d="m43 43 7 7m-18-14 3 3 6-7"/></svg>
      <span>Quality review</span>
    </div>
    <i/>
    <div className={s.scopeNode}>
      <svg viewBox="0 0 56 56"><rect x="10" y="11" width="36" height="34" rx="4"/><path d="M10 22h36M22 22v23m8-12 4 4 7-8"/></svg>
      <span>Agreed output</span>
    </div>
  </div>;
}

export default function CleansingQuote({contact, defaultIntent = 'quote'}) {
  const normalIntent = defaultIntent === 'pilot' ? 'pilot' : 'quote';
  const [intent, setIntent] = useState(normalIntent);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const sending = useRef(false);
  const feedbackRef = useRef(null);
  const instance = useId();
  const fieldId = name => `cleansing-quote-${instance}-${name}`;
  // Keep the source labels intact while placing both optional inputs on the same row.
  const fields = [...contact.fields.filter(field => field.type !== 'textarea'), ...contact.fields.filter(field => field.type === 'textarea')];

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
      disabled: status === 'sending',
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
      const firstInvalid = fields.find(field => nextErrors[field.name]);
      form.elements.namedItem(firstInvalid?.name)?.focus();
      return;
    }

    sending.current = true;
    setStatus('sending');
    let focusField = null;
    try {
      const response = await fetch('/api/data-cleansing-quote', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true) {
        if (data.errors && typeof data.errors === 'object') {
          const knownErrors = Object.fromEntries(fields.filter(field => typeof data.errors[field.name] === 'string').map(field => [field.name, data.errors[field.name]]));
          setErrors(knownErrors);
          focusField = fields.find(field => knownErrors[field.name])?.name;
        }
        throw new Error(data.error || 'We could not send your request right now. Please try again.');
      }
      form.reset();
      setStatus('success');
      setFeedback(intent === 'pilot'
        ? 'Thank you. Your data cleansing pilot enquiry has been sent to our team.'
        : 'Thank you. Your data cleansing assessment enquiry has been sent to our team.');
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
      <ScopeGraphic/>
      <a className={s.telephone} href="tel:+14025137304"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span>Call +1 402-513-7304</span></a>
      <p className={s.notice} id={fieldId('notice')}>{contact.guidance}</p>
    </div>
    <div className={s.formPanel} data-cleansing-tone="light">
      <div className={s.formHeading}><span>DATA CLEANSING ENQUIRY</span><p>Fields marked * are required.</p></div>
      <div className={s.intentSelector} role="group" aria-label="Enquiry type">
        <button type="button" aria-pressed={intent === 'quote'} onClick={() => changeIntent('quote')} disabled={status === 'sending'}>Request an assessment</button>
        <button type="button" aria-pressed={intent === 'pilot'} onClick={() => changeIntent('pilot')} disabled={status === 'sending'}>Discuss a pilot</button>
      </div>
      <form onSubmit={submit} noValidate aria-describedby={fieldId('notice')} aria-busy={status === 'sending'}>
        <input type="hidden" name="intent" value={intent}/>
        <div className={s.fields}>
          {fields.map(field => <label key={field.name} className={field.type === 'textarea' ? s.messageField : undefined} htmlFor={fieldId(field.name)}>
            <span>{field.label}{field.required ? ' *' : <> <small>(optional)</small></>}</span>
            {field.type === 'textarea'
              ? <textarea {...fieldProps(field)} rows={5} minLength={10}/>
              : <input {...fieldProps(field)} type={field.type || 'text'} minLength={field.name === 'name' ? 2 : undefined} placeholder={field.name === 'volume' ? 'e.g. 1.2M records' : undefined}/>}
            {errors[field.name] && <span className={s.fieldError} id={`${fieldId(field.name)}-error`}>{errors[field.name]}</span>}
          </label>)}
        </div>
        <div className={s.honeypot} aria-hidden="true"><label htmlFor={fieldId('website')}>Website<input id={fieldId('website')} name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className={s.submitArea}>
          {contact.privacyHref && <p><a href={contact.privacyHref}>Read our privacy notice</a> for information about how we handle your enquiry.</p>}
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : intent === 'pilot' ? 'Request My Data Cleansing Pilot' : contact.submit}</button>
        </div>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="status" aria-live="polite" className={`${s.feedback} ${status === 'success' ? s.success : s.error}`}>{feedback}</p>}
      </form>
    </div>
  </section>;
}
