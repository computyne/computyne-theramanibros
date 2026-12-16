import Link from 'next/link';
import Icon from './CleansingIcon';
import Text from './CleansingText';
import s from './cleansingOperations.module.css';

function Eyebrow({children}) { return <span data-cp-label className={s.eyebrow}>{children}</span>; }
function ContextLink({link}) { return link ? <Link href={link.href} className={s.contextLink}><Icon name="documents"/><span>{link.label}</span></Link> : null; }
function RecordLines({compact=false}) { return <div className={`${s.recordLines} ${compact?s.compactLines:''}`}><i/><i/><i/><i/></div>; }

function CleansingGraphic() {
  return <div className={s.definitionGraphic} aria-hidden="true">
    <div className={s.sourceStack}><div className={s.sourceRecord}><Icon name="users"/><RecordLines/></div><div className={s.sourceRecord}><Icon name="users"/><RecordLines/></div></div>
    <div className={s.ruleLens}><Icon name="filter"/><span>Rules + review</span></div>
    <div className={s.checkedRecord}><div><Icon name="record"/><span>Reviewed record</span></div><RecordLines/><span className={s.recordCheck}><Icon name="check"/></span></div>
    <div className={s.uncertainRoute}><span/><Icon name="visibility"/><span>Flag unresolved values</span></div>
  </div>;
}

export function CleansingDefinition({content}) {
  const c=content.definition;
  return <section className={`${s.section} ${s.definition}`} data-cleansing-tone="light" aria-labelledby="cleansing-definition-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.definitionLayout}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-definition-heading">{c.title}</h2></div><div className={s.definitionCopy}><p>{c.description}</p><ContextLink link={c.link}/></div></div>
    <CleansingGraphic/>
  </div></section>;
}

