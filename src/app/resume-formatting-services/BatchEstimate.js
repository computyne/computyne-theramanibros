"use client";
import { useState } from "react";
import s from "./design.module.css";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export default function BatchEstimate() {
  const [count, setCount] = useState("1000");
  const quantity = Number(count);
  const valid =
    /^[0-9]+$/.test(count) &&
    quantity > 0 &&
    Number.isSafeInteger(quantity) &&
    quantity <= 10000000;
  return (
    <div className={s.estimate}>
      <div>
        <h3>Plan a bulk processing budget</h3>
        <p>
          Our{" "}
          <a href="/blog/best-resume-processing-services-bulk-volumes">
            US buyer’s guide
          </a>{" "}
          lists $0.50–$1.50 per resume for full-service bulk processing with
          human quality checks. Custom CV layouts and AI review queues are
          quoted separately.
        </p>
      </div>
      <div className={s.calculator}>
        <label htmlFor="cv-count">Resumes per batch</label>
        <input
          id="cv-count"
          type="text"
          inputMode="numeric"
          maxLength={8}
          value={count}
          onChange={(e) => setCount(e.target.value)}
          aria-invalid={!valid}
          aria-describedby="batch-estimate"
        />
        <span>Estimated budget · USD</span>
        <output id="batch-estimate" htmlFor="cv-count" aria-live="polite">
          {valid
            ? usd.format(quantity * 0.5) + " – " + usd.format(quantity * 1.5)
            : "Enter 1 to 10,000,000 resumes"}
        </output>
      </div>
    </div>
  );
}
