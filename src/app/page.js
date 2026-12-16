import Link from 'next/link';
import {indiaOffice} from '@/data/offices';
import Image from 'next/image';
import Header from '@/components/layout/header/Header';
import QuoteButton from '@/components/shared/ServiceQuoteForm/QuoteButton';
import Footer from '@/components/layout/footer/Footer';
import BackToTop from '@/components/shared/others/BackToTop';
import {social} from '@/components/layout/siteNavigation';
import testimonials from '../../public/data/testimonials.json';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import ClientStories from './ClientStories';
import {getCaseStudyBySlug} from '@/libs/caseStudies';
import sections from './HomeSections.module.css';
import actions from './HomeActions.module.css';
import styles from './home.module.css';
import HomeHero, { homeHeroImage, homeHeroImageDescription } from './HomeHero';
import CompanyReveal from './CompanyReveal';
import services from '../../public/data/services.json';
import industries from '../../public/data/industries.json';
import blogs from '@/data/blogIndex';

const homeEnquiry = {
  sourcePage: '/',
  service: 'Data solutions and back-office support',
  title: 'Tell us what you need done.',
  intro: 'Describe the task, expected volume, required output and target timeline. Our team will review your brief and discuss a suitable next step.',
  nextSteps: [
    {title:'Share the brief',description:'Tell us about the work, volume and expected output.'},
    {title:'Shape the workflow',description:'Discuss scope, quality checks and delivery expectations.'},
    {title:'Confirm next steps',description:'Review the proposed scope and decide how to proceed.'},
  ],
};

const base = 'https://www.computyne.com';
const title = 'Data Solutions & Back-Office Outsourcing | Computyne';
const description = 'Computyne provides data verification, validation and human-in-the-loop (HITL) review for AI workflows, documents and business records.';
const homeURL = base + '/';
export const metadata = {
  metadataBase: new URL(base),
  title: {absolute: title},
  description,
  alternates: {canonical: homeURL},
  robots: {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}},
  openGraph: {
    type: 'website', url: homeURL, siteName: 'Computyne', title, description,
    images: [{url: homeHeroImage, alt: homeHeroImageDescription, width: 1672, height: 941}],
  },
  twitter: {card: 'summary_large_image', title, description, images: [{url: homeHeroImage, alt: homeHeroImageDescription}]},
};

// Homepage-only industry addition; the shared industries.json is intentionally untouched.
const staffingIndustry = {
  title: 'Staffing & Recruitment',
  url: '/staffing-and-recruitment',
  desc: 'CV formatting, candidate data management and recruitment back-office support for staffing teams.',
  img: '/images/industries-services/staffing-recruitment.svg',
};
const homeIndustries = industries.some(x => x.url === staffingIndustry.url || /staffing\s*(?:&|and)\s*recruitment/i.test(x.title))
  ? industries
  : [...industries, staffingIndustry];
