"use client";

import { useState } from "react";

export default function QuoteForm({ caseStudyTitle = "" }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.caseStudy = caseStudyTitle;
    payload.sourcePage = window.location.pathname;

    try {
      const response = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your request. Please try again.");
      setStatus("success");
      setMessage("Thank you. Your project enquiry has been sent to our team. We'll be in touch soon.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Something went wrong. Please try again in a moment.");
    }
  }

  return (
    <section className="cs-quoteFormSection" id="quote-request" aria-labelledby="quote-request-title">
      <div className="cs-quoteVisual">
        <div className="cs-quoteVisualCopy">
          <span className="cs-quoteEyebrow">LET&apos;S BUILD SOMETHING BETTER</span>
          <h2 id="quote-request-title">Get a Free Quote<span>.</span></h2>
          <p>Tell us what you&apos;re looking to achieve. We&apos;ll review your requirements and help shape the right solution for your business.</p>
        </div>
        <div className="cs-quoteJourney" aria-label="What happens next">
          <div className="cs-quoteJourneyLine" aria-hidden="true" />
          <div className="cs-quoteJourneyStep"><b>01</b><span><strong>Share your brief</strong><small>Tell us what you need</small></span></div>
          <div className="cs-quoteJourneyStep"><b>02</b><span><strong>We review</strong><small>We understand the scope</small></span></div>
          <div className="cs-quoteJourneyStep"><b>03</b><span><strong>Plan next steps</strong><small>Discuss the right approach</small></span></div>
        </div>
        <div className="cs-quoteVisualFoot">
          <span><i aria-hidden="true" /> Confidential project discussion</span>
          <span className="cs-quoteNoPressure">No obligation. Just a useful first conversation.</span>
        </div>
        <div className="cs-quoteOrb cs-quoteOrbOne" aria-hidden="true" />
        <div className="cs-quoteOrb cs-quoteOrbTwo" aria-hidden="true" />
      </div>

      <div className="cs-quoteFormPanel">
        <div className="cs-quoteFormHeading">
          <span className="cs-quoteStep">PROJECT ENQUIRY <b>01 / 01</b></span>
          <h3>Tell us about your project</h3>
          <p>Share a few details and our team will take it from there.</p>
        </div>
        <form className="cs-quoteForm" onSubmit={handleSubmit}>
          <div className="cs-quoteFields">
            <label>
              <span>Full name <b aria-hidden="true">*</b></span>
              <input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" minLength={2} maxLength={100} required />
            </label>
            <label>
              <span>Work email <b aria-hidden="true">*</b></span>
              <input name="email" type="email" autoComplete="email" placeholder="alex@company.com" maxLength={254} required />
            </label>
            <label>
              <span>Phone number <b aria-hidden="true">*</b></span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" minLength={7} maxLength={30} required />
            </label>
            <label>
              <span>Your requirement <b aria-hidden="true">*</b></span>
              <input name="requirement" type="text" placeholder="e.g. I need support with data processing" minLength={3} maxLength={160} required />
            </label>
            <label className="cs-quoteMessage">
              <span>Project details <b aria-hidden="true">*</b></span>
              <textarea name="projectDescription" rows="4" minLength={10} maxLength={5000} placeholder="Tell us about your goals, scope, expected volumes, timelines or any challenges you want to solve..." required />
            </label>
          </div>
          {/* Honeypot field: leave empty. */}
          <div className="cs-quoteHoneypot" aria-hidden="true">
            <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="cs-quoteFormBottom">
            <p>By submitting, you agree that Computyne may contact you about this enquiry. Your details are treated confidentially.</p>
            <button className="cs-quoteSubmit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending request…" : "Request My Free Quote"}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
          {message && <p className={`cs-quoteFeedback is-${status}`} role="status" aria-live="polite">{message}</p>}
        </form>
      </div>
    </section>
  );
}
