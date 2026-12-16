"use client";

import { useState } from "react";
import Icon from "../_data-management-shared/HireIcon";
import s from "./review.module.css";

// Keep the downloadable sample and the examples in sync. Unresolved fields
// have an empty proposed value so an import cannot mistake a status for data.
function sampleCsv(examples) {
  const rows = [
    ["Record ID", "Example", "Field", "Original value", "Proposed value", "Status", "Source", "Evidence", "Reviewer note"],
    ...examples.map((item, index) => [
      `Sample-${index + 1}`, item.title, item.field, item.input, item.correction ?? "",
      item.status, item.source, item.evidence, item.note,
    ]),
  ];
  const csv = rows.map(row => row.map(cell => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\r\n");
  return `data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}`;
}

export default function ReviewExamples({ examples, children }) {
  const [selected, setSelected] = useState(0);
  const record = examples[selected];
  const corrected = record.correction !== null;

  return (
    <div className={s.workspace}>
      <div className={s.intro}>
        {children}
        <div className={s.choices} role="group" aria-label="Choose a sample record">
          {examples.map(({ title, question, icon }, index) => (
            <button
              key={title}
              type="button"
              aria-pressed={index === selected}
              aria-controls="sample-record"
              onClick={() => setSelected(index)}
            >
              <Icon name={icon} size={24} />
              <span><strong>{title}</strong><small>{question}</small></span>
              <Icon name="arrow" size={20} />
            </button>
          ))}
        </div>
      </div>
      <figure className={s.record} id="sample-record" aria-live="polite" aria-atomic="true">
        <figcaption>
          <Icon name="entry" size={22} />
          Sample review
          <span>{record.title}</span>
        </figcaption>
        <div className={s.sheet}>
          <div className={s.field}>
            <strong>{record.field}</strong>
            <span className={corrected ? s.fixed : s.flag}>
              <Icon name={corrected ? "check" : "flag"} size={16} />{record.status}
            </span>
          </div>
          <dl className={s.values}>
            <div><dt>AI output</dt><dd>{record.input}</dd></div>
            <div>
              <dt>Human review</dt>
              <dd>{record.correction ?? (record.status === "Conflict" ? "Needs review" : "Unconfirmed")}</dd>
              <i aria-hidden="true"><Icon name="arrow" size={20} /></i>
            </div>
          </dl>
          <div className={s.evidence}>
            <div><Icon name="document" size={18} />{record.source}</div>
            <blockquote>“{record.evidence}”</blockquote>
          </div>
          <div className={s.note}>
            <Icon name="review" size={22} />
            <div><strong>Reviewer’s note</strong><p>{record.note}</p></div>
          </div>
        </div>
        <a href={sampleCsv(examples)} download="Computyne-data-validation-sample.csv" className={s.download}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
          </svg>
          Download all examples (CSV)
        </a>
      </figure>
    </div>
  );
}
