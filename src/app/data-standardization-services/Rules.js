'use client';

import {useRef, useState} from 'react';
import s from './service.module.css';

const examples = [
  {
    title: 'Country codes', field: 'Country', source: 'U.S.A.', target: 'US',
    rule: 'Use the approved country dictionary.', owner: 'Customer data owner',
    detail: 'Map US and U.S.A. to the same code when the customer dictionary lists them as equivalents.',
  },
  {
    title: 'Measurement units', field: 'Product weight', source: '2.5 kg', target: '2500 g',
    rule: 'Multiply kilograms by 1,000. Store grams.', owner: 'Product data owner',
    detail: 'Convert a weight when the source includes the unit and the target field specifies grams.',
  },
  {
    title: 'Ambiguous dates', field: 'Order date', source: '04/05/2026', target: 'Awaiting date convention',
    rule: 'Confirm day/month order before formatting.', owner: 'Source system owner', review: true,
    detail: 'Both 4 May and April 5 fit this value. Keep the original date until its source convention is confirmed.',
  },
  {
    title: 'Currency symbols', field: 'Transaction amount', source: '$1,250', target: 'Currency unconfirmed',
    rule: 'Preserve the amount and request a currency code.', owner: 'Finance data owner', review: true,
    detail: 'A dollar sign alone leaves the currency unclear. Currency conversion also needs an agreed rate and date.',
  },
  {
    title: 'Status values', field: 'Account status', source: 'Active / Enabled / 1', target: 'Awaiting status definition',
    rule: 'Confirm what each value means in its application.', owner: 'Application owner', review: true,
    detail: 'Approve the meaning of each source status before assigning a shared account status code.',
  },
];

export default function Rules() {
  const [selected, setSelected] = useState(0);
  const controls = useRef([]);
  function navigate(event, index) {
    const n = examples.length;
    const next = {ArrowDown:(index+1)%n, ArrowRight:(index+1)%n, ArrowUp:(index+n-1)%n,
      ArrowLeft:(index+n-1)%n, Home:0, End:n-1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    controls.current[next]?.focus();
  }

  return <section className={s.section} aria-labelledby="rules-heading" id="conversion-rules">
    <div data-cp-wrap className={s.wrap}>
      <header className={s.featureHeading}><div><span data-cp-label className={s.eyebrow}>Source to target</span>
        <h2 id="rules-heading">How Business Rules Prevent Incorrect Conversions</h2></div>
        <p>Select a field to inspect its source value, target handling and approval owner.</p>
      </header>
      <div className={s.ruleLayout}>
        <div className={s.ruleControls} role="tablist" aria-label="Example conversion rules" aria-orientation="vertical">
          {examples.map((item, i) => <button key={item.field} type="button" role="tab"
            id={'rule-tab-'+i} aria-controls={'rule-panel-'+i} aria-selected={i===selected}
            ref={node=>{controls.current[i]=node;}} tabIndex={i===selected ? 0 : -1}
            onClick={()=>setSelected(i)} onKeyDown={event=>navigate(event,i)}>
            <span aria-hidden="true">{String.fromCharCode(65+i)}</span>
            <span><strong>{item.title}</strong><small>{item.detail}</small></span>
          </button>)}
        </div>
        <div className={s.ruleSheets}>{examples.map((item,i)=><div role="tabpanel"
          id={'rule-panel-'+i} aria-labelledby={'rule-tab-'+i} key={item.field} hidden={selected!==i} tabIndex={0}>
          <figure className={s.sheetStage}>
            <div className={s.mapSheet}>
              <div className={s.sheetHeading}><strong>Mapping rule</strong><span>Field dictionary</span></div>
              <div className={s.ruleField}><span className={s.sheetLetter} aria-hidden="true">{String.fromCharCode(65+i)}</span>
                <small>Source field</small><b>{item.field}</b></div>
              <dl className={s.ruleDefinition}>
                <div><dt>Source value</dt><dd><code>{item.source}</code></dd></div>
                <div><dt>Target handling</dt><dd><code>{item.target}</code></dd></div>
                <div><dt>Transformation rule</dt><dd>{item.rule}</dd></div>
                <div><dt>Approval owner</dt><dd>{item.owner}</dd></div>
              </dl>
              <div className={item.review?s.reviewStamp:s.mappedStamp}>{item.review?'Hold for review':'Mapped under the example rule'}</div>
            </div>
            <figcaption>Illustrative source-to-target specification</figcaption>
          </figure>
        </div>)}</div>
      </div>
    </div>
  </section>;
}
