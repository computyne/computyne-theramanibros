import Link from 'next/link';
import Icon from './HireIcon';
import c from './content.json';
import {AgencyStudio, AtsMapping, ReviewDesk, DeliverablePreview, BenefitsGlyph} from './RecruitmentVisuals';
import r from './recruitmentSections.module.css';

function Intro({label, title, id, children, className = ''}) {
  return <div className={`${r.intro} ${className}`}>
    <span data-cp-label className={r.eyebrow}>{label}</span>
    <h2 id={id} className={r.title}>{title}</h2>
    {children}
  </div>;
}

export function WhiteLabelSection() {
  return <section className={`${r.section} ${r.brandSection}`} aria-labelledby="agency-branding-heading">
    <div data-cp-wrap className={r.wrap}>
      <div data-cp-grid className={r.brandGrid}>
        <div className={r.brandCopy}>
          <Intro label="White-label recruitment support" title={c.whiteLabel[0]} id="agency-branding-heading"/>
          {c.whiteLabel.slice(1).map(text => <p key={text} className={r.body}>{text}</p>)}
          <div className={r.brandSignoff}><Icon name="define"/><span>Your agency identity.<br/><strong>Every candidate submission.</strong></span></div>
        </div>
        <div className={r.brandVisual}><AgencyStudio/></div>
      </div>
      <div className={r.marketRibbon}>
        <div><span className={r.marketLabel}>For HR, staffing and recruitment teams</span><strong>Built around your recruitment workflow</strong></div>
        <ul aria-label="Target markets">
          {[['UK', 'United Kingdom'], ['AU', 'Australia'], ['SG', 'Singapore'], ['US', 'USA']].map(([code, name]) => <li key={code}><span aria-hidden="true">{code}</span>{name}</li>)}
        </ul>
      </div>
    </div>
  </section>;
}

