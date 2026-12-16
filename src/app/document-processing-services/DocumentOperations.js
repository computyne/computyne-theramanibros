import Icon from './HireIcon';
import s from './documentOperations.module.css';

function Eyebrow({ children }) {
  return <span data-cp-label className={s.eyebrow}>{children}</span>;
}

function SheetLines({ short = false }) {
  return <span className={`${s.sheetLines} ${short ? s.shortLines : ''}`}><i /><i /><i /></span>;
}

function DocumentMapping() {
  return <div className={s.documentMapping} aria-hidden="true">
    <div className={s.mappingCaption}><span>DEFINE THE OUTPUT</span><span>Before processing begins</span></div>
    <div className={s.mappingCanvas}>
      <div className={s.sourceSheets}>
        <div className={s.sourceSheetBack} />
        <div className={s.sourceSheet}><span className={s.sheetTitle}>SOURCE</span><SheetLines /><div className={s.sourceFocus}><i /><i /></div><SheetLines short /><span className={s.sourceSheetFoot}>Original content</span></div>
      </div>
      <div className={s.mappingConnector}><i /><Icon name="capture" /><i /></div>
      <div className={s.mappingOutputs}>
        <div><Icon name="catalog" /><span>Structured fields<small>Agreed field specification</small></span></div>
        <div><Icon name="documents" /><span>Searchable files<small>Text, metadata and index</small></span></div>
        <div><Icon name="define" /><span>Formatted documents<small>Approved presentation</small></span></div>
      </div>
    </div>
  </div>;
}

const documentIcons = ['entry', 'forwarding', 'experts', 'capture', 'briefcase', 'documents'];
const fileLabels = ['CSV / XLSX', 'JSON / XML', 'PDF + INDEX', 'DOCX / PDF', 'SYSTEM / API'];

