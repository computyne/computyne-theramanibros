import QualityMeasures from '../_document-shared/QualityMeasures';
import DocumentHero from '../_document-shared/DocumentHero';
import DocumentOverview from '../_document-shared/DocumentOverview';
import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./ResumeIcon";
import ResumeSolutions from "./ResumeSolutions";
import ResumeFaq from "./ResumeFaq";
import {
  CaseGraphic,
  RelatedGraphic,
} from "./ResumeArtwork";
import {
  metadata as pageMetadata,
  structuredData,
  breadcrumbs,
  route,
} from "./seo";
import solutionItems from "./solutions.json";
import faqs from "./faq.json";
import c from "./pageContent.json";
import s from "./design.module.css";

export const metadata = pageMetadata;

const quoteConfig = {
  service: "Resume Formatting Services",
  sourcePage: "/resume-formatting-services",
  eyebrow: "GET A QUOTE",
  title: "Make every candidate submission count",
  intro:
    "Share your current CV templates, expected document volumes and submission deadlines. We can help define a formatting workflow that supports your recruitment desks, client requirements and quality standards.",
  intents: [
    {
      value: "quote",
      label: "Get a quote",
      description: "Scoped CV formatting pricing",
    },
    {
      value: "pilot",
      label: "Start a free pilot",
      description: "Evaluate sample documents",
    },
    {
      value: "consult",
      label: "Discuss requirements",
      description: "Plan your formatting workflow",
    },
  ],
  defaultIntent: "quote",
  intentSubmitLabels: {
    quote: "Request my quote",
    pilot: "Request my free pilot",
    consult: "Request a consultation",
  },
  conversionEvents: {
    quote: "resume_formatting_quote_request",
    pilot: "resume_formatting_pilot_request",
    consult: "resume_formatting_consultation_request",
  },
  nextSteps: [
    {
      title: "Share your requirements",
      description: "Templates, document volumes and deadlines.",
    },
    {
      title: "Align on delivery",
      description: "Approved fields, formatting rules and quality checks.",
    },
    {
      title: "Agree the next step",
      description: "Scoped quote or eligible sample pilot.",
    },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  messagePlaceholder:
    "Tell us about your templates, expected volumes and submission deadlines.",
  privacy:
    "Please do not upload live candidate records or confidential CVs through this public enquiry form. Arrange an approved transfer channel first.",
};

const tones = ["teal", "blue", "violet", "green", "orange", "gold"];
function Tile({ name = "invoice", index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
function JsonLd() {
  return (
    <script
      id="resume-formatting-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
function Copy({ items }) {
  return (
    <div data-cp-copy className={s.copy}>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
function Heading({ id }) {
  const { label, title, intro } = c.headings[id];
  return (
    <div
      data-cp-heading
      className={`${s.sectionHeading} ${intro.length ? s.sectionHeadingSplit : ""}`}
    >
      <div className={s.sectionHeadingCopy}>
        <span data-cp-label className={s.eyebrow}>
          {label}
        </span>
        <h2 id={`${id}-heading`}>{title}</h2>
      </div>
      {intro.length > 0 && (
        <div className={s.sectionHeadingDescription}>
          {intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      )}
    </div>
  );
}
function Section({ id, light = false, children }) {
  return (
    <section
      id={id}
      data-cp-section
      data-cp-commercial={id === "engagement" || undefined}
      aria-labelledby={`${id}-heading`}
      className={`${s.section} ${light ? s.light : ""}`}
    >
      <div data-cp-wrap className={s.wrap}>
        <Heading id={id} />
        {children}
      </div>
    </section>
  );
}
function Action({ action, secondary = false }) {
  return (
    <QuoteButton
      intent={action.intent}
      className={`${s.cta} ${secondary ? s.secondary : s.primary}`}
    >
      <span>{action.label}</span>
      <Icon name="arrow" size={18} />
    </QuoteButton>
  );
}
function Banner({ content }) {
  return (
    <aside data-cp-cta className={`${s.ctaBand} ${s.solutionsCta}`}>
      <div>
        <h3>{content.title}</h3>
        <p>{content.text}</p>
      </div>
      <Action action={content.action} />
    </aside>
  );
}
function CheckList({ items }) {
  return (
    <ul className={s.checkList}>
      {items.map((text) => (
        <li key={text}>
          <Icon name="check" size={17} />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
function Hero() {
  return (
    <DocumentHero slug="resume-formatting-services" id="resume-title" crumbs={breadcrumbs} hero={c.hero}>
      {c.hero.actions.map((action, index) => (
        <Action
          key={action.intent}
          action={action}
          secondary={index === 1}
        />
      ))}
    </DocumentHero>
  );
}
function Overview() {
  return (
    <Section id="overview">
      <DocumentOverview slug="resume-formatting-services" paragraphs={c.overview.paragraphs} />
      <div data-cp-challenge data-cp-subblock className={s.challengeBlock}>
        <h3>{c.overview.challengeHeading}</h3>
        <div data-cp-grid className={s.resumeChallengeGrid}>
          {c.overview.challenges.map((item, index) => (
            <article key={item.title} className={s.card}>
              <Tile
                name={["invoice", "settings", "clock", "entry"][index]}
                index={index}
              />
              <h3>{item.title}</h3>
              <Copy items={item.paragraphs} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
function Solutions() {
  return (
    <Section id="solutions" light>
      <ResumeSolutions
        items={solutionItems}
        panels={c.solutions.map((item, index) => (
          <div key={solutionItems[index].slug} className={s.solutionScope}>
            <p className={s.solutionDescription}>{item.description}</p>
            <CheckList items={item.bullets} />
          </div>
        ))}
      />
      <Banner content={c.solutionsCta} />
    </Section>
  );
}
function Impact() {
  return (
    <Section id="impact">
      <div data-cp-grid className={s.resumeBenefitGrid}>
        {c.benefitGroups.map((group, index) => (
          <article
            data-cp-card
            className={s.resumeBenefitPanel}
            key={group.title}
          >
            <div className={s.benefitGroupHead}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
            </div>
            <ul className={s.benefitList}>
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
  );
}
function Industries() {
  const icons = [
    "user",
    "verify",
    "factory",
    "bank",
    "code",
    "layers",
    "entry",
    "globe",
  ];
  return (
    <Section id="industries" light>
      <div data-cp-grid className={s.industryGrid}>
        {c.industries.map((item, index) => {
          const Tag = item.url ? Link : "article";
          const props = item.url ? { href: item.url, prefetch: false } : {};
          return (
            <Tag
              key={item.title}
              {...props}
              data-cp-card
              className={`${s.industryCard} ${item.url ? s.linkCard : ""}`}
            >
              <div className={s.cardTop}>
                <Tile name={icons[index]} index={index} />
                {item.url && <Icon name="arrow" size={16} />}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Tag>
          );
        })}
      </div>
    </Section>
  );
}
function RecordCard({ item, index, icon }) {
  return (
    <article className={s.resumeRecordCard}>
      <div className={s.recordHead}>
        <Tile name={icon} index={index} />
        <h3>{item.title}</h3>
      </div>
      <dl className={s.recordFields}>
        {item.terms.map((term) => (
          <div key={term.label}>
            <dt>{term.label}</dt>
            <dd>{term.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
function Deliverables() {
  return (
    <Section id="deliverables">
      <div data-cp-grid className={s.resumeRecordGrid}>
        {c.deliverables.records.map((item, index) => (
          <RecordCard
            key={item.title}
            item={item}
            index={index}
            icon={["invoice", "verify", "entry", "ai", "layers", "user"][index]}
          />
        ))}
      </div>
      <div data-cp-deliverables-foot className={s.resumeDeliveryFoot}>
        <aside className={s.deliveryExample}>
          <div className={s.recordHead}>
            <Tile name="invoice" />
            <h3>{c.deliverables.example.title}</h3>
          </div>
          <p>{c.deliverables.example.text}</p>
        </aside>
        <aside className={s.deliveryFormats}>
          <div className={s.recordHead}>
            <Tile name="download" index={1} />
            <h3>{c.deliverables.formats.title}</h3>
          </div>
          <ul className={s.formatChips}>
            {c.deliverables.formats.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <p>{c.deliverables.formats.text}</p>
        </aside>
      </div>
    </Section>
  );
}
function Process() {
  return (
    <Section id="process" light>
      <ol data-cp-grid className={s.processTrack}>
        {c.process.map((item, index) => (
          <li key={item.title}>
            <div className={s.processNode}>
              <Tile
                name={
                  ["settings", "invoice", "entry", "verify", "download"][index]
                }
                index={index}
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <Copy items={item.paragraphs} />
          </li>
        ))}
      </ol>
      <Banner content={c.processCta} />
    </Section>
  );
}
function CardSection({ id, items, icons, numbered = false, light = false, children }) {
  return (
    <Section id={id} light={light}>
      <div data-cp-grid className={s.resumeCardGrid}>
        {items.map((item, index) => (
          <article data-cp-card className={s.card} key={item.title}>
            <div className={s.cardTop}>
              <Tile name={icons[index % icons.length]} index={index} />
              {numbered && (
                <span className={s.recordNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
            </div>
            <h3>{item.title}</h3>
            <Copy items={item.paragraphs} />
          </article>
        ))}
      </div>
      {children}
    </Section>
  );
}
function Technology() {
  return (
    <Section id="technology">
      <div data-cp-grid className={s.resumeTechnologyGrid}>
        {c.technology.map((item, index) => (
          <RecordCard
            key={item.title}
            item={item}
            index={index}
            icon={["invoice", "chart", "entry", "ai", "lock"][index]}
          />
        ))}
      </div>
    </Section>
  );
}
function Engagement() {
  return (
    <Section id="engagement" light>
      <div data-cp-grid data-cp-plan-grid className={s.commercialGrid}>
        {c.engagement.map((item, index) => (
          <article
            data-cp-card
            className={`${s.commercialCard} ${index >= 4 ? s.commercialGuidance : ""}`}
            key={item.title}
          >
            <div className={s.commercialHeader}>
              <Tile
                name={
                  ["layers", "clock", "user", "verify", "card", "invoice"][
                    index
                  ]
                }
                index={index}
              />
              <span className={s.smallLabel}>{item.kind}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.action && (
              <div className={s.commercialAction}>
                <Action action={item.action} />
              </div>
            )}
            {item.note && <span className={s.guidanceNote}>{item.note}</span>}
          </article>
        ))}
      </div>
    </Section>
  );
}
function Evidence() {
  return (
    <Section id="evidence">
      <div data-cp-grid data-cp-case-grid className={s.caseGrid}>
        {c.cases.map((item, index) => (
          <Link
            data-cp-card
            data-cp-case-card
            prefetch={false}
            key={item.href}
            href={item.href}
            className={s.caseCard}
          >
            <div className={s.caseArt}>
              <CaseGraphic index={index} />
            </div>
            <div className={s.caseBody}>
              <div className={s.caseCategory}>
                <span>{item.category}</span>
                <span>
                  {item.categoryLabel} <Icon name="arrow" size={15} />
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className={s.caseResults}>
                <span className={s.smallLabel}>{item.resultsLabel}</span>
                <dl>
                  {item.metrics.map((metric) => (
                    <div key={metric.value}>
                      <dt
                        className={
                          /^[A-Za-z]/.test(metric.value)
                            ? s.textMetric
                            : undefined
                        }
                      >
                        {metric.value}
                      </dt>
                      <dd>{metric.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <span data-cp-case-link className={s.textLink}>
                {item.linkLabel}
                <Icon name="arrow" size={18} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
function Related() {
  return (
    <Section id="related" light>
      <div data-cp-grid className={s.relatedGrid}>
        {c.related.map((item, index) => (
          <Link
            data-cp-card
            key={item.href}
            href={item.href}
            prefetch={false}
            className={s.relatedCard}
          >
            <div className={s.relatedArt}>
              <RelatedGraphic index={index} />
            </div>
            <div className={s.relatedBody}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className={s.textLink}>
                {item.linkLabel}
                <Icon name="arrow" size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
function Faq() {
  const heading = c.headings.faq;
  return (
    <section
      id="faq"
      data-cp-section
      aria-labelledby="faq-heading"
      className={s.section}
    >
      <div data-cp-wrap className={`${s.wrap} ${s.faqLayout}`}>
        <div data-cp-heading className={s.faqLead}>
          <span data-cp-label className={s.eyebrow}>
            {heading.label}
          </span>
          <h2 id="faq-heading">{heading.title}</h2>
        </div>
        <ResumeFaq items={faqs} />
      </div>
    </section>
  );
}
export default function ResumeFormattingPage() {
  return (
    <>
      <BackToTop />
      <a className={s.skipLink} href="#resume-formatting-main" data-scroll-target="resume-formatting-main">
        Skip to main content
      </a>
      <div className={s.headerScope}>
        <Header headerType={5} />
        <Header headerType={5} isStickyHeader />
      </div>
      <main
        className={`${s.scope} ${s.shell}`}
        data-cp-route
        id="resume-formatting-main"
        tabIndex={-1}
      >
        <JsonLd />
        <Hero />
        <Overview />
        <Solutions />
        <Impact />
        <Industries />
        <Deliverables />
        <Process />
        <CardSection
          id="quality"
          items={c.quality}
          icons={["verify", "invoice", "entry", "ai", "user", "layers"]}
        >
          <QualityMeasures title={c.headings.measures.title} items={c.measures.map(item => [item.title, item.paragraphs.join(" ")])} />
        </CardSection>
        <CardSection
          id="security"
          items={c.security}
          icons={["lock", "verify", "layers", "globe", "user", "help"]}
        />
        <CardSection
          id="why"
          items={c.why}
          icons={["user", "layers", "settings", "invoice", "clock", "verify"]}
          numbered
          light
        />
        <Technology />
        <Engagement />
        <Evidence />
        <Related />
        <Faq />
        <div className={s.quoteScope}>
          <ServiceQuoteForm config={quoteConfig} />
        </div>
      </main>
      <Footer currentPath="/resume-formatting-services" />
    </>
  );
}
