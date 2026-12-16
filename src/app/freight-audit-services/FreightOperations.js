import Icon from './HireIcon';
import s from './freightOperations.module.css';

function Label({children}) { return <span data-cp-label className={s.eyebrow}>{children}</span>; }

function FreightGlyph({mode = 0}) {
  const paths = [
    'M7 15 24 7l17 8v23L24 46 7 38V15Zm0 0 17 8 17-8M24 23v23M15 11l17 8v9',
    'M4 15h27v23H4V15Zm27 10h8l8 9v4H31M9 38a4 4 0 1 0 8 0m19 0a4 4 0 1 0 8 0M9 21h6m-6 7h12m-1-7h5',
    'M3 13h31v25H3V13Zm31 10h7l6 10v5H34M8 38a4 4 0 1 0 8 0m20 0a4 4 0 1 0 8 0M10 19v12m8-12v12m8-12v12',
    'M5 28l19-7 19 7-6 11H11L5 28Zm8-3V13h22v12M20 13V7h8v6M5 44c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 7-3',
    'M25 4c-3 0-4 5-4 10v8L5 33v5l16-5v8l-5 4v3l9-3 9 3v-3l-5-4v-8l16 5v-5L29 22v-8c0-5-1-10-4-10Z',
    'M12 5h26v31H12V5Zm0 8h26m-21 5h6v8h-6zm10 0h6v8h-6zM16 36l-5 11m23-11 5 11M13 42h24M17 32h1m14 0h1',
  ];
  return <svg viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[mode]}/></svg>;
}

function ModeNetwork() {
  return <div className={s.modeNetwork} aria-hidden="true">
    <div className={s.networkHeading}><span>ONE AUDIT FRAMEWORK</span><Icon name="trade"/></div>
    <div className={s.networkModes}>{['Parcel','Road','Ocean','Air','Rail'].map((name,i)=><div key={name}><FreightGlyph mode={[0,2,3,4,5][i]}/><span>{name}</span></div>)}</div>
    <div className={s.networkRail}><i/><i/><i/><i/><i/></div>
    <div className={s.networkRecord}><Icon name="documents"/><div><strong>Carrier invoice</strong><span>Contract terms &amp; shipment evidence</span></div><Icon name="validate"/></div>
  </div>;
}

export function FreightModes({modes, auditTypes}) {
  return <section className={`${s.section} ${s.modes}`} aria-labelledby="freight-modes-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.modesHead}><div><Label>MULTI-MODAL COVERAGE</Label><h2 id="freight-modes-heading">{modes.title}</h2><p>{modes.intro}</p></div><ModeNetwork/></div>
    <div className={s.modeDirectory}><table><thead><tr><th scope="col">{modes.headers[0]}</th><th scope="col">{modes.headers[1]}</th></tr></thead><tbody>{modes.rows.map((row,i)=><tr key={row.mode}><th scope="row"><span className={s.modeIcon}><FreightGlyph mode={i}/></span><h3>{row.mode}</h3></th><td><p>{row.checks}</p></td></tr>)}</tbody></table></div>
    <div className={s.auditTiming}><div className={s.timingIntro}><Label>AUDIT TIMING</Label><h3>{auditTypes.title}</h3></div><div className={s.timingPaths}>{auditTypes.rows.map((row,i)=><article key={row.type} className={s.timingPath}>
      <div className={s.timingGraphic} aria-hidden="true"><span><Icon name={i===0?'documents':'cost'}/>{i===0?'Invoice received':'Invoice settled'}</span><i/><span><Icon name={i===0?'validate':'visibility'}/>{i===0?'Review before release':'Historical review'}</span></div>
      <h4>{row.type}</h4><p>{row.description}</p>
    </article>)}</div><p className={s.timingNote}>{auditTypes.note}</p></div>
  </div></section>;
}

