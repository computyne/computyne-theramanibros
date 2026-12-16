import Icon from './HireIcon';
import s from './invoiceOperations.module.css';

function Label({children}) {
  return <span data-cp-label className={s.eyebrow}>{children}</span>;
}

function DocumentToken({name, kind = 'invoice'}) {
  return <div className={s.documentToken}>
    <div className={`${s.miniDocument} ${kind === 'approval' ? s.approvalDocument : ''}`}>
      <span className={s.documentCorner}/>
      <Icon name={kind === 'approval' ? 'validate' : kind === 'receipt' ? 'inventory' : 'documents'}/>
      <i/><i/><i/>
    </div>
    <span>{name}</span>
  </div>;
}

function DocumentRelationship({index}) {
  const documents = [
    [['Invoice', 'invoice'], ['Purchase order', 'order']],
    [['Invoice', 'invoice'], ['Purchase order', 'order'], ['Goods receipt', 'receipt']],
    [['Invoice', 'invoice'], ['Supporting evidence', 'receipt'], ['Authorised approval', 'approval']],
  ][index] || [];
  return <div className={s.documentRelationship} aria-hidden="true">{documents.map(([name, kind], i) => <div className={s.relationshipItem} key={name}>
    {i > 0 && <span className={s.relationshipLine}/>}
    <DocumentToken name={name} kind={kind}/>
  </div>)}</div>;
}

export function InvoiceTypes({coverage, matching}) {
  return <section className={`${s.section} ${s.types}`} aria-labelledby="invoice-types-heading">
    <div data-cp-wrap className={s.wrap}>
      <div className={s.typesLead}>
        <div className={s.leadCopy}><Label>INVOICE COVERAGE &amp; VALIDATION</Label><h2 id="invoice-types-heading">{coverage.title}</h2><p>{coverage.body}</p></div>
        <div className={s.intakeGraphic} aria-hidden="true">
          <div className={s.intakeCaption}><span>DOCUMENT INTAKE</span><Icon name="capture"/></div>
          <div className={s.intakeSources}>{['PDF', 'Scans', 'Images', 'Email', 'EDI', 'Supplier portals'].map((name, i) => <span key={name}><Icon name={['documents','capture','creative','entry','management','seller'][i]}/>{name}</span>)}</div>
          <div className={s.intakeConvergence}><i/><i/><i/></div>
          <div className={s.intakeRecord}><Icon name="define"/><div><strong>Structured invoice record</strong><span>Fields, references and processing status</span></div></div>
        </div>
      </div>
      <div className={s.coverageRegister}>
        <div className={s.registerHeader}><span>{coverage.columns?.[0] || 'Invoice category'}</span><span>{coverage.columns?.[1] || 'Typical processing requirements'}</span></div>
        {coverage.rows.map(([name, body], i) => <article className={s.coverageRow} key={name}><div><Icon name={['order','documents','forwarding','trade'][i]}/><h3>{name}</h3></div><p>{body}</p></article>)}
      </div>
      <div className={s.matching}>
        <div className={s.matchingIntro}><div><Label>CONTROL PATHS</Label><h3>{matching.title}</h3></div><p>{matching.body}</p></div>
        <div className={s.comparisonLabels}><span>{matching.columns?.[0] || 'Workflow'}</span><span>{matching.columns?.[1] || 'What is checked'}</span></div>
        <div data-cp-grid className={s.matchingGrid}>{matching.rows.map(([name, body], i) => <article key={name} className={s.matchingPath}><DocumentRelationship index={i}/><h4>{name}</h4><p>{body}</p></article>)}</div>
      </div>
    </div>
  </section>;
}

