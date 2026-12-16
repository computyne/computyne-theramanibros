import Link from 'next/link';
import s from './documents.module.css';

export default function DocumentHero({ slug, id, crumbs, hero, children, className = '', highlightStrip, visual }) {
  const image = '/service-images/document-service-heroes/' + slug;

  return (
    <section className={`${s.hero} ${className}`} data-cp-dark aria-labelledby={id}>
      <div className={s.scene}>
        <picture className={s.art}>
          <source media="(max-width: 760px)" srcSet={image + '-mobile.webp'} />
          <source media="(max-width: 1340px) and (max-resolution: 1.25dppx)" srcSet={image + '-medium.webp'} />
          <img alt="" src={image + '-desktop.webp'} fetchPriority="high" />
        </picture>
        <div className={s.inner} data-cp-wrap>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <ol>
              {crumbs.map(([label, href], i) => (
                <li key={href}>
                  {i === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <div className={s.copy} data-hero-copy>
            <span className={s.eyebrow}>{hero.eyebrow}</span>
            <h1 id={id}>{hero.title}{hero.qualifier && <> <span>{hero.qualifier}</span></>}</h1>
            <p className={s.tagline}>{hero.tagline}</p>
            <p className={s.summary}>{hero.description}</p>
            <div className={s.actions} data-hero-actions>{children}</div>
            {hero.note && <small>{hero.note}</small>}
          </div>
        </div>
        {visual}
      </div>
      {highlightStrip ?? <div className={s.band}>
        <dl className={s.highlights}>
          {hero.highlights.map(([title, detail]) => (
            <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </div>}
    </section>
  );
}
