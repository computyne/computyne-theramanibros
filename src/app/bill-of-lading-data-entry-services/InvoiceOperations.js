import Icon from './HireIcon';
import s from './service.module.css';

function Label({children}) {
  return <span className={s.opsEyebrow}>{children}</span>;
}

export function InvoiceTypes({coverage, matching}) {
  return <section className={`${s.opsSection} ${s.opsTypes}`} aria-labelledby="bol-types-heading">
    <div className={s.opsWrap}>
      <div className={s.opsTypesLead}>
        <div className={s.opsLeadCopy}><Label>FREIGHT DOCUMENTS &amp; VALIDATION</Label><h2 id="bol-types-heading">{coverage.title}</h2><p>{coverage.body}</p></div>
        <div className={s.opsIntakeGraphic} aria-hidden="true">
          <div className={s.opsIntakeCaption}><span>DOCUMENT INTAKE</span><Icon name="capture"/></div>
          <div className={s.opsIntakeSources}>{['PDF', 'Scans', 'Images', 'Exports', 'EDI', 'Carrier portals'].map((name, i) => <span key={name}><Icon name={['documents','capture','creative','entry','management','seller'][i]}/>{name}</span>)}</div>
          <div className={s.opsIntakeConvergence}><i/><i/><i/></div>
          <div className={s.opsIntakeRecord}><Icon name="define"/><div><strong>Structured shipment record</strong><span>Fields, references and processing status</span></div></div>
        </div>
      </div>
      <div className={s.opsCoverageRegister}>
        <div className={s.opsRegisterHeader}><span>{coverage.columns?.[0] || 'Invoice category'}</span><span>{coverage.columns?.[1] || 'Typical processing requirements'}</span></div>
        {coverage.rows.map(([name, body], i) => <article className={s.opsCoverageRow} key={name}><div><Icon name={['order','documents','forwarding','trade'][i]}/><h3>{name}</h3></div><p>{body}</p></article>)}
      </div>
      <div className={s.opsMatching}>
        <div className={s.opsMatchingIntro}><div><Label>DOCUMENT ROLES</Label><h3>{matching.title}</h3></div><p>{matching.body}</p></div>
        <div className={s.opsComparisonLabels}><span>{matching.columns?.[0] || 'Workflow'}</span><span>{matching.columns?.[1] || 'What is checked'}</span></div>
        <div data-cp-grid className={s.opsMatchingGrid}>{matching.rows.map(([name, body], i) => <article key={name} className={s.opsMatchingPath}><Icon name={['documents','trade','validate','cost'][i]}/><h4>{name}</h4><p>{body}</p></article>)}</div>
      </div>
    </div>
  </section>;
}

function InvoiceAnatomy() {
  return <div className={s.opsAnatomyStage} aria-hidden="true">
    <div className={s.opsPaperShadow}/>
    <div className={s.opsInvoicePaper}>
      <div className={s.opsPaperHeader}><span>BILL OF LADING</span><span>FIELD MAP</span></div>
      <div className={s.opsPaperSection}>
        <span className={s.opsPaperMarker}>A</span>
        <div className={s.opsPaperIdentity}><div><small>Shipper</small><i/></div><div><small>BOL number</small><i/></div><div><small>Carrier</small><i/></div><div><small>Destination</small><i/></div></div>
      </div>
      <div className={`${s.opsPaperSection} ${s.opsPaperItems}`}>
        <span className={s.opsPaperMarker}>B</span>
        <div className={s.opsPaperItemHead}><span>Description</span><span>Qty</span><span>Weight</span></div>
        {[0, 1, 2].map(row => <div className={s.opsPaperItemRow} key={row}><i/><i/><i/></div>)}
      </div>
      <div className={`${s.opsPaperSection} ${s.opsPaperAmounts}`}>
        <span className={s.opsPaperMarker}>C</span>
        <div><span>Container</span><i/></div><div><span>Seal ID</span><i/></div><div><strong>Route</strong><i/></div>
      </div>
      <div className={`${s.opsPaperSection} ${s.opsPaperStatus}`}><span className={s.opsPaperMarker}>D</span><Icon name="visibility"/><div><span>Processing status</span><small>Match • Exception • Approval</small></div></div>
    </div>
    <span className={s.opsAnatomyCaption}>Source document to structured fields</span>
  </div>;
}