const homeIndustryCopy={
  '/real-estate':{title:'Real Estate',desc:'Property records, listings and lease documents organized for daily operations.'},
  '/logistics-and-transportation':{title:'Logistics & Transportation',desc:'Freight invoices, shipment records and rate data checked to your process.'},
  '/ecommerce':{title:'Ecommerce',desc:'Product catalogues, item attributes and marketplace updates maintained consistently.'},
  '/ites':{title:'IT-Enabled Services',desc:'Data processing and operational support for IT-enabled service teams.'},
  '/finance-and-accounting':{title:'Finance & Accounting',desc:'Invoices, accounts payable and financial records processed to your requirements.'},
  '/energy-and-utilities':{title:'Energy & Utilities',desc:'Meter, billing and asset records maintained for utility workflows.'},
  '/healthcare':{title:'Healthcare',desc:'Administrative data and document tasks handled within agreed workflows.'},
  '/staffing-and-recruitment':{title:'Staffing & Recruitment',desc:'CV formatting, candidate data and back-office support for staffing teams.'},
};
const homepageIndustries=homeIndustries.map(x=>({...x,...(homeIndustryCopy[x.url]||{})}));
const industryImages={"/real-estate": "/images/industries-services/real-estate.webp", "/logistics-and-transportation": "/images/industries-services/logistics-&-supply-chain.webp", "/ecommerce": "/images/industries-services/ecommerce.webp", "/ites": "/images/industries-services/it-technology.webp", "/finance-and-accounting": "/images/industries-services/finance.webp", "/energy-and-utilities": "/images/industries-services/energy.webp", "/healthcare": "/images/industries-services/healthcare.webp", "/staffing-and-recruitment": "/images/industries-services/staffing-recruitment.svg"};
const faq = [
  ['What does Computyne do?', 'Computyne provides data solutions and back-office support from Gandhinagar, India. Our reviewers verify records against approved sources, validate fields against your rules and correct AI output through human-in-the-loop (HITL) review. We also process documents, research companies and maintain product catalogues.'],
  ['How does Computyne check data accuracy?', 'We agree on what counts as an error and whether to measure accuracy by field or by record. Automated checks flag missing or inconsistent values. Reviewers compare exceptions with the source and report results for each batch.'],
  ['Can Computyne review just the exceptions flagged by AI or OCR?', 'Yes. Send the flagged fields, the original document or approved website, and your acceptance rules. Reviewers return corrected values with the supporting evidence and flag decisions that need your input.'],
  ['How does Computyne protect client information?', 'Computyne is ISO/IEC 27001:2022 certified for information security. We agree on access permissions and transfer methods before work starts. Controls include confidentiality agreements, role-based access and encrypted file transfers.'],
  ['Can I hire dedicated offshore specialists?', 'Yes. A dedicated team works in your systems and follows your daily priorities. A managed service suits a defined output, such as a weekly file of verified supplier records.'],
  ['Which industries does Computyne support?', 'Our teams support real estate, logistics and transportation, ecommerce, IT-enabled services, finance and accounting, energy and utilities, healthcare, and staffing and recruitment.'],
  ['Can Computyne support ongoing projects?', 'Yes. We agree on volumes, deadlines and quality checks for recurring work. We can adjust team capacity and delivery frequency as your workload changes.'],
  ['How do I start a pilot project?', 'Select “Start a Pilot Project” and use the contact form to describe the task, volume, expected output and deadline. We will agree on a sample and acceptance criteria so you can review the work before expanding the scope.'],
  ['What should I include in a quote request?', 'Tell us which records or documents you work with, how many you receive, the format you need and when you need it. Mention any special access or review requirements.'],
];

const serviceById = new Map(services.map(service => [service.id, service]));
const homeServices = [
  { ...serviceById.get(5), imageIndex: 7 },
  {
    title: 'AI Data Validation', link: '/data-validation-services', imageIndex: 4,
    image: '/images/service/overview/data-validation-overview.webp',
    desc: 'Human reviewers check AI output, correct errors and flag cases that need your decision.',
  },
  { ...serviceById.get(1), imageIndex: 0, desc: 'Research and verify company, contact and product details using approved sources.' },
  { ...serviceById.get(2), imageIndex: 1, desc: 'Keep records consistent by removing duplicates and standardising values.' },
  { ...serviceById.get(4), imageIndex: 3, desc: 'Extract and check information from invoices, forms and shipping documents.' },
  { ...serviceById.get(3), imageIndex: 2, desc: 'Label text, images and video and review annotations against your guidelines.' },
  { ...serviceById.get(6), imageIndex: 5, desc: 'Build a dedicated team of reviewers, researchers and back-office specialists.' },
  {
    title: 'Ecommerce Catalogue Management', link: '/ecommerce-catalog-management-services', imageIndex: 8,
    image: '/images/service/overview/ecommerce-catalog-management-services-overview.webp',
    desc: 'Maintain product listings, item attributes and updates across sales channels.',
  },
];
const process=[['Scope the work','Confirm tasks, volumes, source systems, turnaround times and acceptance criteria.'],['Set up the workflow','Agree on data access, formats, responsibilities and handling requirements.'],['Process and validate','Complete the work using the agreed workflow, with automation and human review where appropriate.'],['Review and deliver','Check each output against your criteria, then deliver it in the agreed format and schedule.']];
const caseStudies = [
  {
    slug: 'invoice-processing-automation-for-global-logistics-company',
    industry: 'Logistics',
    metric: 'Reduction in Manual Errors',
    outcome: 'fewer manual errors in invoice processing',
  },
  {
    slug: 'ai-ml-driven-data-cleansing-telecommunications-enterprise',
    industry: 'Telecommunications',
    metric: 'Customer and account records validated',
    outcome: 'customer and account records validated',
  },
  {
    slug: 'resume-formatting-services-staffing-recruitment',
    industry: 'Staffing & recruitment',
    metric: 'Faster Resume Processing',
    outcome: 'faster resume processing for a UK staffing firm',
  },
].flatMap(({slug, industry, metric, outcome}) => {
  const study = getCaseStudyBySlug(slug);
  const result = study?.kpis.find(kpi => kpi.label === metric);
  if (!result) return [];
  return [{
    slug, industry, outcome, value: result.value + result.symbol,
    image: `/images/casestudies/topics/${slug}-social.jpg`,
  }];
});
const unique=(arr)=>Array.from(new Map(arr.filter(x=>x.slug&&x.title).map(x=>[x.slug,x])).values());
const insights=unique(blogs).sort((a,b)=>(Date.parse(b.date2||b.date)||0)-(Date.parse(a.date2||a.date)||0)).slice(0,3);
// Use the published attributions in the site's testimonial catalogue.
const reviews = [
  [1, 'Real estate operations', 'Property market research', '/images/real-estate-redesign/hero.webp'],
  [4, 'Project support', 'Ongoing support', '/images/service/banner/web-research-team.webp'],
  [3, 'Resume processing', 'Recruitment support', '/images/service/overview/resume-formatting-overview.webp'],
].map(([id, topic, role, image]) => {
  const {authorName, desc2} = testimonials.find(item => item.id === id);
  return {name: authorName, topic, role, image, text: desc2};
});

