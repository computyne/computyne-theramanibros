"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./FreightIcon";
import s from "./design.module.css";

const icons = [
  "invoice",
  "verify",
  "settings",
  "card",
  "help",
  "receipt",
  "chart",
  "user",
];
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

// API: items supplies titles/flows; panels supplies the eight original server-rendered scopes.
// Every original service paragraph and list remains in the initial HTML.
// Selection only changes visibility; no service content is fetched on interaction.
export default function FreightSolutions({ items, panels }) {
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
      data-freight-solutions
      className={s.solutionsWorkspace}
    >
      <div
        data-cp-solution-nav
        data-freight-service-tabs
        className={s.solutionsNavigation}
      >
        <div data-cp-rail-heading className={s.railHeading}>
          <span>EXPLORE OUR SERVICES</span>
          <span>{String(items.length).padStart(2, "0")}</span>
        </div>
        <div
          data-cp-solution-rail
          className={s.solutionsRail}
          role="tablist"
          aria-label="Freight audit and payment support services"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              id={`freight-service-tab-${index}`}
              aria-controls={`freight-service-panel-${index}`}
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
            : "Select a service to explore its scope."}
        </div>
      </div>
      <div data-cp-solution-panels className={s.solutionPanels}>
        {items.map((item, index) => (
          <article
            data-cp-solution-panel
            data-cp-compact-panel
            data-freight-service-panel
            key={item.title}
            role="tabpanel"
            id={`freight-service-panel-${index}`}
            aria-labelledby={`freight-service-tab-${index}`}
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
              aria-label="Service workflow"
            >
              {item.flow.map((label, flowIndex) => (
                <div key={label}>
                  <span className={s.flowSymbol}>
                    <Icon
                      name={
                        flowIndex === 0
                          ? "invoice"
                          : flowIndex === 1
                            ? icons[index]
                            : "verify"
                      }
                      size={18}
                    />
                  </span>
                  <span>{label}</span>
                  {flowIndex < item.flow.length - 1 && (
                    <span className={s.flowArrow} aria-hidden="true">
                      <Icon name="arrow" size={15} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-freight-solutions] [data-freight-service-tabs]{display:none!important}[data-freight-solutions]{display:block!important}[data-freight-solutions] [data-freight-service-panel][hidden]{display:block!important}[data-freight-solutions] [data-freight-service-panel]{margin-bottom:1.5rem}</style>",
        }}
      />
    </div>
  );
}