function FreightBill() {
  return <div className={s.billStage} aria-hidden="true">
    <div className={s.sourceTag}><Icon name="lease"/><span>Effective carrier terms</span></div>
    <div className={s.billPaper}>
      <div className={s.billMasthead}><FreightGlyph mode={2}/><span>FREIGHT<br/>INVOICE</span><span className={s.billStamp}>AUDIT<br/>FIELD MAP</span></div>
      <div className={s.billIdentifiers}><div><span>Carrier &amp; invoice reference</span><i/></div><div><span>Shipment reference</span><i/></div></div>
      <div className={s.shipmentRoute}><span><i/>Origin</span><b/><span><i/>Destination</span></div>
      <div className={s.billService}><span>Service level</span><span>Weight &amp; dimensions</span></div>
      <div className={s.chargeHeader}><span>CHARGE CATEGORY</span><span>AUDIT BASIS</span></div>
      <div className={s.chargeLine}><span>Base freight</span><strong>Contract rate</strong></div>
      <div className={s.chargeLine}><span>Fuel surcharge</span><strong>Agreed table</strong></div>
      <div className={`${s.chargeLine} ${s.chargeHighlight}`}><span>Accessorials</span><strong>Evidence</strong></div>
      <div className={s.chargeLine}><span>Credits &amp; taxes</span><strong>References</strong></div>
      <div className={s.billFooter}><Icon name="management"/><span>Cost allocation &amp; audit status</span></div>
    </div>
    <div className={s.evidenceTag}><Icon name="inventory"/><span>Shipment records &amp; POD</span></div>
  </div>;
}

export function FreightValidation({validation, inputs}) {
  return <section className={`${s.section} ${s.validation}`} aria-labelledby="freight-validation-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.validationHead}><Label>CHARGE-LEVEL VALIDATION</Label><h2 id="freight-validation-heading">{validation.title}</h2><p>{validation.intro}</p></div>
    <div data-cp-grid className={s.validationGrid}><FreightBill/><div className={s.fieldRegister}><div className={s.fieldHead}><span>{validation.headers[0]}</span><span>{validation.headers[1]}</span></div>{validation.rows.map((row,i)=><article className={s.fieldRow} key={row.field}><Icon name={['documents','forwarding','lease','cost','visibility','trade','management'][i]}/><div><h3>{row.field}</h3><p>{row.focus}</p></div></article>)}</div></div>
    <div className={s.inputBrief}><div><Icon name="documents"/><h3>{inputs.title}</h3><div className={s.fileTokens} aria-hidden="true"><span>PDF</span><span>EDI</span><span>Excel</span></div></div><div><p>{inputs.text}</p><p className={s.inputFormats}>{inputs.formats}</p></div></div>
  </div></section>;
}

export function FreightExample({example}) {
  return <section className={`${s.section} ${s.example}`} aria-labelledby="freight-example-heading"><div data-cp-wrap data-cp-grid className={`${s.wrap} ${s.exampleGrid}`}>
    <div className={s.exampleCopy}><Label>FROM CHARGE TO EXCEPTION</Label><h2 id="freight-example-heading">{example.title}</h2><p>{example.text}</p><p className={s.exampleNote}>{example.note}</p></div>
    <div className={s.exceptionLedger}><div className={s.ledgerTop}><Icon name="documents"/><span>ILLUSTRATIVE FREIGHT BILL</span><span>$</span></div><table><thead><tr><th scope="col">Charge</th><th scope="col">Amount</th><th scope="col">Review</th></tr></thead><tbody>{example.charges.map((charge,i)=><tr key={charge.label} className={i===2?s.flaggedRow:undefined}><th scope="row">{charge.label}</th><td>${charge.amount.toLocaleString('en-US')}</td><td><span className={s.chargeStatus}><Icon name={i===2?'visibility':'validate'}/>{charge.status}</span></td></tr>)}</tbody></table><div className={s.flaggedTotal}><div><span>FLAGGED FOR INVESTIGATION</span><strong>${example.flaggedAmount}</strong></div><p>Adjustment subject to confirmation</p></div></div>
  </div></section>;
}

