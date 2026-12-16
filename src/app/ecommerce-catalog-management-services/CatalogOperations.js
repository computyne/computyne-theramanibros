import s from './catalogOperations.module.css';

function Icon({ name = 'record', className = '' }) {
  const paths = {
    record: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h4M9 12h6M9 16h6" /></>,
    taxonomy: <><rect x="9" y="2" width="6" height="5" rx="1" /><rect x="2" y="17" width="6" height="5" rx="1" /><rect x="16" y="17" width="6" height="5" rx="1" /><path d="M12 7v5M5 17v-5h14v5" /></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7" /></>,
    identity: <><path d="M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4M7 8v8M10 8v8M14 8v8M17 8v8" /></>,
    variant: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /><path d="M14 4h6v6M4 14v6h6" /></>,
    content: <><path d="M4 5h16M7 5v15M17 5v15M4 20h6M14 20h6" /></>,
    commercial: <><path d="M12 2v20M18 6H9a4 4 0 000 8h6a4 4 0 000-8M6 18h9" /></>,
    asset: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="1.5" /><path d="M3 17l6-5 4 3 4-6 4 6" /></>,
    store: <><path d="M3 9l2-6h14l2 6M3 9v3c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0V9M5 14v7h14v-7M10 21v-6h4v6M3 9h18" /></>,
    market: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    feed: <><path d="M5 6h14M5 12h14M5 18h14" /><circle cx="8" cy="6" r="2" /><circle cx="16" cy="12" r="2" /><circle cx="10" cy="18" r="2" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
    review: <><circle cx="10" cy="10" r="6" /><path d="M14.5 14.5L21 21M7 10l2 2 4-4" /></>,
    security: <><path d="M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z" /><path d="M8 11l3 3 5-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 3" /></>,
    measure: <><path d="M4 21V3M4 21h17M8 16l4-5 4 2 5-7" /><path d="M17 6h4v4" /></>,
    issue: <><path d="M12 3L2 21h20zM12 9v5M12 17h.01" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.record}</svg>;
}

function Eyebrow({ children }) { return <span data-cp-label className={s.eyebrow}>{children}</span>; }

function ReferenceNote({ note }) {
  if (!note) return null;
  const links = note.links || [];
  const parts = note.text.split(/(\[\d+(?:,\s*\d+)*\])/g);
  return <p className={s.referenceNote}>{parts.map((part, index) => {
    const link = links.find(item => item.label === part);
    return link ? <a key={index} href={link.href}>{part}</a> : part;
  })}</p>;
}

function ContextLink({ link }) {
  return <a className={s.contextLink} href={link.href}><Icon name="record" /><span>{link.label}</span></a>;
}

function ProductSilhouette({ small = false }) {
  return <div className={`${s.productSilhouette} ${small ? s.smallProduct : ''}`}><span className={s.bottleCap} /><span className={s.bottleBody}><i /></span></div>;
}

function MasterRecordGraphic() {
  return <div className={s.masterGraphic} aria-hidden="true">
    <div className={s.graphicMeta}><span>PRODUCT MASTER</span><Icon name="database" /></div>
    <div className={s.masterInner}><div className={s.productStage}><ProductSilhouette /><span>Product + variant</span></div><div className={s.masterFields}><span>Identity<i /></span><span>Attributes<i /></span><span>Content<i /></span><span>Assets<i /></span></div></div>
    <div className={s.masterRule}><Icon name="feed" /><span>One field dictionary.<br /><strong>Defined source priorities.</strong></span></div>
  </div>;
}

