'use client';

import {useRef, useState} from 'react';
import s from './documentQuote.module.css';

const inputSettings = {
  name: {autoComplete: 'name', minLength: 2, maxLength: 100},
  email: {type: 'email', autoComplete: 'email', maxLength: 254},
  company: {autoComplete: 'organization', maxLength: 160},
  documentType: {maxLength: 160},
  volume: {type: 'number', inputMode: 'numeric', min: '0', max: '100000000', step: '1'},
  targetSystem: {maxLength: 160},
  phone: {type: 'tel', autoComplete: 'tel', maxLength: 30},
};

function validate(values) {
  const value = name => typeof values[name] === 'string' ? values[name].trim() : '';
  const errors = {};
  if (value('name').length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) errors.email = 'Please enter a valid email address.';
  if (!value('company')) errors.company = 'Please enter your company name.';
  if (!value('documentType')) errors.documentType = 'Please enter the document type.';
  if (!/^\d{1,30}$/.test(value('volume')) || Number(value('volume')) > 100000000) errors.volume = 'Please enter a whole number between 0 and 100,000,000.';
  if (!value('targetSystem')) errors.targetSystem = 'Please enter your target system.';
  if (value('phone') && value('phone').replace(/\D/g, '').length < 7) errors.phone = 'Please enter a valid phone number or leave this field blank.';
  if (value('requirements').length < 10) errors.requirements = 'Please describe your requirements in at least 10 characters.';
  return errors;
}

export default function DocumentQuote({contact}) {
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const sending = useRef(false);
  const feedbackRef = useRef(null);

  function fieldProps(field) {
    return {
      id: `document-quote-${field.name}`,
      name: field.name,
      required: field.required,
      'aria-invalid': errors[field.name] ? true : undefined,
      'aria-describedby': errors[field.name] ? `document-quote-${field.name}-error` : undefined,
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
      const response = await fetch('/api/document-processing-quote', {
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
      setFeedback('Thank you. Your document processing enquiry has been sent to our team.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send your request right now. Please try again.');
    } finally {
      sending.current = false;
      requestAnimationFrame(() => feedbackRef.current?.focus());
    }
  }

  return <section className={s.section} aria-labelledby="document-quote-heading">
    <div className={s.introPanel}>
      <span data-cp-label className={s.eyebrow}>{contact.eyebrow}</span>
      <h2 id="document-quote-heading">{contact.title}</h2>
      <p className={s.intro}>{contact.intro}</p>
      <a className={s.telephone} href="tel:+14025137304"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span>Call +1 402-513-7304</span></a>
      <div className={s.journey}>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5"/></svg></span><span><strong>Share the scope</strong><small>Document types, formats and estimated volume</small></span></div>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16M9 3v6M15 9v6M8 15v6"/></svg></span><span><strong>Define the delivery</strong><small>Target systems, outputs and handling requirements</small></span></div>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-8 9-8 9s-8-4-8-9V7zM8 12l3 3 5-6"/></svg></span><span><strong>Review your pilot</strong><small>Assess the output before scaling</small></span></div>
      </div>
      <p className={s.notice} id="document-quote-notice">{contact.guidance}</p>
    </div>
    <div className={s.formPanel}>
      <div className={s.formHeading}><span>PROJECT ENQUIRY</span><p>Fields marked * are required.</p></div>
      <form onSubmit={submit} noValidate aria-describedby="document-quote-notice" aria-busy={status === 'sending'}>
        <div className={s.fields}>
          {contact.fields.map(field => <label key={field.name} className={field.name === 'requirements' ? s.messageField : undefined} htmlFor={`document-quote-${field.name}`}>
            <span>{field.label}{field.required ? ' *' : <> <small>(optional)</small></>}</span>
            {field.name === 'requirements'
              ? <textarea {...fieldProps(field)} rows={5} minLength={10} maxLength={5000}/>
              : <input {...fieldProps(field)} {...inputSettings[field.name]}/>}
            {errors[field.name] && <span className={s.fieldError} id={`document-quote-${field.name}-error`}>{errors[field.name]}</span>}
          </label>)}
        </div>
        <div className={s.honeypot} aria-hidden="true"><label htmlFor="document-quote-website">Website<input id="document-quote-website" name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className={s.submitArea}>
          <p>By submitting, you agree that Computyne may contact you about this enquiry.</p>
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : contact.submit}</button>
        </div>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="status" aria-live="polite" className={`${s.feedback} ${status === 'success' ? s.success : s.error}`}>{feedback}</p>}
      </form>
    </div>
  </section>;
}
