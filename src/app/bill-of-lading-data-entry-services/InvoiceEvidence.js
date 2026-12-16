import Link from 'next/link';
import e from './service.module.css';

// SourceCases accepts the outcomes object unchanged. Other exports accept {title,body[,note]}.
function Copy({text,className=''}) {
  return (Array.isArray(text)?text:[text]).filter(Boolean).map((paragraph,index)=><p className={className} key={index}>{paragraph}</p>);
}
function Icon({name='document',className=''}) {
  const paths={document:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',check:'M5 12l4 4L19 6',shield:'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',finance:'M3 8l9-5 9 5H3z M5 10v9 M10 10v9 M14 10v9 M19 10v9 M3 21h18',lock:'M6 10h12v11H6z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3',review:'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M17 17l5 5 M7 11l3 3 5-6',notice:'M12 3 2 21h20L12 3Z M12 9v5 M12 18h.01'};
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]||paths.document}/></svg>;
}
function ProjectSchematic({review=false}) {
  return <svg className={e.proofProjectSchematic} viewBox="0 0 270 76" fill="none" aria-hidden="true"><path d="M45 38h61m50 0h62" stroke="#97B9BF" strokeWidth="1.3"/><path d="M34 8H10v57h42V26L34 8Z" fill="#F6F9FB" stroke="#8DAEB8"/><path d="M34 8v18h18" stroke="#8DAEB8"/><path d="M18 36h25M18 43h25M18 50h17" stroke="#0A7D80" strokeWidth="2"/>{review?<><circle cx="129" cy="34" r="22" fill="#E8F2F3" stroke="#0A7D80" strokeWidth="1.5"/><path d="m144 51 14 14" stroke="#0F2A4A" strokeWidth="4" strokeLinecap="round"/><path d="m119 34 7 7 14-15" stroke="#0A7D80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></>:<><rect x="108" y="14" width="47" height="47" rx="6" fill="#E8F2F3" stroke="#0A7D80"/><path d="M117 25h11m8 0h10M117 36h11m8 0h10M117 47h11m8 0h10" stroke="#0A7D80" strokeWidth="2"/><path d="M132 20v35" stroke="#98C1C4"/></>}<rect x="216" y="14" width="46" height="48" rx="4" fill="#0F2A4A"/><path d="M225 25h28M225 35h28M225 45h28M238 25v28" stroke="#92CECC" strokeWidth="1.5"/><path d="m78 34 4 4-4 4m103-8 4 4-4 4" stroke="#F36523" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function InvoiceScope({title,body}) {
  return <section className={`${e.proofEvidence} ${e.proofScopeSection}`} aria-labelledby="bol-scope-heading"><div className={e.proofWrap}>
    <div className={e.proofEditorialHeader}><div><span className={e.proofEyebrow}>Service scope</span><h2 id="bol-scope-heading">{title}</h2></div><div className={e.proofScopeIntro}><Copy text={body}/></div></div>
    <div className={e.proofScopeBoard} aria-hidden="true"><div className={e.proofScopeCapabilities}>
      <div className={e.proofCapabilityRow}><div className={e.proofCapabilityName}><span className={e.proofScopeGlyph}><Icon name="document"/></span><strong>BOL processing</strong></div><div className={e.proofCapabilityItems}><span>Capture shipment fields</span><span>Check source references</span></div></div>
      <div className={e.proofCapabilityRow}><div className={e.proofCapabilityName}><span className={e.proofScopeGlyph}><Icon name="finance"/></span><strong>Managed batch support</strong></div><div className={e.proofCapabilityItems}><span>Scheduled intake</span><span>Reconciliation</span><span>Exception reporting</span></div></div>
      <span className={e.proofScopeAgreement}>Activities selected to match your agreed scope.</span>
    </div><div className={e.proofSeparateControls}><span className={e.proofControlKicker}>SEPARATE CONTROLS</span><div><Icon name="lock"/><span>Shipping instructions</span></div><div><Icon name="shield"/><span>Shipment release</span></div><span className={e.proofControlBoundary}>Retained decision authority</span></div></div>
  </div></section>;
}

export function MatchingException({title,body,note}) {
  const rows=[{code:'BOL',name:'Bill of lading',quantity:'1,240',detail:'Source weight'},{code:'PL',name:'Packing list',quantity:'1,420',detail:'Conflicting weight'}];
  return <section className={`${e.proofEvidence} ${e.proofExceptionSection}`} aria-labelledby="bol-exception-heading"><div className={e.proofWrap}><div className={e.proofExceptionLayout}>
    <div className={e.proofExceptionCopy}><span className={e.proofEyebrow}>Matching in practice</span><h2 id="bol-exception-heading">{title}</h2><Copy text={body}/>{note&&<p className={e.proofExceptionNote}>{note}</p>}</div>
    <figure className={e.proofMatchWorkbench}><div className={e.proofWorkbenchHeader}><div><Icon name="review"/><span>Cross-document weight check</span></div><span className={e.proofIllustrativeTag}>Illustrative</span></div><div className={e.proofReconciliationTable}><table><thead><tr><th scope="col">Source document</th><th scope="col">Weight</th><th scope="col">Reference</th></tr></thead><tbody>{rows.map(row=><tr className={row.code==='PL'?e.proofReceiptRow:''} key={row.code}><th scope="row"><span className={e.proofSourceCode}>{row.code}</span><span>{row.name}</span></th><td><div className={e.proofQuantityValue}><strong>{row.quantity}</strong><span>lb</span></div></td><td>{row.detail}</td></tr>)}</tbody></table></div><figcaption className={e.proofReconciliationResult}><span className={e.proofVarianceIcon}><Icon name="notice"/></span><div><span className={e.proofVarianceLabel}>WEIGHT DIFFERENCE</span><strong>1,420 − 1,240 = <b>180 lb</b></strong></div><span className={e.proofExceptionStatus}>Exception review</span></figcaption><div className={e.proofWorkbenchFooter}><span>Compare records</span><i/><span>Flag the difference</span><i/><strong>Follow the agreed policy</strong></div></figure>
  </div></div></section>;
}

export function SourceCases({heading,intro,cases=[],feedback,interpretation}) {
  return <section className={`${e.proofEvidence} ${e.proofCasesSection}`} aria-labelledby="bol-published-results-heading"><div className={e.proofWrap}>
    <div className={e.proofEditorialHeader}><div><span className={e.proofEyebrow}>Client projects</span><h2 id="bol-published-results-heading">{heading}</h2></div><div className={e.proofCasesIntro}><Copy text={intro}/></div></div>
    <div className={e.proofProjectList}>{cases.map((item,index)=>{const Card=item.url?Link:'div';const props=item.url?{href:item.url,'aria-labelledby':`bol-project-${index}`} : {};return <article className={`${e.proofProjectArticle} ${index===1?e.proofSoftwareProject:''}`} key={item.url||item.title}><Card className={e.proofProjectLink} {...props}><div className={e.proofProjectNarrative}><ProjectSchematic review={index===1}/><h3 id={`bol-project-${index}`}>{item.title}</h3><Copy text={item.body} className={e.proofProjectBody}/><span className={e.proofProjectAction}><Icon name="document"/><span>{item.linkLabel}</span></span></div><div className={e.proofProjectMetrics}><table><thead><tr>{(item.columns||['Reported metric','Published project result']).map(column=><th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{(item.metrics||[]).map(([label,value],metricIndex)=><tr className={`${metricIndex===0?e.proofPrimaryMetric:''} ${/^\d/.test(String(value))?e.proofNumericMetric:e.proofDescriptiveMetric}`} key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></Card></article>})}</div>
    {feedback&&<aside className={e.proofFeedbackSection} aria-labelledby="bol-feedback-heading"><div className={e.proofFeedbackLabel}><span className={e.proofQuoteAccent}/><h3 id="bol-feedback-heading">{feedback.heading}</h3></div><div className={e.proofFeedbackContent}><blockquote><p>{feedback.quote}</p></blockquote><div className={e.proofFeedbackAttribution}><cite>{feedback.attribution}</cite>{feedback.sourceUrl?<Link className={e.proofFeedbackSource} href={feedback.sourceUrl}>{feedback.sourceLabel}</Link>:<span className={e.proofFeedbackSource}>{feedback.sourceLabel}</span>}</div></div></aside>}
    {interpretation&&<div className={e.proofInterpretation}><h3>{interpretation.title}</h3><Copy text={interpretation.body}/></div>}
  </div></section>;
}
