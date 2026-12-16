"use client";
import { useState } from "react";
import s from "./volume.module.css";

const format = new Intl.NumberFormat("en-GB");
const records = 10000;
const fields = 2;
const initial = 5;

export default function ReviewVolume() {
  const [percent, setPercent] = useState(initial);
  const count = (records * percent) / 100;
  return (
    <aside
      className={s.model}
      data-review-model
      aria-labelledby="review-size-heading"
      style={{ "--flag-share": percent + "%" }}
    >
      <div className={s.copy}>
        <h3 id="review-size-heading">How much human review do you need?</h3>
        <p id="review-size-assumptions">
          This example uses 10,000 records a month and two fields per flagged
          record. Adjust the percentage your AI flags to see how many fields
          need a human check.
        </p>
        <div className={s.row}>
          <label htmlFor="flag-share">Records flagged by AI</label>
          <button
            type="button"
            onClick={() => setPercent(initial)}
            data-reset-share
          >
            Reset to 5%
          </button>
        </div>
        <input
          type="range"
          className={s.slider}
          id="flag-share"
          aria-describedby="review-size-assumptions"
          min={0}
          max={100}
          step={1}
          value={percent}
          aria-valuetext={percent + "%"}
          onChange={(e) => setPercent(e.currentTarget.valueAsNumber)}
        />
      </div>
      <div className={s.readout}>
        <div className={s.dial} aria-hidden="true">
          <div>
            <b data-share-value>{percent}%</b>
            <span>Flagged</span>
          </div>
        </div>
        <dl aria-live="polite" aria-atomic="true">
          <div>
            <dt>Total records</dt>
            <dd>{format.format(records)}</dd>
          </div>
          <div>
            <dt>Flagged records</dt>
            <dd data-flagged-count>{format.format(count)}</dd>
          </div>
          <div>
            <dt>Monthly field checks</dt>
            <dd data-check-count>{format.format(count * fields)}</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}
