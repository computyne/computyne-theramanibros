import Image from "next/image";
import Link from "next/link";
import { ServiceFrame, ServiceSolutions } from "../_data-services-shared/DataServicePage";
import { DataHeroPicture } from "../_data-services-shared/DataVisuals";
import { Action } from "../_data-services-shared/QuoteExperience";
import HireFaq from "../_data-services-shared/HireFaq";
import Icon from "../_data-services-shared/HireIcon";
import shared from "../_data-services-shared/design.module.css";
import c from "./content.json";
import layout from "./layout.json";
import { ServiceSketch, VerifiedCity } from "./PropertyIllustrations";
import ParcelPreview from "./ParcelPreview";
import PropertyReview from "./PropertyReview";
import { metadata as pageMetadata, structuredData, quoteConfig } from "./seo";
import s from "./propertyPage.module.css";

export const metadata = pageMetadata;

function Heading({ id, label, children }) {
  return (
    <div className={s.heading}>
      <span>{label}</span>
      <h2 id={id + "-heading"}>{children}</h2>
    </div>
  );
}

function Hero() {
  return (
    <section className={`${shared.hero} ${shared.newImageHero} ${s.hero}`} data-hire-section="hero" aria-labelledby="hire-title">
      <div className={`${shared.newHeroScene} ${s.scene}`}>
        <DataHeroPicture slug={layout.slug} s={shared}/>
        <div className={`${shared.wrap} ${shared.newHeroInner} ${s.inner}`}>
          <nav className={shared.breadcrumb} aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/data-collection-services">Data Collection</Link></li>
              <li><span aria-current="page">{layout.breadcrumb}</span></li>
            </ol>
          </nav>
          <div className={`${shared.heroCopy} ${shared.newHeroCopy} ${s.heroContent}`}>
            <span className={shared.newHeroEyebrow}>REAL ESTATE DATA SERVICES</span>
            <h1 id="hire-title">{c.hero.title}</h1>
            <p className={shared.heroText}>{c.hero.description}</p>
            <div className={shared.actions}>
              <Action intent="quote" label={c.hero.actions[0]}/>
              <Action intent={layout.heroSecondaryIntent} label={c.hero.actions[1]} secondary/>
            </div>
            <div className={s.trust}>
              {c.trust.map(([icon,label]) => <span key={label}><Icon name={icon} size={19}/>{label}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section id="overview" className={s.block} aria-labelledby="overview-heading">
      <div className={`${s.container} ${s.overview}`}>
        <div>
          <Heading id="overview" label={c.headings.overview[0]}>{c.headings.overview[1]}</Heading>
          <p>{c.overview}</p>
          <dl className={s.fields}>
            {c.fields.map(([field, detail], i) => (
              <div key={field}>
                <dt><Icon name={["house", "science", "document"][i]} size={24}/>{field}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ParcelPreview/>
      </div>
    </section>
  );
}

function MarketCoverage() {
  return (
    <section className={`${s.block} ${s.markets}`} id="sources" aria-labelledby="sources-heading">
      <div className={`${s.container} ${s.coverage}`}>
        <div>
          <Heading id="sources" label="Market coverage">Property data sources by market</Heading>
          <p>Tell us where you need coverage. We confirm available fields, access and redistribution rights for each source before collection.</p>
          <div className={s.map} aria-hidden="true">
            <svg viewBox="0 0 1167 638">
              <g fill="none" stroke="#95e6df" strokeWidth="2.5" strokeDasharray="7 8" opacity=".75">
                <path d="M229 275Q366 68 531 200T969 503"/>
                <path d="M221 202Q375 30 589 212"/>
              </g>
              {[[531,200],[229,275],[969,503],[221,202],[589,212]].map(([cx,cy]) => (
                <g key={cx}>
                  <circle cx={cx} cy={cy} r="26" fill="#ff914d" fillOpacity=".26"/>
                  <circle cx={cx} cy={cy} r="11" fill="#ff914d" stroke="#fff5e2" strokeWidth="4"/>
                </g>
              ))}
            </svg>
          </div>
        </div>
        <dl className={s.sources}>
          {layout.marketCoverage.map(([code, market, sources]) => (
            <div key={market}>
              <dt><span aria-hidden="true">{code}</span>{market}</dt>
              <dd>{sources}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="why" className={s.block} aria-labelledby="why-heading">
      <div className={s.container}>
        <Heading id="why" label="Why Computyne">{layout.whyTitle}</Heading>
        <div className={s.benefits} id="impact">
          {c.benefits.map(([title, detail], i) => (
            <div key={title}>
              <Icon name={["clock", "house", "science"][i]} size={32}/>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <PropertyReview review={c.review} checks={c.challenges}/>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" className={`${s.block} ${s.tint}`} aria-labelledby="industries-heading">
      <div className={s.container}>
        <Heading id="industries" label={c.headings.industries[0]}>{c.headings.industries[1]}</Heading>
        <ul className={s.industries}>
          {c.industries.map(([title, detail, url, icon]) => (
            <li key={title}>
              <Icon name={icon} size={25}/>
              <div>
                <h3>{url ? <Link href={url}>{title} <Icon name="external" size={16}/></Link> : title}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className={s.block} aria-labelledby="process-heading">
      <div className={s.container}>
        <Heading id="process" label="Our process">{layout.processTitle}</Heading>
        <ol className={s.process} id="delivery">
          {c.process.map(([title, details], i) => (
            <li key={title}>
              <span aria-hidden="true"><Icon name={["brief","entry","research","handover"][i]} size={26}/><b>0{i + 1}</b></span>
              <h3>{title}</h3>
              <p>{details}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Assurance() {
  return (
    <section id="quality" className={`${s.block} ${s.assurance}`} aria-labelledby="quality-heading">
      <div className={`${s.container} ${s.assuranceLayout}`}>
        <div><VerifiedCity/></div>
        <div>
          <Heading id="quality" label="Quality & security">How we check and protect property data</Heading>
          <fieldset className={s.selector}>
            <legend>Choose which safeguards to explore</legend>
            {["quality", "security"].map((key, i) => (
              <label key={key}>
                <input type="radio" name="property-assurance" value={key}
                  defaultChecked={i === 0} aria-controls={key + "-list"}/>
                <span><Icon name={i ? "lock" : "review"} size={21}/>{layout.qualityHeadings[i]}</span>
              </label>
            ))}
          </fieldset>
          {["quality", "security"].map((key,i) => (
            <dl id={key + "-list"} key={key} className={i ? s.securityList : s.qualityList}
              aria-label={layout.qualityHeadings[i]}>
              {c[key].map(([title, text, icon]) => (
                <div key={title}>
                  <dt><Icon name={icon} size={23}/>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outcomes() {
  return (
    <section id="cases" className={`${s.block} ${s.cases}`} aria-labelledby="cases-heading">
      <div className={s.container}>
        <Heading id="cases" label={c.headings.cases[0]}>{c.headings.cases[1]}</Heading>
        <div className={s.stories}>
          {c.cases.map(({title, metrics, url}) => (
            <Link key={url} href={url} className={s.story}>
              <Image src={`/images/casestudies/topics/${url.split("/").pop()}-banner.webp`} fill sizes="(max-width: 760px) 96vw, (max-width: 1700px) 43vw, 710px" alt=""/>
              <div className={s.stats}>
                {metrics.map(([value,label]) => <div key={label}><strong>{value}</strong>{label}</div>)}
              </div>
              <h3>{title}</h3>
              <span>Read case study <Icon name="arrow" size={19}/></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className={s.block} aria-labelledby="pricing-heading">
      <div className={s.container}>
        <div className={s.pricing}>
          <div>
            <Heading id="pricing" label={c.headings.pricing[0]}>{c.headings.pricing[1]}</Heading>
            <p>{c.pricingIntro}</p>
            <dl className={s.plans}>
              {c.prices.map(([label,price,icon]) => (
                <div key={label}>
                  <dt><Icon name={icon}/>{label}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
            <Action label="Get a project quote" intent="quote"/>
          </div>
          <aside className={s.pilot}>
            <div className={s.stack} aria-hidden="true">
              <svg viewBox="0 0 320 248" fill="none" strokeLinejoin="round">
                <defs>
                  <pattern id="pilot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M0 24V0H24" stroke="#80ded6" strokeWidth="2"/>
                  </pattern>
                </defs>
                {[132,95,58].map(y => <g key={y} transform={`translate(160 ${y}) scale(1 .5) rotate(45)`}>
                  <rect x="-103" y="-103" width="206" height="206" rx="8" stroke="#81ded6" strokeWidth="2" fill="#0d5161" fillOpacity=".8"/>
                  <rect x="-103" y="-103" width="206" height="206" rx="8" fill="url(#pilot-grid)" opacity=".55"/>
                </g>)}
                <path d="m160 24 51 25-69 35-52-26Z" fill="#ff9b59" stroke="#ffe2c8" strokeWidth="2"/>
                <path d="M90 58v7l52 26 69-35v-7l-69 35z" fill="#fa6627"/>
              </svg>
            </div>
            <span>Free pilot</span>
            <h3>Try up to 500 records</h3>
            <p>Check the matches and file format with a sample from your market. Eligibility depends on the project and source access.</p>
            <Action intent="pilot" label={c.hero.actions[1]}/>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const [managed, ...alternatives] = c.comparison;
  return (
    <section className={`${s.block} ${s.comparison}`} id="comparison" aria-labelledby="comparison-heading">
      <div className={s.container}>
        <Heading id="comparison" label={c.headings.comparison[0]}>{c.headings.comparison[1]}</Heading>
        <div className={s.models}>
          <div className={s.managed}>
            <svg viewBox="0 0 440 312" aria-hidden="true" focusable="false">
              <g stroke="#77ead9" fill="none" strokeWidth="1.2">
                {Array.from({length:22},(_,i) => (
                  <path key={i} transform={`translate(${i*6} ${i*9})`}
                    d="M-160 218C-26 123 52 261 167 165S207 33 339 24S419-114 537-75"/>
                ))}
              </g>
              <path d="M264 109C287 65 324 133 357 92" stroke="#aaeae0" strokeWidth="2" strokeDasharray="6 6" fill="none"/>
              <circle cx="264" cy="109" r="5" fill="#a5f7ea"/>
              <path d="M357 94Q335 68 335 55a22 22 0 1 1 44 0Q379 68 357 94" fill="#ff8d41" stroke="#fce9c8" strokeWidth="2"/>
              <circle cx="357" cy="55" r="8" fill="#1a4856"/>
            </svg>
            <span><Icon name="team" size={21}/>Managed service</span>
            <h3>{managed[0]}</h3>
            <p>{managed[1]}</p>
            <Action intent="consult" label="Discuss managed delivery" secondary/>
          </div>
          <ul className={s.alternatives}>
            {alternatives.map(([name, description, icon]) => (
              <li key={name}>
                <Icon name={icon} size={26}/>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RelatedServices() {
  return (
    <section id="related" className={`${s.block} ${s.more}`} aria-labelledby="related-heading">
      <div className={s.container}>
        <Heading id="related" label={c.headings.related[0]}>{c.headings.related[1]}</Heading>
        <nav className={s.related} aria-labelledby="related-heading">
          {c.related.map(([title,url,type,description]) => (
            <Link key={url} href={url}>
              <div className={s.art}><ServiceSketch type={type}/></div>
              <h3>{title} <Icon name="external" size={18}/></h3>
              <p>{description}</p>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className={s.block} id="faq" aria-labelledby="faq-heading">
      <div className={`${s.container} ${s.questions}`}>
        <Heading id="faq" label={c.headings.faq[0]}>{c.headings.faq[1]}</Heading>
        <HireFaq items={c.faqs.map(([group,title,text]) => ({group,title,text}))}/>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <ServiceFrame layout={layout} structuredData={structuredData} quoteConfig={quoteConfig}>
      <Hero/>
      <Overview/>
      <ServiceSolutions content={c} layout={layout}/>
      <MarketCoverage/>
      <Benefits/>
      <Industries/>
      <Process/>
      <Assurance/>
      <Outcomes/>
      <Pricing/>
      <Comparison/>
      <Questions/>
      <RelatedServices/>
    </ServiceFrame>
  );
}
