import Icon from './HireIcon';
import s from './resumeOperations.module.css';

function Label({children}) { return <span data-cp-label className={s.eyebrow}>{children}</span>; }
function Lines({short=false}) { return <span className={`${s.lines} ${short?s.shortLines:''}`}><i/><i/><i/></span>; }

function ResumeSheet({className=''}) {
  return <div className={`${s.resumeSheet} ${className}`}>
    <div className={s.sheetBrand}><span className={s.agencyMark}><i/><i/></span><span>YOUR AGENCY<small>CANDIDATE PROFILE</small></span></div>
    <div className={s.sheetIdentity}><Icon name="experts"/><div><strong>Candidate profile</strong><Lines short/></div></div>
    <div className={s.sheetRule}/>
    {['Professional summary','Experience','Education'].map(label=><div className={s.sheetBlock} key={label}><strong>{label}</strong><Lines/></div>)}
    <div className={s.sheetFooter}><span>Approved template</span><Icon name="validate"/></div>
  </div>;
}

function AgencyStudio() {
  return <div className={s.agencyStudio} aria-hidden="true">
    <div className={s.studioToolbar}><span>AGENCY PRESENTATION</span><span>Reusable template</span></div>
    <div className={s.studioCanvas}>
      <div className={s.sheetStack}><div className={s.sheetBack}/><ResumeSheet/></div>
      <div className={s.brandRules}>
        <div className={s.brandRulesTitle}><Icon name="define"/><strong>Your brand,<br/>every submission.</strong></div>
        <span className={s.ruleLabel}>APPROVED PALETTE</span><div className={s.swatches}><i/><i/><i/></div>
        {['Logo & header','Type & spacing','Section order','File naming'].map(label=><div className={s.brandRule} key={label}><span>{label}</span><Icon name="validate"/></div>)}
        <div className={s.brandOwner}><Icon name="experts"/><span>Recruiter-controlled<br/>final submission</span></div>
      </div>
    </div>
    <div className={s.clientTemplates}><span>CLIENT-SPECIFIC VERSIONS</span><div><span>Agency template</span><span>Client template</span><span>ATS version</span></div></div>
  </div>;
}

export function WhiteLabelSection({whiteLabel,markets=[]}) {
  return <section className={`${s.section} ${s.whiteLabel}`} aria-labelledby="resume-white-label-heading"><div data-cp-wrap className={s.wrap}>
    <div data-cp-grid className={s.whiteLabelGrid}><div className={s.sectionCopy}><Label>{whiteLabel.eyebrow}</Label><h2 id="resume-white-label-heading">{whiteLabel.title}</h2>{whiteLabel.paragraphs.map(text=><p key={text}>{text}</p>)}</div><AgencyStudio/></div>
    {markets.length>0&&<div className={s.markets}><span>FOR HR, STAFFING &amp; RECRUITMENT TEAMS</span><ul>{markets.map(name=><li key={name}><span aria-hidden="true"/>{name}</li>)}</ul></div>}
  </div></section>;
}

function OutputPreview({type}) {
  if(type===2)return <div className={`${s.outputPreview} ${s.parsingPreview}`} aria-hidden="true"><div className={s.parseSource}><Icon name="documents"/><Lines/><Lines short/></div><div className={s.parseJoin}><i/><i/><i/></div><div className={s.parsedRecord}><span>CANDIDATE RECORD</span>{['Skills','Experience','Education'].map(label=><div key={label}><strong>{label}</strong><i/></div>)}</div></div>;
  return <div className={`${s.outputPreview} ${type===1?s.writingPreview:s.formatPreview}`} aria-hidden="true"><div className={s.outputPaper}><div className={s.previewMasthead}><span>CV</span><i/></div><strong>{type===1?'Professional summary':'Candidate profile'}</strong><Lines/><div className={type===1?s.editorHighlight:s.layoutBlock}><Lines short/></div><Lines/></div>{type===1?<div className={s.editorNote}><Icon name="entry"/><span>Verified experience.<br/>Approved wording.</span></div>:<div className={s.layoutNote}><Icon name="define"/><span>Clear hierarchy<br/>Consistent spacing</span></div>}</div>;
}

