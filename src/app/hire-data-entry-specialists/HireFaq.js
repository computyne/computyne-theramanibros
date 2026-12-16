"use client";

import React from "react";
import s from "./hire.module.css";

const groups = [
  { label: "Role & scope", indices: [0, 2, 8, 11] },
  { label: "Quality & security", indices: [4, 5] },
  { label: "Systems & onboarding", indices: [6, 7, 9] },
  { label: "Engagement & pilot", indices: [1, 3, 10] },
];

// Every answer is included in the initial HTML. Native details retain their
// disclosure behaviour without JavaScript; category tabs enhance that HTML.
export default class HireFaq extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: 0 };
    this.tabs = [];
  }

  select(index, focus = false) {
    if (index < 0 || index >= groups.length) return;
    this.setState({ active: index }, () => {
      if (!focus) return;
      this.tabs[index]?.focus({ preventScroll: true });
      this.tabs[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  move(event, index) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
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
    const { items } = this.props;
    const { active } = this.state;
    return (
      <div className={s.faqTabs} data-hire-entry-faq>
        <div
          className={s.faqTabList}
          role="tablist"
          aria-label="FAQ categories"
          aria-orientation="horizontal"
          data-hire-entry-faq-tabs
        >
          {groups.map((group, index) => (
            <button
              key={group.label}
              type="button"
              role="tab"
              id={`hire-entry-faq-tab-${index}`}
              aria-controls={`hire-entry-faq-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              ref={(element) => {
                this.tabs[index] = element;
              }}
              onClick={() => this.select(index)}
              onKeyDown={(event) => this.move(event, index)}
            >
              {group.label}
            </button>
          ))}
        </div>
        {groups.map((group, index) => (
          <div
            key={group.label}
            className={s.faqPanel}
            id={`hire-entry-faq-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`hire-entry-faq-tab-${index}`}
            hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            data-hire-entry-faq-panel
          >
            <span className={s.faqGroupLabel}>
              {group.label} / {group.indices.length} questions
            </span>
            <div className={s.faqList}>
              {group.indices.map((itemIndex, questionIndex) => (
                <details
                  key={items[itemIndex].question}
                  name={`hire-entry-faq-group-${index}`}
                  open={questionIndex === 0 ? true : undefined}
                >
                  <summary>
                    <h3>{items[itemIndex].question}</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <p>{items[itemIndex].answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>[data-hire-entry-faq-tabs]{display:none!important}[data-hire-entry-faq-panel][hidden]{display:block!important}</style>",
          }}
        />
      </div>
    );
  }
}
