'use client';
import {useState} from 'react';
import s from './about.module.css';
const itemsDataEngagementModelsOne = [
	{
		title: "Fixed Budgeting",
		desc: "Eliminate cost overruns with fixed monthly pricing agreed upon before the project begins.",
		initActive: false,
	},
	{
		title: "Global Flexibility",
		desc: "We operate 24/7 to align with your local time zone. We can also scale resources up or down rapidly.",
		initActive: false,
	},
	{
		title: "Strategic Partnership",
		desc: "We act as partners to your organization to aid in better decision-making and superior results.",
		initActive: false,
	},
	{
		title: "Economies of Scale",
		desc: "For medium-to-high volume workflows, this model is significantly more economical than hourly billing.",
		initActive: false,
	},
	{
		title: "Rapid Deployment",
		desc: "We can deploy additional resources instantly to meet urgent project deadlines without administrative bottlenecks.",
		initActive: false,
	}
];

const itemsDataEngagementModelsTwo = [
	{
		title: "Pay-Per-Use",
		desc: "Enjoy maximum pricing flexibility by paying only for the volume processed as defined in the SLA.",
		initActive: false,
	},
	{
		title: "Cost Visibility",
		desc: "Gain total clarity on unit costs. This allows you to forecast expenses accurately as your business grows.",
		initActive: false,
	},
	{
		title: "Efficiency Savings",
		desc: "This model incentivizes efficiency. It reduces the cost per transaction and lowers your total cost of ownership.",
		initActive: false,
	},
];

const itemsDataSecurityInfrastructureOne = [
	{
		title: "Client Confidentiality",
		desc: "We respect strict anonymity. Your identity and data are never disclosed without explicit consent.",
		initActive: false,
	},
	{
		title: "Privacy Policy",
		desc: "Any contact information provided is used solely for business communication. We strictly adhere to anti-spam regulations and never share your details for personal use.",
		initActive: false,
	},
];

const itemsDataSecurityInfrastructureTwo = [
	{
		title: "Legal Safeguards",
		desc: "Every Computyne employee is contractually bound by strict Non-Disclosure Agreements (NDAs) and Non-Compete clauses to protect your intellectual property.",
		initActive: false,
	},
	{
		title: "Restricted Access",
		desc: "Our production facilities are strictly controlled. Biometric or card-based access ensures only authorized staff can enter specific work zones. We strictly prohibit unauthorized visitor entry.",
		initActive: false,
	},
	{
		title: "Logical Access Control",
		desc: "Workstations are locked down with individual user credentials. Staff access is restricted solely to the files and applications required for their specific tasks.",
		initActive: false,
	},
	{
		title: "Segregation of Duties",
		desc: "We define clear responsibilities for all staff members to ensure checks and balances. This eliminates conflicting roles.",
		initActive: false,
	},
	{
		title: "Secure Infrastructure",
		desc: "Our data servers are housed in a restricted zone accessible only to authorized IT administrators.",
		initActive: false,
	},
	{
		title: "Cybersecurity Defense",
		desc: "All networks, servers, and workstations are fortified with enterprise-grade firewalls and anti-malware systems. This prevents cyber threats and data breaches.",
		initActive: false,
	},
];


const steps=[['Identification','Map scope, volumes, current systems and business expectations.'],['Target operating model','Define responsibilities, KPIs, reporting and process improvements.'],['Strategic planning','Plan resources, infrastructure, milestones and phased migration.'],['Implementation','Deploy trained teams, document workflows and optimize delivery.'],['Monitoring & review','Validate quality, resolve issues and report progress regularly.']];
const tabs=[['The Transition Process','tji-worldwide'],['Engagement Models','tji-innovative'],['Data Security & Infrastructure','tji-check']];
function Features({items}){return <div className={s.featureGrid}>{items.map(({title,desc})=><article key={title}><span aria-hidden="true">✓</span><div><h4>{title}</h4><p>{desc}</p></div></article>)}</div>}
export default function WorkSection(){const [active,setActive]=useState(0);return <section className={`${s.section} ${s.work}`}><div className={s.wrap}><span className={s.workLabel}>ABOUT COMPUTYNE</span><h2>How We Work</h2><p>From secure onboarding to ongoing delivery, our outsourcing approach combines clear responsibilities, flexible pricing and structured quality controls.</p><div className={s.workStack}><div className={s.workControls}>{tabs.map(([title,icon],i)=><button key={title} type="button" id={'about-work-tab-'+i} aria-expanded={active===i} aria-controls={'about-work-panel-'+i} onClick={()=>setActive(i)} className={`${s.workHeading} ${active===i?s.activeWork:''}`}><span className={s.icon} aria-hidden="true"><i className={icon}/></span><span className={s.workTitle}>{title}</span><span className={s.workToggle} aria-hidden="true"/></button>)}</div>
<div id="about-work-panel-0" role="region" aria-labelledby="about-work-tab-0" hidden={active!==0} className={s.workBody}><div className={s.panelIntro}><h3>How do we transition your operations?</h3><p>We plan a structured migration of data management, KPO and BPO workflows around your business requirements.</p></div><div className={s.modelGrid}><article><h4>Client environment · Remote access</h4><p>Our team works within your network through secure remote desktop access. Data stays within your infrastructure and access is restricted to designated files and folders.</p></article><article><h4>Computyne environment · Secure server</h4><p>We provide a dedicated managed network at our facilities, with secure server access and strict authentication controls.</p></article></div><h3 className={s.subhead}>Our five-step transition framework</h3><div className={s.stepGrid}>{steps.map(([title,desc],i)=><article key={title}><span className={s.stepMark} aria-hidden="true">{i+1}</span><h4>{title}</h4><p>{desc}</p></article>)}</div></div>
<div id="about-work-panel-1" role="region" aria-labelledby="about-work-tab-1" hidden={active!==1} className={s.workBody}><div className={s.panelIntro}><h3>Which outsourcing engagement model fits your business?</h3><p>Choose dedicated capacity or output-based pricing according to your workload, budget and service requirements.</p></div><div className={s.modelGrid}><article><span className={s.modelTag}>DEDICATED CAPACITY</span><h3>Dedicated resource (FTE)</h3><p>A dedicated specialist or team extends your operations, with fixed monthly fees, agreed SLAs, regular reporting and a project manager for team engagements.</p><Features items={itemsDataEngagementModelsOne}/></article><article><span className={s.modelTag}>OUTPUT-BASED PRICING</span><h3>Volume-based pricing</h3><p>Pay per processed record or form under agreed SLAs. Tiered pricing suits predictable workloads; an FTE pilot can establish benchmarks first.</p><Features items={itemsDataEngagementModelsTwo}/></article></div></div>
<div id="about-work-panel-2" role="region" aria-labelledby="about-work-tab-2" hidden={active!==2} className={s.workBody}><div className={s.panelIntro}><h3>How does Computyne protect client data?</h3><p>Our ISO/IEC 27001:2022-certified information security management system and GDPR-aligned practices support confidentiality and controlled delivery.</p></div><h3 className={s.subhead}>Data protection commitment</h3><Features items={itemsDataSecurityInfrastructureOne}/><h3 className={s.subhead}>Operational and physical security</h3><Features items={itemsDataSecurityInfrastructureTwo}/></div></div></div></section>}
