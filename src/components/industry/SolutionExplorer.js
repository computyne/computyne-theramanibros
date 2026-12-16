'use client';
import {useEffect, useRef, useState} from 'react';
import t from './industry.module.css';

export default function SolutionExplorer({items, prefix, children}) {
  const [active, select] = useState(0);
  const refs = useRef([]);
  const panelId = i => prefix + '-solution-' + (i + 1);
  useEffect(() => {
    function followHash() {
      const index = items.findIndex((_, i) => location.hash === '#' + prefix + '-solution-' + (i + 1));
      if (index >= 0) {
        select(index);
        requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
      }
    }
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [prefix, items]);

  function navigate(event, i) {
    const n = items.length;
    const next = {ArrowDown:(i+1)%n, ArrowUp:(i+n-1)%n, Home:0, End:n-1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    refs.current[next]?.focus();
  }
  return <div className={t.explorer}>
    <div className={t.tabs} role="tablist" aria-label="Explore services" aria-orientation="vertical">
      {items.map((name,i) => <button key={name} type="button" role="tab" id={panelId(i)+'-tab'} aria-controls={panelId(i)} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{refs.current[i]=el}} onClick={()=>select(i)} onKeyDown={e=>navigate(e,i)}>{name}<span aria-hidden="true">›</span></button>)}
    </div>
    <div>{children.map((panel,i) => <div className={t.panel} key={items[i]} id={panelId(i)} role="tabpanel" aria-labelledby={panelId(i)+'-tab'} tabIndex={0} hidden={active!==i}>{panel}</div>)}</div>
    <noscript><style>{`.${t.panel}[hidden]{display:block!important}.${t.tabs}{display:none}.${t.explorer}{display:block}`}</style></noscript>
  </div>;
}
