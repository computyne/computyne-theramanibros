'use client';

import { useRef, useState } from 'react';
import Icon from './ManagementIcon';
import { Tile } from './ManagementGraphics';
import s from './dataManagement.module.css';

// Illustrative field labels, not actual customer records or claimed results.
const visuals = [
  { tone:'teal', icon:'user', record:'Account record', fields:['Account ID','Contact role','Business address'], resultIcon:'chart', result:'Customer reporting' },
  { tone:'blue', icon:'box', record:'Product record', fields:['SKU / GTIN','Variant','Category'], resultIcon:'store', result:'Channel readiness' },
  { tone:'orange', icon:'building', record:'Supplier record', fields:['Entity ID','Contact details','Classification'], resultIcon:'entry', result:'Supplier maintenance' },
  { tone:'violet', icon:'layers', record:'Service record', fields:['Service location','Subscriber reference','Status'], resultIcon:'monitor', result:'Operational reporting' },
  { tone:'green', icon:'chart', record:'Market record', fields:['Business profile','Price observation','Reference'], resultIcon:'trend', result:'Benchmarking' },
  { tone:'gold', icon:'card', record:'Authorised record', fields:['Account','Reference','Administrative field'], resultIcon:'lock', result:'Controlled preparation' },
];

function DomainVisual({index}) {
  const v=visuals[index];
  return <div className={`${s.coverageVisual} ${s[v.tone]}`} aria-hidden="true">
    <span className={s.coverageVisualLabel}><i/> ILLUSTRATIVE DATA WORKFLOW</span>
    <div className={s.coverageVisualScene}>
      <div className={s.coverageRecord}>
        <div className={s.coverageRecordHead}><span><Icon name={v.icon} size={18}/></span><b>{v.record}</b></div>
        <div className={s.coverageRecordRows}>{v.fields.map(field=><div key={field}><span>{field}</span><i/><Icon name="check" size={12}/></div>)}</div>
      </div>
      <span className={s.coverageConnector}><Icon name="arrow" size={21}/></span>
      <div className={s.coverageResult}>
        <span className={s.coverageResultIcon}><Icon name={v.resultIcon} size={32}/><span><Icon name="check" size={11}/></span></span>
        <b>{v.result}</b>
      </div>
    </div>
  </div>;
}

export default function ManagementCoverage({rows,features}) {
  const [active,setActive]=useState(0);
  const tabs=useRef([]);
  function move(event,index) {
    let next;
    if(event.key==='Home') next=0;
    else if(event.key==='End') next=rows.length-1;
    else if(event.key==='ArrowRight') next=(index+1)%rows.length;
    else if(event.key==='ArrowLeft') next=(index+rows.length-1)%rows.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({preventScroll:true});
  }
  return <div className={s.coverageExplorer} data-dm-coverage>
    <noscript><style>{'[data-dm-domain-tabs]{display:none!important}[data-dm-domain-panel][hidden]{display:grid!important}[data-dm-domain-panel]{border-top:1px solid #d5e3e7}'}</style></noscript>
    <div className={s.coverageWorkspace}>
      <div className={s.coverageNav} data-dm-domain-tabs>
        <div className={s.coverageNavHeading}><span>EXPLORE DATA DOMAINS</span><span>Select a domain to view its managed fields and business use</span></div>
        <div className={s.coverageTabs} role="tablist" aria-label="Business data domains" aria-orientation="horizontal">
          {rows.map(([name],i)=><button key={name} type="button" id={`dm-domain-tab-${i}`} role="tab" aria-selected={active===i} aria-controls={`dm-domain-panel-${i}`} tabIndex={active===i?0:-1} className={`${s.coverageTab} ${s[visuals[i].tone]}`} ref={el=>{tabs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={event=>move(event,i)}><span className={s.coverageTabIcon}><Icon name={visuals[i].icon} size={22}/></span><span>{name}</span></button>)}
        </div>
      </div>
      <div className={s.coveragePanels}>
        {rows.map(([name,fields,use],i)=><article key={name} id={`dm-domain-panel-${i}`} className={`${s.coveragePanel} ${s[visuals[i].tone]}`} role="tabpanel" aria-labelledby={`dm-domain-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-dm-domain-panel>
          <div className={s.coverageDetail}>
            <div className={s.coverageDetailHeading}><h3>{name}</h3><span>{String(i+1).padStart(2,'0')} / {String(rows.length).padStart(2,'0')}</span></div>
            <dl className={s.coverageDetailGrid}>
              <div><dt><Icon name="entry" size={18}/> Examples of managed fields</dt><dd>{fields}</dd></div>
              <div><dt><Icon name={visuals[i].resultIcon} size={18}/> Business use</dt><dd>{use}</dd></div>
            </dl>
          </div>
          <DomainVisual index={i}/>
        </article>)}
      </div>
    </div>
    <div className={s.coverageDeliveryBand}>
      {features.map((item,i)=><article key={item.title} className={`${s.coverageOutcome} ${s[i===0?'teal':'blue']}`}><div className={s.coverageOutcomeIcon} aria-hidden="true"><Tile name={i===0?'download':'database'} index={i} size={25}/></div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
    </div>
  </div>;
}
