"use client";

import { useState } from "react";
import Icon from "./InvoiceIcon";
import m from "./invoiceIntro.module.css";

function MatchingDesk({ example }) {
  return (
    <figure className={m.desk} id="invoice-output" aria-label="Example output">
      <div className={m.scene} aria-live="polite" aria-atomic="true">
        <div className={m.papers}>
          <div className={m.sources}>
            {example.sources.map(([icon, name, value]) => (
              <div key={name}>
                <Icon name={icon} />
                <div>{name}<strong>{value}</strong></div>
              </div>
            ))}
          </div>
          <div className={m.invoice}>
            <div className={m.paperHeading}>
              <strong>{example.title}</strong>
              <span className={m.barcode} aria-hidden="true" />
            </div>
            <div className={m.lineItem}>
              <div>{example.item}<span>{example.detail}</span></div>
              <strong>{example.amount}</strong>
            </div>
            <div className={m.result}><Icon name="check" size={18} />{example.result}</div>
          </div>
        </div>
      </div>
      <figcaption className={m.deskFoot}>
        <span>Example workflow</span>
        <ol>
          {example.steps.map((step, i) => (
            <li key={step}>
              <b aria-hidden="true">{i + 1}</b>{step}
              {i < 2 && <Icon name="arrow" size={24} />}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export default function InvoiceOptions({ options, children }) {
  const [selected, setSelected] = useState(0);
  return (
    <div id="service-options" className={m.approach}>
      <div className={m.how}>
        {children}
        <fieldset className={m.models}>
          <legend className={m.srOnly}>Choose a service to preview an example</legend>
          {options.map(({ icon, title, text }, i) => (
            <label key={title}>
              <input type="radio" name="invoice-service-preview" value={title} checked={selected === i}
                onChange={() => setSelected(i)} aria-controls="invoice-output" />
              <Icon name={icon} />
              <span><strong>{title}</strong>{text}</span>
            </label>
          ))}
        </fieldset>
        <p className={m.assurance}>
          <Icon name="verify" size={21} />
          <strong>Your finance team keeps control of approvals and payments.</strong>
        </p>
      </div>
      <MatchingDesk example={options[selected].example} />
    </div>
  );
}
