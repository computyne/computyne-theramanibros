import Link from 'next/link';
import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import BackToTop from '@/components/shared/others/BackToTop';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import JsonLd from '@/components/seo/JsonLd';
import {indiaOffice} from '@/data/offices';
import s from './contact.module.css';

const base='https://www.computyne.com', url=base+'/contact-us', hero='/images/contact-us/hero-v4.webp';
const title='Contact Us for Data, BPO & AI Solutions | Computyne';
const description='Request a free quote from Computyne for data services, business process outsourcing, AI workflows or a dedicated team. Share project volumes and timelines.';
export const metadata={metadataBase:new URL(base),title,description,alternates:{canonical:url},robots:{index:true,follow:true},openGraph:{type:'website',url,title,description,siteName:'Computyne',images:[{url:hero,width:1875,height:800,alt:'Conceptual 3D illustration of global business connectivity'}]},twitter:{card:'summary_large_image',title,description,images:[hero]}};
const faq = [
  ['How can I request a quote?', 'Complete the project enquiry form with your contact details, requirements, expected volumes and timeline.'],
  ['What services can I discuss?', 'Contact our team about data collection, data management, document processing, AI workflows and dedicated outsourcing teams.'],
  ['What should I include in my project brief?', 'Tell us what you receive, what you need back and how often the work arrives. For invoice processing, for example, include your monthly invoice count, the fields to capture, the output format and how you want exceptions handled.'],
  ['Can I start with a sample or pilot?', 'Ask for a sample or pilot in the message field. Describe a typical batch, the checks you want us to perform and how you will decide whether the results meet your requirements.'],
  ['How can I describe a project that involves confidential records?', 'Use fictional values to illustrate the fields and formats you need. Leave out names, account numbers and other confidential details. You can describe any access restrictions or handling requirements in the message.'],
  ['What happens after I submit my enquiry?', 'Our team reviews your requirements and discusses the scope, delivery model and next steps with you.'],
];
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'en',
      mainEntity: {'@id': base + '/#organization'},
      breadcrumb: {'@id': url + '#breadcrumb'},
      hasPart: {'@id': url + '#faq'},
    },
    {
      '@type': 'Organization', '@id': base + '/#organization', name: 'Computyne', url: base + '/',
      contactPoint: {'@type': 'ContactPoint', contactType: 'sales', email: 'info@computyne.com', telephone: '+1-402-513-7304'},
      address: {'@type': 'PostalAddress', streetAddress: indiaOffice.street, addressLocality: indiaOffice.city, postalCode: indiaOffice.postalCode, addressCountry: 'IN'},
    },
    {
      '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: base + '/'},
        {'@type': 'ListItem', position: 2, name: 'Contact Us', item: url},
      ],
    },
    {
      '@type': 'FAQPage', '@id': url + '#faq', isPartOf: {'@id': url + '#webpage'},
      mainEntity: faq.map(([name, text]) => ({
        '@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text},
      })),
    },
  ],
};

const enquiry = {
  service: 'Data, BPO & AI services',
  sourcePage: '/contact-us',
  defaultIntent: 'contact',
  messagePlaceholder: 'Describe the work, expected volumes and when you would like to start.',
};

function ContactBackdrop() {
  return <div className={s.backdrop} aria-hidden="true">
    <div className={s.atlas}>
      <div className={s.orbit}/>
      <div className={s.globe}>
        <div className={s.graticule}>
          {[24, 57, 86].map(width => <i key={width} style={{width: width + '%'}}/>)}
          {[20, 40, 60, 80].map(top => <b key={top} style={{top: top + '%'}}/>)}
        </div>
        <div className={s.land}><i className={s.america}/><i className={s.greenland}/><i className={s.southAmerica}/><i className={s.eurasia}/><i className={s.africa}/></div>
        <div className={s.route}><i/><b/></div>
      </div>
    </div>
  </div>;
}

function ContactIntro() {
  return <div className={s.intro}>
    <nav className={s.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact us</span></nav>
    <h1 id="contact-title">Tell us about <br/>your project.</h1>
    <p>Talk to Computyne about data services, business process outsourcing, AI workflows or a dedicated team.</p>
    <address className={s.introAddress}>
      <a className={s.locationLink}
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(indiaOffice.address)}`}
        target="_blank" rel="noopener noreferrer"
        aria-label={`Get directions to our India office at ${indiaOffice.address} (opens in a new tab)`}>
        <span className={s.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 10c0 5-7 10.5-7 10.5S5 15 5 10a7 7 0 0 1 14 0Z"/>
            <circle cx="12" cy="10" r="2.3"/>
          </svg>
        </span>
        <span className={s.locationText}>
          <strong>India office</strong>
          <span>{indiaOffice.street}</span>
          <span>{indiaOffice.locality}</span>
        </span>
        <svg className={s.locationArrow} viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 18 18 6M9 6h9v9"/>
        </svg>
      </a>
    </address>
    <div className={s.direct}>
      <a href="mailto:info@computyne.com">
        <span className={s.icon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg></span>
        <span><small>Email us</small><strong>info@computyne.com</strong></span>
      </a>
      <a href="tel:+14025137304">
        <span className={s.icon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M5 3h3l2 5-2.4 1.8a15 15 0 0 0 6.6 6.6L16 14l5 2v3a2 2 0 0 1-2.3 2A19 19 0 0 1 3 5.3 2 2 0 0 1 5 3Z"/></svg></span>
        <span><small>Call us</small><strong>+1 402-513-7304</strong></span>
      </a>
    </div>
    <a className={s.mobileQuote} href="/contact-us" data-scroll-target="quote-request">Go to the enquiry form <span aria-hidden="true">↓</span></a>
  </div>;
}

export default function Contact() {
  return <>
    <JsonLd id="contact-schema" schema={schema}/>
    <Header/>
    <BackToTop/>
    <main className={s.page}>
      <div className={s.lead}>
        <ContactBackdrop/>
        <ServiceQuoteForm id="home-quote" panelId="quote-request" introHeadingId="contact-title" config={enquiry}>
          <ContactIntro/>
        </ServiceQuoteForm>
      </div>

      <section id="faq" className={s.questions} aria-labelledby="questions-heading">
        <div className={s.faqLayout}>
          <div className={s.faqIntro}><div aria-hidden="true" className={s.conversation}><i/><b/></div><h2 id="questions-heading">Frequently asked questions</h2>
            <p>Explore our <Link href="/data-collection-services">data services</Link> and <Link href="/hire-resources">dedicated teams</Link>.</p>
            <p>See how we handle your details in our <Link href="/privacy-policy">enquiry privacy notice</Link>.</p>
          </div>
          <div className={s.answers}>{faq.map(([question,answer]) =>
            <details key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>
          )}</div>
        </div>
      </section>
    </main>
    <Footer/>
  </>;
}
