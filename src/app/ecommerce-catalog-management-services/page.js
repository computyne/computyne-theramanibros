import Image from "next/image";
import Link from "next/link";
import DataServicePage from "../_data-management-shared/DataServicePage";
import { Action } from "../_data-management-shared/QuoteExperience";
import Icon from "../_data-management-shared/HireIcon";
import Covers from "./Covers";
import ListingPreview from "./ListingPreview";
import content from "./content.json";
import layout from "./layout.json";
import { metadata as pageMetadata, structuredData, quoteConfig } from "./seo";
import s from "./storefront.module.css";

export const metadata = pageMetadata;

function Hero() {
  const { hero } = content;
  const [, , , results, caseLink] = content.cases[0];
  return (
    <section data-hire-section="hero" className={s.hero} aria-labelledby="hire-title">
      <div className={s.scene}>
        <div className={s.art}>
          <Image src="/service-images/ecommerce-catalog-management-hero.webp"
            alt="" width={1440} height={736} preload unoptimized />
        </div>
        <div className={s.wrap}>
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            <Link href="/">Home</Link>
            <Link href="/data-management-services">Data Management</Link>
            <span aria-current="page">Catalog Management</span>
          </nav>
          <div className={s.copy}>
            <span className={s.eyebrow}>{hero.eyebrow}</span>
            <h1 id="hire-title">{hero.title} <span>{hero.accent}</span></h1>
            <p>{hero.description}</p>
            <div className={s.actions}>
              <Action inline intent="pilot" label={hero.actions[0]} className={s.primary} />
              <Action inline intent="quote" label={hero.actions[1]} className={s.secondary} />
            </div>
            <small>{hero.note}</small>
          </div>
        </div>
      </div>
      <aside className={s.proof} aria-label="Results from one Gulf retail project">
        <div className={s.wrap}>
          <div className={s.project}>
            <span>Gulf retail case study</span>
            <strong>One catalog across six countries</strong>
          </div>
          {results.map(([value, label]) => (
            <div className={s.metric} key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
          <Link href={caseLink}>Read the case study <Icon name="arrow" size={19} /></Link>
        </div>
      </aside>
    </section>
  );
}

function Overview() {
  const { headings, overview, workflows, sample } = content;
  return (
    <section id="overview" className={s.overview} aria-labelledby="overview-heading" data-hire-section="overview">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <span className={s.eyebrow}>{headings.overview[0]}</span>
            <h2 id="overview-heading">{headings.overview[1]}</h2>
          </div>
          <p>{overview}</p>
        </div>
        <div className={s.paths}>
          {workflows.map(({ title, text, icon }) => (
            <article key={title}>
              <div><Icon name={icon} size={24} /><h3>{title}</h3></div>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className={s.sample}>
          <div className={s.sampleLead}>
            <span className={s.eyebrow}>{sample.eyebrow}</span>
            <h3>{sample.title}</h3>
            <p>{sample.intro}</p>
            <figure>
              <Covers />
              <figcaption>Sample SKU · {sample.id}</figcaption>
            </figure>
          </div>
          <ListingPreview sample={sample} />
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const actions = [
    ["pilot", content.hero.actions[0]],
    ["quote", content.hero.actions[1]],
    ["consult", "Discuss Ongoing Support"],
  ];
  return (
    <>
      <div className={s.plans}>
        {content.prices.map(([title, use, scope, output, icon], index) => (
          <article key={title}>
            <div><Icon name={icon} size={22} />{title}</div>
            <h3>{use}</h3>
            <p>{scope}</p>
            <p><strong>You receive</strong>{output}</p>
            <Action inline intent={actions[index][0]} label={actions[index][1]}
              className={index === 0 ? s.primary : s.outline} />
          </article>
        ))}
      </div>
      <details className={s.compare} id="comparison">
        <summary>{content.headings.comparison[1]}</summary>
        <dl>
          {content.comparison.map(([title, detail]) => (
            <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </details>
    </>
  );
}

export default function Page() {
  return (
    <DataServicePage
      content={content}
      layout={layout}
      structuredData={structuredData}
      quoteConfig={quoteConfig}
      pageClassName={s.page}
      opening={<><Hero /><Overview /></>}
      pricing={<Pricing />}
    />
  );
}
