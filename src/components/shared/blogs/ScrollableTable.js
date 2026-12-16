"use client";

import {useEffect, useRef, useState} from "react";

export default function ScrollableTable({label, children}) {
  const view = useRef(null);
  const [state, setState] = useState("fits");

  useEffect(() => {
    const el = view.current;
    function update() {
      const end = el.scrollWidth - el.clientWidth;
      setState(end <= 1 ? "fits" : el.scrollLeft >= end - 1 ? "end" : "start");
    }
    const resize = new ResizeObserver(update);
    resize.observe(el);
    resize.observe(el.firstElementChild);
    el.addEventListener("scroll", update, {passive: true});
    update();
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  return <div className="assistant-table" data-position={state}>
    {state !== "fits" && <div className="table-hint" aria-hidden="true">
      {state === "end" ? "← Scroll back" : "Scroll to see all columns →"}
    </div>}
    <div className="table-viewport" ref={view} tabIndex={state === "fits" ? undefined : 0}
      role="region" aria-label={label}>
      {children}
    </div>
  </div>;
}
