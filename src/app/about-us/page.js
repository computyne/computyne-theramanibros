import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import BackToTop from '@/components/shared/others/BackToTop';
import Icon from '../staffing-and-recruitment/StaffingIcon';
import {Capabilities, Heading, OutcomesAndContact} from './AboutServiceSections';
import a from './companyDesign.module.css';
import JsonLd from '@/components/seo/JsonLd';
import getTeamMembers from '@/libs/getTeamMembers';
import d from './companyProfile.json';
import {CompanyHero} from '../HomeHero';
import {aboutArtwork, aboutMetadata, aboutSchema} from './aboutSeo';
import s from './profile.module.css';

export const metadata = aboutMetadata;


function Section({id, tone, children}) {
  return <section data-cp-section id={id} className={[s.page, s.section, tone].filter(Boolean).join(' ')}><div className={s.wrap}>{children}</div></section>;
}
function Bullets({items}) {
  return <ul className={s.bullets}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function IllustratedEntries({items, icons, layout}) {
  return <dl className={layout}>{items.map(([title, detail],i) =>
    <div key={title}><dt><span className={a.symbol} aria-hidden="true"><Icon name={icons[i]} size={23}/></span>{title}</dt>
      <dd>{detail}</dd></div>)}</dl>;
}

function Flow({nodes}) {
  return <div className={a.flow} aria-hidden="true">{nodes.map(([icon, label]) =>
    <div key={label}><span><Icon name={icon} size={24}/></span><b>{label}</b></div>)}</div>;
}

export default function About() {
  return <><JsonLd id="about-schema" schema={aboutSchema}/><Header overlay/><BackToTop/>
    <main className={s.about} lang="en-GB">
      <CompanyHero
        titleId="about-title"
        artwork={aboutArtwork}
        eyebrow={<nav className={s.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span></nav>}
        heading={<>Computyne: A Global{' '}<span>BPO and Data</span>{' '}<em>Outsourcing Company</em></>}
        intro={d.hero.summary}
        primary={{label: 'Talk to an Expert', target: 'quote-request', intent: 'consult'}}
        secondary={{label: 'Explore Services', target: 'capabilities'}}
        note={d.hero.tagline}
        firstCredential={{value: '2009', label: 'Year Established', icon: 'layers'}}
        highlights={d.hero.trust.slice(1)}
      />

      <Section id="company">
        <div className={s.companyFeature}>
          <figure className={s.featurePhoto}><Image src="/images/about/home-company-v4.webp" alt="Colleagues reviewing a report together" fill sizes="(max-width: 760px) 92vw, 39vw"/></figure>
          <div><Heading label="Who we are" title={d.company.heading}/>{d.company.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
        </div>
        <div className={a.story}>
          <div className={a.founding}><div className={a.orbit} aria-hidden="true"><i/><i/><i/></div>
            <div><span>Our journey since</span><strong>2009</strong></div></div>
          <div className={a.storyCopy}>
            <Heading label="Our story and principles" title={d.story.heading}/>
            {d.story.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
        </div>
        <IllustratedEntries layout={a.principles} items={d.story.principles} icons={['target','network','verify']}/>
        <div className={a.values}><h3>Values that guide our work</h3>
          <IllustratedEntries layout={a.facets} items={d.story.values} icons={['lock','user','target','ai','network','chart']}/></div>
      </Section>
      <Capabilities/>
      <Section id="people" tone={a.peopleSection}>
        <Heading label="Our people and reach" title={d.people.heading} intro={d.people.intro}/>
        <h3 className={a.ruled}>Our leadership</h3>
        <div className={a.leaders}>{getTeamMembers().map(m => <article key={m.id}>
          <div className={a.portrait} data-leader={m.id}><Image src={m.img} alt={m.name} fill sizes="(max-width: 760px) 92vw, 28vw"/></div>
          <div className={a.byline}><div><h4>{m.name}</h4><p>{m.desig}</p></div>
            <a href={m.linkedin} aria-label={m.name+' on LinkedIn'}>in</a></div>
        </article>)}</div>
        <div className={a.experience}><h3>Computyne in numbers</h3>
          <dl>{d.people.metrics.map(([value,label]) => <div key={label}><dt>{value}</dt>
            <dd><strong>{label}</strong></dd></div>)}</dl>
          <small>{d.people.footnote}</small></div>
        <div className={a.reach}>
          <div className={a.atlas} aria-label="Delivery from Gandhinagar, India to international markets" role="img">
            <div className={a.globe} aria-hidden="true"><i/><i/><i/><b/></div>
            <span className={a.hub}>Gandhinagar, India</span>
            <div className={a.markets} aria-hidden="true">{['North America','Europe','Asia Pacific','Gulf region'].map(region => <span key={region}>{region}</span>)}</div>
          </div>
          <div><h3>{d.people.reach[0]}</h3><p>{d.people.reach[1]}</p></div>
        </div>
      </Section>
      <Section id="industries" tone={a.industryBand}>
        <Heading label="Industries we support" title="Outsourcing by industry" intro={d.people.industryIntro}/>
        <div className={a.industryList}>{d.people.industries.map(([name,desc,href],i) => <Link href={href} key={href}>
          <span className={a.symbol}><Icon name={['home','truck','box','monitor','invoice','bolt','medical','user'][i]} size={22}/></span>
          <h3>{name}</h3><p>{desc}</p><span className={a.industryArrow} aria-hidden="true"><Icon name="arrow" size={17}/></span>
        </Link>)}</div>
      </Section>

      <Section id="delivery" tone={s.dark}><div className={s.processLayout}>
        <div className={s.processIntro}><Heading label="How we work" title={d.transition.heading} intro={d.transition.intro}/><Image src="/images/about/mission.webp" width={720} height={460} sizes="(max-width: 760px) 90vw, 34vw" alt="Specialists reviewing operational data"/></div>
        <ol className={s.steps}>{d.transition.stages.map((v,i) => <li key={v.heading}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
          <div><h3>{v.heading}</h3><p>{v.description}</p></div><Bullets items={v.items}/></li>)}</ol></div>
      </Section>
      <Section id="security">
        <Heading label="Delivery and security" title={d.security.heading} intro={d.security.intro}/>
        <div className={a.environments}>{d.security.models.map((v,i) => <article key={v.heading}>
          <Flow nodes={i ? [['report','Agreed inputs'],['lock','Controlled access'],['database','Managed systems']] : [['user','Delivery team'],['lock','Approved access'],['monitor','Client systems']]}/>
          <div><h3>{v.heading}</h3><p>{v.description}</p><ul>{v.items.map(item => <li key={item}><Icon name="check" size={16}/>{item}</li>)}</ul></div>
        </article>)}</div>
        <div className={a.governance}><div className={a.securityIntro}><span className={a.shield}><Icon name="verify" size={42}/></span>
          <h3>{d.security.governance[0]}</h3><p>{d.security.governance[1]}</p></div>
          <IllustratedEntries layout={a.controls} items={d.security.controls} icons={['lock','database','verify','sliders','report','clock']}/></div>
      </Section>
      <Section id="partnership" tone={a.partnership}>
        <Heading label="Engagement models" title={d.partnership.heading} intro={d.partnership.intro}/>
        <IllustratedEntries layout={a.models} items={d.partnership.models} icons={['box','clock','user','target']}/>
      </Section>
      <OutcomesAndContact/>
    </main><Footer/></>;
}