function InvoiceAnatomy() {
  return <div className={s.anatomyStage} aria-hidden="true">
    <div className={s.paperShadow}/>
    <div className={s.invoicePaper}>
      <div className={s.paperHeader}><span>INVOICE</span><span>FIELD MAP</span></div>
      <div className={s.paperSection}>
        <span className={s.paperMarker}>A</span>
        <div className={s.paperIdentity}><div><small>Supplier ID</small><i/></div><div><small>Invoice number</small><i/></div><div><small>PO reference</small><i/></div><div><small>Currency</small><i/></div></div>
      </div>
      <div className={`${s.paperSection} ${s.paperItems}`}>
        <span className={s.paperMarker}>B</span>
        <div className={s.paperItemHead}><span>Description</span><span>Qty</span><span>Unit price</span></div>
        {[0, 1, 2].map(row => <div className={s.paperItemRow} key={row}><i/><i/><i/></div>)}
      </div>
      <div className={`${s.paperSection} ${s.paperAmounts}`}>
        <span className={s.paperMarker}>C</span>
        <div><span>Subtotal</span><i/></div><div><span>Tax</span><i/></div><div><strong>Total</strong><i/></div>
      </div>
      <div className={`${s.paperSection} ${s.paperStatus}`}><span className={s.paperMarker}>D</span><Icon name="visibility"/><div><span>Processing status</span><small>Match • Exception • Approval</small></div></div>
    </div>
    <span className={s.anatomyCaption}>Source document to structured fields</span>
  </div>;
}

export function CapturedData({capture}) {
  return <section className={`${s.section} ${s.capture}`} aria-labelledby="invoice-capture-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.captureHead}><Label>THE INVOICE, FIELD BY FIELD</Label><h2 id="invoice-capture-heading">{capture.title}</h2></div>
    <div data-cp-grid className={s.captureGrid}>
      <InvoiceAnatomy/>
      <div className={s.captureDirectory}>
        <div className={s.fieldDirectoryHeader}><span>{capture.columns?.[0] || 'Field group'}</span><span>{capture.columns?.[1] || 'Examples'}</span></div>
        {capture.rows.map(([name, body], i) => <article className={s.captureField} key={name}><span className={s.fieldMarker} aria-hidden="true">{String.fromCharCode(65 + i)}</span><div><h3>{name}</h3><p>{body}</p></div></article>)}
      </div>
    </div>
    {capture.note && <p className={s.captureNote}><Icon name="visibility"/><span>{capture.note}</span></p>}
  </div></section>;
}

export function InvoicePlatforms({heading, platforms, children}) {
  const [title, ...body] = Array.isArray(heading) ? heading : [heading];
  return <section className={`${s.section} ${s.platforms}`} aria-labelledby="invoice-platforms-heading"><div data-cp-wrap className={s.wrap}>
    <div data-cp-grid className={s.platformGrid}>
      <div className={s.platformIntro}><Label>YOUR FINANCE SYSTEMS</Label><h2 id="invoice-platforms-heading">{title}</h2>{body.map(text => <p key={text}>{text}</p>)}
        <div className={s.integrationMap} aria-hidden="true">
          <div className={s.integrationSource}><Icon name="documents"/><span>Validated invoice data</span></div>
          <div className={s.integrationTrunk}/>
          <div className={s.integrationControls}><span>Field mappings</span><span>Authorised access</span><span>Delivery method</span></div>
          <div className={s.integrationOutput}><Icon name="trade"/><span>Your agreed system workflow</span></div>
        </div>
      </div>
      <div className={s.systemDirectory}>
        <div className={s.directoryHeading}><span>SYSTEMS DIRECTORY</span><Icon name="technology"/></div>
        <div className={s.directoryColumnLabels}><span>Category</span><span>Platforms and formats</span></div>
        <div className={s.systemGroups}>{platforms.map(([name, detail, tools], i) => <article className={s.systemGroup} key={name}><div className={s.systemTitle}><Icon name={['management','cost','validate','order','documents','trade'][i]}/><h3>{name}</h3></div>{detail && <p>{detail}</p>}{tools && <p>{tools}</p>}</article>)}</div>
      </div>
    </div>
    {children && <div className={s.sectionFooter}>{children}</div>}
  </div></section>;
}