export function ComparisonSection() {
  return <section className={`${r.section} ${r.comparison}`} aria-labelledby="resume-comparison-heading">
    <div data-cp-wrap className={r.wrap}>
      <div className={r.comparisonHead}>
        <Intro label="Deliverables & compatibility" title={c.compare[0]} id="resume-comparison-heading"/>
        <p className={r.comparisonNote}>Three distinct scopes.<br/><strong>One clearly defined deliverable.</strong></p>
      </div>
      <div data-cp-grid className={r.comparisonGrid}>
        {c.compare[1].map(([name, purpose, output], i) => <article className={r.comparisonItem} key={name}>
          <DeliverablePreview type={['formatting', 'writing', 'parsing'][i]}/>
          <div className={r.comparisonCopy}>
            <h3>{name}</h3><p>{purpose}</p>
            <div className={r.typicalOutput}><span>Typical output</span><strong>{output}</strong></div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function AtsSection() {
  return <section className={`${r.section} ${r.atsSection}`} aria-labelledby="ats-compatibility-heading">
    <div data-cp-wrap data-cp-grid className={`${r.wrap} ${r.atsGrid}`}>
      <div className={r.atsVisual}><AtsMapping/></div>
      <div className={r.atsCopy}>
        <Intro label="ATS compatibility" title={c.ats[0]} id="ats-compatibility-heading"/>
        {c.ats.slice(1).map(text => <p key={text} className={r.body}>{text}</p>)}
        <ul className={r.structureNotes} aria-label="Document structure principles">
          {['Readable text', 'Clear section labels', 'Logical structure'].map(text => <li key={text}><Icon name="validate"/>{text}</li>)}
        </ul>
      </div>
    </div>
  </section>;
}

function FormatItem({entry, badge, output = false}) {
  return <div className={`${r.formatItem} ${output ? r.outputItem : ''}`}>
    <span className={r.fileBadge} aria-hidden="true">{badge}</span>
    <div><h4>{entry[0]}</h4><p>{entry[1]}</p></div>
  </div>;
}

export function FormatsSection() {
  return <section className={`${r.section} ${r.formatsSection}`} aria-labelledby="file-formats-heading">
    <div data-cp-wrap className={r.wrap}>
      <Intro label="File compatibility" title={c.formats[0]} id="file-formats-heading"/>
      <div className={r.formatsFlow}>
        <div className={r.formatSources}>
          <h3 className={r.flowLabel}>Your source documents</h3>
          {c.formats[1].slice(0, 3).map((entry, i) => <FormatItem key={entry[0]} entry={entry} badge={['DOC', 'PDF', 'JPG'][i]}/>)}
        </div>
        <div className={r.formatHub} aria-hidden="true">
          <svg className={r.hubConnections} viewBox="0 0 240 320" fill="none"><path d="M0 45H38Q58 45 58 65V140Q58 160 78 160H120M0 160H120M0 275H38Q58 275 58 255V180Q58 160 78 160H120M120 160H162Q182 160 182 140V90Q182 70 202 70H240M120 160H162Q182 160 182 180V230Q182 250 202 250H240" stroke="currentColor" strokeWidth="1.5"/><circle cx="120" cy="160" r="72"/><circle cx="120" cy="160" r="91" strokeDasharray="3 7"/></svg>
          <div className={r.hubDocument}><Icon name="documents"/><span>FORMAT<br/>& REVIEW</span></div>
        </div>
        <div className={r.formatOutputs}>
          <h3 className={r.flowLabel}>Your agreed deliverables</h3>
          {c.formats[1].slice(3).map((entry, i) => <FormatItem key={entry[0]} entry={entry} badge={['CV', 'ATS'][i]} output/>)}
        </div>
      </div>
      <div className={r.captureBand}>
        <div className={r.captureHeading}><Icon name="capture"/><h3>{c.capture[0]}</h3></div>
        <div><p>{c.capture[1]}</p><ul aria-label="Example candidate fields">{['Contact information', 'Employment history', 'Education', 'Skills', 'Certifications', 'Achievements'].map(text => <li key={text}>{text}</li>)}</ul></div>
      </div>
    </div>
  </section>;
}

export function QualitySection({children}) {
  const icons = ['documents', 'define', 'capture', 'security', 'validate'];
  return <section className={`${r.section} ${r.qualitySection}`} aria-labelledby="candidate-quality-heading">
    <div data-cp-wrap className={r.wrap}>
      <Intro label="Quality and security" title={c.security[0]} id="candidate-quality-heading" className={r.qualityIntro}>
        <p className={r.body}>{c.security[1]}</p>
      </Intro>
      <div data-cp-grid className={r.qualityGrid}>
        <div className={r.reviewVisual}><ReviewDesk/><div className={r.reviewNote}><span>Candidate information</span><strong>Handled with care.<br/>Reviewed against the source.</strong></div></div>
        <div className={r.qualityControls}>
          {c.security[2].map(([name, body], i) => <article className={r.qualityControl} key={name}>
            <span className={r.controlIcon}><Icon name={icons[i]}/></span>
            <div><h3>{name}</h3><p>{body}</p></div>
          </article>)}
        </div>
      </div>
      <div className={r.sectionCta}>{children}</div>
    </div>
  </section>;
}

export function ClientOutcomes({item, review}) {
  return <section className={`${r.section} ${r.outcomesSection}`} aria-labelledby="recruitment-outcomes-heading">
    <div data-cp-wrap className={r.wrap}>
      <Intro label="Client outcomes" title={c.caseHeading} id="recruitment-outcomes-heading"/>
      <div data-cp-grid className={r.outcomeGrid}>
        {item && <Link href={`/case-studies/${item.slug}`} className={r.featuredCase} data-case-study={item.slug}>
          <div className={r.caseTop}><span>UK staffing case study</span><Icon name="documents"/></div>
          <div className={r.caseMain}>
            <div className={r.leadResult}><strong>{item.kpis[0]?.value}{item.kpis[0]?.symbol}</strong><span>{item.kpis[0]?.label}</span></div>
            <div className={r.caseCopy}><h3>{item.title}</h3><p>{item.desc}</p></div>
          </div>
          <dl className={r.caseMetrics}>{item.kpis.slice(1).map(kpi => <div key={kpi.label}><dt>{kpi.label}</dt><dd>{kpi.value}{kpi.symbol}</dd></div>)}</dl>
          <span className={r.caseAction}>Read the full UK case study</span>
        </Link>}
        {review && <article className={r.testimonial}>
          <span data-cp-label className={r.eyebrow}>{c.feedback[0]}</span>
          <p className={r.feedbackIntro}>{c.feedback[1]}</p>
          <span className={r.quoteMark} aria-hidden="true">“</span>
          <blockquote>{review.desc2}</blockquote>
          <div className={r.reviewer}><span aria-hidden="true">SP</span><div><strong>{review.authorName}</strong>{review.authorDesig && <small>{review.authorDesig}</small>}</div></div>
        </article>}
      </div>
      <Link className={r.moreCases} href="/case-studies">Explore more case studies</Link>
    </div>
  </section>;
}

const benefitGroups = [
  {title: 'Recruiter capacity', type: 'capacity', indices: [0, 3, 4, 5]},
  {title: 'Candidate presentation', type: 'presentation', indices: [1, 2, 7]},
  {title: 'Delivery confidence', type: 'confidence', indices: [6, 8, 9]},
];

export function BenefitsSection() {
  return <section className={`${r.section} ${r.benefitsSection}`} aria-labelledby="recruitment-benefits-heading">
    <div data-cp-wrap className={r.wrap}>
      <Intro label="Why Computyne" title={c.benefitHeading} id="recruitment-benefits-heading"/>
      <div data-cp-grid className={r.benefitsGrid}>
        {benefitGroups.map(group => <div className={r.benefitGroup} key={group.title}>
          <div className={r.benefitGroupHead}><BenefitsGlyph type={group.type}/><h3>{group.title}</h3></div>
          <div className={r.benefitItems}>{group.indices.map(i => <article className={r.benefitItem} key={c.benefits[i][0]}><h4>{c.benefits[i][0]}</h4><p>{c.benefits[i][1]}</p></article>)}</div>
        </div>)}
      </div>
      <div className={r.audienceBand}>
        <div><span data-cp-label className={r.eyebrow}>Your recruitment team, supported</span><h3>{c.buyers[0]}</h3></div>
        <div><p>{c.buyers[1]}</p><ul>{['Staffing agencies', 'Recruitment & RPO', 'HR operations', 'Recruitment platforms'].map(text => <li key={text}>{text}</li>)}</ul></div>
      </div>
    </div>
  </section>;
}

export function PerformanceSection({children}) {
  const symbols = ['speed', 'deliver', 'validate', 'accuracy', 'experts'];
  const methods = [
    ['File received', 'Delivery completed'],
    ['On-time jobs', 'Eligible jobs'],
    ['Approved first time', 'Reviewed files'],
    ['Correct items', 'Total checked'],
    ['Baseline editing', 'Remaining review'],
  ];
  return <section className={`${r.section} ${r.performanceSection}`} aria-labelledby="recruitment-performance-heading">
    <div data-cp-wrap className={r.wrap}>
      <div className={r.performanceHead}>
        <Intro label="Performance measurement" title={c.performance[0]} id="recruitment-performance-heading"/>
        <div className={r.performanceLegend}><Icon name="analytics"/><span>Service review framework<br/><strong>From file receipt to client submission</strong></span></div>
      </div>
      <div className={r.scorecard}>
        <div className={r.scorecardTop}><span>Recruitment operations scorecard</span><span>Define · measure · review</span></div>
        <ol className={r.lifecycle} aria-label="Document delivery stages">{[['documents', 'File received'], ['define', 'Formatting'], ['validate', 'Quality review'], ['deliver', 'Delivered']].map(([icon, name]) => <li key={name}><span><Icon name={icon}/></span><strong>{name}</strong></li>)}</ol>
        <div className={r.scorecardHeader} aria-hidden="true"><span>Measure</span><span>What to track</span><span>Measurement basis</span></div>
        <dl className={r.scorecardRows}>
          {c.performance[1].map(([name, body], i) => <div className={r.scorecardRow} key={name}>
            <dt><span className={r.metricIcon}><Icon name={symbols[i]}/></span>{name}</dt>
            <dd>{body}</dd>
            <dd className={r.measureVisual} aria-hidden="true"><span>{methods[i][0]}</span><i>{i === 0 ? 'to' : i === 4 ? 'vs.' : '/'}</i><span>{methods[i][1]}</span></dd>
          </div>)}
        </dl>
      </div>
      <div className={r.sectionCta}>{children}</div>
    </div>
  </section>;
}
