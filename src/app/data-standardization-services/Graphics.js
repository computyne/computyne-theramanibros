import s from './service.module.css';
import FieldMap from './FieldMap';

export function Quality({items}) {
  const samples=[
    ['Mapped field','Approved value set'],
    ['Required fields','Fields populated'],
    ['Exception reason','Decision owner'],
    ['Matched ID','Sample review'],
    ['Target template','Import result'],
    ['Source record','Rule reference'],
  ];
  const groups=items.map(([name,description],i)=>({name,description,sample:
    <div className={s.formFields}>{samples[i].map(label=><div key={label}><span>{label}</span><i aria-hidden="true"/></div>)}</div>
  }));
  return <section className={s.tinted} id="quality-controls" aria-labelledby="quality-heading"><div className={s.wrap}>
    <header className={s.featureHeading}><div><span className={s.eyebrow}>Quality controls</span>
      <h2 id="quality-heading">Quality Assurance and Record-Level Traceability</h2></div>
      <p>Set acceptance thresholds with the data owner. A batch review links each check to its source, mapping rule and exception decision.</p></header>
    <FieldMap title="Batch review" kind="Quality worksheet" caption="Acceptance checks agreed for each batch"
      legend="What each check measures" groups={groups}/>
  </div></section>;
}
