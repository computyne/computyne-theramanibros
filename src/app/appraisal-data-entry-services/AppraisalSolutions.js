'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './AppraisalIcon';
import {serviceVisuals, Tile} from './AppraisalGraphics';
import s from './appraisalDataEntry.module.css';

// Every panel is rendered on the server, including its description, bullets and link.
// The client only changes which panel is visible. No service copy is fetched on click.
export default function AppraisalSolutions({ items }) {
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const tabs = useRef([]);
  const count = String(items.length).padStart(2, '0');

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1000px)');
    const update = () => setHorizontal(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  function select(index) {
    setActive(index);
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: 'appraisal_data_entry_service_tab_select',
        service: items[index].title,
        page_path: '/appraisal-data-entry-services',
      });
    } catch {}
  }

  function move(event, index) {
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === (horizontal ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % items.length;
    else if (event.key === (horizontal ? 'ArrowLeft' : 'ArrowUp')) next = (index + items.length - 1) % items.length;
    else return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
    if (horizontal) tabs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
  }

  function trackLink(item) {
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: 'appraisal_data_entry_service_click', service: item.title, destination: item.href,
      });
    } catch {}
  }

  return <div data-cp-solution-workspace className={s.solutionsWorkspace} data-appraisal-service-workspace>
    <noscript><style>{'[data-appraisal-service-tabs]{display:none!important}[data-appraisal-service-panel][hidden]{display:flex!important}[data-appraisal-service-panel]{border-bottom:1px solid #d6e3e7}[data-appraisal-service-workspace]{display:block!important}'}</style></noscript>
    <div data-cp-solution-nav className={s.solutionsNavigation} data-appraisal-service-tabs>
      <div data-cp-rail-heading className={s.railHeading}><span>EXPLORE OUR SERVICES</span><span>{count}</span></div>
      <div data-cp-solution-rail className={s.solutionsRail} role="tablist" aria-label="Appraisal data entry services" aria-orientation={horizontal ? 'horizontal' : 'vertical'}>
        {items.map((item, i) => <button key={item.title} type="button" role="tab"
          id={`appraisal-service-tab-${i}`} aria-controls={`appraisal-service-panel-${i}`} aria-selected={active === i}
          tabIndex={active === i ? 0 : -1} ref={el => { tabs.current[i] = el; }}
          onClick={() => select(i)} onKeyDown={event => move(event, i)}>
          <span className={s.railIcon}><Icon name={serviceVisuals[i][0]} size={20}/></span>
          <span className={s.railText}>{item.title}</span>
          <span data-cp-rail-arrow className={s.railArrow} aria-hidden="true"><Icon name="arrow" size={15}/></span>
        </button>)}
      </div>
      <div data-cp-rail-hint className={s.railHint}>{horizontal ? 'Swipe or scroll to explore all six services.' : 'Select a service to explore its scope.'}</div>
    </div>
    <div data-cp-solution-panels className={s.solutionPanels}>
      {items.map((item, i) => {
        const [icon, , from, step, to] = serviceVisuals[i];
        return <article data-cp-solution-panel data-cp-compact-panel key={item.title} role="tabpanel" id={`appraisal-service-panel-${i}`} aria-labelledby={`appraisal-service-tab-${i}`}
          hidden={active !== i} tabIndex={active === i ? 0 : -1} data-appraisal-service-panel className={s.solutionPanel}>
          <div data-cp-solution-title className={s.solutionTitle}>
            <Tile name={icon} index={i} size={24}/>
            <div className={s.solutionTitleText}><span>YOUR APPRAISAL DATA WORKFLOW</span><h3>{item.title}</h3></div>
            <span data-cp-solution-index className={s.solutionIndex}>{String(i + 1).padStart(2, '0')} / {count}</span>
          </div>
          <p data-cp-solution-description className={s.solutionDescription}>{item.text}</p>
          <ul data-cp-solution-bullets className={s.checkList}>{item.bullets.map(text => <li key={text}><Icon name="check" size={15}/><span>{text}</span></li>)}</ul>
          
          {item.href && <Link className={`${s.explore} ${s.solutionExplore}`} href={item.href} onClick={() => trackLink(item)}>{item.link}<Icon name="arrow" size={17}/></Link>}
          <div data-cp-solution-flow className={s.solutionFlow} aria-hidden="true">
            {[from, step, to].map((label, j) => <div key={label}>
              <Tile name={j === 0 ? 'entry' : j === 1 ? icon : 'verify'} index={i} size={17}/><span>{label}</span>
              {j < 2 && <span className={s.flowArrow}><Icon name="arrow" size={15}/></span>}
            </div>)}
          </div>
        </article>;
      })}
    </div>
  </div>;
}
