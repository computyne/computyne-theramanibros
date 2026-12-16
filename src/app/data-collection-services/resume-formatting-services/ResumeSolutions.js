'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './ResumeIcon';
import s from './base.module.css';

const icons = ["verify", "invoice", "entry", "layers", "clock", "ai"];
const tones = ["teal", "blue", "violet", "green", "orange", "gold", "teal", "blue"];

// Server-rendered children contain every original service paragraph and list.
// Only tab selection is client-side; nothing is fetched or generated on click.
export default function ResumeSolutions({ items, panels }) {
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const tabs = useRef([]);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const update = () => setHorizontal(media.matches);
    update();
    const initial = items.findIndex(item => `#${item.slug}` === window.location.hash);
    if(initial >= 0) setActive(initial);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  function move(event, index) {
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === (horizontal ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % items.length;
    else if (event.key === (horizontal ? 'ArrowLeft' : 'ArrowUp')) next = (index + items.length - 1) % items.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return <div className={s.solutionsWorkspace}>
    <div className={s.solutionsNavigation}>
      <div className={s.railHeading}><span>EXPLORE OUR SERVICES</span><span>{String(items.length).padStart(2, '0')}</span></div>
      <div className={s.solutionsRail} role="tablist" aria-label="Resume and CV formatting services" aria-orientation={horizontal ? 'horizontal' : 'vertical'}>
        {items.map((item, i) => <button key={item.title} type="button" role="tab"
          id={`resume-service-tab-${i}`} aria-controls={`resume-service-panel-${i}`}
          aria-selected={active === i} tabIndex={active === i ? 0 : -1}
          ref={el => { tabs.current[i] = el; }}
          onClick={() => setActive(i)} onKeyDown={event => move(event, i)}>
          <span className={s.railIcon}><Icon name={icons[i]} size={20}/></span>
          <span className={s.railText}>{item.title}</span>
          <span className={s.railArrow} aria-hidden="true"><Icon name="arrow" size={15}/></span>
        </button>)}
      </div>
      <div className={s.railHint}>{horizontal ? 'Swipe to explore all services.' : 'Select a service to explore its scope.'}</div>
    </div>
    <div className={s.solutionPanels}>
      {items.map((item, i) => <article key={item.title} role="tabpanel"
        id={`resume-service-panel-${i}`} aria-labelledby={`resume-service-tab-${i}`}
        hidden={active !== i} tabIndex={active === i ? 0 : -1}
        className={`${s.solutionPanel} ${s[tones[i]]}`}>
        <div className={s.solutionTitle}>
          <span className={s.tileIcon}><Icon name={icons[i]}/></span>
          <div className={s.solutionTitleText}><h3 id={item.slug}>{item.title}</h3></div>
          <span className={s.solutionIndex}>{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        </div>
        {panels[i]}
        <div className={s.solutionFlow} aria-label="Service workflow">
          {item.flow.map((label, j) => <div key={label}>
            <span className={s.flowSymbol}><Icon name={j === 0 ? 'invoice' : j === 1 ? icons[i] : 'verify'} size={18}/></span>
            <span>{label}</span>
            {j < item.flow.length - 1 && <span className={s.flowArrow} aria-hidden="true"><Icon name="arrow" size={15}/></span>}
          </div>)}
        </div>
      </article>)}
    </div>
    <noscript dangerouslySetInnerHTML={{__html:'<style>[id^="resume-service-panel-"][hidden]{display:block!important}</style>'}}/>
  </div>;
}
