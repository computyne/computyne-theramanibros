"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./ServiceIcon";
import { Tile } from "./LocalUI";
import s from "./design.module.css";
const icons = ["database", "chart", "search", "users", "globe", "building"];
export default function ServiceExplorer({ items }) {
  const [active, setActive] = useState(0),
    [horizontal, setHorizontal] = useState(false),
    tabs = useRef([]);
  useEffect(() => {
    const media = window.matchMedia("(max-width:1000px)");
    const update = () => setHorizontal(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function select(index, focus = false) {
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
      data-collection-service-workspace
      className={s.solutionsWorkspace}
    >
      <div
        data-cp-solution-nav
        data-collection-service-tabs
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
          aria-label="Data collection services"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {items.map(([title], i) => (
            <button
              key={title}
              type="button"
              role="tab"
              id={`collection-services-tab-${i}`}
              aria-controls={`collection-services-panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              onClick={() => select(i)}
              onKeyDown={(event) => move(event, i)}
            >
              <span className={s.railIcon}>
                <Icon name={icons[i]} size={20} />
              </span>
              <span className={s.railText}>{title}</span>
              <span className={s.railArrow} aria-hidden="true">
                <Icon name="arrow" size={15} />
              </span>
            </button>
          ))}
        </div>
        <div className={s.railHint}>
          {horizontal
            ? "Swipe or scroll to explore all service options."
            : "Select a service to explore its scope."}
        </div>
      </div>
      <div data-cp-solution-panels className={s.solutionPanels}>
        {items.map(([title, text, bullets, slug], i) => (
          <div
            data-cp-solution-panel
            data-collection-service-panel
            data-cp-compact-panel
            key={title}
            className={s.solutionPanel}
            role="tabpanel"
            id={`collection-services-panel-${i}`}
            aria-labelledby={`collection-services-tab-${i}`}
            hidden={active !== i}
            tabIndex={active === i ? 0 : -1}
          >
            <div data-cp-solution-title className={s.solutionTitle}>
              <Tile name={icons[i]} index={i} />
              <div className={s.solutionTitleText}>
                <h3>{title}</h3>
              </div>
              <span className={s.solutionIndex}>
                {String(i + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <p data-cp-solution-description className={s.solutionDescription}>
              {text}
            </p>
            <ul data-cp-solution-bullets className={s.checkList}>
              {bullets.map((bullet) => (
                <li key={bullet}>
                  <Icon name="check" size={15} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <Link
              prefetch={false}
              href={"/" + slug}
              className={`${s.textLink} ${s.solutionExplore}`}
            >
              Explore service <Icon name="arrow" size={17} />
            </Link>
          </div>
        ))}
      </div>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-collection-service-tabs]{display:none!important}[data-collection-service-workspace]{display:block!important}[data-collection-service-panel][hidden]{display:flex!important}[data-collection-service-panel]{margin-bottom:20px}</style>",
        }}
      />
    </div>
  );
}
