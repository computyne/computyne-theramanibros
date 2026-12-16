"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./InvoiceIcon";
import m from "./invoiceIntro.module.css";

// The final value is available in the server HTML and throughout reduced-motion mode.
function useCountOnce(from, to, duration) {
  const ref = useRef(null);
  const [value, setValue] = useState(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || from === to || !("IntersectionObserver" in window)) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now) {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        setValue(from + (to - from) * (1 - (1 - progress) ** 2));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    observer.observe(ref.current);
    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
    }
    function onMotionChange() {
      if (motion.matches) {
        stop();
        setValue(null);
      }
    }
    motion.addEventListener("change", onMotionChange);
    return () => {
      stop();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [from, to, duration]);
  return [ref, value];
}

export function CountUp({ value, from = 0 }) {
  const match = String(value).match(/^(\d+(?:\.(\d+))?)(%?)$/);
  const [ref, current] = useCountOnce(from, match ? Number(match[1]) : from, 850);
  return (
    <span ref={ref}>
      <span className={m.srOnly}>{value}</span>
      <span aria-hidden="true">{current === null || !match ? value : current.toFixed(match[2]?.length || 0) + match[3]}</span>
    </span>
  );
}

export function MatchingWorkspace() {
  const [ref, quantity] = useCountOnce(100, 90, 1800);
  const [secondReceipt, setSecondReceipt] = useState(null);
  const received = secondReceipt ? 100 : Math.round(secondReceipt === null ? quantity ?? 90 : 90);

  return (
    <figure ref={ref} className={m.workspace} data-started={quantity !== null}
      data-resolved={!!secondReceipt} aria-label="Example of a three-way match">
      <div className={m.workspaceHead}>
        <strong>Purchase order 4281</strong>
        <span>Three-way match</span>
      </div>
      <div className={m.evidence} aria-hidden="true">
        <div className={m.document}>
          <Icon name="invoice" />
          <b>Invoice</b>
          <span>PO 4281</span>
          <i />
          <strong>100</strong> units
        </div>
        <div className={m.checks}>
          <div className={m.match}><Icon name="link" />Match</div>
          <span><Icon name="check" />Supplier</span>
          <span><Icon name="check" />Order ID</span>
        </div>
        <div className={m.document}>
          <Icon name="box" />
          <b>Goods receipt</b>
          <span>{secondReceipt ? "90 + 10 units" : "PO 4281"}</span>
          <i />
          <strong>{received}</strong> units
        </div>
      </div>
      <div role="status" aria-atomic="true">
        <span className={m.srOnly}>Supplier and order ID match.</span>
        <div className={m.quantities}>
          <span>100 ordered</span><span>100 billed</span>
          <span>{secondReceipt ? "100 received" : "90 received"} <b>{secondReceipt ? "Matched" : "−10 units"}</b></span>
        </div>
        <div className={m.variance}>
          <strong>{secondReceipt ? "£0" : "£250"}</strong>
          {secondReceipt ? "variance · Ready for approval" : "variance under review"}
        </div>
      </div>
      <figcaption>
        <label className={m.simulate}>
          <input type="checkbox" role="switch" checked={!!secondReceipt}
            onChange={event => setSecondReceipt(event.target.checked)} />
          Add a second receipt (+10 units)
        </label>
      </figcaption>
    </figure>
  );
}
