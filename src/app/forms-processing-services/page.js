import DocumentHero from '../_document-shared/DocumentHero';
import DocumentOverview from '../_document-shared/DocumentOverview';
import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import Icon from "./FormsIcon";
import EnquiryButton, { FormsQuote } from "./EnquiryButton";
import FormsFaq from "./FormsFaq";
import FormsSolutions from "./FormsSolutions";
import {
  CaseGraphic,
  RelatedGraphic,
  Tile,
} from "./FormsArtwork";
import c from "./content.json";
import {
  metadata as pageMetadata,
  structuredData,
  breadcrumbs,
  route,
} from "./seo";
import s from "./forms.module.css";

export const metadata = pageMetadata;
const quoteConfig = {
  service: "Forms Processing Services",
  sourcePage: "/forms-processing-services",
  eyebrow: "GET IN TOUCH",
  title: c.closing.title,
  intro: `${c.closing.text} ${c.contact.intro}`,
  intents: [
    {
      value: "quote",
      label: "Get a quote",
      description: "Pricing for your form processing requirements",
    },
    {
      value: "pilot",
      label: "Start a free pilot",
      description: "Evaluate a representative sample",
    },
    {
      value: "consult",
      label: "Discuss requirements",
      description: "Plan your form processing workflow",
    },
  ],
  defaultIntent: "quote",
  intentSubmitLabels: {
    quote: "Request my quote",
    pilot: "Request my free pilot",
    consult: "Request a consultation",
  },
  conversionEvents: {
    quote: "forms_processing_quote_request",
    pilot: "forms_processing_pilot_request",
    consult: "forms_processing_consultation_request",
  },
  nextSteps: [
    {
      title: "Share your requirements",
      description: "Form types, batch volumes and required fields.",
    },
    {
      title: "Agree field and validation rules",
      description: "Form versions, field mappings and acceptance criteria.",
    },
    {
      title: "Evaluate the next step",
      description: "A tailored quote, consultation or representative pilot.",
    },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  messagePlaceholder:
    "Describe your form types, volumes, required fields and delivery format. Do not include sensitive information.",
  privacy: c.contact.privacy,
};

function JsonLd() {
  return (
    <script
      id="forms-schema"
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
function Heading({ id, label, title, intro }) {
  return (
    <div
      data-cp-heading
      className={`${s.sectionHeading} ${intro ? s.sectionHeadingSplit : ""}`}
    >
      <div className={s.sectionHeadingCopy}>
        <span data-cp-label className={s.eyebrow}>
          {label}
        </span>
        <h2 id={id}>{title}</h2>
      </div>
      {intro && (
        <div className={s.sectionHeadingDescription}>
          <p>{intro}</p>
        </div>
      )}
    </div>
  );
}
function Section({
  id,
  label,
  title,
  intro,
  light = false,
  className = "",
  children,
}) {
  return (
    <section
      data-cp-section
      data-cp-commercial={id === "pricing" || undefined}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${s.section} ${light ? s.light : ""} ${className}`}
    >
      <div data-cp-wrap className={s.wrap}>
        <Heading
          id={`${id}-heading`}
          label={label}
          title={title}
          intro={intro}
        />
        {children}
      </div>
    </section>
  );
}
function CheckList({ items, className = "" }) {
  return (
    <ul className={`${s.checkList} ${className}`}>
      {items.map((text) => (
        <li key={text}>
          <Icon name="check" size={17} />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
function Banner({
  label,
  title,
  text,
  action = "Discuss Your Requirements",
  intent = "consult",
}) {
  return (
    <aside data-cp-cta className={`${s.ctaBand} ${s.formsBanner}`}>
      <div>
        <span className={s.smallLabel}>{label}</span>
        <h3>{title}</h3>
        {text && <p>{text}</p>}
      </div>
      <EnquiryButton intent={intent}>{action}</EnquiryButton>
    </aside>
  );
}
function Hero() {
  return (
    <DocumentHero slug="forms-processing-services" id="forms-title" crumbs={breadcrumbs} hero={c.hero}>
      <EnquiryButton>Request a Quote</EnquiryButton>
      <EnquiryButton intent="pilot" secondary>Start a Free Pilot</EnquiryButton>
    </DocumentHero>
  );
}
function Overview() {
  return (
    <Section id="overview" label="OVERVIEW" title={c.overview.title}>
      <DocumentOverview slug="forms-processing-services" paragraphs={c.overview.paragraphs} />
      <div data-cp-subblock className={s.definitionBlock}>
        <h3>{c.overview.definitionTitle}</h3>
        <div data-cp-grid className={s.definitionGrid}>
          {c.overview.definitions.map(([title, text], index) => (
            <article key={title} className={s.card}>
              <Tile
                name={["image", "ai", "entry", "user"][index]}
                index={index}
              />
              <h4>{title}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
      <p className={s.scopeNote}>
        <Icon name="verify" size={19} />
        <span>{c.overview.note}</span>
      </p>
    </Section>
  );
}
function Services() {
  return (
    <Section
      id="services"
      label="OUR SOLUTIONS"
      title={c.services.title}
      intro={c.services.intro}
      light
    >
      <FormsSolutions items={c.services.items} />
      <Banner
        label="CONNECTED FORM WORKFLOWS"
        title="Build the right forms processing workflow."
      />
    </Section>
  );
}
function Benefits() {
  return (
    <Section id="benefits" label="THE IMPACT" title={c.benefits.title} intro={c.benefits.intro}>
      <div id="why" data-cp-grid className={s.formsBenefitGrid}>
        {c.benefits.items.map((item, index) => (
          <article data-cp-card className={s.card} key={item.title}>
            <Tile
              name={
                [
                  "card",
                  "clock",
                  "verify",
                  "lock",
                  "layers",
                  "database",
                  "link",
                  "user",
                ][index]
              }
              index={index}
            />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
function Workflow() {
  return (
    <Section id="workflow" label="OUR PROCESS" title={c.workflow.title} light>
      <ol data-cp-grid className={s.processTrack}>
        {c.workflow.steps.map((item, index) => (
          <li key={item.title}>
            <div className={s.processNode}>
              <Tile
                name={["search", "po", "entry", "verify", "download"][index]}
                index={index}
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
function Quality() {
  return (
    <Section
      id="quality"
      label="QUALITY & INFORMATION SECURITY"
      title={c.security.title}
    >
      <div className={s.formsQualityGrid}>
        <div className={s.formsQualityChecks}>
          <div className={s.formsPanelHeading}>
            <Tile name="verify" size={25} />
            <div>
              <span className={s.smallLabel}>FORM DATA ACCEPTANCE</span>
              <h3>{c.security.qualityTitle}</h3>
            </div>
          </div>
          <div className={s.formsCheckRows}>
            {c.security.checks.map((item, index) => (
              <article key={item.title}>
                <Tile
                  name={["image", "layers", "ai", "download"][index]}
                  index={index}
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className={s.formsSecurityPanel}>
          <div className={s.formsHandling}>
            <span className={s.smallLabel}>INFORMATION HANDLING</span>
            <h3>From controlled intake to accepted form data</h3>
            <ol
              className={s.formsHandlingSteps}
              aria-label="Form data handling workflow"
            >
              {[
                ["lock", "Authorised intake", "Agreed access"],
                ["verify", "Review fields", "Record exceptions"],
                ["database", "Accepted output", "Agreed recipients"],
              ].map(([icon, title, detail], index) => (
                <li key={title}>
                  <Tile name={icon} index={index} />
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={s.formsSecurityCopy}>
            <h3>{c.security.subtitle}</h3>
            <Copy items={c.security.paragraphs} />
          </div>
        </div>
      </div>
    </Section>
  );
}
function Delivery() {
  const icons = [
    "invoice",
    "tag",
    "entry",
    "database",
    "image",
    "alert",
    "chart",
  ];
  return (
    <Section
      id="delivery"
      label="SYSTEMS AND DATA DELIVERY"
      title={c.delivery.title}
      intro={c.delivery.intro}
      light
    >
      <div className={s.formsDelivery}>
        <div className={s.formsDeliveryHeading}>
          <div>
            <span className={s.smallLabel}>FORM DATA HANDOFF</span>
            <h3>From submissions to accepted records</h3>
          </div>
          <div className={s.formsHandoffFlow} aria-hidden="true">
            {[
              ["invoice", "Source forms"],
              ["verify", "Capture & check"],
              ["database", "Structured records"],
            ].map(([icon, text], index) => (
              <div key={text}>
                <Tile name={icon} index={index} />
                <span>{text}</span>
                {index < 2 && <Icon name="arrow" size={16} />}
              </div>
            ))}
          </div>
        </div>
        <div className={s.formsDeliveryColumns}>
          {[
            [0, 3, "What you provide", "SOURCE SUBMISSIONS"],
            [3, 7, "What you receive", "ACCEPTED OUTPUT"],
          ].map(([start, end, title, label]) => (
            <div className={s.formsDeliveryColumn} key={title}>
              <span className={s.smallLabel}>{label}</span>
              <h3>{title}</h3>
              {c.delivery.fields
                .slice(start, end)
                .map(([name, text], index) => (
                  <article key={name}>
                    <Tile name={icons[start + index]} index={start + index} />
                    <div>
                      <h4>{name}</h4>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
            </div>
          ))}
        </div>
      </div>
      <aside className={s.formsAcceptance}>
        <div>
          <span className={s.eyebrow}>QUALITY AT HANDOVER</span>
          <h3>{c.delivery.acceptTitle}</h3>
        </div>
        <CheckList items={c.delivery.acceptance} />
      </aside>
    </Section>
  );
}
function Industries() {
  return (
    <Section
      id="industries"
      label="INDUSTRIES WE SUPPORT"
      title={c.industries.title}
      intro={c.industries.intro}
    >
      <div data-cp-grid className={s.industryGrid}>
        {c.industries.items.map((item, index) => (
          <Link
            data-cp-card
            prefetch={false}
            className={s.industryCard}
            href={item.href}
            key={item.href}
          >
            <div className={s.industryTop}>
              <Tile name={item.icon} index={index} />
              <Icon name="arrow" size={17} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Link>
        ))}
      </div>
      <details className={s.additionalIndustryCases}>
        <summary>
          Additional forms processing use cases <Icon name="arrow" size={16} />
        </summary>
        <div data-cp-grid className={s.additionalIndustryGrid}>
          {c.industries.additionalUseCases.map((item) => (
            <article className={s.card} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </details>
    </Section>
  );
}
function Cases() {
  return (
    <Section
      id="cases"
      label="PROJECT EVIDENCE"
      title={c.cases.title}
      intro={c.cases.intro}
      light
    >
      <div data-cp-grid data-cp-case-grid className={s.caseGrid}>
        {c.cases.items.slice(0, 2).map((item, index) => (
          <Link
            data-cp-card
            data-cp-case-card
            data-cp-case-link
            prefetch={false}
            href={item.href}
            className={s.caseCard}
            key={item.title}
          >
            <CaseGraphic index={index} />
            <div className={s.caseBody}>
              <div className={s.caseCategory}>
                <span>
                  {index === 0
                    ? "RELATED INVOICE PROCESSING PROJECT"
                    : "RELATED RECRUITMENT PROJECT"}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className={s.caseResults}>
                <span className={s.smallLabel}>REPORTED PROJECT OUTCOMES</span>
                <dl>
                  {item.metrics.map(([value, label]) => (
                    <div key={label}>
                      <dt>
                        {value.startsWith("60%") || value.startsWith("95%") ? (
                          <>
                            {value.slice(0, 3)}{" "}
                            <span className={s.metricSuffix}>
                              {value.slice(4)}
                            </span>
                          </>
                        ) : (
                          value
                        )}
                      </dt>
                      <dd>{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <span className={s.textLink}>
                {item.link}
                <Icon name="arrow" size={17} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
const pricingModels = [
  [
    "SCOPED PROJECT",
    "One-off or backlog processing",
    "Define form volumes, field requirements and review effort for a scoped project.",
    ["Assess sample", "Capture fields", "Deliver data"],
    ["search", "entry", "download"],
  ],
  [
    "RECURRING PROCESSING",
    "Regular form batches",
    "Discuss per-form or batch pricing, accepted formats and recurring schedules.",
    ["Receive forms", "Validate records", "Deliver batches"],
    ["invoice", "verify", "clock"],
  ],
  [
    "DEDICATED SUPPORT",
    "Ongoing operational support",
    "Discuss time-based or dedicated-support arrangements where available.",
    ["Agree scope", "Set priorities", "Review delivery"],
    ["user", "settings", "chart"],
  ],
];
function Pricing() {
  return (
    <Section
      id="pricing"
      label="COMMERCIAL & ONBOARDING"
      title={c.pricing.title}
      intro={c.pricing.intro}
      light
    >
      <div data-cp-grid className={s.formsPricingGrid}>
        {pricingModels.map(([label, title, text, steps, icons], index) => (
          <article className={s.formsPricingCard} key={title}>
            <div className={s.formsPricingHeader}>
              <Tile name={["layers", "clock", "user"][index]} index={index} />
              <span className={s.smallLabel}>{label}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <ol className={s.formsPricingSteps}>
              {steps.map((step, stepIndex) => (
                <li key={step}>
                  <Icon name={icons[stepIndex]} size={17} />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className={s.formsPricingAction}>
              <EnquiryButton>Request a Quote</EnquiryButton>
            </div>
          </article>
        ))}
      </div>
      <Banner
        label="FREE PILOT"
        title={c.pricing.acceptTitle}
        text={c.pricing.acceptance}
        action="Start a Free Pilot"
        intent="pilot"
      />
    </Section>
  );
}
function Related() {
  return (
    <Section
      id="related"
      label="RELATED SERVICES"
      title="Support your connected document and data workflow"
    >
      <div data-cp-grid className={s.relatedGrid}>
        {c.related.map((item, index) => (
          <Link
            data-cp-card
            prefetch={false}
            href={item.href}
            className={s.relatedCard}
            key={item.href}
          >
            <RelatedGraphic index={index} />
            <div className={s.relatedBody}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className={s.textLink}>
                Explore service <Icon name="arrow" size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
function Faq() {
  return (
    <section
      data-cp-section
      id="faq"
      className={`${s.section} ${s.light}`}
      aria-labelledby="faq-heading"
    >
      <div data-cp-wrap className={`${s.wrap} ${s.faqLayout}`}>
        <div className={s.faqLead}>
          <Heading
            id="faq-heading"
            label="FREQUENTLY ASKED QUESTIONS"
            title="Forms Processing Services FAQs"
          />
        </div>
        <FormsFaq items={c.faq} />
      </div>
    </section>
  );
}
export default function FormsProcessing() {
  return (
    <>
      <div className={s.scope}>
        <BackToTop />
        <a className={s.skipLink} href="#forms-main" data-scroll-target="forms-main">
          Skip to main content
        </a>
        <div className={s.headerScope}>
          <Header headerType={5} />
          <Header headerType={5} isStickyHeader />
        </div>
        <main className={s.shell} data-cp-route id="forms-main" tabIndex={-1}>
          <JsonLd />
          <Hero />
          <Overview />
          <Services />
          <Benefits />
          <Workflow />
          <Quality />
          <Delivery />
          <Industries />
          <Cases />
          <Pricing />
          <Related />
          <Faq />
          <div className={s.quoteScope}>
            <FormsQuote config={quoteConfig} />
          </div>
        </main>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>[data-forms-enquiry]{display:none!important}</style>",
          }}
        />
      </div>
      <Footer currentPath="/forms-processing-services" />
    </>
  );
}
