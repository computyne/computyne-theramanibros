import QualityMeasures from '../_document-shared/QualityMeasures';
import DocumentHero from '../_document-shared/DocumentHero';
import DocumentOverview from '../_document-shared/DocumentOverview';
import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./FreightIcon";
import FreightSolutions from "./FreightSolutions";
import FreightFaq from "./FreightFaq";
import {
  FreightCaseArt,
  FreightRelatedArt,
} from "./FreightArtwork";
import c from "./pageContent.json";
import solutionItems from "./solutions.json";
import faqs from "./faq.json";
import {
  metadata as pageMetadata,
  structuredData,
  breadcrumbs,
  route,
} from "./seo";
import s from "./design.module.css";

export const metadata = pageMetadata;
const tones = ["teal", "blue", "violet", "green"];
const iconSets = {
  challenge: ["settings", "po", "receipt", "layers"],
  industry: [
    "truck",
    "globe",
    "factory",
    "shop",
    "box",
    "food",
    "medical",
    "bank",
  ],
  deliverables: ["invoice", "truck", "settings", "help", "card", "chart"],
  process: ["po", "settings", "invoice", "verify", "chart"],
  quality: ["po", "layers", "settings", "help", "verify", "link"],
  security: ["lock", "verify", "user", "bank", "card", "settings"],
  why: ["truck", "verify", "receipt", "link", "ai", "user"],
  technology: ["truck", "bank", "invoice", "ai", "code"],
  engagement: ["po", "layers", "user", "verify", "settings", "invoice"],
};

