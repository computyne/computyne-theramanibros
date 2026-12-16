import DocumentHero from "../_document-shared/DocumentHero";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import Icon from "./InvoiceIcon";
import { CountUp, MatchingWorkspace } from "./InvoiceMotion";
import InvoiceOptions from "./InvoiceOptions";
import { route } from "./seo";
import m from "./invoiceIntro.module.css";

function Action({ quote = false }) {
  return (
    <QuoteButton intent={quote ? "quote" : "sample"} targetId="service-enquiry"
      className={quote ? m.quote : m.sample}>
      <span>{quote ? "Request a quote" : "Send a sample invoice exception"}</span>
      {!quote && <Icon name="arrow" size={20} />}
    </QuoteButton>
  );
}

function Stats({ metrics }) {
  return (
    <div className={m.band}>
      <dl className={m.stats}>
        <div><dt><Icon name="entry" /><CountUp value={metrics.accuracy} /></dt><dd>Field accuracy target</dd></div>
        <div><dt><Icon name="clock" /><CountUp value={metrics.hours} />-hour</dt><dd>Exception review target</dd></div>
        <div><dt><Icon name="verify" />Since <CountUp value="2009" from={2000} /></dt><dd>Business process outsourcing</dd></div>
        <div><dt><Icon name="layers" />Three-way matching</dt><dd>Order, invoice and receipt</dd></div>
        <div><dt><Icon name="settings" />SAP, Oracle, NetSuite</dt><dd>Ready for ERP import</dd></div>
      </dl>
    </div>
  );
}

function VerificationSample({ example }) {
  return (
    <figure className={m.verification}>
      <figcaption><Icon name="invoice" size={18} /> Invoice line · {example.detail}</figcaption>
      <div className={m.readings}>
        <div>AI reading<strong>{example.sources[0][2]}</strong></div>
        <Icon name="arrow" size={21} />
        <div>Human verified<strong>{example.amount}<Icon name="check" size={18} /></strong></div>
      </div>
    </figure>
  );
}

export function InvoiceHero({ hero, crumbs, example }) {
  return (
    <DocumentHero slug="invoice-processing-services" id="invoice-title" crumbs={crumbs}
      hero={hero} className={m.hero} highlightStrip={<Stats metrics={hero.metrics} />}
      visual={<VerificationSample example={example} />}>
      <Action />
      <Action quote />
    </DocumentHero>
  );
}

export function OverviewBody({ overview, children }) {
  return (
    <>
      <InvoiceOptions options={overview.options}>{children}</InvoiceOptions>
      <div className={m.workflows} role="group" aria-label="Invoice checks by industry">
        {overview.workflows.map(([id, icon, name, text]) => (
          <a key={id} href={route} data-scroll-target={id} data-scroll-path={route}>
            <Icon name={icon} />
            <div><h3>{name}</h3><p>{text}</p></div>
            <Icon name="arrow" size={18} />
          </a>
        ))}
      </div>
    </>
  );
}

export function MatchingStory({ story, fit, children }) {
  return (
    <>
      <div className={m.story}>
        <div>
          {children}
          <ol className={m.flow}>
            {story.steps.map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <p><strong>{title}.</strong> {text}</p>
              </li>
            ))}
          </ol>
          <p className={m.proof}>{story.proof}</p>
          <Action />
        </div>
        <MatchingWorkspace />
      </div>
      <aside id="when-to-outsource" className={m.fit} aria-labelledby="outsourcing-signals">
        <div>
          <h3 id="outsourcing-signals">{fit.title}</h3>
          <ul>
            {fit.items.map(text => <li key={text}><Icon name="check" size={20} />{text}</li>)}
          </ul>
        </div>
        <div className={m.start}>
          <h3>See how we’d verify your data</h3>
          <p>{fit.brief}</p>
          <Action />
        </div>
      </aside>
    </>
  );
}

export function Performance({ groups }) {
  return (
    <div className={m.performance}>
      {groups.map(({ icon, name, measures }) => (
        <article className={m.group} key={name}>
          <div><Icon name={icon} size={26} /><h3>{name}</h3></div>
          <dl>
            {measures.map(([metric, definition]) => (
              <div key={metric}><dt>{metric}</dt><dd>{definition}</dd></div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
