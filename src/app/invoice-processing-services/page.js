import { ServiceDetails, Benefits, Controls } from "./InvoiceSections";
import { InvoiceHero, MatchingStory, OverviewBody, Performance } from "./InvoiceIntro";

import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./InvoiceIcon";
import InvoiceSolutions from "./InvoiceSolutions";

import { CaseArt, RelatedArt, ReviewArt } from "./DesignArt";
import WorkflowArt from "./WorkflowArt";
import w from "./workflows.module.css";
import InvoiceFaq from "./InvoiceFaq";

import c from "./flagshipContent.json";
import s from "./invoice.module.css";
import {
  metadata as pageMetadata,
  structuredData,
  breadcrumbs,
  route,
  siteUrl as base,
} from "./seo";
export const metadata = pageMetadata;

function JsonLd({ id, schema }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
const quoteConfig = {
  service: "Invoice Processing Services",
  sourcePage: route,
  eyebrow: "INVOICE VERIFICATION AND PROCESSING",
  title: "What would you like us to check?",
  intro:
    "For a sample check, paste one redacted invoice line and the value your software read. For pricing, share your monthly volume, checks and deadline.",
  intents: [
    {
      value: "sample",
      label: "Send a sample invoice exception",
      description: "One redacted example",
      messageLabel: "Source line and AI or OCR reading",
      messageHint: "Remove names, bank details and confidential references before pasting your example.",
      messagePlaceholder: "For example, the invoice shows 12 cases at £24.00 each. OCR returned £2,880.00. Can you verify the line total? Remove names, bank details and confidential references.",
    },
    {
      value: "quote",
      label: "Request a quote",
      description: "Human review or full processing",
      messageLabel: "Volume and checks required",
      messagePlaceholder: "How many invoices do you receive each month? Include typical line count, matching rules, output format and deadline. For review only, add the percentage flagged and fields per invoice.",
    },
    {
      value: "pilot",
      label: "Start a free pilot",
      description: "Evaluate sample documents",
      messageLabel: "What would you like to test?",
      messagePlaceholder: "Tell us which document types, extraction errors or matching rules you would like to test.",
    },
    {
      value: "consult",
      label: "Discuss human review",
      description: "Your AI or OCR workflow",
      messageLabel: "What would you like to discuss?",
      messagePlaceholder: "Describe the documents, checks or exceptions you want us to review.",
    },
  ],
  defaultIntent: "sample",
  intentHeadings: {
    sample: "Send a sample invoice exception",
    quote: "Request a quote",
    pilot: "Start a free pilot",
    consult: "Discuss your invoice workflow",
  },
  intentSubmitLabels: {
    sample: "Send my sample exception",
    quote: "Request my quote",
    pilot: "Request my free pilot",
    consult: "Request a consultation",
  },
  trackLead: true,
  focusFormPanel: true,
  nextSteps: [
    {
      title: "We review your requirements",
      description: "We identify the fields to verify and any missing evidence.",
    },
    {
      title: "See how we’d handle it",
      description: "We explain what we’d confirm, correct or send back to you.",
    },
    {
      title: "Choose the next step",
      description: "Discuss your workflow, request pricing or scope an eligible pilot.",
    },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  messagePlaceholder:
    "Which system do you use? What needs checking, how often and by when?",
  privacy:
    "Remove personal, bank and confidential details before submitting. We’ll agree a secure way to share original documents if needed.",
};
const colors = [
  "#1677b8",
  "#7162a7",
  "#007b80",
  "#357b69",
  "#4264a9",
  "#536d91",
];
const icons = [
  "invoice",
  "entry",
  "verify",
  "po",
  "receipt",
  "food",
  "box",
  "ai",
  "card",
  "clock",
  "chart",
];
const normalize = (p) =>
  p
    ? String(p)
        .replace(/^https?:\/\/(www\.)?computyne\.com/i, "")
        .split(/[?#]/)[0]
        .replace(/\/+$/, "")
        .toLowerCase()
    : "";
function CTA({ children, intent = "quote", selection, secondary = false }) {
  return (
    <QuoteButton
      intent={intent}
      selection={selection}
      targetId="service-enquiry"
      className={`${s.cta} ${secondary ? `${s.secondary}` : `${s.primary}`}`}
    >
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </QuoteButton>
  );
}
// All page CTAs use the same visual system and preserve their shared enquiry intent.
function CommercialCTA({ children, intent = "quote" }) {
  return <CTA intent={intent}>{children}</CTA>;
}
function Tile({ name, index = 0 }) {
  return (
    <span
      className={s.tile}
      style={{ "--tone": colors[index % colors.length] }}
    >
      <Icon name={name} />
    </span>
  );
}
function SectionHeading({ id, label, title, intro }) {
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
      {intro && <p className={s.sectionHeadingDescription}>{intro}</p>}
    </div>
  );
}
function Section({ id, label, title, intro, light = false, className = "", children }) {
  return (
    <section
      data-cp-commercial={
        /FLEXIBLE ENGAGEMENT|COMMERCIAL & ONBOARDING/.test(label || "")
          ? true
          : undefined
      }
      data-cp-section
      id={id}
      className={`${s.section} ${light ? s.light : ""}${className ? ` ${className}` : ""}`}
      aria-labelledby={`${id}-heading`}
    >
      <div data-cp-wrap className={`${s.wrap}`}>
        <SectionHeading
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
function IndustryCard({ item, index }) {
  const body = (
    <>
      <Tile
        name={
          [
            "food",
            "layers",
            "card",
            "verify",
            "truck",
            "box",
            "settings",
            "box",
            "card",
            "verify",
            "chart",
            "ai",
          ][index]
        }
        index={index}
      />
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      {item.url && (
        <span className={s.cardLink}>
          Explore industry services <Icon name="arrow" size={16} />
        </span>
      )}
    </>
  );
  return item.url ? (
    <Link
      data-cp-card
      prefetch={false}
      className={`${s.card} ${s.industryCard} ${s.linkCard}`}
      href={item.url}
    >
      {body}
    </Link>
  ) : (
    <article data-cp-card className={`${s.card} ${s.industryCard}`}>
      {body}
    </article>
  );
}
function Solutions() {
  return (
    <Section id="solutions" label="OUR SOLUTIONS" title={c.solutionsTitle} light>
      <InvoiceSolutions
        items={c.solutions}
        panels={c.solutions.map((item) => (
          <div key={item.title} className={s.solutionContent}>
            <p>{item.description}</p>
            <ul className={s.checkList}>
              {item.bullets.map((text) => (
                <li key={text}>
                  <Icon name="check" size={16} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <ServiceDetails item={item}>
              <CTA intent={item.intent} selection={item.title}>{item.cta}</CTA>
            </ServiceDetails>
          </div>
        ))}
      />
    </Section>
  );
}

function Industry() {
  return (
    <div id="industries" className={s.extraIndustries}>
      <h3>Additional industries we support</h3>
      <div data-cp-grid className={s.industryGrid}>
        {c.industries.map((item, i) => (
          <IndustryCard key={item.title} item={item} index={i + 6} />
        ))}
      </div>
    </div>
  );
}

function HumanReview() {
  const review = c.review;
  return (
    <Section id="human-review" label="HUMAN VERIFICATION" title={review.title} intro={review.intro} light>
      <div className={s.splitDesk}>
        <ReviewArt />
        <div className={s.reviewCopy}>
          <ol className={s.reviewSteps}>
            {review.steps.map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <CTA intent="consult">Discuss human review</CTA>
          <Link className={s.reviewCase} href={c.sections.evidence.cases[1].href.replace(base, "")}>
            See how we verified 10,000+ invoices a month for a food-cost platform
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </Section>
  );
}

function Related() {
  const excluded = new Set(
    c.solutions.map((x) => normalize(x.url)).filter(Boolean),
  );
  const solutionNames = new Set(c.solutions.map((x) => x.title.toLowerCase()));
  const seen = new Set();
  return (
    <Section
      id="related"
      label="RELATED SERVICES"
      title="Related document and automation services"
      light
    >
      <div className={`${s.cards} ${s.five}`}>
        {c.related
          .filter((x) => {
            const path = normalize(x.url);
            if (
              !path ||
              path === route ||
              excluded.has(path) ||
              seen.has(path) ||
              solutionNames.has(x.title.toLowerCase())
            )
              return false;
            seen.add(path);
            return true;
          })
          .map((item, i) => (
            <Link
              data-cp-card
              prefetch={false}
              href={item.url}
              key={item.url}
              className={`${s.card} ${s.linkCard} ${s.relatedCard}`}
            >
              <RelatedArt index={i} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className={s.cardLink}>
                {item.label}
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
      </div>
    </Section>
  );
}
function BlockCards({ rows, icons: items = [], variant = "" }) {
  return (
    <div
      data-cp-grid
      className={`${s.recordGrid} ${variant ? s[variant] : ""}`}
    >
      {rows.slice(1).map((row, i) => (
        <article
          key={row[0]}
          className={s.recordCard}
          style={{ "--accent": colors[i % colors.length] }}
        >
          <div className={s.recordHead}>
            <Tile name={items[i] || icons[i % icons.length]} index={i} />
            <h3>{row[0]}</h3>
          </div>
          <dl>
            {row.slice(1).map((text, j) => (
              <div key={j}>
                <dt>{rows[0][j + 1]}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
function pairs(blocks) {
  const items = [];
  for (let i = 0; i < blocks.length; i++)
    if (
      blocks[i].type.startsWith("Heading") &&
      blocks[i + 1]?.type === "Normal"
    )
      items.push({ title: blocks[i].text, text: blocks[i + 1].text });
  return items;
}
function Callout({ title, text, children, icon = "verify", dark = false }) {
  return (
    <aside
      className={`${s.callout} ${dark ? `${s.calloutDark} ${s.ctaBand}` : ""}`}
    >
      <Tile name={icon} />
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      {children && <div className={s.calloutAction}>{children}</div>}
    </aside>
  );
}
function AppSection({ section, id, index }) {
  const b = section.blocks;
  const platform = id === "platforms";
  const checks = platform
    ? pairs(b.slice(2, 10)).map(({ title, text }) => [title, text])
    : b[3].rows.slice(1);
  const contact = b.find((block) => block.type === "CTA line");

  return (
    <article className={w.workflow} id={id} aria-labelledby={id + "-title"}>
      <header className={w.intro}>
        <h3 id={id + "-title"}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {b[0].text}
        </h3>
        <p>{b[1].text}</p>
      </header>

      <figure className={w.visual}>
        <WorkflowArt kind={id} />
        <figcaption>
          <h4 id={id + "-comparison"}>{platform ? b[10].text : b[4].text}</h4>
          {platform ? (
            <table className={w.choices} aria-labelledby={id + "-comparison"}>
              <thead>
                <tr>
                  {b[11].rows[0].map(label => <th key={label} scope="col">{label}</th>)}
                </tr>
              </thead>
              <tbody>
                {b[11].rows.slice(1).map(([choice, use, output]) => (
                  <tr key={choice}>
                    <th scope="row">{choice}</th>
                    <td>{use}</td>
                    <td data-label={b[11].rows[0][2]}>{output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>{b[5].text}</p>
          )}
        </figcaption>
      </figure>

      <div className={w.checks}>
        {!platform && <h4>{b[2].text}</h4>}
        <ul>
          {checks.map(([title, text]) => (
            <li key={title}>
              <Icon name="check" size={16} />
              <div><strong>{title}</strong> {text}</div>
            </li>
          ))}
        </ul>
        <div className={w.context}>
          {id === "food" && <h4>{b[6].text}</h4>}
          {platform && <h4>Who can approve a change?</h4>}
          <p>{b[id === "food" ? 7 : platform ? 12 : 6].text}</p>
        </div>
        {contact && <CTA intent="consult">{contact.text}</CTA>}
      </div>
    </article>
  );
}
function Deliverables({ section }) {
  const b = section.blocks;
  return (
    <Section
      id="deliverables"
      label={section.label}
      title={b[0].text}
      intro={b[1].text}
      className={s.deliverablesSection}
    >
      <BlockCards
        rows={b[2].rows}
        icons={["ai", "invoice", "po", "box", "receipt", "food", "truck", "card"]}
        variant="deliverablesGrid"
      />
      <div className={s.deliverablesFoot} data-cp-deliverables-foot>
        <Callout title={b[3].text} text={b[4].text} icon="verify" />
        <aside className={s.formatPanel}>
          <h3>{b[5].text}</h3>
          <div className={s.formatChips}>
            {["CSV", "Excel", "XML", "JSON", "PDF", "EDI"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <p>{b[6].text}</p>
        </aside>
      </div>
    </Section>
  );
}
function Engagement({ section }) {
  const models = [3, 1, 2, 0];
  const cards = [
    ...models.map((i) => ({
      title: section.cards[i][0],
      text: section.cards[i][1],
      icon: ["layers", "clock", "user", "ai"][i],
      tone: [2, 0, 3, 1][i],
      accent: ["#087f83", "#326dab", "#357b69", "#7162a7"][i],
      action: i === 3 ? "Discuss human review" : i === 0 ? "Request a backlog quote" : "Request a quote",
      intent: i === 3 ? "consult" : "quote",
      kind: "Engagement model",
    })),
    {
      title: section.cards[4][0],
      text: section.cards[4][1],
      icon: "card",
      tone: 0,
      accent: "#326dab",
      kind: "Pricing guidance",
    },
    {
      title: section.cards[5][0],
      text: section.cards[5][1],
      icon: "verify",
      tone: 2,
      accent: "#087f83",
      kind: "Pilot and onboarding",
        action: "Start a free pilot",
      intent: "pilot",
    },
  ];
  return (
    <section
      data-cp-commercial
      data-cp-section
      id="engagement"
      className={`${s.section} ${s.commercialSection}`}
      aria-labelledby="engagement-heading"
    >
      <div data-cp-wrap className={`${s.wrap}`}>
        <SectionHeading
          id="engagement-heading"
          label="COMMERCIAL & ONBOARDING"
          title={section.title}
          intro={section.intro}
        />
        <aside className={s.workload} aria-labelledby="volume-example">
          <div>
            <h3 id="volume-example">Full processing or exception review?</h3>
            <p>For example, if your software flags 6% of 5,000 monthly invoices and each needs two fields checked, the review covers 600 fields.</p>
          </div>
          <dl>
            <div><dt>Monthly invoices</dt><dd>5,000</dd></div>
            <div><dt>Flagged invoices</dt><dd>300</dd></div>
            <div><dt>Fields to check</dt><dd>600</dd></div>
          </dl>
        </aside>
        <div data-cp-plan-grid data-cp-grid className={s.commercialCards}>
          {cards.map((item, i) => (
            <article
              data-cp-card
              className={`${s.commercialCard} ${i >= 4 ? s.commercialGuidance : ""}`}
              key={item.title}
              style={{ "--accent": item.accent }}
            >
              <div className={s.commercialCardHead}>
                <Tile name={item.icon} index={item.tone} />
                <span className={s.commercialKind}>{item.kind}</span>
              </div>
              <div className={s.commercialCopy}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              {item.action ? (
                <div className={s.commercialAction}>
                  <CommercialCTA intent={item.intent}>
                    {item.action}
                  </CommercialCTA>
                </div>
              ) : (
                <div className={s.commercialGuidanceNote}>
                  We confirm the billing unit, minimum volume and any rush charges in your quote.
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Process({ section }) {
  const [heading, intro, ...rest] = section.blocks;
  const stages = pairs(rest.slice(0, 10));
  return (
    <Section
      id="process"
      label={section.label}
      title={heading.text}
      intro={intro.text}
      light
    >
      <ol data-cp-grid className={s.processTrack}>
        {stages.map((x, i) => (
          <li key={x.title} style={{ "--accent": colors[i] }}>
            <div className={s.processNode}>
              <Tile
                name={["po", "ai", "verify", "user", "entry"][i]}
                index={i}
              />
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>{x.title.replace(/^\d+\s+/, "")}</h3>
            <p>{x.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
function Evidence({ section }) {
  const { title, intro, cases } = section;
  return (
    <section
      data-cp-section
      id="evidence"
      className={`${s.section} ${s.caseSection}`}
      aria-labelledby="evidence-heading"
    >
      <div data-cp-wrap className={`${s.wrap}`}>
        <SectionHeading
          id="evidence-heading"
          label={section.label}
          title={title}
          intro={intro}
        />
        <div data-cp-grid data-cp-case-grid className={s.caseGrid}>
          {cases.map((item, i) => (
            <Link
              data-cp-card
              prefetch={false}
              href={item.href.replace(base, "")}
              className={s.caseLinkV7}
              key={item.title}
              style={{ "--case-accent": i ? "#007f79" : "#236eaa" }}
            >
              <CaseArt index={i} />
              <div className={s.caseContentV7}>
                <div className={s.caseCategory}>
                  <span>{i ? "HUMAN REVIEW" : "ACCOUNTS PAYABLE"}</span>
                  <span>
                    CASE STUDY <Icon name="arrow" size={15} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={s.caseResultV7}>
                  <div className={s.caseResultHeading}>
                    <Icon name="chart" size={18} />
                    <span>Reported project results</span>
                  </div>
                  <div className={s.caseMetrics}>
                    {item.results.map(([value, label], j) => (
                      <div className={s.caseMetric} key={label}>
                        <strong
                          className={
                            j === 1 && i === 1 ? s.caseMetricWord : undefined
                          }
                        >
                          {value}
                        </strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={s.caseRead}>
                  <span>{item.label}</span>
                  <span className={s.caseReadArrow}>
                    <Icon name="arrow" size={21} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function Faq() {
  return (
    <section
      data-cp-section
      id="faq"
      className={`${s.section}`}
      aria-labelledby="faq-heading"
    >
      <div data-cp-wrap className={`${s.wrap} ${s.faqLayout}`}>
        <div className={s.faqLead}>
          <SectionHeading
            id="faq-heading"
            label="FREQUENTLY ASKED QUESTIONS"
            title="Invoice processing and AI verification FAQs"
          />
        </div>
        <InvoiceFaq items={c.faqs} />
      </div>
    </section>
  );
}
const sec = c.sections;
export default function InvoiceProcessing() {
  return (
    <>
      <a
        className={s.skipLink}
        href="#invoice-processing-main"
        data-scroll-target="invoice-processing-main"
      >
        Skip to main content
      </a>
      <JsonLd id="invoice-processing-schema" schema={structuredData} />
      {process.env.NODE_ENV === "development" && <BackToTop />}
      <div className={s.headerScope}>
        <Header headerType={5} />
        <Header headerType={5} isStickyHeader />
      </div>
      <main
        className={s.scope}
        data-cp-route
        id="invoice-processing-main"
        tabIndex={-1}
      >
        <div className={`${s.shell}`}>
          <InvoiceHero hero={c.hero} crumbs={breadcrumbs} example={c.overview.options[0].example} />
          <section id="overview" data-cp-section className={s.section} aria-labelledby="overview-heading">
            <div data-cp-wrap className={s.wrap}>
              <OverviewBody overview={c.overview}>
                <SectionHeading id="overview-heading" label="OUTSOURCED ACCOUNTS PAYABLE" title={c.overview.title} intro={c.overview.intro} />
              </OverviewBody>
            </div>
          </section>
          <HumanReview />
          <section id="invoice-matching" data-cp-section className={s.section} aria-labelledby="invoice-matching-heading">
            <div data-cp-wrap className={s.wrap}>
              <MatchingStory story={c.matching} fit={c.overview.fit}>
                <SectionHeading id="invoice-matching-heading" label="THREE-WAY MATCHING" title={c.matching.title} intro={c.matching.intro} />
              </MatchingStory>
            </div>
          </section>
          <Solutions />
          <Evidence section={sec.evidence} />
          <Section id="applications" label="INDUSTRY WORKFLOWS" title="How invoice checks vary by industry" light>
            {[sec.platforms, sec.food, sec.freight]
              .map((section, i) => (
                <AppSection
                  key={section.blocks[0].text}
                  section={section}
                  id={["platforms", "food", "freight"][i]}
                  index={i}
                />
              ))}
            <Industry />
          </Section>
          <Section id="impact" label="WHY CHOOSE COMPUTYNE" title={c.benefits.title}>
            <Benefits benefits={c.benefits} />
          </Section>
          <Process section={sec.process} />
          <Deliverables section={sec.deliverables} />
          <Section
            id="quality"
            label="QUALITY, SECURITY & COMPLIANCE"
            title={sec.controls.title}
            intro={sec.controls.intro}
            light
          >
            <Controls controls={sec.controls} />
          </Section>
          <Section id="measures" label="PERFORMANCE REPORTING" title={sec.controls.measuresTitle} intro={sec.controls.measuresIntro}>
            <Performance groups={sec.controls.measures} />
          </Section>
          <Engagement section={sec.engagement} />
          <Related />
          <Faq />
        </div>
        <div className={s.enquiryBackdrop}>
          <ServiceQuoteForm id="service-enquiry" config={quoteConfig} />
        </div>
      </main>
      <Footer currentPath={route} />
    </>
  );
}
