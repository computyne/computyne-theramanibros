"use client";

import { useState } from "react";
import Icon from "../_data-management-shared/HireIcon";
import s from "./batch.module.css";

const stages = ["source", "ai", "review"];

function PriceCell({ item, stage }) {
  const price = stage === "ai" ? item.extracted : item.price;
  const problem = item.extracted !== item.price;
  const statuses = {
    source: problem ? "Blank" : "Supplied",
    ai: problem ? "Copied" : "Matched",
    review: problem ? "Hold" : "Ready",
  };

  return (
    <>
      <td>{price === null ? <span aria-label="Price missing">—</span> : `£${price.toFixed(2)}`}</td>
      <td>
        <span className={problem ? s.warning : s.good}>
          <Icon name={problem ? "flag" : "check"} size={16} />
          {statuses[stage]}
        </span>
      </td>
    </>
  );
}

export default function BatchPreview({ sample, children }) {
  const [index, setIndex] = useState(2);
  const stage = stages[index];
  return (
    <div className={s.preview}>
      <div className={s.product}>
        {children}
        <div>
          <span>Sample product</span>
          <strong>{sample.product}</strong>
          <small>2 colours · 2 sizes · 4 SKUs</small>
        </div>
      </div>
      <div className={s.switcher} role="group" aria-label="Compare the product file at each stage">
        {sample.steps.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={index === i}
            aria-controls="sku-preview" onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <div id="sku-preview">
        <table aria-label={`${sample.steps[index].label} for the sample ${sample.product}`}>
          <thead>
            <tr>
              <th scope="col">SKU</th>
              <th scope="col">Size (cm)</th>
              <th scope="col">Price</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {sample.variants.map(item => (
              <tr key={item.sku}>
                <th scope="row">
                  <strong>{item.sku}</strong>
                  <span><i aria-hidden="true" data-colour={item.colour} />{item.colour}</span>
                </th>
                <td>{item.size}</td>
                <PriceCell item={item} stage={stage} />
              </tr>
            ))}
          </tbody>
        </table>
        <div role="status" aria-atomic="true" className={s.reviewNote} data-stage={stage}>
          <Icon name={stage === "review" ? "review" : "flag"} size={21} />
          <span>{sample.steps[index].note}</span>
        </div>
      </div>
    </div>
  );
}
