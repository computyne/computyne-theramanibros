import FieldMap, {FieldLines, MapStatus, RuledTable} from './FieldMap';
import Icon from './Icon';
import s from './service.module.css';

export function EntryMethods({data}) {
  const icons=['technology','documents','capture','experts'];
  return <section className={s.methodsSection}><div data-cp-wrap className={s.wrap}>
    <span data-cp-label className={s.eyebrow}>Capture methods</span><h2>{data.title}</h2>
    <div data-cp-grid className={s.methodsGrid}>{data.rows.map(([name,use,check],i)=><article key={name}>
      <Icon name={icons[i]}/><h3>{name}</h3><p>{use}.</p><dl><dt>{data.columns[2]}</dt><dd>{check}.</dd></dl>
    </article>)}</div><p className={s.matrixNote}>{data.note}</p>
  </div></section>;
}

export function ExceptionExample({data}) {
  const fields=[
    ['Invoice reference','One character is unclear','Compare with the approved reference record.'],
    ['Delivery date','04/05 can mean 4 May or April 5','Check the source’s date convention.'],
    ['Quantity','A handwritten figure differs from the typed total','Hold the value for an authorised decision.'],
  ];
  return <section className={s.matrixSection}><div data-cp-wrap className={s.wrap}><div className={s.exampleLayout}>
    <div><span data-cp-label className={s.eyebrow}>Exception handling</span><h2>{data.title}</h2>{data.body.map(line=><p key={line}>{line}</p>)}</div>
    <article className={s.exampleSheet}><div className={s.sheetBar}><span>Scanned delivery form</span><span>Illustrative review</span></div>
      {fields.map(([name,issue,action])=><div key={name} className={s.fieldReview}><Icon name="visibility"/><div><h3>{name}</h3><strong>{issue}</strong><p>{action}</p></div></div>)}
    </article>
  </div></div></section>;
}

export function Process({heading,steps}) {
  const icons=['define','capture','validate','experts','deliver'];
  return <section className={s.opsProcess+' '+s.opsSection}><div className={s.opsWrap}>
    <div className={s.opsProcessHead}><span className={s.opsEyebrow}>Our process</span><h2>{heading}</h2></div>
    <ol className={s.opsDeliveryTimeline}>{steps.map(([name,body],i)=><li key={name}><div className={s.opsTimelinePoint}><span>{String(i+1).padStart(2,'0')}</span><Icon name={icons[i]}/></div><div className={s.opsTimelineCopy}><h3>{name}</h3><p>{body}</p></div></li>)}</ol>
  </div></section>;
}

export function Quality({data}) {
  const samples = [
    <div className={s.sheetRatio}><span>Correct reviewed fields</span><span>Total audited fields</span></div>,
    <FieldLines labels={['Required fields', 'Populated fields']}/>,
    <RuledTable columns={['Record ID', 'Exception', 'Owner']}/>,
    <FieldLines labels={['Accepted records', 'Rejected records']}/>,
    <MapStatus label="Batch delivery" value="Compare the agreed cut-off with the delivery timestamp."/>,
  ];
  const groups = data.rows.map(([name, description], index) => ({name, description, sample: samples[index]}));
  return <section className={s.acceptanceSection} id="quality-controls" aria-labelledby="acceptance-title">
    <div data-cp-wrap className={s.wrap}>
      <header className={s.featureHeading}>
        <div><span data-cp-label className={s.eyebrow}>Quality controls</span><h2 id="acceptance-title">{data.title}</h2></div>
        <p>{data.body}</p>
      </header>
      <FieldMap title="Batch review" kind="Acceptance record" caption="Checks recorded against a batch"
        legend="Acceptance criteria" groups={groups}/>
      <p className={s.sectionFootnote}>{data.note}</p>
    </div>
  </section>;
}

export function SystemHandoff({data,children}) {
  return <section className={s.methodsSection}><div data-cp-wrap className={s.wrap}><div className={s.exampleLayout}>
    <div><span data-cp-label className={s.eyebrow}>Delivery options</span><h2>{data.title}</h2>{data.body.map(text=><p key={text}>{text}</p>)}</div>
    <div className={s.deliveryPanel}><h3>From checked fields to accepted records</h3>
      <ol>{[['define','Map the fields','Confirm data types, field order and record identifiers.'],['validate','Test the handoff','Check a sample against the agreed template or system.'],['deliver','Deliver the batch','Return accepted records with any rejects and correction references.']].map(([icon,title,copy])=><li key={title}><Icon name={icon}/><div><strong>{title}</strong><p>{copy}</p></div></li>)}</ol>
    </div>
  </div>{children}</div></section>;
}

export function Security({data}) {
  const titles = ['Source permissions', 'Transfer and access', 'Record retention', 'Sensitive information'];
  const samples = [
    <FieldLines labels={['Approved sources', 'Processing purpose']}/>,
    <RuledTable columns={['Role', 'Transfer channel', 'Access']}/>,
    <FieldLines labels={['Retention period', 'Deletion owner']}/>,
    <MapStatus label="Handling review" value="Record category, applicable terms and review owner"/>,
  ];
  const groups = data.checks.map((description, i) => ({name: titles[i], description, sample: samples[i]}));
  return <section className={s.securitySection} id="processing-responsibilities" aria-labelledby="responsibility-heading">
    <div data-cp-wrap className={s.wrap}>
      <header className={s.featureHeading}>
        <div><span data-cp-label className={s.eyebrow}>Processing responsibilities</span>
          <h2 id="responsibility-heading">{data.title}</h2></div><p>{data.intro}</p>
      </header>
      <FieldMap title="Processing record" kind="Control map" caption="Processing controls agreed during onboarding"
        legend="Control areas and responsibilities" groups={groups}/>
      <p className={s.sectionFootnote}>{data.note}</p>
    </div>
  </section>;
}