export function CapturedData({capture}) {
  return <section className={`${s.opsSection} ${s.opsCapture}`} aria-labelledby="bol-capture-heading"><div className={s.opsWrap}>
    <div className={s.opsCaptureHead}><Label>BOL FIELD MAP</Label><h2 id="bol-capture-heading">{capture.title}</h2><p>{capture.body}</p></div>
    <div data-cp-grid className={s.opsCaptureGrid}>
      <InvoiceAnatomy/>
      <div className={s.opsCaptureDirectory}>
        <div className={s.opsFieldDirectoryHeader}><span>{capture.columns?.[0] || 'Field group'}</span><span>{capture.columns?.[1] || 'Examples'}</span></div>
        {capture.rows.map(([name, body], i) => <article className={s.opsCaptureField} key={name}><span className={s.opsFieldMarker} aria-hidden="true">{String.fromCharCode(65 + i)}</span><div><h3>{name}</h3><p>{body}</p></div></article>)}
      </div>
    </div>
    {capture.note && <p className={s.opsCaptureNote}><Icon name="visibility"/><span>{capture.note}</span></p>}
  </div></section>;
}

export function InvoicePlatforms({heading, platforms, children}) {
  const [title, ...body] = Array.isArray(heading) ? heading : [heading];
  return <section className={`${s.opsSection} ${s.opsPlatforms}`} aria-labelledby="bol-platforms-heading"><div className={s.opsWrap}>
    <div data-cp-grid className={s.opsPlatformGrid}>
      <div className={s.opsPlatformIntro}><Label>SYSTEMS AND FORMATS</Label><h2 id="bol-platforms-heading">{title}</h2>{body.map(text => <p key={text}>{text}</p>)}
        <div className={s.opsIntegrationMap} aria-hidden="true">
          <div className={s.opsIntegrationSource}><Icon name="documents"/><span>Validated BOL data</span></div>
          <div className={s.opsIntegrationTrunk}/>
          <div className={s.opsIntegrationControls}><span>Field mappings</span><span>Authorised access</span><span>Delivery method</span></div>
          <div className={s.opsIntegrationOutput}><Icon name="trade"/><span>Your agreed system workflow</span></div>
        </div>
      </div>
      <div className={s.opsSystemDirectory}>
        <div className={s.opsDirectoryHeading}><span>DELIVERY OPTIONS</span><Icon name="technology"/></div>
        <div className={s.opsDirectoryColumnLabels}><span>Category</span><span>Implementation scope</span></div>
        <div className={s.opsSystemGroups}>{platforms.map(([name, detail, tools], i) => <article className={s.opsSystemGroup} key={name}><div className={s.opsSystemTitle}><Icon name={['management','cost','validate','order','documents','trade'][i]}/><h3>{name}</h3></div>{detail && <p>{detail}</p>}{tools && <p>{tools}</p>}</article>)}</div>
      </div>
    </div>
    {children && <div className={s.opsSectionFooter}>{children}</div>}
  </div></section>;
}

export function InvoiceProcess({heading, steps, note}) {
  return <section className={`${s.opsSection} ${s.opsProcess}`} aria-labelledby="bol-process-heading"><div className={s.opsWrap}>
    <div className={s.opsProcessHead}><Label>OUR PROCESS</Label><h2 id="bol-process-heading">{heading}</h2></div>
    <ol className={s.opsDeliveryTimeline}>{steps.map(([name, body], i) => <li key={name}><div className={s.opsTimelinePoint}><span>{String(i + 1).padStart(2, '0')}</span><Icon name={['define','capture','validate','experts','deliver'][i]}/></div><div className={s.opsTimelineCopy}><h3>{name}</h3><p>{body}</p></div></li>)}</ol>
    {note && <p className={s.opsProcessNote}><span className={s.opsNoteRule} aria-hidden="true"/>{note}</p>}
  </div></section>;
}

