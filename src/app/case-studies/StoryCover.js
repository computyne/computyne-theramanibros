import Link from "next/link";
import s from "./story.module.css";

export function Arrow({direction = "right"}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16m-7-7 7 7-7 7" transform={`rotate(${{right:0,left:180,down:90,out:-45}[direction]} 12 12)`} />
  </svg>;
}

export function StoryArtwork({item, compact = false}) {
  const large = item.illustration || item.banner;
  return <div className={s.art} data-sector={item.industry}>
    <img width="1200" height="800" src={compact ? item.img : large}
      srcSet={`${item.img} 600w, ${large} 1200w`}
      sizes={compact ? "(max-width: 720px) 82vw, 400px" : "(max-width: 820px) 90vw, (max-width: 1500px) 43vw, 650px"}
      alt={compact ? "" : item.imageAlt} loading={compact ? "lazy" : "eager"}
      fetchPriority={compact ? "auto" : "high"} />
  </div>;
}

export function StudyCard({item, hidden = false}) {
  const metric = item.kpis[0];
  return <article className={s.card} hidden={hidden}>
    <div className={s.cover}>
      {item.illustration ? <StoryArtwork item={item} compact/> :
        <img loading="lazy" width="870" height="450" src={encodeURI(item.img)} alt=""/>}
    </div>
    <div className={s.cardCopy}>
      <div className={s.meta}><span>{item.industry}</span>{item.location && <span>{item.location}</span>}</div>
      <h3><Link href={`/case-studies/${item.slug}`}>{item.title}</Link></h3>
      <div className={s.cardFoot}>
        {metric ? <div><strong>{metric.value}{metric.symbol}</strong> {metric.label}</div> : item.categories[0]}
        <span><Arrow direction="out"/></span>
      </div>
    </div>
  </article>;
}

export default function StoryCover({item, controls}) {
  const featured = Boolean(controls);
  const path = featured ? "/case-studies" : `/case-studies/${item.slug}`;
  const Title = featured ? "h2" : "h1";
  return <section className={s.hero} aria-label={featured ? "Featured case studies" : "Case study overview"}>
    <div className={s.wrap}>
      <nav aria-label="Breadcrumb" className={s.crumb}>
        <Link href="/">Home</Link><span aria-hidden="true">›</span>
        {featured ? <b>Case studies</b> : <><Link href="/case-studies">Case studies</Link><span aria-hidden="true">›</span><b>{item.industry}</b></>}
      </nav>
      <div className={s.split}>
        <div className={s.intro} aria-live={featured ? "polite" : undefined} aria-atomic={featured || undefined}>
          {featured && <h1 className={s.libraryTitle}>Case studies</h1>}
          <div className={s.eyebrow}>
            {featured ? <>Featured <i/> {item.industry}</> : item.story.service} <i/> {item.location}
          </div>
          <Title>{item.title}</Title>
          <p>{item.desc}</p>
          <div className={s.actions}>
            {featured ? <Link className={s.primary} href={`/case-studies/${item.slug}`}>Read case study <Arrow direction="out"/></Link>
              : <a className={s.primary} href={path} data-scroll-target="quote-request" data-quote-intent="consult">Discuss a project <Arrow direction="out"/></a>}
            {featured ? <a href={path} data-scroll-target="cases">Explore all cases <Arrow direction="down"/></a>
              : <a href={path} data-scroll-target="approach">How it worked <Arrow direction="down"/></a>}
          </div>
        </div>
        <div className={s.stage}>
          <StoryArtwork item={item} key={item.slug}/>
          {controls}
        </div>
      </div>
    </div>
  </section>;
}
