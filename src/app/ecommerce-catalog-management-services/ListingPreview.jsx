"use client";

import { useState } from "react";
import Icon from "../_data-management-shared/HireIcon";
import s from "./storefront.module.css";

// The download uses the same illustrative SKU and values as the preview.
function sampleFile({ id, steps, fields }) {
  const rows = [
    ["SKU", "Field", ...steps.map(step => step.label)],
    [id, "Title", ...steps.map(step => step.title)],
    ...fields.map(field => [id, ...field]),
    [id, "Review notes", ...steps.map(step => step.note)],
  ];
  const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(",")).join("\r\n");
  return `data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}`;
}

export default function ListingPreview({ sample }) {
  const [stage, setStage] = useState(2);
  const step = sample.steps[stage];

  return (
    <div className={s.preview}>
      <div className={s.switcher} role="group" aria-label="Show a stage of the sample listing">
        {sample.steps.map(({ label }, index) => (
          <button key={label} type="button" onClick={() => setStage(index)}
            aria-controls="sku-preview" aria-pressed={stage === index}>
            {label}
          </button>
        ))}
      </div>
      <div id="sku-preview" aria-live="polite" aria-atomic="true">
        <h4>{step.title}</h4>
        <dl className={s.attributes}>
          {sample.fields.map(([field, ...values]) => {
            const changed = stage !== 0 && values[1] !== values[2];
            return (
              <div key={field} data-check={changed ? (stage === 1 ? "flag" : "fixed") : undefined}>
                <dt>{field}</dt>
                <dd>
                  {changed && <Icon name={stage === 1 ? "flag" : "check"} size={18} />}
                  {values[stage]}
                </dd>
              </div>
            );
          })}
        </dl>
        <div className={s.decision} data-warning={stage === 1}>
          <Icon name={["document", "flag", "review"][stage]} size={22} />
          <div>
            <strong>{["Source evidence", "Needs correction", "Reviewer’s decision"][stage]}</strong>
            <p>{step.note}</p>
          </div>
        </div>
      </div>
      <a href={sampleFile(sample)} className={s.download} download="Computyne-SKU-review.csv">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
        </svg>
        Download sample review (CSV)
      </a>
    </div>
  );
}
