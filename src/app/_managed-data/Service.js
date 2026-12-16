import Link from "next/link";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import QuoteButton from "@/components/shared/ServiceQuoteForm/QuoteButton";
import Icon from "./Icon";
import Artwork from "./Artwork";
import Example from "./Examples";
import Workflow from "./Workflows";
import Tabs from "./ServiceTabs";
import panel from "./solutions.module.css";
import s from "./managed.module.css";

function Action({ intent = "quote", type = "primary", selection, children }) {
  return (
    <QuoteButton targetId="service-enquiry" intent={intent} selection={selection} className={s.action + " " + s[type]}>
      {children}<Icon name="arrow" size={18} />
    </QuoteButton>
  );
}

function Heading({ id, label, title }) {
  return (
    <div className={s.heading} data-cp-heading>
      <span className={s.eyebrow}>{label}</span>
      <h2 id={id + "-title"}>{title}</h2>
    </div>
  );
}

function Band({ id, tone = "", layout = "", children }) {
  return (
    <section id={id} className={s.section + " " + (s[tone] || "")} data-cp-section aria-labelledby={id + "-title"}>
      <div data-cp-wrap className={s.wrap + " " + (s[layout] || "")}>{children}</div>
    </section>
  );
}

function Hero({ c }) {
  const { title, tagline, description, actions } = c.hero;
  return (
    <section className={s.hero} id={c.kind + "-hero"} data-cp-hero aria-labelledby={c.kind + "-title"}>
      <div className={s.wrap} data-cp-wrap>
        <div className={s.scene}>
          <div className={s.heroCopy} data-hero-copy>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </nav>
            <h1 id={c.kind + "-title"}>{title}</h1>
            <p className={s.promise}>{tagline}</p>
            <p className={s.description}>{description}</p>
            <div className={s.actions} data-hero-actions>
              <Action type="orange">{actions[0]}</Action>
              <Link href={c.cases[0].url} prefetch={false} className={s.action + " " + s.outline}>
                {actions[1]}<Icon name="arrow" size={18}/>
              </Link>
            </div>
            <noscript><a href="/contact-us">Contact Computyne</a></noscript>
          </div>
          <Artwork kind={c.kind} />
        </div>
        <dl className={s.trust} data-service-trust={c.kind}>
          {c.trust.map(([icon, value, text]) => (
            <div key={value}>
              <dt><Icon name={icon} size={25}/>{value}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Overview({ c }) {
  return (
    <Band id="overview" layout={c.kind === "validation" ? "reviewOverview" : "split"}>
      <div className={s.intro}>
        <Heading id="overview" label={"Data " + c.kind + " in practice"} title={c.intro.title}/>
        {c.intro.paragraphs.map(text => <p key={text}>{text}</p>)}
      </div>
      <Example c={c} />
    </Band>
  );
}

function Solutions({ c }) {
  return (
    <Band id="solutions" tone="light">
      <div className={s.solutionsIntro}>
        <Heading id="solutions" label="Our solutions" title={c.solutionsTitle} />
        <p>{c.solutionsIntro}</p>
      </div>
      <Tabs
        kind={c.kind}
        items={c.services.map(({ icon, title, label }) => ({ icon, title, label }))}
        panels={c.services.map(item => (
          <div key={item.label} className={panel.solutionContent}>
            <p>{item.description}</p>
            <ul className={panel.checkList}>
              {item.checks.map(check => <li key={check}><Icon name="check" size={18}/>{check}</li>)}
            </ul>
            <dl className={panel.example}>
              {["Example input", "Deliverable", "Review"].map((label, i) => (
                <div key={label}>
                  <dt>{label}</dt><dd>{item.example[i]}</dd>
                </div>
              ))}
            </dl>
            <Action intent="consult" selection={item.title}>{item.cta}</Action>
          </div>
        ))}
      />
    </Band>
  );
}

function Columns({ items, icons }) {
  return (
    <div className={s.columns}>
      {items.map(([title, text], i) => (
        <article key={title}>
          <Icon name={icons[i]} size={28} />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

function Delivery({ c }) {
  const { delivery, kind } = c;
  return (
    <Band id="delivery">
      <div className={s[kind + "Delivery"]}>
        <div className={s.options}>
          <Heading id="delivery" label="Delivery options" title={delivery.title}/>
          {delivery.options.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
        <Workflow c={c}/>
      </div>
      <div className={s.benefits}>
        <h2>{delivery.benefitsTitle}</h2>
        <Columns items={delivery.benefits} icons={["verify", "clock", "chart"]} />
      </div>
    </Band>
  );
}

function Industries({ c }) {
  const icons = ["pin", "shop", "factory", "medical", "truck", "bank", "user", "ai"];
  return (
    <Band id="industries" layout="split" tone="light">
      <div>
        <Heading id="industries" label="Industries we support" title={c.industries.title}/>
        <table className={s.industries} aria-labelledby="industries-title">
          <thead>
            <tr><th scope="col">Industry</th><th scope="col">Application</th></tr>
          </thead>
          <tbody>
            {c.industries.rows.map(([name, use], i) => (
              <tr key={name}>
                <th scope="row"><span><Icon name={icons[i]} size={20}/>{name}</span></th>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.process} id="process">
        <Heading id="process" label="Our process" title={c.process.title}/>
        <ol>
          {c.process.steps.map(([title, text]) => (
            <li key={title}><strong>{title}</strong>{text}</li>
          ))}
        </ol>
        <Action intent="pilot">Discuss a pilot</Action>
      </div>
    </Band>
  );
}

function Controls({ c }) {
  return (
    <Band id="quality">
      <Heading id="quality" label="Quality, security & compliance" title={c.qualityTitle}/>
      <div className={s.controls}>
        {c.controls.map(({ title, items }, i) => (
          <article key={title}>
            <h3><Icon name={i === 0 ? "verify" : "lock"} size={25}/>{title}</h3>
            {items.map(([label, text]) => (
              <div key={label}><h4>{label}</h4><p>{text}</p></div>
            ))}
          </article>
        ))}
      </div>
      <div className={s.benefits}>
        <Heading id="why" label="Why choose Computyne" title={c.why.title}/>
        <Columns items={c.why.reasons} icons={["layers", "user", "settings"]} />
      </div>
    </Band>
  );
}

function Cases({ c }) {
  return (
    <Band id="case-studies" tone="dark">
      <Heading id="case-studies" label="Case studies" title={c.casesTitle} />
      <div className={s.cases}>
        {c.cases.map(study => (
          <article key={study.url}>
            <div className={s.metric}>
              <strong>{study.metric}</strong>{" "}{study.outcome}
            </div>
            <div>
              <span className={s.sector}>{study.sector}</span>
              <h3>{study.title}</h3>
              <p>{study.summary}</p>
              <Link href={study.url} prefetch={false} className={s.more}>
                Read case study<span className={s.sr}> — {study.title}</span><Icon name="arrow" size={18}/>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Band>
  );
}

function Pricing({ c }) {
  return (
    <Band id="pricing">
      <Heading id="pricing" label="Pricing" title={c.pricingTitle} />
      <Columns items={c.pricing} icons={["invoice", "clock", "user"]} />
      <div className={s.planning}>
        <div>
          <h3>Planning your project</h3>
          <ul>
            {["Source formats", "Review criteria", "Information security", "Output files", "Delivery schedule"].map(label => (
              <li key={label}><Icon name="check" size={17}/>{label}</li>
            ))}
          </ul>
        </div>
        <Action>Get a free quote</Action>
      </div>
      <div className={s.related}>
        <h3>Connect the next step in your workflow</h3>
        <div>
          {c.related.map(([label, url]) => (
            <Link key={url} href={url} prefetch={false} className={s.more}>
              {label}<Icon name="arrow" size={17}/>
            </Link>
          ))}
        </div>
      </div>
    </Band>
  );
}

function FAQ({ c }) {
  return (
    <Band id="faq" tone="light" layout="faq">
      <div>
        <Heading id="faq" label="Frequently asked questions" title={c.faqTitle}/>
        <div className={s.pilot}>
          <h3>{c.pilot.title}</h3>
          <p>{c.pilot.description}</p>
          <Action intent="pilot">Request a pilot</Action>
        </div>
      </div>
      <div>
        {c.faqs.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary>{question}<span aria-hidden="true"/></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </Band>
  );
}

export default function Service({ c, graph, route, children }) {
  const mainId = c.kind + "-main";
  return (
    <>
      <a className={s.skip} href={"#" + mainId} data-scroll-target={mainId}>Skip to main content</a>
      <script
        id={"data-" + c.kind + "-schema"}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
      <BackToTop />
      <div className={s.headerScope}>
        <Header headerType={5} />
        <Header headerType={5} isStickyHeader />
      </div>
      <main data-cp-route className={s.scope} id={mainId} tabIndex={-1}>
        <div className={s.shell}>
          <Hero c={c} />
          <Overview c={c} />
          <Solutions c={c} />
          <Delivery c={c} />
          <Industries c={c} />
          <Controls c={c} />
          <Cases c={c} />
          <Pricing c={c} />
          <FAQ c={c} />
        </div>
        {children}
      </main>
      <Footer currentPath={route} />
    </>
  );
}
