"use client";

import React from "react";
import s from "./design.module.css";

const groups = [
  { label: "Service & scope", indices: [0, 1, 2, 4, 10] },
  { label: "Quality & security", indices: [3, 6] },
  { label: "Delivery & outcomes", indices: [5, 7, 8, 9] },
  { label: "Pricing", indices: [11] },
];

export default class ResearchFaq extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: 0 };
    this.tabs = [];
  }
  select(index, focus = false) {
    this.setState({ active: index }, () => {
      if (focus) this.tabs[index]?.focus({ preventScroll: true });
    });
  }
  move(event, index) {
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft")
      next = (index + groups.length - 1) % groups.length;
    else return;
    event.preventDefault();
    this.select(next, true);
  }
  render() {
    const { items } = this.props,
      { active } = this.state;
    return (
      <div className={s.faqTabs} data-research-faq>
        <div
          className={s.faqTabList}
          role="tablist"
          aria-label="FAQ categories"
          aria-orientation="horizontal"
          data-research-faq-tabs
        >
          {groups.map((group, i) => (
            <button
              key={group.label}
              type="button"
              role="tab"
              id={`research-faq-tab-${i}`}
              aria-controls={`research-faq-panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={(el) => {
                this.tabs[i] = el;
              }}
              onClick={() => this.select(i)}
              onKeyDown={(event) => this.move(event, i)}
            >
              {group.label}
            </button>
          ))}
        </div>
        {groups.map((group, i) => (
          <div
            key={group.label}
            className={s.faqPanel}
            id={`research-faq-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`research-faq-tab-${i}`}
            hidden={active !== i}
            tabIndex={active === i ? 0 : -1}
            data-research-faq-panel
          >
            <span className={s.faqGroupLabel}>
              {group.label} / {group.indices.length} questions
            </span>
            <div className={s.faqList}>
              {group.indices.map((index, j) => (
                <details
                  className={s.faqItem}
                  key={items[index].question}
                  name={`research-faq-group-${i}`}
                  open={j === 0 ? true : undefined}
                >
                  <summary>
                    <h3>{items[index].question}</h3>
                    <span className={s.faqPlus} aria-hidden="true" />
                  </summary>
                  <p>{items[index].answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>[data-research-faq-panel][hidden]{display:block!important}[data-research-faq-tabs]{display:none!important}</style>`,
          }}
        />
      </div>
    );
  }
}
