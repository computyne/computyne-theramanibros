import Link from 'next/link';
import t from './industry.module.css';

export function Flow({steps, Icon, icons = ['report', 'verify', 'database'], decorative = true}) {
  if (!steps?.length) return null;
  return <div className={t.flow} aria-hidden={decorative || undefined}>
    {steps.map((label, i) => <div key={label}><Icon name={icons[i]} size={22}/><span>{label}</span></div>)}
  </div>;
}

export function RecordGraphic({profile, kind, Icon}) {
  const {source, output, system, fields, exception, record, owner} = profile;
  if (kind === 'security') return <figure className={t.secure}>
    <figcaption>Controlled access</figcaption>
    <div className={t.vault}><div className={t.file}><Icon name="report"/><strong>{record}</strong><span aria-label="Masked fields">••••　••••　••••</span></div><div className={t.lock} aria-hidden="true"><i/><Icon name="lock" size={32}/></div></div>
    <div className={t.owner}><Icon name="verify" size={18}/> Review owner <strong>{owner}</strong></div>
  </figure>;
  if (kind === 'platforms') return <figure className={t.system}>
    <figcaption>Example field mapping</figcaption><strong className={t.figureTitle}>{system}</strong>
    <div className={t.map}><div className={t.mapHead}><b>{source}</b><b>{output}</b></div>
      {fields.map(([from,to]) => <div key={from}><span>{from}</span><i aria-hidden="true"/><span>{to}</span></div>)}
    </div>
  </figure>;
  if (kind === 'quality') return <figure className={t.paper}>
    <figcaption>Illustrative quality check</figcaption><strong className={t.figureTitle}>{output}</strong>
    <div className={t.review}><span>Field check</span><b>{fields[0][1]}</b></div>
    <div className={t.review}><span>Exception</span><b>{exception}</b></div>
    <div className={t.hold}><Icon name="alert" size={18}/> Hold for review</div>
  </figure>;
  return <figure className={t.paper}>
    <figcaption>Source to deliverable</figcaption><div className={t.documents}>
      {[[source,0],[output,1]].map(([name,col]) => <div key={name}><Icon name={col ? 'database' : 'report'} size={22}/><strong>{name}</strong>{fields.map(pair=><span key={pair[0]}>{pair[col]}</span>)}</div>)}
    </div>
  </figure>;
}

const caseWorkflows = {
  '/case-studies/real-estate-property-data-collection-and-market-research': ['Property sources','CRM-ready records'],
  '/case-studies/foreclosure-data-entry-collection-services-usa-real-estate': ['Foreclosure notices','Verified property records'],
  '/case-studies/freight-audit-invoice-validation-global-logistics-company': ['Freight invoices','Validated charges'],
  '/case-studies/invoice-processing-automation-for-global-logistics-company': ['Supplier invoices','Accounts payable records'],
  '/case-studies/gcc-ecommerce-catalogue-management-seo-product-listing': ['Product catalogue','Marketplace listings'],
  '/case-studies/business-listing-data-extraction-services-for-consulting-firm': ['Business listings','Structured company data'],
  '/case-studies/automating-resume-data-collection-from-handshake': ['Handshake resumes','Candidate records'],
  '/case-studies/how-data-mining-helped-build-us-physicians-database': ['Physician records','Enriched provider database']
};

export function EvidenceCards({items, Icon}) {
  return <div className={t.cases}>{items.map(item => <article key={item.url}>
    <span className={t.category}>{item.category}</span><h3>{item.title}</h3>
    <p>{item.text}</p>
    <Flow Icon={Icon} steps={caseWorkflows[item.url]} icons={['report','database']} decorative={false}/>
    <dl>{item.metrics.map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <small>{item.caption}</small>
    <Link href={item.url} aria-label={item.label + ' — ' + item.title}>{item.label} <Icon name="arrow" size={16}/></Link>
  </article>)}</div>;
}