const ref = id => ({'@id': homeURL + '#' + id});
const entity = (type, id) => ({'@type': type, ...ref(id)});
const serviceList = homeServices.map(({title, desc, link}) => ({
  '@type': 'Service', '@id': base + link + '#service', name: title,
  description: desc, url: base + link, provider: ref('organization'),
}));
const lists = [
  ['services', 'Data and back-office outsourcing services', serviceList],
  ['case-studies', 'Case studies', caseStudies.map(x => ({name: x.industry + ' - ' + x.value + ' ' + x.outcome, url: base + '/case-studies/' + x.slug}))],
  ['insights', 'Latest insights', insights.map(x => ({name: x.title, url: base + '/blog/' + x.slug}))],
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...entity('Organization', 'organization'), name: 'Computyne', url: homeURL,
      logo: base + '/images/site-logo/blue-logo.svg', foundingDate: '2009', description: faq[0][1],
      email: 'info@computyne.com', telephone: '+1-402-513-7304',
      address: {'@type': 'PostalAddress', streetAddress: indiaOffice.street, addressLocality: 'Gandhinagar', addressRegion: 'Gujarat', postalCode: '382010', addressCountry: 'IN'},
      sameAs: social.map(([, , url]) => url),
    },
    {...entity('WebSite', 'website'), url: homeURL, name: 'Computyne', publisher: ref('organization'), inLanguage: 'en'},
    {
      ...entity('WebPage', 'webpage'), url: homeURL, name: title, description,
      isPartOf: ref('website'), about: ref('organization'), inLanguage: 'en',
      primaryImageOfPage: {'@type': 'ImageObject', url: base + homeHeroImage},
      mainEntity: ref('services'), mentions: [ref('case-studies'), ref('insights')], hasPart: ref('faq'),
    },
    ...lists.map(([id, name, items]) => ({
      ...entity('ItemList', id), name,
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem', position: i + 1,
        ...(id === 'services' ? {item} : item),
      })),
    })),
    {
      ...entity('FAQPage', 'faq'), isPartOf: ref('webpage'),
      mainEntity: faq.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}})),
    },
  ],
};

function TopicBanner({label, title, href, action}) {
  return (
    <aside className={styles.topicBanner}>
      <div><span>{label}</span><h2>{title}</h2></div>
      <div className={actions.links}>
        <CTA href={href} bright>{action}</CTA>
        <a className={[actions.action, actions.outline].join(' ')} href="tel:+14025137304">Call +1 402-513-7304</a>
      </div>
    </aside>
  );
}