export function CoverageSection({ coverage }) {
  return <section id="document-coverage" className={`${s.section} ${s.coverage}`} aria-labelledby="document-coverage-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.coverageLead}>
      <div data-cp-copy className={s.copy}><Eyebrow>{coverage.eyebrow}</Eyebrow><h2 id="document-coverage-heading">{coverage.title}</h2><p>{coverage.intro}</p></div>
      <DocumentMapping />
    </div>
    <div className={s.documentRegister}>
      <table className={s.coverageTable}>
        <thead><tr>{coverage.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{coverage.rows.map((row, index) => <tr key={row.title}>
          <th scope="row"><span className={s.registerTitle}><Icon name={documentIcons[index]} /><span>{row.title}</span></span></th>
          <td data-label={coverage.headers[1]}>{row.source}</td>
          <td data-label={coverage.headers[2]}><span className={s.registerOutput}>{row.output}</span></td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className={s.outputSpecification}>
      <div className={s.captureDefinition}>
        <span data-cp-label className={s.smallLabel}>FIELD SPECIFICATION</span>
        <h3>{coverage.capture.title}</h3><p>{coverage.capture.text}</p>
        <div className={s.fieldModel} aria-hidden="true"><div><span>Original value</span><i /></div><div><span>Normalised value</span><i /></div><div><span>Review status</span><strong>Defined in scope</strong></div></div>
      </div>
      <div className={s.outputDirectory}>
        <div className={s.outputDirectoryHead}>{coverage.outputs.headers.map(header => <span key={header}>{header}</span>)}</div>
        {coverage.outputs.rows.map((row, index) => <article className={s.outputRow} key={row.title}><span className={s.fileLabel} aria-hidden="true">{fileLabels[index]}</span><div><h4>{row.title}</h4><p>{row.description}</p></div><Icon name="trade" /></article>)}
      </div>
    </div>
    <p className={s.scopeNote}><Icon name="visibility" /><span>{coverage.note}</span></p>
  </div></section>;
}

function ProcessingModel() {
  return <div className={s.processingModel} aria-hidden="true">
    <div className={s.modelHeader}><span>AN AGREED PROCESSING PATH</span><Icon name="trade" /></div>
    <div className={s.modelCapture}>
      <div className={s.scanDocument}><span>DOCUMENT</span><SheetLines /><div className={s.scanTarget}><i /><i /></div><SheetLines short /></div>
      <div className={s.captureBeam}><i /><span>Capture</span><i /></div>
      <div className={s.modelRecord}><span>STRUCTURED RECORD</span><div><i />Reference</div><div><i />Date</div><div><i />Amount</div><div><i />Status</div></div>
    </div>
    <div className={s.modelValidation}><Icon name="validate" /><span><strong>Rules and reference checks</strong><small>Defined for the document type</small></span><i /></div>
    <div className={s.modelReview}><Icon name="experts" /><span><strong>Specialist review</strong><small>Uncertain values and exceptions</small></span><span className={s.reviewDot} /></div>
  </div>;
}

function UnclearFieldExample() {
  return <div className={s.unclearExample} aria-hidden="true">
    <div className={s.exampleToolbar}><span>ILLUSTRATIVE APPLICATION REVIEW</span><span>Unclear field</span></div>
    <div className={s.exampleReview}>
      <div className={s.exampleSource}><span>SCANNED APPLICATION</span><SheetLines short /><div className={s.unclearField}><small>Date</small><span className={s.unclearMarks}><i /><i /><i /><i /><i /></span><strong>Ambiguous in source</strong></div><SheetLines /></div>
      <div className={s.exampleSteps}>
        <div><span className={s.exampleStepDot} /><span>Flag the field<small>Review needed</small></span></div>
        <div><span className={s.exampleStepDot} /><span>Check the source<small>Specialist review</small></span></div>
        <div><span className={s.exampleStepDot} /><span>Escalate to the owner<small>If the value remains unreadable</small></span></div>
      </div>
    </div>
    <div className={s.unresolvedOutput}><span>OUTPUT STATUS</span><strong><i />Unresolved</strong><span>Awaiting clarification</span></div>
  </div>;
}

const technologyIcons = ['capture', 'entry', 'technology', 'validate', 'experts'];

export function TechnologySection({ technology }) {
  return <>
    <section id="document-technology" className={`${s.section} ${s.technology}`} aria-labelledby="document-technology-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.technologyLead}><div data-cp-copy className={s.copy}><Eyebrow>{technology.eyebrow}</Eyebrow><h2 id="document-technology-heading">{technology.title}</h2>{technology.paragraphs.map(text => <p key={text}>{text}</p>)}</div><ProcessingModel /></div>
      <div className={s.technologyRegister}><table className={s.technologyTable}>
        <thead><tr>{technology.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{technology.rows.map((row, index) => <tr key={row.title}><th scope="row"><span className={s.technologyTitle}><Icon name={technologyIcons[index]} />{row.title}</span></th><td data-label={technology.headers[1]}>{row.role}</td><td data-label={technology.headers[2]}>{row.check}</td></tr>)}</tbody>
      </table></div>
    </div></section>
    <section className={`${s.section} ${s.managedSection}`} aria-labelledby="managed-processing-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.managedLead}><div><span data-cp-label className={s.smallLabel}>OPERATING MODEL</span><h2 id="managed-processing-heading">{technology.managed.title}</h2></div><div><p>{technology.managed.text}</p><div className={s.managedScope} aria-hidden="true"><span>Preparation</span><span>Review</span><span>Exceptions</span><span>Delivery</span></div></div></div>
      <div className={s.exampleLayout}><div className={s.exampleCopy}><Eyebrow>EXCEPTION HANDLING IN PRACTICE</Eyebrow><h3>{technology.example.title}</h3><p>{technology.example.text}</p></div><UnclearFieldExample /></div>
    </div></section>
  </>;
}

const processIcons = ['visibility', 'define', 'focus', 'capture', 'trade'];

export function ProcessSection({ process }) {
  return <section id="document-process" className={`${s.section} ${s.process}`} aria-labelledby="document-process-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.processHeader}><div><Eyebrow>{process.eyebrow}</Eyebrow><h2 id="document-process-heading">{process.title}</h2></div><div className={s.processPathLabel} aria-hidden="true"><Icon name="documents" /><span>Sample → pilot → production</span></div></div>
    <ol className={s.processTimeline}>{process.steps.map((step, index) => <li key={step.title}><div className={s.stepNode}><span>{String(step.number ?? index + 1).padStart(2, '0')}</span><i /></div><div className={s.stepContent}><Icon name={processIcons[index]} /><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
  </div></section>;
}

function ControlLayers() {
  return <div className={s.controlLayers} aria-hidden="true">
    <div className={s.controlGraphicHeader}><span>REVIEW AT THE RIGHT LEVEL</span><Icon name="security" /></div>
    <div className={s.controlLevel}><div className={s.controlLevelIcon}><Icon name="documents" /></div><span><strong>Document</strong><small>Pages · duplicate files</small></span><span className={s.controlRule} /></div>
    <div className={s.controlLevel}><div className={s.controlLevelIcon}><Icon name="capture" /></div><span><strong>Field</strong><small>Values · formats</small></span><span className={s.controlRule} /></div>
    <div className={s.controlLevel}><div className={s.controlLevelIcon}><Icon name="validate" /></div><span><strong>Business rule</strong><small>Totals · references</small></span><span className={s.controlRule} /></div>
    <div className={s.controlException}><span>EXCEPTION RECORD</span><div><strong>Status</strong><i /><strong>Owner</strong><i /><strong>Next action</strong></div></div>
  </div>;
}

export function ControlsSection({ controls }) {
  return <section id="document-controls" className={`${s.section} ${s.controls}`} aria-labelledby="document-controls-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.controlsMain}><div data-cp-copy className={s.copy}><Eyebrow>{controls.eyebrow}</Eyebrow><h2 id="document-controls-heading">{controls.title}</h2><p>{controls.text}</p></div><ControlLayers /></div>
    <div className={s.confidentiality}><div className={s.confidentialityHeading}><Icon name="security" /><h3>{controls.confidentiality.title}</h3></div><p>{controls.confidentiality.paragraphs[0]}</p></div>
    <div className={s.authority}><div className={s.authorityRail} aria-hidden="true"><span>PROCESSING SUPPORT</span><div>Prepare<span>→</span>Check<span>→</span>Deliver</div><i /><strong>Your authorised team</strong><small>Business decisions</small></div><p>{controls.confidentiality.paragraphs[1]}</p></div>
  </div></section>;
}

const destinationIcons = ['cost', 'catalog', 'experts', 'documents', 'analytics'];
const destinationLabels = ['ERP / AP', 'CRM', 'ATS', 'ARCHIVE', 'REPORTING'];

function DeliveryRouter() {
  return <div className={s.deliveryRouter} aria-hidden="true">
    <div className={s.deliveryRecord}><span>APPROVED OUTPUT</span><Icon name="documents" /><div><i /><i /><i /><i /></div><strong>Fields + status</strong></div>
    <div className={s.deliveryRouteLine}><i /><span>Agreed handoff</span><i /></div>
    <div className={s.deliveryRoutes}><div><Icon name="documents" /><span>File delivery</span></div><div><Icon name="technology" /><span>System upload</span></div><div><Icon name="trade" /><span>API integration</span></div></div>
    <div className={s.deliveryRouterFooter}><Icon name="define" /><span>Format · mapping · access · error handling</span></div>
  </div>;
}

export function DeliverySection({ delivery }) {
  return <section id="document-delivery" className={`${s.section} ${s.delivery}`} aria-labelledby="document-delivery-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.deliveryLead}><div data-cp-copy className={s.copy}><Eyebrow>{delivery.eyebrow}</Eyebrow><h2 id="document-delivery-heading">{delivery.title}</h2><p>{delivery.intro}</p></div><DeliveryRouter /></div>
    <div className={s.destinationDirectory}><div className={s.destinationHeading}><span>{delivery.headers[0]}</span><span>{delivery.headers[1]}</span></div>{delivery.rows.map((row, index) => <article className={s.destinationRow} key={row.title}><div className={s.destinationName}><Icon name={destinationIcons[index]} /><h3>{row.title}</h3></div><p>{row.description}</p><span className={s.destinationLabel} aria-hidden="true">{destinationLabels[index]}</span></article>)}</div>
  </div></section>;
}

export function PerformanceSection({ performance, children }) {
  return <section id="document-performance" className={`${s.section} ${s.performance}`} aria-labelledby="document-performance-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.performanceHead}><div><Eyebrow>{performance.eyebrow}</Eyebrow><h2 id="document-performance-heading">{performance.title}</h2></div><div className={s.measurementKey} aria-hidden="true"><span><i />Quality criteria</span><span><i />Timing factors</span></div></div>
    <div className={s.performanceRegister}><table className={s.performanceTable}><thead><tr>{performance.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{performance.rows.map(row => <tr key={row.title}><th scope="row">{row.title}</th><td data-label={performance.headers[1]}><span className={s.qualityCell}><Icon name="focus" />{row.quality}</span></td><td data-label={performance.headers[2]}><span className={s.timingCell}><Icon name="speed" />{row.timing}</span></td></tr>)}</tbody></table></div>
    <div className={s.measurementNote}><div><Icon name="analytics" /><strong>Define the measurement before production.</strong></div><p>{performance.note}</p></div>
    {children && <div className={s.sectionCta}>{children}</div>}
  </div></section>;
}
