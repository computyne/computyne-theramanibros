"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import s from "./solutions.module.css";

// All services arrive in the initial HTML.
// Selection only changes visibility; no service content is fetched on interaction.
export default function ExtractionSolutions({ items, panels }) {
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const tabs = useRef([]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1000px)");
    const update = () => setHorizontal(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  function select(index, focus = false) {
    if (index < 0 || index >= items.length) return;
    setActive(index);
    if (focus) {
      tabs.current[index]?.focus({ preventScroll: true });
      tabs.current[index]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "auto",
      });
    }
  }

  function move(event, index) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if (event.key === (horizontal ? "ArrowRight" : "ArrowDown"))
      next = (index + 1) % items.length;
    else if (event.key === (horizontal ? "ArrowLeft" : "ArrowUp"))
      next = (index + items.length - 1) % items.length;
    else return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <div
      data-cp-solution-workspace
      data-extraction-solutions
      className={s.solutionsWorkspace}
    >
      <div
        data-cp-solution-nav
        data-extraction-service-tabs
        className={s.solutionsNavigation}
      >
        <div data-cp-rail-heading className={s.railHeading}>
          <span>EXTRACTION CAPABILITIES</span>
          <span>{String(items.length).padStart(2, "0")}</span>
        </div>
        <div
          data-cp-solution-rail
          className={s.solutionsRail}
          role="tablist"
          aria-label="Data extraction services"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              id={`extraction-service-tab-${index}`}
              aria-controls={`extraction-service-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              onClick={() => select(index, horizontal)}
              onKeyDown={(event) => move(event, index)}
            >
              <span className={s.railIcon}>
                <Icon name={item.icon} size={20} />
              </span>
              <span className={s.railText}>{item.title}</span>
              <span
                data-cp-rail-arrow
                className={s.railArrow}
                aria-hidden="true"
              >
                <Icon name="arrow" size={15} />
              </span>
            </button>
          ))}
        </div>
        <div data-cp-rail-hint className={s.railHint}>
          {horizontal
            ? "Swipe to explore all services."
            : "Select a service to see the checks, tools and deliverables."}
        </div>
      </div>
      <div data-cp-solution-panels className={s.solutionPanels}>
        {items.map((item, index) => (
          <article
            data-cp-solution-panel
            data-cp-compact-panel
            data-extraction-service-panel
            key={item.title}
            role="tabpanel"
            id={`extraction-service-panel-${index}`}
            aria-labelledby={`extraction-service-tab-${index}`}
            hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            className={`${s.solutionPanel} ${s[item.tone]}`}
          >
            <div data-cp-solution-title className={s.solutionTitle}>
              <span className={s.tileIcon}>
                <Icon name={item.icon} />
              </span>
              <div className={s.solutionTitleText}>
                <h3>{item.title}</h3>
              </div>
              <span data-cp-solution-index className={s.solutionIndex}>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
            {panels[index]}
          </article>
        ))}
      </div>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-extraction-solutions] [data-extraction-service-tabs]{display:none!important}[data-extraction-solutions]{display:block!important}[data-extraction-solutions] [data-extraction-service-panel][hidden]{display:block!important}[data-extraction-solutions] [data-extraction-service-panel]{margin-bottom:1.5rem}</style>",
        }}
      />
    </div>
  );
}