function Heading({id, label, title, children}) {
  return (
    <div className={styles.sectionLead} data-cp-heading>
      <div>
        <span className={styles.sectionLabel}>{label}</span>
        <h2 id={id}>{title}</h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

function CTA({href = '/contact-us', scrollTarget, children, bright = false}) {
  const className = bright ? [actions.action, actions.bright].join(' ') : actions.action;
  const label = <>{children}<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></>;
  return href === '/contact-us' && !scrollTarget
    ? <QuoteButton className={className} targetId="home-quote" intent="consult">{label}</QuoteButton>
    : <Link className={className} href={scrollTarget ? '/' : href} data-scroll-target={scrollTarget} data-scroll-path={scrollTarget ? '/' : undefined}>{label}</Link>;
}

function SectionTitle({id, label, children}) {
  return (
    <div className={sections.title} data-cp-heading>
      <span>{label}</span>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function SectionArrow() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 19 5M5 5h14v14"/>
    </svg>
  );
}

function ProcessIcon({index}) {
  return (
    <svg viewBox="0 0 44 44" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {[
        <g key="brief">
          <path d="M23 37H9a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v9M12 12h12m-12 6h8m-8 6h4"/>
          <g stroke="var(--highlight)"><circle cx="29" cy="27" r="8"/><path d="m35 33 6 6"/></g>
        </g>,
        <g key="workflow">
          <rect x="14" y="4" width="16" height="10" rx="2"/>
          <path d="M22 14v7M10 29v-6a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v6"/>
          <rect x="3" y="29" width="14" height="10" rx="2"/>
          <rect x="27" y="29" width="14" height="10" rx="2" stroke="var(--highlight)"/>
        </g>,
        <g key="validation">
          <ellipse cx="18" cy="10" rx="13" ry="5"/>
          <path d="M5 10v21c0 3 6 5 13 5h1M31 10v8M5 20c0 3 6 5 13 5h1"/>
          <g stroke="var(--highlight)"><circle cx="31" cy="31" r="10"/><path d="m26 31 3.5 3.5 6-7"/></g>
        </g>,
        <g key="delivery">
          <path d="M7 12v-2a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v2M4 16l15 9a6 6 0 0 0 6 0l15-9M4 16v18a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3V16"/>
          <path stroke="var(--highlight)" d="m17 15 3.5 3.5L27 12"/>
        </g>,
      ][index]}
    </svg>
  );
}

function Process() {
  return (
    <section id="our-process" tabIndex={-1} className={sections.process} aria-labelledby="process-heading">
      <div data-cp-wrap>
        <div className={sections.heading}>
          <SectionTitle id="process-heading" label="Our process">A clear path from brief to delivery</SectionTitle>
          <p>We agree on scope and quality criteria up front, then review each output and report progress at agreed points.</p>
        </div>
        <ol className={sections.steps}>
          {process.map(([title, description], i) => (
            <li key={title}>
              <div className={sections.route} aria-hidden="true">
                <span><ProcessIcon index={i}/></span>
                <b>0{i + 1}</b>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CaseStudies() {
  if (!caseStudies.length) return null;
  return (
    <section id="case-studies" tabIndex={-1} className={sections.cases} aria-labelledby="cases-heading">
      <div data-cp-wrap>
        <div className={sections.heading}>
          <SectionTitle id="cases-heading" label="Case studies">How clients improved their operations</SectionTitle>
          <Link className={sections.more} href="/case-studies">View all case studies <SectionArrow/></Link>
        </div>
        <div className={sections.grid}>
          {caseStudies.map(({slug, industry, value, outcome, image}) => (
            <article className={sections.study} key={slug}>
              <Link href={`/case-studies/${slug}`}>
                <div className={sections.art}>
                  <Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1660px) 30vw, 464px"/>
                </div>
                <div className={sections.result}>
                  <div className={sections.industry}>{industry}</div>
                  <h3><strong>{value}</strong> {outcome}</h3>
                  <span className={sections.read}>Read case study <SectionArrow/></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section id="insights" tabIndex={-1} className={sections.insights} aria-labelledby="insights-heading">
      <div data-cp-wrap>
        <div className={sections.heading}>
          <SectionTitle id="insights-heading" label="Insights">Practical ideas for everyday operations</SectionTitle>
          <Link className={sections.more} href="/blog">Browse all insights <SectionArrow/></Link>
        </div>
        <div className={sections.grid}>
          {insights.map(post => (
            <article key={post.slug} className={sections.article}>
              <Link href={`/blog/${post.slug}`}>
                <div className={sections.cover}>
                  <Image src={post.img || post.smallImg} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1660px) 30vw, 464px"/>
                </div>
                <div className={sections.category}>{post.category || 'Insight'}</div>
                <h3>{post.title}</h3>
                <div className={sections.byline}>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                  <SectionArrow/>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectFAQ() {
  return (
    <section id="faq" tabIndex={-1} className={sections.faq} aria-labelledby="home-faq-title">
      <div data-cp-wrap className={sections.answers}>
        <div className={sections.intro}>
          <SectionTitle id="home-faq-title" label="Project FAQ">Answers before your project begins</SectionTitle>
          <p>Find out how we protect data, check accuracy and set up a pilot for your workflow.</p>
          <CTA bright>Contact our team</CTA>
        </div>
        <div className={sections.questions}>
          {faq.map(([question, answer], i) => (
            <details key={question} name="project-questions" open={i === 0}>
              <summary>{question}<span aria-hidden="true"/></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><BackToTop homeProgress/><Header overlay/><div className={styles.home}><main data-home-page><HomeHero/>
<section id="our-services" tabIndex={-1} aria-labelledby="services-heading" className={styles.section}><div className={styles.wrap}>
  <Heading id="services-heading" label="OUR SERVICES" title="Data and back-office outsourcing services">Choose a single verification task or a dedicated review team. We validate business records, check AI output and return corrected data with any unresolved questions.</Heading>
  <div className={`${styles.serviceGrid} ${styles.industryGrid}`}>
    {homeServices.map(({title, link, image, imageIndex, desc}) => (
      <article className={styles.industryOverlay} data-service={imageIndex} key={link}>
        <Link href={link} className={styles.industryLink}>
          <Image src={image || `/images/home-services/service-${imageIndex + 1}.webp`} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"/>
          <div className={styles.industryContent}>
            <h3>{title}</h3><p>{desc}</p>
            <span className={styles.industryAction}>Explore service <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
      </article>
    ))}
  </div>
  <TopicBanner label="SPECIALIST OUTSOURCING" title="Need help scoping a workflow?" href="/contact-us" action="Talk through your requirements"/></div>
</section>

<section className={`${styles.section} ${styles.company} ${styles.premiumCompany}`} aria-labelledby="company-heading"><div className={styles.wrap}>
  <div className={styles.companyGrid}>
    <CompanyReveal className={`${styles.companyReveal} ${styles.companyVisualHeading}`}>
      <span className={styles.sectionLabel}>OUR COMPANY</span>
      <h2 id="company-heading">A delivery partner built around your workflow</h2>
    </CompanyReveal>
    <CompanyReveal className={`${styles.companyReveal} ${styles.companyVisual}`}>
      <div className={styles.companyPhoto}><Image src="/images/about/home-company-v4.webp" alt="Office team reviewing operational data together" fill sizes="(max-width: 900px) 100vw, 45vw"/></div>
      <div className={styles.companyBadge}><strong>17+ years</strong><span>Of outsourcing experience</span></div>
    </CompanyReveal>
    <CompanyReveal className={`${styles.companyReveal} ${styles.companyCopy}`}>
      <p className={styles.companyLead}>Based in Gandhinagar, India, Computyne provides business process outsourcing services to teams worldwide.</p>
      <p className={styles.companyBody}>Since 2009, our teams have handled data processing, document checks and research. Before the first batch, we agree who handles exceptions, how to measure accuracy and when to deliver each file.</p>
      <div className={styles.companyPillars}>
        {[
          ['Flexible capacity', 'Add specialist support without hiring for every role.', 'fa-chart-line'],
          ['Your team stays focused', 'Hand off repeatable tasks so your people can work on priorities.', 'fa-bullseye'],
          ['Time-zone alignment', 'Communication and delivery that match your working hours.', 'fa-globe'],
          ['Secure by design', 'ISO 27001:2022 certified processes for sensitive data.', 'fa-shield-halved'],
        ].map(([title, description, icon]) => <div key={title}><span aria-hidden="true"><i className={`fa-solid ${icon}`}/></span><div><h3>{title}</h3><p>{description}</p></div></div>)}
      </div>
      <div className={styles.companyActions}>
        <CTA scrollTarget="our-process" bright>See how we work</CTA>
        <Link className={styles.companyContactLink} href="/contact-us" data-scroll-target="home-quote" data-quote-intent="consult">Talk to our team</Link>
      </div>
    </CompanyReveal>
  </div>
</div>
</section>

<section id="industries" className={styles.section}><div className={styles.wrap}>
  <Heading label="INDUSTRY EXPERTISE" title="Operational support, shaped to your industry">The records and checks vary by sector. Explore support for property, freight, ecommerce, finance, healthcare and more.</Heading>
  <div className={styles.industryGrid}>{homepageIndustries.map(x=><article key={x.url} className={styles.industryOverlay} data-industry={x.url}><Link href={x.url} className={styles.industryLink}><Image src={industryImages[x.url]||x.img} alt="" fill sizes="(max-width: 760px) 95vw, (max-width: 1100px) 44vw, 22vw"/><div className={styles.industryContent}><h3>{x.title}</h3><p>{x.desc}</p><span className={styles.industryAction}>Explore industry <span aria-hidden="true">↗</span></span></div></Link></article>)}</div></div>
</section>

<Process/>
<CaseStudies/>
<ClientStories items={reviews}/>
<Insights/>
<ProjectFAQ/>

<ServiceQuoteForm id="home-quote" panelId="quote-request" config={homeEnquiry}/>
</main></div><Footer/></>}
