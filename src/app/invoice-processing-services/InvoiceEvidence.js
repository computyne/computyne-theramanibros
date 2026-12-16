import Link from 'next/link';
import e from './invoiceEvidence.module.css';

// SourceCases accepts the outcomes object unchanged. Other exports accept {title,body[,note]}.
function Copy({text,className=''}) {
  return (Array.isArray(text)?text:[text]).filter(Boolean).map((paragraph,index)=><p className={className} key={index}>{paragraph}</p>);
}
function Icon({name='document',className=''}) {
  const paths={document:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',check:'M5 12l4 4L19 6',shield:'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',finance:'M3 8l9-5 9 5H3z M5 10v9 M10 10v9 M14 10v9 M19 10v9 M3 21h18',lock:'M6 10h12v11H6z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3',review:'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M17 17l5 5 M7 11l3 3 5-6',notice:'M12 3 2 21h20L12 3Z M12 9v5 M12 18h.01'};
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]||paths.document}/></svg>;
}
function ProjectSchematic({review=false}) {
  return <svg className={e.projectSchematic} viewBox="0 0 270 76" fill="none" aria-hidden="true"><path d="M45 38h61m50 0h62" stroke="#97B9BF" strokeWidth="1.3"/><path d="M34 8H10v57h42V26L34 8Z" fill="#F6F9FB" stroke="#8DAEB8"/><path d="M34 8v18h18" stroke="#8DAEB8"/><path d="M18 36h25M18 43h25M18 50h17" stroke="#0A7D80" strokeWidth="2"/>{review?<><circle cx="129" cy="34" r="22" fill="#E8F2F3" stroke="#0A7D80" strokeWidth="1.5"/><path d="m144 51 14 14" stroke="#0F2A4A" strokeWidth="4" strokeLinecap="round"/><path d="m119 34 7 7 14-15" stroke="#0A7D80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></>:<><rect x="108" y="14" width="47" height="47" rx="6" fill="#E8F2F3" stroke="#0A7D80"/><path d="M117 25h11m8 0h10M117 36h11m8 0h10M117 47h11m8 0h10" stroke="#0A7D80" strokeWidth="2"/><path d="M132 20v35" stroke="#98C1C4"/></>}<rect x="216" y="14" width="46" height="48" rx="4" fill="#0F2A4A"/><path d="M225 25h28M225 35h28M225 45h28M238 25v28" stroke="#92CECC" strokeWidth="1.5"/><path d="m78 34 4 4-4 4m103-8 4 4-4 4" stroke="#F36523" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function InvoiceScope({title,body}) {
  return <section className={`${e.evidence} ${e.scopeSection}`} aria-labelledby="invoice-scope-heading"><div data-cp-wrap className={e.wrap}>
    <div className={e.editorialHeader}><div><span data-cp-label className={e.eyebrow}>Service scope</span><h2 id="invoice-scope-heading">{title}</h2></div><div className={e.scopeIntro}><Copy text={body}/></div></div>
    <div className={e.scopeBoard} aria-hidden="true"><div className={e.scopeCapabilities}>
      <div className={e.capabilityRow}><div className={e.capabilityName}><span className={e.scopeGlyph}><Icon name="document"/></span><strong>Invoice processing</strong></div><div className={e.capabilityItems}><span>Prepare invoice records</span><span>Move through your workflow</span></div></div>
      <div className={e.capabilityRow}><div className={e.capabilityName}><span className={e.scopeGlyph}><Icon name="finance"/></span><strong>Broader AP support</strong></div><div className={e.capabilityItems}><span>Vendor records</span><span>Reconciliation</span><span>Payment-run preparation</span></div></div>
      <span className={e.scopeAgreement}>Activities selected to match your agreed scope.</span>
    </div><div className={e.separateControls}><span className={e.controlKicker}>SEPARATE CONTROLS</span><div><Icon name="lock"/><span>Financial authorisation</span></div><div><Icon name="shield"/><span>Payment release</span></div><span className={e.controlBoundary}>Retained decision authority</span></div></div>
  </div></section>;
}

export function FinanceAuthority({title,body}) {
  const decisions=['Exceptions','Accounting-policy decisions','Supplier bank-detail changes','Payments'];
  return <section className={`${e.evidence} ${e.authoritySection}`} aria-labelledby="invoice-authority-heading"><div data-cp-wrap className={e.wrap}><div className={e.authorityLayout}>
    <div className={e.authorityCopy}><span data-cp-label className={e.eyebrow}>Financial control</span><h2 id="invoice-authority-heading">{title}</h2><Copy text={body}/><div className={e.controlSignature} aria-hidden="true"><Icon name="shield"/><span>Processing support.<br/><strong>Defined decision ownership.</strong></span></div></div>
    <div className={e.permissionsPanel} aria-hidden="true"><div className={e.permissionsHeader}><Icon name="finance"/><span>CONTROL OWNERSHIP</span><span className={e.permissionsMeta}>Defined by scope</span></div><div className={e.supportRole}><div><span className={e.roleCaption}>COMPUTYNE</span><strong>Processing support</strong></div><div className={e.supportActions}><span>Prepare</span><span>Check</span><span>Route</span><span>Report</span></div></div><div className={e.decisionHeader}><span>Your authorised personnel</span><span>Decision authority</span></div><div className={e.decisionRows}>{decisions.map(decision=><div key={decision}><span>{decision}</span><span className={e.approvalTag}><Icon name="lock"/>Client approval</span></div>)}</div></div>
  </div></div></section>;
}

export function MatchingException({title,body,note}) {
  const rows=[{code:'PO',name:'Purchase order',quantity:100,detail:'$20 per unit'},{code:'GR',name:'Goods receipt',quantity:90,detail:'Receipt confirmed'},{code:'INV',name:'Invoice',quantity:100,detail:'Quantity billed'}];
  return <section className={`${e.evidence} ${e.exceptionSection}`} aria-labelledby="invoice-exception-heading"><div data-cp-wrap className={e.wrap}><div className={e.exceptionLayout}>
    <div className={e.exceptionCopy}><span data-cp-label className={e.eyebrow}>Matching in practice</span><h2 id="invoice-exception-heading">{title}</h2><Copy text={body}/>{note&&<p className={e.exceptionNote}>{note}</p>}</div>
    <figure className={e.matchWorkbench}><div className={e.workbenchHeader}><div><Icon name="review"/><span>Three-way reconciliation</span></div><span className={e.illustrativeTag}>Illustrative</span></div><div className={e.reconciliationTable}><table><thead><tr><th scope="col">Source document</th><th scope="col">Quantity</th><th scope="col">Reference</th></tr></thead><tbody>{rows.map(row=><tr className={row.code==='GR'?e.receiptRow:''} key={row.code}><th scope="row"><span className={e.sourceCode}>{row.code}</span><span>{row.name}</span></th><td><div className={e.quantityValue}><strong>{row.quantity}</strong><span>units</span></div><div data-cp-grid className={e.quantityTrack} aria-hidden="true"><span style={{width:`${row.quantity}%`}}/></div></td><td>{row.detail}</td></tr>)}</tbody></table></div><figcaption className={e.reconciliationResult}><span className={e.varianceIcon}><Icon name="notice"/></span><div><span className={e.varianceLabel}>QUANTITY DIFFERENCE</span><strong>100 − 90 = <b>10 units</b></strong></div><span className={e.exceptionStatus}>Exception review</span></figcaption><div className={e.workbenchFooter}><span>Compare records</span><i/><span>Flag the difference</span><i/><strong>Follow the agreed policy</strong></div></figure>
  </div></div></section>;
}

export function SourceCases({heading,intro,cases=[],feedback,interpretation}) {
  return <section className={`${e.evidence} ${e.casesSection}`} aria-labelledby="invoice-published-results-heading"><div data-cp-wrap className={e.wrap}>
    <div className={e.editorialHeader}><div><span data-cp-label className={e.eyebrow}>Client projects</span><h2 id="invoice-published-results-heading">{heading}</h2></div><div className={e.casesIntro}><Copy text={intro}/></div></div>
    <div className={e.projectList}>{cases.map((item,index)=>{const Card=item.url?Link:'div';const props=item.url?{href:item.url,'aria-labelledby':`invoice-project-${index}`} : {};return <article className={`${e.projectArticle} ${index===1?e.softwareProject:''}`} key={item.url||item.title}><Card className={e.projectLink} {...props}><div className={e.projectNarrative}><ProjectSchematic review={index===1}/><h3 id={`invoice-project-${index}`}>{item.title}</h3><Copy text={item.body} className={e.projectBody}/><span className={e.projectAction}><Icon name="document"/><span>{item.linkLabel}</span></span></div><div className={e.projectMetrics}><table><thead><tr>{(item.columns||['Reported metric','Published project result']).map(column=><th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{(item.metrics||[]).map(([label,value],metricIndex)=><tr className={`${metricIndex===0?e.primaryMetric:''} ${/^\d/.test(String(value))?e.numericMetric:e.descriptiveMetric}`} key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></Card></article>})}</div>
    {feedback&&<aside className={e.feedbackSection} aria-labelledby="invoice-feedback-heading"><div className={e.feedbackLabel}><span className={e.quoteAccent}/><h3 id="invoice-feedback-heading">{feedback.heading}</h3></div><div className={e.feedbackContent}><blockquote><p>{feedback.quote}</p></blockquote><div className={e.feedbackAttribution}><cite>{feedback.attribution}</cite>{feedback.sourceUrl?<Link className={e.feedbackSource} href={feedback.sourceUrl}>{feedback.sourceLabel}</Link>:<span className={e.feedbackSource}>{feedback.sourceLabel}</span>}</div></div></aside>}
    {interpretation&&<div className={e.interpretation}><h3>{interpretation.title}</h3><Copy text={interpretation.body}/></div>}
  </div></section>;
}