export function ComparisonSection({comparison}) {
  return <section className={`${s.section} ${s.comparison}`} aria-labelledby="resume-comparison-heading"><div data-cp-wrap className={s.wrap}>
    <div data-cp-heading className={s.sectionHead}><Label>{comparison.eyebrow}</Label><h2 id="resume-comparison-heading">{comparison.title}</h2></div>
    <div className={s.deliverables} aria-label={comparison.headers.join(', ')}>{comparison.items.map((item,i)=><article key={item.title}><OutputPreview type={i}/><div className={s.deliverableCopy}><h3>{item.title}</h3><p>{item.purpose}</p><div className={s.outputDefinition}><span>{comparison.headers[2]}</span><strong>{item.output}</strong></div></div></article>)}</div>
  </div></section>;
}

function AtsReadingMap() {
  const fields=[['Experience','Employment history'],['Education','Qualifications'],['Skills','Candidate skills']];
  return <div className={s.atsMap} aria-hidden="true"><div className={s.atsMapHeader}><Icon name="capture"/><span>FROM READABLE TEXT TO STRUCTURED FIELDS</span></div><div className={s.atsMapBody}>
    <div className={s.atsDocument}><div className={s.atsDocumentTitle}><span>CV</span><Icon name="documents"/></div>{fields.map(([label])=><div className={s.readingBlock} key={label}><strong>{label}</strong><Lines short/></div>)}</div>
    <div className={s.atsConnections}><i/><i/><i/></div><div className={s.atsFields}><div className={s.atsFieldsTitle}>AGREED ATS FIELDS</div>{fields.map(([,label])=><div className={s.atsField} key={label}><Icon name="validate"/><span>{label}</span></div>)}</div>
  </div><div className={s.atsTest}><Icon name="accuracy"/><span>Validate sample output in your own system.</span></div></div>;
}

export function AtsSection({ats}) {
  return <section className={`${s.section} ${s.ats}`} aria-labelledby="resume-ats-heading"><div data-cp-wrap data-cp-grid className={`${s.wrap} ${s.atsGrid}`}><div className={s.sectionCopy}><Label>{ats.eyebrow}</Label><h2 id="resume-ats-heading">{ats.title}</h2>{ats.paragraphs.map(text=><p key={text}>{text}</p>)}</div><AtsReadingMap/></div></section>;
}

function FormatRail() {
  return <div className={s.formatRail} aria-hidden="true"><div className={s.formatRailGroup}><span>SOURCE DOCUMENTS</span><div><b>Word</b><b>PDF</b><b>Scan</b></div></div><i/><div className={s.formatRailReview}><Icon name="define"/><span>Approved template<br/>&amp; source review</span></div><i/><div className={s.formatRailGroup}><span>AGREED OUTPUT</span><div><b>Word</b><b>PDF</b><b>Docs</b></div></div></div>;
}

export function FormatsSection({formats}) {
  return <section className={`${s.section} ${s.formats}`} aria-labelledby="resume-formats-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.formatsHead}><div><Label>{formats.eyebrow}</Label><h2 id="resume-formats-heading">{formats.title}</h2></div><FormatRail/></div>
    <div data-cp-grid className={s.formatsGrid}><div className={s.formatDirectory}><div className={s.directoryHead}><span>{formats.headers[0]}</span><span>{formats.headers[1]}</span></div>{formats.items.map((item,i)=><article className={s.formatRow} key={item.title}><div><Icon name={['documents','lease','capture','define','management'][i]}/><h3>{item.title}</h3></div><p>{item.description}</p></article>)}</div>
    <aside className={s.captureBrief}><div className={s.captureTop}><Icon name="entry"/><span>CANDIDATE INFORMATION</span></div><h3>{formats.capture.title}</h3><p>{formats.capture.text}</p><div className={s.captureFields} aria-hidden="true">{['Contact details','Work history','Education & credentials','Skills & achievements'].map(label=><span key={label}>{label}<i/></span>)}</div></aside></div>
  </div></section>;
}

