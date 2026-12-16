'use client';

import {useRef, useState} from 'react';
import s from './service.module.css';

const title = "Discuss Your Data Standardization Requirements";
const intro = "Tell us which business systems are involved, what inconsistencies you need to resolve and how the standardized data will be used. We can review your source formats, target schema and quality requirements to define a practical next step.";
const notice = 'Please do not upload confidential source documents through a general enquiry form. Agree an approved transfer method before sharing sample data.';

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!values.company.trim()) errors.company = 'Please enter your company name.';
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone number or leave this field blank.';
  if (values.volume.trim() && (!/^\d+$/.test(values.volume.trim()) || Number(values.volume) > 100000000)) errors.volume = 'Please enter a whole number between 0 and 100,000,000.';
  if (values.message.trim().length < 10) errors.message = 'Please describe your requirements in at least 10 characters.';
  return errors;
}

export default function Quote() {
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const sending = useRef(false);
  const feedbackRef = useRef(null);

  function fieldProps(name) {
    return {
      id: `standard-quote-${name}`,
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `standard-quote-${name}-error` : undefined,
      onChange: () => {
        if (errors[name]) setErrors(current => ({...current, [name]: undefined}));
        if (status === 'success') {setStatus('idle'); setFeedback('');}
      },
    };
  }

  function errorFor(name) {
    return errors[name] ? <span className={s.quoteFieldError} id={`standard-quote-${name}-error`}>{errors[name]}</span> : null;
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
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
    try {
      const response = await fetch('/api/data-standardization-quote', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || 'We could not send your request right now. Please try again.');
      }
      form.reset();
      setStatus('success');
      setFeedback('Thank you. Your data standardization enquiry has been sent to our team.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send your request right now. Please try again.');
    } finally {
      sending.current = false;
      requestAnimationFrame(() => feedbackRef.current?.focus());
    }
  }

  return <section className={s.quoteSection} aria-labelledby="standard-quote-heading">
    <div className={s.quoteIntroPanel}>
      <span className={s.quoteEyebrow}>PROJECT REQUIREMENTS</span>
      <h2 id="standard-quote-heading">{title}</h2>
      <p className={s.quoteIntro}>{intro}</p>
      <a className={s.quoteTelephone} href="tel:+14025137304"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span>Call +1 402-513-7304</span></a>
      <a className={s.quoteTelephone} href="mailto:info@computyne.com">info@computyne.com</a>
      <div className={s.requestChecklist}><h3>What to include in your request</h3><ul>{["Which systems supply the records and which team owns the fields.", "Approximate records, documents or fields per batch and expected schedule.", "The target schema, import template or approved field dictionary.", "Where you need specialist review and when the output is due."].map(item=><li key={item}>{item}</li>)}</ul></div>
      <p className={s.quoteNotice} id="standard-quote-notice">{notice}</p>
    </div>
    <div className={s.quoteFormPanel}>
      <div className={s.quoteFormHeading}><span>PROJECT ENQUIRY</span><p>Fields marked * are required.</p></div>
      <form onSubmit={submit} noValidate aria-describedby="standard-quote-notice" aria-busy={status === 'sending'}>
        <div className={s.quoteFields}>
          <label htmlFor="standard-quote-name"><span>Full name *</span><input {...fieldProps('name')} autoComplete="name" required minLength={2} maxLength={100}/>{errorFor('name')}</label>
          <label htmlFor="standard-quote-email"><span>Work email *</span><input {...fieldProps('email')} type="email" autoComplete="email" required maxLength={254}/>{errorFor('email')}</label>
          <label htmlFor="standard-quote-company"><span>Company *</span><input {...fieldProps('company')} autoComplete="organization" required maxLength={160}/>{errorFor('company')}</label>
          <label htmlFor="standard-quote-phone"><span>Phone <small>(optional)</small></span><input {...fieldProps('phone')} type="tel" autoComplete="tel" maxLength={30}/>{errorFor('phone')}</label>
          <label htmlFor="standard-quote-volume"><span>Estimated record volume <small>(optional)</small></span><input {...fieldProps('volume')} type="number" inputMode="numeric" min="0" max="100000000" step="1"/>{errorFor('volume')}</label>
          <label htmlFor="standard-quote-system"><span>Target platform or output format <small>(optional)</small></span><input {...fieldProps('system')} maxLength={160}/>{errorFor('system')}</label>
          <label htmlFor="standard-quote-schedule"><span>Required schedule <small>(optional)</small></span><input {...fieldProps('schedule')} maxLength={100}/></label>
          <label htmlFor="standard-quote-sources"><span>Source systems <small>(optional)</small></span><input {...fieldProps('sources')} maxLength={160}/></label>
          <label className={s.quoteMessageField} htmlFor="standard-quote-message"><span>Which fields are inconsistent? *</span><textarea {...fieldProps('message')} rows={5} required minLength={10} maxLength={5000}/>{errorFor('message')}</label>
        </div>
        <div className={s.quoteHoneypot} aria-hidden="true"><label htmlFor="standard-quote-website">Website<input id="standard-quote-website" name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className={s.quoteSubmitArea}>
          <p>By submitting, you agree that Computyne may contact you about this enquiry.</p>
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : 'Request a Standardization Quote'}</button>
        </div>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="status" aria-live="polite" className={`${s.quoteFeedback} ${status === 'success' ? s.quoteSuccess : s.quoteError}`}>{feedback}</p>}
      </form>
    </div>
  </section>;
}