export function InvoiceProcess({heading, steps, note}) {
  return <section className={`${s.section} ${s.process}`} aria-labelledby="invoice-process-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.processHead}><Label>OUR PROCESS</Label><h2 id="invoice-process-heading">{heading}</h2></div>
    <ol className={s.deliveryTimeline}>{steps.map(([name, body], i) => <li key={name}><div className={s.timelinePoint}><span>{String(i + 1).padStart(2, '0')}</span><Icon name={['define','capture','validate','experts','deliver'][i]}/></div><div className={s.timelineCopy}><h3>{name}</h3><p>{body}</p></div></li>)}</ol>
    {note && <p className={s.processNote}><span className={s.noteRule} aria-hidden="true"/>{note}</p>}
  </div></section>;
}

function AuditMark() {
  return <div className={s.auditMark} aria-hidden="true"><div className={s.auditSheet}><span>CONTROL REVIEW</span><div><i/><Icon name="validate"/></div><div><i/><Icon name="validate"/></div><div><i/><Icon name="visibility"/></div></div><div className={s.auditSeal}><Icon name="security"/></div></div>;
}

export function InvoiceQuality({quality}) {
  const paths = [['Source document', 'Captured fields'], ['Available records', 'Specialist review'], ['Access permissions', 'Retention rules'], ['Decisions', 'Approval references']];
  return <section className={`${s.section} ${s.quality}`} aria-labelledby="invoice-quality-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.qualityHead}><div><Label>QUALITY &amp; FINANCIAL CONTROL</Label><h2 id="invoice-quality-heading">{quality.title}</h2><p>{quality.body}</p></div><AuditMark/></div>
    <div className={s.controlMatrix}><div className={s.matrixToolbar}><Icon name="define"/><span>AP CONTROL REVIEW</span><span>Source • Review • Evidence</span></div>
      <table><thead><tr><th scope="col">{quality.columns?.[0] || 'Control area'}</th><th scope="col">{quality.columns?.[1] || 'Processing approach'}</th></tr></thead><tbody>{quality.rows.map(([name, body], i) => <tr key={name}><th scope="row"><h3>{name}</h3><div data-cp-grid className={s.controlTrack} aria-hidden="true"><span>{paths[i]?.[0]}</span><i/><span>{paths[i]?.[1]}</span></div></th><td><p>{body}</p></td></tr>)}</tbody></table>
    </div>
  </div></section>;
}

function Formula({index}) {
  const ratios = {
    0: ['Correct audited fields', 'All audited fields'],
    1: ['Eligible invoices passed', 'All eligible invoices'],
    4: ['Defined processing costs', 'Processed invoice count'],
  };
  if (ratios[index]) return <div className={s.fraction} aria-hidden="true"><span>{ratios[index][0]}</span><span>{ratios[index][1]}</span></div>;
  if (index === 2) return <div className={s.cycleFormula} aria-hidden="true"><div><span>Agreed intake</span><i/><span>Output milestone</span></div><small>External waiting time separate</small></div>;
  return <div className={s.exceptionFormula} aria-hidden="true"><span>Reason</span><i/><span>Open since</span><i/><span>Age</span></div>;
}

export function InvoicePerformance({performance}) {
  return <section className={`${s.section} ${s.performance}`} aria-labelledby="invoice-performance-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.performanceHead}><div><Label>PERFORMANCE MEASUREMENT</Label><h2 id="invoice-performance-heading">{performance.title}</h2></div><div className={s.measurementKey} aria-hidden="true"><span>Defined scope</span><span>Agreed sample</span><span>Comparable periods</span></div></div>
    <div className={s.measurementLedger}><table><thead><tr><th scope="col">{performance.columns?.[0] || 'KPI'}</th><th scope="col">Measurement logic</th><th scope="col">{performance.columns?.[1] || 'Agreed measurement'}</th></tr></thead><tbody>{performance.rows.map(([name, body], i) => <tr key={name}><th scope="row"><span className={s.metricIcon}><Icon name={['focus','validate','speed','visibility','cost'][i]}/></span><h3>{name}</h3></th><td><Formula index={i}/></td><td><p>{body}</p></td></tr>)}</tbody></table></div>
  </div></section>;
}
