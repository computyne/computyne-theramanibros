"use client";
import React from "react";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import s from "./design.module.css";
import Icon from "./ExtractionIcon";
export default function EnquiryButton({
  children,
  intent = "quote",
  secondary = false,
}) {
  const className = `${s.cta} ${secondary ? s.secondary : s.primary}`;
  function go() {
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: "data_extraction_cta_click",
        service: "Data Extraction Services",
        enquiry_type: intent,
        page_path: location.pathname,
      });
    } catch {}
    const target = document.getElementById("service-enquiry");
    if (!target || !target.getClientRects().length) {
      window.location.assign("/contact-us");
      return;
    }
    target.dispatchEvent(
      new CustomEvent("computyne:quote-intent", { detail: { intent } }),
    );
    if (location.hash || location.href.endsWith("#"))
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    const headerBottom = [
      ...document.querySelectorAll("header,[data-computyne-header]"),
    ].reduce((max, h) => {
      const r = h.getBoundingClientRect();
      return ["fixed", "sticky"].includes(getComputedStyle(h).position) &&
        r.top <= 1 &&
        r.bottom > 0 &&
        h.getClientRects().length
        ? Math.max(max, r.bottom)
        : max;
    }, 0);
    const field =
      target.querySelector('input[name="name"]') ||
      target.querySelector('input[autocomplete="name"]') ||
      target.querySelector("h2") ||
      target;
    if (!field.matches("input,textarea,select,button,a"))
      field.setAttribute("tabindex", "-1");
    field.focus({ preventScroll: true });
    window.scrollTo({
      top: Math.max(
        0,
        window.scrollY +
          target.getBoundingClientRect().top -
          Math.max(
            100,
            headerBottom + 20,
            parseFloat(getComputedStyle(target).scrollMarginTop) || 0,
          ),
      ),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }
  return (
    <>
      <button
        data-extraction-js-cta
        data-cp-button={
          typeof secondary !== "undefined" && secondary
            ? "secondary"
            : "primary"
        }
        type="button"
        className={className}
        data-extraction-enquiry
        data-intent={intent}
        onClick={go}
      >
        <span>{children}</span>
        <Icon name="arrow" size={18} />
      </button>
      <noscript>
        <style>{`[data-extraction-js-cta]{display:none!important}`}</style>
        <a
          data-cp-button={
            typeof secondary !== "undefined" && secondary
              ? "secondary"
              : "primary"
          }
          className={className}
          href="/contact-us"
        >
          {children}
          <Icon name="arrow" size={18} />
        </a>
      </noscript>
    </>
  );
}

// Backward-compatible submit labels for the installed shared enquiry component.
export class ExtractionQuote extends React.Component {
  constructor(props) {
    super(props);
    this.state = { intent: props.config.defaultIntent || "quote" };
    this.target = null;
    this.valid = (value) =>
      this.props.config.intents.some((item) => item.value === value);
    this.choose = (event) => {
      if (this.valid(event.detail?.intent))
        this.setState({ intent: event.detail.intent });
    };
    this.change = (event) => {
      if (
        event.target.matches('input[type="radio"]') &&
        this.valid(event.target.value)
      )
        this.setState({ intent: event.target.value });
    };
  }
  componentDidMount() {
    this.target = document.getElementById("service-enquiry");
    this.target?.addEventListener("computyne:quote-intent", this.choose);
    this.target?.addEventListener("change", this.change);
  }
  componentWillUnmount() {
    this.target?.removeEventListener("computyne:quote-intent", this.choose);
    this.target?.removeEventListener("change", this.change);
  }
  render() {
    const { config } = this.props;
    return (
      <ServiceQuoteForm
        id="service-enquiry"
        config={{
          ...config,
          submitLabel:
            config.intentSubmitLabels?.[this.state.intent] ||
            "Request my quote",
        }}
      />
    );
  }
}