const serviceIcons=['filter','validate','settings','layers','refresh'];
export function CleansingComparison({content}) {
  const c=content.comparison;
  return <section className={`${s.section} ${s.comparison}`} data-cleansing-tone="light" aria-labelledby="cleansing-comparison-heading"><div data-cp-wrap className={s.wrap}><div className={s.comparisonLayout}>
    <div className={s.comparisonLead}><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-comparison-heading">{c.title}</h2><p>{c.intro}</p><div className={s.serviceScope} aria-hidden="true"><span><Icon name="database"/>Existing records</span><div><i/><Icon name="sliders"/><i/></div><span><Icon name="validate"/>Defined scope</span></div><ContextLink link={c.link}/></div>
    <table className={s.comparisonTable} aria-labelledby="cleansing-comparison-heading"><thead><tr>{c.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{c.rows.map((row,i)=><tr key={row.title} className={i===0?s.primaryRole:undefined}><th scope="row"><span className={s.rowTitle}><Icon name={serviceIcons[i]}/><span>{row.title}</span></span></th><td data-label={c.headers[1]}>{row.description}</td></tr>)}</tbody></table>
  </div></div></section>;
}

function DateReviewGraphic() {
  return <div className={s.dateGraphic} aria-hidden="true"><div className={s.graphicHeading}><Icon name="visibility"/><span>Review before conversion</span></div><div className={s.dateValue}><span>03</span><i>/</i><span>04</span><i>/</i><span>2026</span></div><div className={s.dateRule}><span>Source locale</span><strong>Unconfirmed</strong></div><div className={s.dateDecision}><span className={s.reviewMark}>?</span><span>Preserve the value.<br/><strong>Confirm the convention.</strong></span></div></div>;
}
const exampleIcons=['company','customs','mail','settings','security'];
export function CleansingExamples({content}) {
  const c=content.examples;
  return <section id="cleansing-examples" className={`${s.section} ${s.examples}`} data-cleansing-tone="light" aria-labelledby="cleansing-examples-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.examplesLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-examples-heading">{c.title}</h2><p>{c.intro}</p><p className={s.caption}>{c.caption}</p></div><DateReviewGraphic/></div>
    <table className={s.examplesTable} aria-labelledby="cleansing-examples-heading"><thead><tr>{c.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{c.rows.map((row,i)=><tr key={row.title}><th scope="row"><span className={s.rowTitle}><Icon name={exampleIcons[i]}/><span>{row.title}</span></span></th><td data-label={c.headers[1]}><span className={s.sourceValue}>{row.input}</span></td><td data-label={c.headers[2]}><span className={s.treatment}>{row.treatment}</span></td></tr>)}</tbody></table>
  </div></section>;
}

function MergeGraphic() {
  return <div className={s.mergeGraphic} aria-hidden="true"><div className={s.mergeSources}><div><span>Source records</span><div className={s.miniRecord}><Icon name="record"/><RecordLines compact/></div><div className={s.miniRecord}><Icon name="record"/><RecordLines compact/></div></div></div><div className={s.mergeGate}><span className={s.gateSymbol}><Icon name="security"/></span><strong>Approved rules</strong><span>Identifiers · Relationships · Status</span></div><div className={s.mergeResult}><span>Consolidated record</span><div><Icon name="record"/><RecordLines/><span className={s.mergeApproved}><Icon name="check"/></span></div></div><div className={s.mergeReview}><Icon name="visibility"/><span>Uncertain matches remain visible for review</span></div></div>;
}
export function CleansingMergeControls({content}) {
  const c=content.mergeControls;
  return <section className={`${s.section} ${s.mergeControls}`} data-cleansing-tone="dark" aria-labelledby="cleansing-merge-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.mergeLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-merge-heading">{c.title}</h2></div><MergeGraphic/></div>
    <div className={s.mergeRules}>{c.items.map((item,i)=><article key={item.title}><span className={s.mergeRuleIcon}><Icon name={['hierarchy','visibility','security'][i]}/></span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </div></section>;
}

function MeasureGraphic() {
  return <div className={s.measureGraphic} aria-hidden="true"><div className={s.measureMeta}><Icon name="validate"/><span>FIELD VALIDITY</span></div><div className={s.formula}><span>Fields passing agreed checks</span><span>Applicable fields tested</span></div><div className={s.measureScope}><span>Defined rules</span><span>Known denominator</span></div></div>;
}
const measureIcons=['merge','validate','form','focus','database'];
export function CleansingQuality({content}) {
  const c=content.quality;
  return <section id="cleansing-quality" className={`${s.section} ${s.quality}`} data-cleansing-tone="light" aria-labelledby="cleansing-quality-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.qualityLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-quality-heading">{c.title}</h2><p>{c.intro}</p><ContextLink link={c.link}/></div><MeasureGraphic/></div>
    <table className={s.qualityTable} aria-labelledby="cleansing-quality-heading"><thead><tr>{c.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{c.rows.map((row,i)=><tr key={row.title}><th scope="row"><span className={s.rowTitle}><Icon name={measureIcons[i]}/><span>{row.title}</span></span></th><td data-label={c.headers[1]}>{row.definition}</td></tr>)}</tbody></table>
    <div className={s.measureNote}><Icon name="visibility"/><p>{c.note}</p></div>
  </div></section>;
}

function PlatformGraphic() {
  return <div className={s.platformGraphic} aria-hidden="true"><div className={s.platformSources}><span><Icon name="users"/>CRM</span><span><Icon name="database"/>ERP</span><span><Icon name="catalog"/>Catalog</span></div><div className={s.platformBridge}><div><Icon name="sliders"/><span>Approved mapping<br/><strong>Reviewed records</strong></span></div></div><div className={s.platformOutputs}><span>CSV</span><span>Excel</span><span>JSON</span><span>XML</span></div><div className={s.platformMethod}>Authorised access or export-and-return</div></div>;
}
const platformIcons=['users','mail','database','store','analytics','technology','documents'];
export function CleansingPlatforms({content}) {
  const c=content.platforms;
  return <section id="cleansing-platforms" className={`${s.section} ${s.platforms}`} data-cleansing-tone="light" aria-labelledby="cleansing-platforms-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.platformLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-platforms-heading">{c.title}</h2><p>{c.intro}</p></div></div>
    <table className={s.platformTable} aria-labelledby="cleansing-platforms-heading"><thead><tr>{c.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{c.rows.map((row,i)=><tr key={row.title}><th scope="row"><span className={s.rowTitle}><Icon name={platformIcons[i]}/><span>{row.title}</span></span></th><td data-label={c.headers[1]}>{row.description}</td></tr>)}</tbody></table>
    <p className={s.platformNote}><Text text={c.note.text} references={content.references}/></p>
  </div></section>;
}

const handoverIcons=['database','merge','validate','security'];
export function CleansingHandover({content}) {
  const c=content.handover;
  return <section className={`${s.section} ${s.handover}`} data-cleansing-tone="light" aria-labelledby="cleansing-handover-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.handoverLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="cleansing-handover-heading">{c.title}</h2></div><div className={s.handoverGraphic} aria-hidden="true"><span><Icon name="database"/>Reviewed data</span><i/><span><Icon name="documents"/>Delivery record</span><i/><span><Icon name="security"/>Agreed access</span></div></div>
    <div className={s.handoverItems}>{c.items.map((item,i)=><article key={item.title}><div className={s.handoverIcon}><Icon name={handoverIcons[i]}/></div><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
  </div></section>;
}
