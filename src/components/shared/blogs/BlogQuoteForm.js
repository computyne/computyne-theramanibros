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
    <section className="bl-compactQuote" id="quote-request" aria-labelledby="quote-request-title">
      <div className="bl-quoteIntro"><span>PROJECT ENQUIRY</span><h2 id="quote-request-title">Get a Free Quote<span>.</span></h2><p>Tell us what you need. Our team will review your requirements and discuss the next steps.</p></div>
      <form onSubmit={handleSubmit}>
        <div className="bl-quoteFields">
          <label>Full name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={30} required /></label>
          <label>Requirement<input name="requirement" minLength={3} maxLength={160} required /></label>
          <label className="bl-quoteDetails">Project details<textarea name="projectDescription" rows={3} minLength={10} maxLength={5000} required /></label>
        </div>
        <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="bl-quoteActions"><small>By submitting, you agree that Computyne may contact you about this enquiry.</small><button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request My Free Quote"}</button></div>
        {message && <p role="status" aria-live="polite">{message}</p>}
      </form>
    </section>
  );
}