export function CatalogComparison({ content }) {
  const c = content.comparison;
  return <section className={`${s.section} ${s.comparison}`} aria-labelledby="catalog-comparison-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.comparisonLayout}><div className={s.comparisonLead}><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="catalog-comparison-heading">{c.title}</h2><div className={s.scopeGraphic} aria-hidden="true"><span><Icon name="record" />Capture</span><i /><span><Icon name="taxonomy" />Maintain</span><i /><span><Icon name="database" />Distribute</span></div><ContextLink link={c.link} /></div>
      <table className={s.comparisonTable}><thead><tr>{c.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{c.rows.map((row, index) => <tr key={row.title} className={index === 1 ? s.primaryRole : undefined}><th scope="row">{row.title}</th><td data-label={c.headers[1]}>{row.description}</td></tr>)}</tbody></table>
    </div>
  </div></section>;
}

const dataIcons = ['identity', 'variant', 'content', 'commercial', 'asset', 'taxonomy'];

export function CatalogProductData({ content }) {
  const c = content.productData;
  const e = content.example;
  return <>
    <section id="catalog-product-data" className={`${s.section} ${s.productData}`} aria-labelledby="catalog-data-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.productDataLead}><div className={s.leadCopy}><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="catalog-data-heading">{c.title}</h2><p>{c.intro}</p></div><MasterRecordGraphic /></div>
      <div className={s.dataRegister}><table className={s.dataTable}><thead><tr>{c.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{c.rows.map((row, index) => <tr key={row.title}><th scope="row"><span className={s.dataGroup}><Icon name={dataIcons[index]} />{row.title}</span></th><td data-label={c.headers[1]}>{row.fields}</td><td data-label={c.headers[2]}><span className={s.checkCell}>{row.checks}</span></td></tr>)}</tbody></table></div>
      <div className={s.deliveryNote}><div><Icon name="record" /><h3>{c.delivery.title}</h3></div><p>{c.delivery.description}</p></div>
    </div></section>
    <section className={`${s.section} ${s.example}`} aria-labelledby="catalog-example-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.exampleLead}><div><Eyebrow>{e.eyebrow}</Eyebrow><h2 id="catalog-example-heading">{e.title}</h2><p className={s.exampleCaption}>{e.caption}</p></div><div className={s.conversionGraphic} aria-hidden="true"><ProductSilhouette small /><div><span>AGREED UNIT RULE</span><div className={s.unitConversion}><strong>0.75 <small>L</small></strong><i /><strong>750 <small>mL</small></strong></div><span>Same capacity. Consistent field value.</span></div></div></div>
      <table className={s.exampleTable}><thead><tr>{e.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{e.rows.map((row, index) => <tr key={row.source}><th scope="row"><span className={s.exampleSource}><span className={`${s.exampleSignal} ${index > 0 ? s.reviewSignal : ''}`}><Icon name={index === 0 ? 'feed' : index === 1 ? 'variant' : 'issue'} /></span>{row.source}</span></th><td data-label={e.headers[1]}>{row.treatment}</td><td data-label={e.headers[2]}><span className={index === 0 ? s.confirmedResult : s.reviewResult}>{row.result}</span></td></tr>)}</tbody></table>
      <p className={s.exampleNote}><Icon name="review" /><span>{e.note}</span></p>
    </div></section>
  </>;
}

const platformIcons = ['store', 'market', 'database', 'feed'];
const platformLabels = ['STOREFRONTS', 'MARKETPLACES', 'BUSINESS SYSTEMS', 'CUSTOM DESTINATIONS'];

function ChannelGraphic() {
  return <div className={s.channelGraphic} aria-hidden="true"><div className={s.channelMaster}><span>APPROVED PRODUCT RECORD</span><div className={s.channelMasterRecord}><ProductSilhouette small /><div><i /><i /><i /></div></div><strong>Core facts stay consistent</strong></div><div className={s.channelRoutes}><span className={s.channelMapping}>Destination field mapping</span><div><span><Icon name="store" />Store</span><span><Icon name="market" />Marketplace</span><span><Icon name="database" />PIM / CMS / ERP</span><span><Icon name="feed" />Feed</span></div></div></div>;
}

export function CatalogPlatforms({ content }) {
  const c = content.platforms;
  return <section id="catalog-platforms" className={`${s.section} ${s.platforms}`} aria-labelledby="catalog-platforms-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.platformLead}><div className={s.leadCopy}><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="catalog-platforms-heading">{c.title}</h2><p>{c.intro}</p></div><ChannelGraphic /></div>
    <div className={s.platformDirectory}><div className={s.directoryHeader}>{c.headers.map(header => <span key={header}>{header}</span>)}</div>{c.rows.map((row, index) => <article className={s.platformRow} key={row.title}><div className={s.platformName}><span className={s.platformIcon}><Icon name={platformIcons[index]} /></span><div><span data-cp-label className={s.smallLabel}>{platformLabels[index]}</span><h3>{row.title}</h3></div></div><p>{row.description}</p></article>)}</div>
    <ReferenceNote note={c.note} />
  </div></section>;
}

function QualityGraphic() {
  return <div className={s.qualityGraphic} aria-hidden="true"><div className={s.qualityHeader}><span>PRODUCT RECORD REVIEW</span><Icon name="review" /></div><div className={s.qualityCanvas}><div data-cp-grid className={s.variantPair}><div><ProductSilhouette small /><span>Product</span></div><div><ProductSilhouette small /><span>Variant</span></div></div><div className={s.qualityConditions}><span><Icon name="identity" />Correct identity</span><span><Icon name="variant" />Defined attributes</span><span><Icon name="asset" />Matching assets</span></div></div><div className={s.exceptionOwner}><span><Icon name="issue" />Unresolved values</span><strong>Retain for approval</strong></div></div>;
}

function DiscoveryGraphic() {
  return <div className={s.discoveryGraphic} aria-hidden="true"><div className={s.discoverySource}><Icon name="database" /><strong>Product master</strong><span>Verified facts</span></div><div className={s.discoveryBranch} /><div className={s.discoveryOutputs}><div className={s.storePreview}><div><i /><i /><i /></div><ProductSilhouette small /><span>Product page</span></div><div className={s.feedPreview}><Icon name="feed" /><span>Shopping feed</span><i /><i /><i /></div></div><div className={s.discoveryMatch}><span>Identifiers</span><span>Price</span><span>Availability</span></div></div>;
}

export function CatalogQuality({ content }) {
  const c = content.quality;
  const d = content.discovery;
  return <>
    <section id="catalog-quality" className={`${s.section} ${s.quality}`} aria-labelledby="catalog-quality-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.qualityLead}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="catalog-quality-heading">{c.title}</h2><ContextLink link={c.link} /></div><QualityGraphic /></div>
      <div className={s.qualityControls}>{c.items.map((item, index) => <article key={item.title}><span className={s.controlSymbol}><Icon name={['identity', 'variant', 'review', 'security'][index]} /></span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
    </div></section>
    <section className={`${s.section} ${s.discovery}`} aria-labelledby="catalog-discovery-heading"><div data-cp-wrap className={s.wrap}>
      <div className={s.discoveryLead}><div><Eyebrow>{d.eyebrow}</Eyebrow><h2 id="catalog-discovery-heading">{d.title}</h2><p>{d.intro}</p></div><DiscoveryGraphic /></div>
      <div className={s.discoveryItems}>{d.items.map((item, index) => <article key={item.title}><div className={s.discoveryItemIcon}><Icon name={['database', 'feed', 'taxonomy'][index]} /></div><div><h3>{item.title}</h3><p>{item.description}</p>{item.note && <ReferenceNote note={item.note} />}</div></article>)}</div>
    </div></section>
  </>;
}

const measureIcons = ['record', 'check', 'issue', 'clock', 'review'];

export function CatalogPerformance({ content, children }) {
  const c = content.performance;
  return <section id="catalog-performance" className={`${s.section} ${s.performance}`} aria-labelledby="catalog-performance-heading"><div data-cp-wrap className={s.wrap}>
    <div className={s.performanceHeading}><div><Eyebrow>{c.eyebrow}</Eyebrow><h2 id="catalog-performance-heading">{c.title}</h2></div><div className={s.measurementFormula} aria-hidden="true"><Icon name="measure" /><div><span>DEFINE THE MEASURE</span><strong>Scope + denominator + review stage</strong></div></div></div>
    <table className={s.performanceTable}><thead><tr>{c.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{c.rows.map((row, index) => <tr key={row.title}><th scope="row"><span><Icon name={measureIcons[index]} />{row.title}</span></th><td data-label={c.headers[1]}>{row.definition}</td></tr>)}</tbody></table>
    <div className={s.performanceNote}><Icon name="feed" /><p>{c.note}</p></div>
    {children && <div className={s.sectionCta}>{children}</div>}
  </div></section>;
}
