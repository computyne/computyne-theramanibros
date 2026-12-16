"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./HireIcon";
import s from "./design.module.css";

const icons = ["design", "message", "cart", "science", "spark", "document"];
const tones = [
  "teal",
  "blue",
  "violet",
  "green",
  "orange",
  "gold",
  "teal",
  "blue",
];

// API: items supplies titles/flows; panels supplies the six server-rendered role descriptions.
// Every original service paragraph and list remains in the initial HTML.
// Selection only changes visibility; no service content is fetched on interaction.
export default function HireSolutions({ items, panels, actions }) {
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
      data-hire-solutions
      className={s.solutionsWorkspace}
    >
      <div
        data-cp-solution-nav
        data-hire-service-tabs
        className={s.solutionsNavigation}
      >
        <div data-cp-rail-heading className={s.railHeading}>
          <span>EXPLORE CREATIVE SERVICES</span>
          <span>{String(items.length).padStart(2, "0")}</span>
        </div>
        <div
          data-cp-solution-rail
          className={s.solutionsRail}
          role="tablist"
          aria-label="Graphic design and image editing specialties"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {items.map((item, index) => (
            <button
              key={item.title}
              data-role-label={item.short}
              type="button"
              role="tab"
              id={`hire-service-tab-${index}`}
              aria-controls={`hire-service-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              onClick={() => select(index)}
              onKeyDown={(event) => move(event, index)}
            >
              <span className={s.railIcon}>
                <Icon name={icons[index]} size={20} />
              </span>
              <span className={s.railText}>{item.short}</span>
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
            ? "Swipe to explore all creative services."
            : "Select a creative service to explore its scope."}
        </div>
      </div>
      <div data-cp-solution-panels className={s.solutionPanels}>
        {items.map((item, index) => (
          <article
            data-cp-solution-panel
            data-cp-compact-panel
            data-hire-service-panel
            key={item.title}
            role="tabpanel"
            id={`hire-service-panel-${index}`}
            aria-labelledby={`hire-service-tab-${index}`}
            hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            className={`${s.solutionPanel} ${s[tones[index]]}`}
          >
            <div data-cp-solution-title className={s.solutionTitle}>
              <span className={s.tileIcon}>
                <Icon name={icons[index]} />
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
            <div
              data-cp-solution-flow
              className={s.solutionFlow}
              role="group"
              aria-label="Illustrative creative production workflow"
            >
              {item.flow.map((label, flowIndex) => (
                <div key={label}>
                  <span className={s.flowSymbol}>
                    <Icon
                      name={
                        flowIndex === 0
                          ? "brief"
                          : flowIndex === 1
                            ? icons[index]
                            : "review"
                      }
                      size={18}
                    />
                  </span>
                  <span><small className={s.flowCaption}>{["Example input", "Deliverable", "Review"][flowIndex]}</small>{label}</span>
                  {flowIndex < item.flow.length - 1 && (
                    <span className={s.flowArrow} aria-hidden="true">
                      <Icon name="arrow" size={15} />
                    </span>
                  )}
                </div>
              ))}
            </div>
            {actions[index]}
          </article>
        ))}
      </div>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-hire-solutions] [data-hire-service-tabs]{display:none!important}[data-hire-solutions]{display:block!important}[data-hire-solutions] [data-hire-service-panel][hidden]{display:block!important}[data-hire-solutions] [data-hire-service-panel]{margin-bottom:1.5rem}</style>",
        }}
      />
    </div>
  );
}