function AuditMark() {
  return <div className={s.opsAuditMark} aria-hidden="true"><div className={s.opsAuditSheet}><span>CONTROL REVIEW</span><div><i/><Icon name="validate"/></div><div><i/><Icon name="validate"/></div><div><i/><Icon name="visibility"/></div></div><div className={s.opsAuditSeal}><Icon name="security"/></div></div>;
}

export function InvoiceQuality({quality}) {
  const paths = [['Source document', 'Captured fields'], ['Access permissions', 'Retention rules'], ['Exceptions', 'Authorised decision']];
  return <section className={`${s.opsSection} ${s.opsQuality}`} aria-labelledby="bol-quality-heading"><div className={s.opsWrap}>
    <div className={s.opsQualityHead}><div><Label>QUALITY AND RESPONSIBILITIES</Label><h2 id="bol-quality-heading">{quality.title}</h2><p>{quality.body}</p></div><AuditMark/></div>
    <div className={s.opsControlMatrix}><div className={s.opsMatrixToolbar}><Icon name="define"/><span>BOL CONTROL REVIEW</span><span>Source • Review • Evidence</span></div>
      <table><thead><tr><th scope="col">{quality.columns?.[0] || 'Control area'}</th><th scope="col">{quality.columns?.[1] || 'Processing approach'}</th></tr></thead><tbody>{quality.rows.map(([name, body], i) => <tr key={name}><th scope="row"><h3>{name}</h3><div data-cp-grid className={s.opsControlTrack} aria-hidden="true"><span>{paths[i]?.[0]}</span><i/><span>{paths[i]?.[1]}</span></div></th><td><p>{body}</p></td></tr>)}</tbody></table>
    </div>
  </div></section>;
}

function Formula({index}) {
  const ratios = {
    0: ['Correct audited fields', 'All audited fields'],
    1: ['Completed or flagged fields', 'Required fields'],
    4: ['First-pass accepted records', 'Delivered records'],
  };
  if (ratios[index]) return <div className={s.opsFraction} aria-hidden="true"><span>{ratios[index][0]}</span><span>{ratios[index][1]}</span></div>;
  if (index === 3) return <div className={s.opsCycleFormula} aria-hidden="true"><div><span>Agreed intake</span><i/><span>Output milestone</span></div><small>External waiting time separate</small></div>;
  return <div className={s.opsExceptionFormula} aria-hidden="true"><span>Flagged records</span><span> ÷ </span><span>Processed records</span></div>;
}

export function InvoicePerformance({performance}) {
  return <section className={`${s.opsSection} ${s.opsPerformance}`} aria-labelledby="bol-performance-heading"><div className={s.opsWrap}>
    <div className={s.opsPerformanceHead}><div><Label>PERFORMANCE MEASUREMENT</Label><h2 id="bol-performance-heading">{performance.title}</h2><p>{performance.body}</p></div><div className={s.opsMeasurementKey} aria-hidden="true"><span>Defined scope</span><span>Agreed sample</span><span>Comparable periods</span></div></div>
    <div className={s.opsMeasurementLedger}><table><thead><tr><th scope="col">{performance.columns?.[0] || 'KPI'}</th><th scope="col">Measurement logic</th><th scope="col">{performance.columns?.[1] || 'Agreed measurement'}</th></tr></thead><tbody>{performance.rows.map(([name, body], i) => <tr key={name}><th scope="row"><span className={s.opsMetricIcon}><Icon name={['focus','validate','speed','visibility','cost'][i]}/></span><h3>{name}</h3></th><td><Formula index={i}/></td><td><p>{body}</p></td></tr>)}</tbody></table></div>
  </div></section>;
}
