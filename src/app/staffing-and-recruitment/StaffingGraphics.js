import React from 'react';
import Icon from './StaffingIcon';
import s from './staffing.module.css';
const blue='#176bad',teal='#008577',violet='#6941b9',amber='#b85a15';
const colors=[blue,amber,teal,violet,'#465db9','#aa527e'];
export function Tile({name,index=0}){return <span aria-hidden="true" className={s.tile} style={{'--tone':colors[index%colors.length]}}><Icon name={name}/></span>}

const flatColours=['#1679b3','#7851bd','#008478','#b85d1e','#087e84'];
function FlatLabel({icon,label,tone}){return <div className={s.flatNode} style={{'--node-tone':tone}}><span className={s.flatNodeIcon}><Icon name={icon} size={23}/></span><span>{label}</span></div>}
function FlatFlow({nodes}){return <div className={s.flatFlow}>{nodes.map(([icon,label,tone],i)=><React.Fragment key={label}>{i>0&&<span className={s.flatConnector}><Icon name="arrow" size={14}/></span>}<FlatLabel icon={icon} label={label} tone={tone}/></React.Fragment>)}</div>}
function FlatChecklist({items}){return <div className={s.flatChecklist}>{items.map(([label,status])=><div className={s.flatCheckRow} key={label}><span className={status==='review'?s.flatReview:s.flatCheck}><Icon name={status==='review'?'help':'check'} size={13}/></span><span>{label}</span></div>)}</div>}
const fSpecs={
 'step-0':['Scope & baseline','target',0],'step-1':['Design & controls','sliders',1],'step-2':['Representative pilot','verify',2],'step-3':['Transition & operate','invoice',3],'step-4':['Measure & improve','chart',4],
 'model-0':['Fixed project','target',0],'model-1':['Recurring processing','clock',3],'model-2':['Dedicated capacity','user',2],'model-3':['Hybrid automation','ai',1],
 'payroll-0':['Approved time','clock',0],'payroll-1':['Validate payroll inputs','verify',1],'payroll-2':['Prepare records','invoice',2],'payroll-3':['Reconcile & escalate','report',3]
};
export function FlatStaffingGraphic({kind}){const [label,icon,toneIndex]=fSpecs[kind];const tone=flatColours[toneIndex];let art;
 const band=(text,name='verify')=><div className={s.flatBand}><Icon name={name} size={15}/>{text}</div>;
 const flow=(nodes)=><FlatFlow nodes={nodes.map(([ic,l],i)=>[ic,l,flatColours[i]])}/>;
 const split=(ic,l,items)=><div className={s.flatSplit}><div className={s.flatFocus}><Icon name={ic} size={37}/><span>{l}</span></div><FlatChecklist items={items}/></div>;
 switch(kind){
 case 'step-0':art=split('target','Baseline',[['CV queues'],['Pay cut-offs'],['Current ownership']]);break;
 case 'step-1':art=<>{flow([['layers','Sources'],['sliders','Rules'],['lock','Roles']])}{band('Agree review controls')}</>;break;
 case 'step-2':art=split('report','Sample pack',[['CV layout'],['Approved hours'],['Missing approval','review']]);break;
 case 'step-3':art=<>{flow([['user','Assign'],['entry','Process'],['verify','Review']])}{band('Client retains approval')}</>;break;
 case 'step-4':art=<div className={s.flatSplit}><div className={s.flatBars}><div className={s.flatBarGroup}>{[39,69,49,78,67].map((h,i)=><i key={i} style={{height:`${h}%`,background:flatColours[i]}}/>)}</div><span>Review trends</span></div><FlatChecklist items={[["Quality sample"],["Queue age"],["Rework",'review']]}/></div>;break;
 case 'model-0':art=split('report','CV batch',[['Defined template'],['Acceptance checks'],['Handover']]);break;
 case 'model-1':art=<><div className={s.flatCalendar}>{['M','T','W','T','F','S','S'].map((d,i)=><div key={i}><span>{d}</span><i className={[1,3,4].includes(i)?s.flatCalendarActive:''}>{[1,3,4].includes(i)&&<Icon name="check" size={12}/>}</i></div>)}</div>{band('Recurring pay-cycle queues','clock')}</>;break;
 case 'model-2':art=<><div className={s.flatPeople}>{['Prepare','Review','Oversee'].map((l,i)=><FlatLabel key={l} icon="user" label={l} tone={flatColours[i]}/>)}</div>{band('Dedicated managed team','layers')}</>;break;
 case 'model-3':art=<>{flow([['ai','Automate'],['verify','Human QA'],['database','Exchange']])}{band('Controlled hybrid delivery')}</>;break;
 case 'payroll-0':art=<><div className={s.flatCalendar}>{['M','T','W','T','F','S','S'].map((d,i)=><div key={i}><span>{d}</span><i className={i<5?s.flatCalendarActive:''}>{i<5&&<Icon name="check" size={12}/>}</i></div>)}</div>{band('Match worker & assignment','clock')}</>;break;
 case 'payroll-1':art=split('verify','Rate checks',[['Approved hours'],['Rate reference'],['Missing approval','review']]);break;
 case 'payroll-2':art=<>{flow([['invoice','Inputs'],['entry','Draft billing'],['report','Pay records']])}{band('Payroll owner reviews')}</>;break;
 case 'payroll-3':art=split('report','Reconcile',[['Pay-run totals'],['Billing record'],['Escalate mismatch','review']]);break;
 }
 return <div className={s.flatStaffing} style={{'--flat-tone':tone}} aria-hidden="true" data-flat-staffing={kind}><div className={s.flatHeader}><span><Icon name={icon} size={15}/>{label}</span><span className={s.flatHeaderDots}><i/><i/><i/></span></div><div className={s.flatMain}>{art}</div></div>
}


