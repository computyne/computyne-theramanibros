import Link from "next/link";
import DataServicePage from "../_data-management-shared/DataServicePage";
import { DataHeroPicture } from "../_data-solutions-shared/DataVisuals";
import { Action } from "../_data-management-shared/QuoteExperience";
import Icon from "../_data-management-shared/HireIcon";
import BatchPreview from "./BatchPreview";
import ThrowIllustration from "./ThrowIllustration";
import content from "./content.json";
import layout from "./layout.json";
import { metadata as pageMetadata, structuredData, quoteConfig } from "./seo";
import s from "./batch.module.css";

export const metadata = pageMetadata;

function Hero() {
  const { hero, trust, cases } = content;
  const [, , , results, caseLink] = cases[0];
  return (
    <section className={s.hero} data-hire-section="hero" aria-labelledby="hire-title">
      <div className={s.scene}>
        <DataHeroPicture slug={layout.slug} s={s} />
        <div className={s.wrap}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/data-solutions-services">Data Solutions</Link>
            <span aria-current="page">{layout.breadcrumb}</span>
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
      <aside className={s.trust} aria-label="Experience and client results">
        <div className={s.wrap}>
          {trust.map(([title, detail, icon]) => (
            <div key={title}>
              <Icon name={icon} size={27} />
              <div><strong>{title}</strong><small>{detail}</small></div>
            </div>
          ))}
          <Link href={caseLink}>
            <div>
              <small>Gulf retail case study</small>
              <strong>{results[0][0]} faster catalog launches</strong>
            </div>
            <Icon name="arrow" size={22} />
          </Link>
        </div>
      </aside>
    </section>
  );
}

// Both CSVs are built from the illustrated batch. An unconfirmed price is
// excluded from the import, even when the AI output contains a value.
function csvFile(rows) {
  const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  return `data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}`;
}

function Downloads({ sample }) {
  const ready = sample.variants.filter(item => item.price !== null);
  const held = sample.variants.filter(item => item.price === null);
  const upload = csvFile([
    ["SKU", "Product", "Colour", "Size (cm)", "Currency", "Price"],
    ...ready.map(item => [item.sku, sample.product, item.colour, item.size, "GBP", item.price.toFixed(2)]),
  ]);
  const exceptions = csvFile([
    ["SKU", "Product", "Colour", "Size (cm)", "Field", "Source value", "AI draft (GBP)", "Action"],
    ...held.map(item => [item.sku, sample.product, item.colour, item.size, "Price", "", item.extracted.toFixed(2), "Hold for price confirmation"]),
  ]);
  return (
    <div className={s.downloads}>
      <h3>Download the sample files</h3>
      <a href={upload} download="Computyne-sample-products.csv">
        <Icon name="entry" />Product rows <span>CSV · {ready.length} SKUs</span><Icon name="arrow" size={18} />
      </a>
      <a href={exceptions} download="Computyne-sample-exceptions.csv">
        <Icon name="flag" />Exceptions <span>CSV · {held.length} SKU</span><Icon name="arrow" size={18} />
      </a>
    </div>
  );
}

function Overview() {
  const { headings, overview, sample, challenges } = content;
  return (
    <section id="overview" data-hire-section="overview" aria-labelledby="overview-heading" className={s.overview}>
      <div className={s.wrap}>
        <div className={s.workbench}>
          <div className={s.intro}>
            <span className={s.eyebrow}>{headings.overview[0]}</span>
            <h2 id="overview-heading">{headings.overview[1]}</h2>
            <p>{overview}</p>
            <p>{sample.outcome}</p>
          </div>
          <BatchPreview sample={sample}><ThrowIllustration /></BatchPreview>
          <Downloads sample={sample} />
        </div>
        <div className={s.paths}>
          {challenges.map(([title, text, icon]) => (
            <article key={title}>
              <div><Icon name={icon} size={24} /><h3>{title}</h3></div>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <>
      <div className={s.plans}>
        {content.prices.map(({ title, text, output, action, intent, icon }) => (
          <article key={intent}>
            <div><Icon name={icon} size={23} /><h3>{title}</h3></div>
            <p>{text}</p>
            <p><strong>You receive</strong>{output}</p>
            <Action inline intent={intent} label={action} className={intent === "pilot" ? s.primary : s.outline} />
          </article>
        ))}
      </div>
      <aside className={s.scope} id="comparison">
        <div>
          <h3>Need help managing the whole catalog?</h3>
          <p>For category design, product enrichment and consistency across stores, explore our catalog management service.</p>
        </div>
        <Link href="/ecommerce-catalog-management-services">Catalog management <Icon name="arrow" size={18} /></Link>
      </aside>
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
