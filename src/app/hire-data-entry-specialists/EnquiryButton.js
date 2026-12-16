"use client";

import React from "react";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import s from "./hire.module.css";
import Icon from "./HireIcon";

export default function EnquiryButton({
  children,
  intent = "quote",
  secondary = false,
}) {
  const className = `${s.cta} ${secondary ? s.secondary : s.primary}`;

  function go(event) {
    // Preserve normal link behaviours such as opening a new tab.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const target = document.getElementById("service-enquiry");
    if (!target || !target.getClientRects().length) {
      event.preventDefault();
      window.location.assign("/contact-us");
      return;
    }
    event.preventDefault();
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: intent === "pilot" ? "pilot_click" : "quote_click",
        service: "Dedicated Data Entry Specialists",
        enquiry_type: intent,
        page_path: window.location.pathname,
      });
    } catch {}

    // Preserve the installed shared form's existing public event contract.
    target.dispatchEvent(
      new CustomEvent("computyne:quote-intent", { detail: { intent } }),
    );
    const headerBottom = [
      ...document.querySelectorAll("header,[data-computyne-header]"),
    ].reduce((max, header) => {
      const rect = header.getBoundingClientRect();
      return ["fixed", "sticky"].includes(getComputedStyle(header).position) &&
        rect.top <= 1 &&
        rect.bottom > 0 &&
        header.getClientRects().length
        ? Math.max(max, rect.bottom)
        : max;
    }, 0);

    // Announce the destination without unexpectedly opening a mobile keyboard.
    const focusTarget = target.querySelector("h2, h3") || target;
    focusTarget.setAttribute("tabindex", "-1");
    focusTarget.focus({ preventScroll: true });
    const offset = Math.max(
      100,
      headerBottom + 20,
      Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0,
    );
    window.scrollTo({
      top: Math.max(
        0,
        window.scrollY + target.getBoundingClientRect().top - offset,
      ),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <a
      data-cp-button={secondary ? "secondary" : "primary"}
      className={className}
      href="/contact-us"
      data-scroll-target="service-enquiry"
      data-hire-entry-enquiry
      data-intent={intent}
      onClick={go}
    >
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </a>
  );
}

// Backward-compatible submit labels for the installed shared enquiry component.
export class HireQuote extends React.Component {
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
      ) {
        this.setState({ intent: event.target.value });
      }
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
            config.intentSubmitLabels?.[this.state.intent] || "Submit Enquiry",
        }}
      />
    );
  }
}