const topicFlows = {
  'impact-cost': [['user','Recruiter time'], ['report','CV preparation']],
  'impact-quality': [['clock','Approved hours'], ['verify','Payroll checks']],
  'impact-growth': [['layers','Work queues'], ['chart','Delivery reporting']],
  'case-cv': [['report','Source CVs'], ['entry','Branded Word and PDF']],
  'case-intake': [['entry','Handshake resumes'], ['database','Structured ATS records']],
  'related-0': [['invoice','Invoices'], ['verify','Verified fields']],
  'related-1': [['report','Forms'], ['entry','Captured fields']],
  'related-2': [['layers','Documents'], ['database','Extracted data']],
  'related-3': [['database','Records'], ['verify','Validated data']],
  'related-4': [['user','Assistants'], ['clock','Queue support']],
  faq: [['help','Service scope'], ['lock','Data controls'], ['target','Pilot setup']],
  closing: [['report','Process scope'], ['target','Pilot criteria'], ['verify','Reviewed outputs']]
};

export function TopicGraphic({kind, nodes = topicFlows[kind]}) {
  return (
    <div className={s.topicGraphic} aria-hidden="true">
      <FlatFlow nodes={nodes.map(([icon, label], index) => [icon, label, flatColours[index]])}/>
    </div>
  );
}

function RecordCard({title,icon='user',tone='blue',fields=[],className=''}){
 return <div className={`${s.recordCard} ${s[tone+'Record']} ${className}`}><div className={s.recordHeader}><Icon name={icon} size={19}/><span>{title}</span></div><div className={s.recordBody}><div className={s.recordIdentity}><span><Icon name={icon} size={27}/></span><div><i/><i/></div></div>{fields.length?<ul>{fields.map(f=><li key={f}>{f}<Icon name="check" size={15}/></li>)}</ul>:<div className={s.recordLines}><i/><i/><i/><i/></div>}</div></div>
}
export function RecruitmentOverviewGraphic(){
 const nodes=[['verify','Validation','teal'],['database','ATS update','violet'],['clock','Time logs','blue'],['card','Payroll prep','amber']];
 return <div className={s.recruitmentOverviewGraphic} role="img" aria-label="Candidate documents and timesheets pass through validation, authorised ATS updates and payroll preparation to reviewed operational outputs."><div aria-hidden="true" className={s.overviewGraphicInner}><div className={s.overviewGraphicTitle}><span>RECRUITMENT &amp; PAYROLL</span><span className={s.diagramStatus}><Icon name="verify" size={16}/> Review gates</span></div><div className={s.overviewFlow}><RecordCard title="Source records" tone="blue"/><span className={s.overviewArrow}><Icon name="arrow" size={24}/></span><div className={s.overviewNodes}>{nodes.map(([icon,label,tone])=><div className={`${s.overviewNode} ${s[tone+'Node']}`} key={label}><Icon name={icon} size={30}/><span>{label}</span></div>)}</div><span className={s.overviewArrow}><Icon name="arrow" size={24}/></span><div className={`${s.recordCard} ${s.tealRecord} ${s.deliveryRecord}`}><div className={s.recordHeader}><Icon name="verify" size={19}/> Delivery</div><div className={s.recordBody}><ul>{['CV','ATS','Pay inputs'].map(label=><li key={label}>{label}<span className={s.recordTick}><Icon name="check" size={13}/></span></li>)}</ul></div></div></div><div className={s.overviewGraphicFoot}><Icon name="layers" size={21}/><strong>Connected back-office workflows</strong><span>Source checks · Human review · Controlled handover</span></div></div></div>
}