export function ProcessSection({process}) {
  return <section className={`${s.section} ${s.process}`} aria-labelledby="resume-process-heading"><div data-cp-wrap className={s.wrap}><div className={s.processHead}><Label>{process.eyebrow}</Label><h2 id="resume-process-heading">{process.title}</h2><div className={s.processLegend} aria-hidden="true"><span>Source documents</span><i/><span>Consistent candidate profiles</span></div></div><ol className={s.timeline}>{process.steps.map((item,i)=><li key={item.number}><div className={s.timelinePoint}><span>{item.number}</span><Icon name={['define','documents','entry','validate','analytics'][i]}/></div><div className={s.stepCopy}><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol></div></section>;
}

function SourceReview() {
  return <div className={s.sourceReview} aria-hidden="true"><div className={s.reviewToolbar}><Icon name="visibility"/><span>SOURCE-TO-OUTPUT REVIEW</span></div><div className={s.reviewDocuments}><div className={s.reviewSource}><span>SUPPLIED DOCUMENT</span><div className={s.sourceIdentity}><Icon name="experts"/><Lines short/></div>{['Employment','Education','Skills'].map(label=><div className={s.sourceRow} key={label}><strong>{label}</strong><Lines short/></div>)}</div><div className={s.reviewOutput}><span>FORMATTED PROFILE</span><div className={s.sourceIdentity}><Icon name="experts"/><Lines short/></div>{['Employment','Education','Skills'].map(label=><div className={s.verifiedRow} key={label}><strong>{label}</strong><Icon name="validate"/><Lines short/></div>)}</div></div><div className={s.reviewException}><Icon name="visibility"/><div><strong>Unclear information stays visible.</strong><span>Flag it for recruiter review.</span></div></div><div className={s.reviewBoundary}><Icon name="security"/><span>Agreed access, transfer &amp; retention requirements</span></div></div>;
}

export function QualitySection({quality,children}) {
  return <section className={`${s.section} ${s.quality}`} aria-labelledby="resume-quality-heading"><div data-cp-wrap className={s.wrap}><div data-cp-heading className={s.sectionHead}><Label>{quality.eyebrow}</Label><h2 id="resume-quality-heading">{quality.title}</h2><p>{quality.intro}</p></div><div data-cp-grid className={s.qualityGrid}><SourceReview/><div className={s.qualityRegister}>{quality.items.map((item,i)=><article key={item.title}><Icon name={['documents','define','visibility','security','entry'][i]}/><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div>{children&&<div className={s.sectionFooter}>{children}</div>}</div></section>;
}

function MeasurementLogic({index}) {
  const ratios={1:['Delivered within agreed window','Eligible jobs'],2:['Approved without rework','Reviewed files'],3:['Correct checked items','Total checked items']};
  if(ratios[index])return <div className={s.fraction} aria-hidden="true"><span>{ratios[index][0]}</span><span>{ratios[index][1]}</span></div>;
  return <div className={s.measurementSpan} aria-hidden="true"><span>{index===0?'Accepted receipt':'Baseline editing'}</span><i/><span>{index===0?'Completed delivery':'Remaining review'}</span></div>;
}

export function PerformanceSection({kpis,children}) {
  return <section className={`${s.section} ${s.performance}`} aria-labelledby="resume-performance-heading"><div data-cp-wrap className={s.wrap}><div className={s.performanceHead}><div><Label>{kpis.eyebrow}</Label><h2 id="resume-performance-heading">{kpis.title}</h2></div><div className={s.measurementKey} aria-hidden="true"><span>Document quality</span><span>Delivery performance</span><span>Recruiter capacity</span></div></div><div className={s.measurementLedger}><table><thead><tr><th scope="col">{kpis.headers[0]}</th><th scope="col">Measurement basis</th><th scope="col">{kpis.headers[1]}</th></tr></thead><tbody>{kpis.items.map((item,i)=><tr key={item.title}><th scope="row"><Icon name={['speed','deliver','validate','accuracy','experts'][i]}/><h3>{item.title}</h3></th><td><MeasurementLogic index={i}/></td><td><p>{item.measurement}</p></td></tr>)}</tbody></table></div>{children&&<div className={s.sectionFooter}>{children}</div>}</div></section>;
}