export function FreightProcess({process}) {
  return <section className={`${s.section} ${s.process}`} aria-labelledby="freight-process-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.processHead}><Label>OUR PROCESS</Label><h2 id="freight-process-heading">{process.title}</h2><div className={s.processLegend} aria-hidden="true"><span>Carrier records</span><i/><span>Audit-ready output</span></div></div>
    <ol className={s.timeline}>{process.steps.map((step,i)=><li key={step.number}><div className={s.timelinePoint}><span>{step.number}</span><Icon name={['capture','lease','visibility','validate','analytics'][i]}/></div><div className={s.stepCopy}><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
  </div></section>;
}

function IntegrationMap() {
  return <div className={s.integrationMap} aria-hidden="true"><div className={s.mapToolbar}><Icon name="technology"/><span>AGREED DATA MAPPING</span></div>
    <div className={s.mapIntake}><span><Icon name="documents"/>Carrier invoices</span><span><Icon name="forwarding"/>Shipment data</span></div>
    <div className={s.mapJoin}><i/><i/></div>
    <div className={s.mappingRecord}><div className={s.mappingHeader}><span>VALIDATED FREIGHT RECORD</span><Icon name="validate"/></div><dl>{[['Invoice reference','Reference mapping'],['Charge codes','Agreed categories'],['Cost centers','Client allocation'],['Exception status','Review & approval']].map(([field,target])=><div key={field}><dt>{field}</dt><i/><dd>{target}</dd></div>)}</dl></div>
    <div className={s.mapBranch}><i/><i/><i/></div><div className={s.mapSystems}>{['TMS','ERP','Accounting'].map(name=><span key={name}><Icon name="management"/>{name}</span>)}</div><div className={s.mapMethods}><span>File exchange</span><span>API</span><span>Connector</span></div>
  </div>;
}

export function FreightIntegration({integration, children}) {
  return <section className={`${s.section} ${s.integration}`} aria-labelledby="freight-integration-heading"><div data-cp-wrap className={s.wrap}><div data-cp-grid className={s.integrationGrid}><div className={s.integrationCopy}><Label>CONNECTED TRANSPORTATION FINANCE</Label><h2 id="freight-integration-heading">{integration.title}</h2>{integration.paragraphs.map(text=><p key={text}>{text}</p>)}</div><IntegrationMap/></div>{children&&<div className={s.sectionFooter}>{children}</div>}</div></section>;
}

function ApprovalBoundary() {
  return <div className={s.approvalBoundary} aria-hidden="true"><div className={s.preparation}><Icon name="documents"/><span>AUDIT PREPARATION</span><strong>Check &amp; document</strong></div><div className={s.boundaryLine}><i/><Icon name="security"/><i/></div><div className={s.financeDecision}><Icon name="experts"/><span>DESIGNATED FINANCE APPROVERS</span><strong>Approval &amp; release decisions</strong></div></div>;
}

export function FreightControls({quality}) {
  const groups=[{title:'Agreed rules',icon:'lease',rows:[0,1]},{title:'Access & evidence',icon:'security',rows:[2,3]},{title:'Approval & escalation',icon:'experts',rows:[4,5]}];
  return <section className={`${s.section} ${s.quality}`} aria-labelledby="freight-quality-heading"><div data-cp-wrap className={s.wrap}><div className={s.qualityHead}><Label>QUALITY &amp; FINANCIAL CONTROL</Label><h2 id="freight-quality-heading">{quality.title}</h2><p>{quality.intro}</p></div>
    <div className={s.controlLanes}>{groups.map(group=><article key={group.title}><div className={s.controlTitle}><Icon name={group.icon}/><h3>{group.title}</h3></div><ul>{group.rows.map(i=><li key={quality.controls[i]}><span aria-hidden="true"/><p>{quality.controls[i]}</p></li>)}</ul></article>)}</div>
    <div className={s.paymentBoundary}><div><Label>PAYMENT RESPONSIBILITIES</Label><p>{quality.scopeNote}</p></div><ApprovalBoundary/></div>
  </div></section>;
}

function MeasurementFormula({index}) {
  const ratios={0:['Correct reviewed decisions','Sampled decisions'],2:['Invoices flagged','Invoices reviewed'],5:['Agreed processing cost','Invoices completed']};
  if(ratios[index])return <div className={s.fraction} aria-hidden="true"><span>{ratios[index][0]}</span><span>{ratios[index][1]}</span></div>;
  if(index===4)return <div className={s.confirmedFormula} aria-hidden="true"><Icon name="validate"/><span>Confirmed credits<br/>or refunds</span></div>;
  return <div className={s.elapsedFormula} aria-hidden="true"><span>{index===1?'Complete intake':'Exception created'}</span><i/><span>{index===1?'Audit-ready':'Agreed closure'}</span></div>;
}

export function FreightPerformance({kpis, children}) {
  return <section className={`${s.section} ${s.performance}`} aria-labelledby="freight-performance-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.performanceHead}><div><Label>PERFORMANCE MEASUREMENT</Label><h2 id="freight-performance-heading">{kpis.title}</h2></div><div className={s.measurementKey} aria-hidden="true"><span>Agreed scope</span><span>Defined milestones</span><span>Confirmed outcomes</span></div></div>
    <div className={s.measurementLedger}><table><thead><tr><th scope="col">{kpis.headers[0]}</th><th scope="col">Measurement logic</th><th scope="col">{kpis.headers[1]}</th></tr></thead><tbody>{kpis.items.map((item,i)=><tr key={item.title}><th scope="row"><Icon name={['focus','speed','visibility','trade','validate','cost'][i]}/><h3>{item.title}</h3></th><td><MeasurementFormula index={i}/></td><td><p>{item.measurement}</p></td></tr>)}</tbody></table></div>
    {children&&<div className={s.sectionFooter}>{children}</div>}
  </div></section>;
}
