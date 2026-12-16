import Link from "next/link";

export default function CaseCard({ item, hidden = false, showDescription = true, actionClassName = "cs-view" }) {
  return (
    <article className="cs-card" data-industry={item.industry} hidden={hidden} style={{ "--accent": item.theme.accent, "--soft": item.theme.soft }}>
      <div className="cs-badges">
        <span className="cs-badge">{item.industry}</span>
        {item.location && <span className="cs-badge cs-badgeLight">{item.location}</span>}
      </div>
      <div className="cs-cover" data-illustrated={item.illustration ? "" : undefined}>
        {item.img && <img src={encodeURI(item.img)} alt={item.imageAlt} width={870} height={450} loading="lazy" decoding="async" />}
      </div>
      <div className="cs-cardBody">
        <div className="cs-tags">{item.categories.map((t) => <span key={t}>{t}</span>)}</div>
        <h3>
          {/* stretched link: the whole card is clickable */}
          <Link href={`/case-studies/${item.slug}`}>{item.title}</Link>
        </h3>
        {showDescription && item.desc && <p>{item.desc}</p>}
        {item.kpis.length > 0 && (
          <dl className="cs-cardKpis">
            {item.kpis.map((k) => (
              <div key={k.label}>
                <dt>{k.label}</dt>
                <dd>{k.value}{k.symbol}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className={actionClassName} aria-hidden="true">View Full Case Study <span>↗</span></span>
      </div>
    </article>
  );
}
