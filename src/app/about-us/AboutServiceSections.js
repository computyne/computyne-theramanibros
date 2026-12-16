import {ClientOutcomes} from '../_data-services-shared/DataSections';
import data from '../_data-services-shared/design.module.css';
import StaffingSolutions from '../staffing-and-recruitment/StaffingSolutions';
import StaffingFaq from '../staffing-and-recruitment/StaffingFaq';
import {TopicGraphic} from '../staffing-and-recruitment/StaffingGraphics';
import Icon from '../staffing-and-recruitment/StaffingIcon';
import t from '../staffing-and-recruitment/staffing.module.css';
import ServiceQuoteForm from '@/components/shared/ServiceQuoteForm/ServiceQuoteForm';
import d from './companyProfile.json';
import a from './companyDesign.module.css';
import s from './profile.module.css';

const steps = [
  ['Approved sources', 'Collect records', 'Verify sources', 'Structured data'],
  ['Source records', 'Standardise fields', 'Review exceptions', 'Clean records'],
  ['Incoming files', 'Extract fields', 'Check against source', 'Indexed output'],
  ['Define the role', 'Agree the scope', 'Onboard the specialist', 'Review delivery'],
  ['Source media', 'Apply guidelines', 'Review labels', 'Labelled dataset'],
  ['Input records', 'Map fields', 'Check outputs', 'System handover'],
];
const faqGroups = [
  {label:'Company', indices:[0,1,2]}, {label:'Delivery', indices:[3,6]},
  {label:'Security & systems', indices:[4,5]}, {label:'Pilot projects', indices:[7]},
];

export function Heading({label, title, intro}) {
  return <header className={s.heading}>
    <span className={s.kicker}>{label}</span>
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
  </header>;
}

export function Capabilities() {
  const items = d.capabilities.services.map(v => ({
    title:v.heading, text:v.description, bullets:v.items, url:v.link.href, label:v.link.label,
    outcome:<div key={v.link.href} className={a.deliverable}>
      <strong><Icon name="verify" size={22}/>What you receive</strong>
      <p>{v.outcome}</p>
    </div>,
  }));
  return <div className={t.shell}><section data-cp-section id="capabilities" className={[t.section,t.light,s.light].join(' ')}>
    <div className={`${t.wrap} ${a.pageWidth}`}>
      <Heading label="What we do" title={d.capabilities.heading} intro={d.capabilities.intro}/>
      <StaffingSolutions items={items} steps={steps} highlights={[]} primaryAction
        icons={['search','database','report','user','ai','layers']}
        tabLabel="Computyne services" workflowLabel="How the service works"/>
    </div>
  </section></div>;
}

export function OutcomesAndContact() {
  return <>
    <div className={[data.scope,data.shell,a.outcomes].join(' ')}>
      <ClientOutcomes id="outcomes" {...d.outcomes}/>
    </div>
    <div className={t.shell}>
    <section data-cp-section id="faq" className={[t.section,s.light].join(' ')}><div className={[t.wrap,t.faqGrid,a.pageWidth].join(' ')}>
      <div className={t.faqLead}><Heading label="Frequently asked questions" title="Get to know Computyne"/>
        <div className={t.faqArt}><TopicGraphic kind="faq"/></div></div>
      <div className={t.faqRight}><StaffingFaq items={d.faq.map(([question,answer]) => ({question,answer}))} groups={faqGroups}/></div>
    </div></section>
  </div><div className={`${t.quoteScope} ${a.contactWidth}`}><ServiceQuoteForm id="quote-request" config={{
    sourcePage:'/about-us', service:'BPO and data outsourcing', defaultIntent:'consult',
    eyebrow:'Contact Computyne', title:d.conversation[0], intro:d.conversation[1],
    intents:[{value:'consult',label:'Consultation'},{value:'pilot',label:'Pilot project'}],
    contactPhone:'+1 402-513-7304', submitLabel:'Send enquiry',
    messagePlaceholder:'Describe your workflow, expected volumes and the outputs you need.',
  }}/></div></>;
}