function JsonLd() {
  return (
    <script
      id="freight-audit-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
function CTA({ children, intent = "quote", secondary = false }) {
  return (
    <QuoteButton
      intent={intent}
      className={`${s.cta} ${secondary ? s.secondary : s.primary}`}
    >
      <span>{children}</span>
      <Icon name="arrow" size={17} />
    </QuoteButton>
  );
}
function Tile({ name, index = 0 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={23} />
    </span>
  );
}
function Paragraphs({ items }) {
  return items?.map((text) => <p key={text}>{text}</p>);
}
function SectionHeading({ section, intro }) {
  const data = c.headings[section];
  const paragraphs = intro || data.intro || [];
  return (
    <div
      data-cp-heading
      className={`${s.sectionHeading} ${paragraphs.length ? s.sectionHeadingSplit : ""}`}
    >
      <div className={s.sectionHeadingCopy}>
        <span className={s.eyebrow}>{data.label}</span>
        <h2 id={`${section}-heading`}>{data.title}</h2>
      </div>
      {paragraphs.length > 0 && (
        <div className={s.sectionHeadingDescription}>
          <Paragraphs items={paragraphs} />
        </div>
      )}
    </div>
  );
}
function Section({ id, children, light = false, className = "", intro }) {
  return (
    <section
      data-cp-section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${s.section} ${light ? s.light : ""} ${className}`}
    >
      <div className={s.wrap}>
        <SectionHeading section={id} intro={intro} />
        {children}
      </div>
    </section>
  );
}
function CheckList({ items }) {
  return (
    <ul className={s.checkList}>
      {items.map((text) => (
        <li key={text}>
          <Icon name="check" size={16} />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
function Cards({ items, group, numbered = false, className = "" }) {
  return (
    <div className={`${s.cards} ${className}`}>
      {items.map((item, index) => (
        <article key={item.title} className={s.card}>
          <div className={s.cardTop}>
            <Tile name={iconSets[group][index]} index={index} />
            {numbered && (
              <span className={s.recordNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
          </div>
          <h3>{item.title}</h3>
          <Paragraphs items={item.paragraphs} />
        </article>
      ))}
    </div>
  );
}
function CaseStudy({ item, index }) {
  return (
    <Link href={item.href} className={s.caseCard}>
      <FreightCaseArt index={index} className={s.caseArt} />
      <div className={s.caseBody}>
        <div className={s.caseCategory}>
          <span>{item.category}</span>
          <span>CASE STUDY</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.paragraphs[0]}</p>
        <div className={s.caseResults}>
          <span className={s.smallLabel}>{item.resultLabel}</span>
          <dl>
            {item.results.map((result) => (
              <div key={result.label}>
                <dt
                  className={/\d/.test(result.value) ? undefined : s.textMetric}
                >
                  {result.value}
                </dt>
                <dd>{result.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={s.caseCaveat}>{item.paragraphs[1]}</p>
        <span className={s.textLink}>
          {item.linkLabel}
          <Icon name="arrow" size={17} />
        </span>
      </div>
    </Link>
  );
}

export default function FreightAuditPage() {
  const panels = c.solutions.map((item) => (
    <div key={item.title} className={s.solutionCopy}>
      <p>{item.description}</p>
      <CheckList items={item.bullets} />
    </div>
  ));
  return (
    <div className={s.scope}>
      <BackToTop />
      <a href="#freight-audit-main" data-scroll-target="freight-audit-main" className={s.skipLink}>
        Skip to main content
      </a>
      <div className={s.headerScope}>
        <Header headerType={5} />
        <Header headerType={5} isStickyHeader />
      </div>
      <main
        id="freight-audit-main"
        tabIndex={-1}
        className={s.shell}
        data-cp-route
        data-freight-page
      >
        <JsonLd />
        <DocumentHero slug="freight-audit-services" id="freight-audit-title" crumbs={breadcrumbs} hero={c.hero}>
          {c.hero.actions.map((action, index) => (
            <CTA
              key={action.intent}
              intent={action.intent}
              secondary={index > 0}
            >
              {action.label}
            </CTA>
          ))}
        </DocumentHero>

        <Section id="overview">
          <DocumentOverview slug="freight-audit-services" paragraphs={c.overview.paragraphs} />
          <div className={s.challengeBlock}>
            <h3>{c.overview.challengeHeading}</h3>
            <div className={s.challengeGrid}>
              {c.overview.challenges.map((item, index) => (
                <article key={item.title}>
                  <Tile name={iconSets.challenge[index]} index={index} />
                  <h4>{item.title}</h4>
                  <Paragraphs items={item.paragraphs} />
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section id="solutions" light>
          <FreightSolutions items={solutionItems} panels={panels} />
          <aside className={`${s.ctaBand} ${s.solutionsCta}`}>
            <div>
              <h3>{c.solutionsSupport.title}</h3>
              <Paragraphs items={c.solutionsSupport.paragraphs} />
            </div>
            <CTA intent={c.solutionsSupport.ctas[0].intent}>
              {c.solutionsSupport.ctas[0].label}
            </CTA>
          </aside>
        </Section>

        <Section id="impact">
          <div className={s.impactGrid}>
            {c.benefitGroups.map((group, index) => (
              <article key={group.title} className={s.impactPanel}>
                <div className={s.impactHead}>
                  <Tile
                    name={["chart", "layers", "verify"][index]}
                    index={index}
                  />
                  <h3>{group.title}</h3>
                </div>
                <ul className={s.impactBenefits}>
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <Icon name="check" size={17} />
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="industries" light>
          <div className={s.industryGrid}>
            {c.industries.map((item, index) => {
              const content = (
                <>
                  <div className={s.cardTop}>
                    <Tile name={iconSets.industry[index]} index={index} />
                    {item.url && <Icon name="arrow" size={17} />}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </>
              );
              return item.url ? (
                <Link
                  href={item.url}
                  className={`${s.industryCard} ${s.linkCard}`}
                  key={item.title}
                >
                  {content}
                </Link>
              ) : (
                <article className={s.industryCard} key={item.title}>
                  {content}
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="deliverables">
          <div className={s.deliverableGrid}>
            {c.deliverables.records.map((item, index) => (
              <article
                key={item.title}
                className={`${s.deliverableCard} ${s[tones[index % tones.length]]}`}
              >
                <div className={s.recordHead}>
                  <Tile name={iconSets.deliverables[index]} index={index} />
                  <h3>{item.title}</h3>
                </div>
                <dl>
                  <div>
                    <dt>Typical inputs</dt>
                    <dd>{item.inputs}</dd>
                  </div>
                  <div>
                    <dt>Expected deliverables</dt>
                    <dd>{item.outputs}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className={s.deliveryNotes}>
            {c.deliverables.notes.map((note, index) => (
              <aside
                key={note.title}
                className={`${s.deliveryNote} ${index === 0 ? s.exampleNote : ""}`}
              >
                <div className={s.recordHead}>
                  <Tile
                    name={index === 0 ? "settings" : "code"}
                    index={index}
                  />
                  <h3>{note.title}</h3>
                </div>
                {index === 0 && (
                  <div className={s.varianceStrip} aria-hidden="true">
                    <span>
                      <small>Contract fuel</small>
                      <strong>£150</strong>
                    </span>
                    <Icon name="arrow" size={18} />
                    <span>
                      <small>Billed fuel</small>
                      <strong>£180</strong>
                    </span>
                    <span className={s.varianceFlag}>
                      <small>Review variance</small>
                      <strong>£30</strong>
                    </span>
                  </div>
                )}
                <>
                  {note.formats && (
                    <ul
                      className={s.formatChips}
                      aria-label="Compatible file and workflow formats"
                    >
                      {note.formats.map((format) => (
                        <li key={format}>{format}</li>
                      ))}
                    </ul>
                  )}
                  <p>{note.text}</p>
                </>
              </aside>
            ))}
          </div>
        </Section>

        <Section id="process" light>
          <ol className={s.processTrack}>
            {c.process.map((item, index) => (
              <li key={item.title}>
                <div className={s.processNode}>
                  <Tile name={iconSets.process[index]} index={index} />
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <Paragraphs items={item.paragraphs} />
              </li>
            ))}
          </ol>
          <aside className={`${s.ctaBand} ${s.solutionsCta}`}>
            <div>
              <h3>{c.processCta.title}</h3>
              <p>{c.processCta.text}</p>
            </div>
            <CTA intent="pilot">Start a Free Pilot</CTA>
          </aside>
        </Section>

        <Section id="quality">
          <Cards
            items={c.quality}
            group="quality"
            className={s.governanceGrid}
          />
        <QualityMeasures title={c.headings.measures.title} items={c.measures.map(item => [item.title, item.paragraphs.join(" ")])} />
        </Section>
        <Section id="security">
          <Cards
            items={c.security}
            group="security"
            className={s.securityGrid}
          />
        </Section>
        <Section id="why" light>
          <Cards items={c.why} group="why" numbered className={s.whyGrid} />
        </Section>

        <Section id="technology">
          <div className={s.technologyGrid}>
            {c.technology.map((item, index) => (
              <article key={item.title} className={s.technologyCard}>
                <div className={s.recordHead}>
                  <Tile name={iconSets.technology[index]} index={index} />
                  <h3>{item.title}</h3>
                </div>
                <dl>
                  <div>
                    <dt>Examples</dt>
                    <dd>{item.examples}</dd>
                  </div>
                  <div>
                    <dt>Implementation considerations</dt>
                    <dd>{item.considerations}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className={s.technologyNote}>{c.technologyNote}</p>
        </Section>

        <Section id="engagement" light>
          <div className={s.commercialGrid}>
            {c.engagement.map((item, index) => (
              <article
                key={item.title}
                className={`${s.commercialCard} ${index > 3 ? s.commercialGuidance : ""} ${index === 5 ? s.ctaBand : ""}`}
              >
                <div className={s.commercialHeader}>
                  <Tile name={iconSets.engagement[index]} index={index} />
                  <span className={s.smallLabel}>{item.kind}</span>
                </div>
                <h3>{item.title}</h3>
                <Paragraphs items={item.paragraphs} />
                {item.ctas?.map((action) => (
                  <div className={s.commercialAction} key={action.intent}>
                    <CTA intent={action.intent}>{action.label}</CTA>
                  </div>
                ))}
                {item.note && (
                  <span className={s.guidanceNote}>{item.note}</span>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="evidence">
          <div className={s.caseGrid}>
            {c.evidence.map((item, index) => (
              <CaseStudy key={item.href} item={item} index={index} />
            ))}
          </div>
        </Section>
        <Section id="related" light>
          <div className={s.relatedGrid}>
            {c.related.map((item, index) => (
              <Link key={item.href} href={item.href} className={s.relatedCard}>
                <FreightRelatedArt index={index} className={s.relatedArt} />
                <div className={s.relatedBody}>
                  <h3>{item.title}</h3>
                  <Paragraphs items={item.paragraphs} />
                  <span className={s.textLink}>
                    {item.linkLabel}
                    <Icon name="arrow" size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <section id="faq" aria-labelledby="faq-heading" className={s.section}>
          <div className={`${s.wrap} ${s.faqLayout}`}>
            <div className={s.faqLead}>
              <SectionHeading section="faq" />
              <div className={s.faqGraphic} aria-hidden="true">
                <div className={s.faqGraphicTop}>
                  <Icon name="truck" size={30} />
                  <span>Freight audit</span>
                  <Icon name="verify" size={24} />
                </div>
                <div>
                  <Icon name="invoice" size={19} />
                  <span>Carrier invoice</span>
                  <Icon name="check" size={17} />
                </div>
                <div>
                  <Icon name="settings" size={19} />
                  <span>Contract rates</span>
                  <Icon name="check" size={17} />
                </div>
                <div>
                  <Icon name="po" size={19} />
                  <span>Shipment evidence</span>
                  <Icon name="check" size={17} />
                </div>
              </div>
            </div>
            <FreightFaq items={faqs} />
          </div>
        </section>
        <div className={s.enquiryBackdrop}>
          <ServiceQuoteForm config={c.quoteConfig} />
        </div>
      </main>
      <Footer currentPath={route} />
    </div>
  );
}
