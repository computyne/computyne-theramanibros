'use client';

import {useRef, useState} from 'react';
import s from './invoiceQuote.module.css';

const title = 'Discuss Your Invoice Processing Requirements';
const intro = 'Tell us your monthly volume, invoice formats, finance platform and main processing challenges. We will help define the work, delivery requirements and pilot scope.';
const notice = 'Please do not upload confidential invoices through a general enquiry form. Agree an approved transfer method before sharing sample data.';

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

export default function InvoiceQuote() {
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const sending = useRef(false);
  const feedbackRef = useRef(null);

  function fieldProps(name) {
    return {
      id: `invoice-quote-${name}`,
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `invoice-quote-${name}-error` : undefined,
      onChange: () => {
        if (errors[name]) setErrors(current => ({...current, [name]: undefined}));
        if (status === 'success') {setStatus('idle'); setFeedback('');}
      },
    };
  }

  function errorFor(name) {
    return errors[name] ? <span className={s.fieldError} id={`invoice-quote-${name}-error`}>{errors[name]}</span> : null;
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
      const response = await fetch('/api/invoice-processing-quote', {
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
      setFeedback('Thank you. Your invoice processing enquiry has been sent to our team.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send your request right now. Please try again.');
    } finally {
      sending.current = false;
      requestAnimationFrame(() => feedbackRef.current?.focus());
    }
  }

  return <section className={s.section} aria-labelledby="invoice-quote-heading">
    <div className={s.introPanel}>
      <span data-cp-label className={s.eyebrow}>LET’S TALK ABOUT YOUR AP WORKFLOW</span>
      <h2 id="invoice-quote-heading">{title}</h2>
      <p className={s.intro}>{intro}</p>
      <a className={s.telephone} href="tel:+14025137304"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/></svg><span>Call +1 402-513-7304</span></a>
      <div className={s.journey}>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5"/></svg></span><span><strong>Share the scope</strong><small>Volume, formats and processing needs</small></span></div>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16M9 3v6M15 9v6M8 15v6"/></svg></span><span><strong>Define the delivery</strong><small>Finance systems and review requirements</small></span></div>
        <div><span className={s.journeyIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-8 9-8 9s-8-4-8-9V7zM8 12l3 3 5-6"/></svg></span><span><strong>Review a pilot</strong><small>Assess the workflow before scaling</small></span></div>
      </div>
      <p className={s.notice} id="invoice-quote-notice">{notice}</p>
    </div>
    <div className={s.formPanel}>
      <div className={s.formHeading}><span>PROJECT ENQUIRY</span><p>Fields marked * are required.</p></div>
      <form onSubmit={submit} noValidate aria-describedby="invoice-quote-notice" aria-busy={status === 'sending'}>
        <div className={s.fields}>
          <label htmlFor="invoice-quote-name"><span>Full name *</span><input {...fieldProps('name')} autoComplete="name" required minLength={2} maxLength={100}/>{errorFor('name')}</label>
          <label htmlFor="invoice-quote-email"><span>Work email *</span><input {...fieldProps('email')} type="email" autoComplete="email" required maxLength={254}/>{errorFor('email')}</label>
          <label htmlFor="invoice-quote-company"><span>Company *</span><input {...fieldProps('company')} autoComplete="organization" required maxLength={160}/>{errorFor('company')}</label>
          <label htmlFor="invoice-quote-phone"><span>Phone <small>(optional)</small></span><input {...fieldProps('phone')} type="tel" autoComplete="tel" maxLength={30}/>{errorFor('phone')}</label>
          <label htmlFor="invoice-quote-volume"><span>Monthly invoice volume <small>(optional)</small></span><input {...fieldProps('volume')} type="number" inputMode="numeric" min="0" max="100000000" step="1"/>{errorFor('volume')}</label>
          <label htmlFor="invoice-quote-system"><span>ERP or accounting system <small>(optional)</small></span><input {...fieldProps('system')} maxLength={160}/>{errorFor('system')}</label>
          <label className={s.messageField} htmlFor="invoice-quote-message"><span>Project requirements *</span><textarea {...fieldProps('message')} rows={5} required minLength={10} maxLength={5000}/>{errorFor('message')}</label>
        </div>
        <div className={s.honeypot} aria-hidden="true"><label htmlFor="invoice-quote-website">Website<input id="invoice-quote-website" name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className={s.submitArea}>
          <p>By submitting, you agree that Computyne may contact you about this enquiry.</p>
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : 'Request My Invoice Processing Quote'}</button>
        </div>
        {feedback && <p ref={feedbackRef} tabIndex={-1} role="status" aria-live="polite" className={`${s.feedback} ${status === 'success' ? s.success : s.error}`}>{feedback}</p>}
      </form>
    </div>
  </section>;
}
