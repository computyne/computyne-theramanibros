import Icon from "./HireIcon";
import s from "./design.module.css";
export function HireHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}
// Original, illustrative graphics. No live system, client information or performance claims.
export function HireHeroArt(){return <figure className={s.automationHero} aria-hidden="true">
 <div className={s.staffBar}><span className={s.artLogo}><Icon name="spark" size={24}/></span><div><strong>Automation control centre</strong></div><span className={s.artTag}>DESIGN / RUN / REVIEW</span></div>
 <div className={s.autoCanvas}>
  <div className={s.autoLaneTitle}><span>01 / INCOMING WORK</span><span>EVENT-DRIVEN</span></div>
  <div className={s.autoSources}>{[["mail","Inbox"],["document","Documents"],["entry","Business apps"]].map(([icon,label])=><div key={label}><Icon name={icon} size={20}/><span>{label}</span></div>)}</div>
  <div className={s.autoDown}><span/><Icon name="arrow" size={16}/><span/></div>
  <div className={s.autoAgent}><span className={s.autoCore}><Icon name="spark" size={32}/></span><div><small>02 / ORCHESTRATION</small><strong>AI agent + workflow rules</strong><p>Retrieve context · Select approved tools</p></div><span className={s.autoPill}>SCOPED</span></div>
  <div className={s.autoDown}><span/><Icon name="arrow" size={16}/><span/></div>
  <div className={s.autoDecision}><Icon name="review" size={24}/><div><strong>03 / Validate before action</strong><small>Permissions, schema and business rules</small></div></div>
  <div className={s.autoBranch}>
   <div className={s.autoPath}><span className={s.autoPathTag}><Icon name="check" size={14}/> ROUTINE</span><strong>Approved action</strong><small>Update record or route task</small></div>
   <div className={`${s.autoPath} ${s.autoPathReview}`}><span className={s.autoPathTag}><Icon name="flag" size={14}/> EXCEPTION</span><strong>Human review</strong><small>Resolve or decline action</small></div>
  </div>
  <div className={s.autoFooter}><Icon name="lock" size={16}/><span>Permission checks</span><i/><Icon name="list" size={16}/><span>Run trace</span><i/><Icon name="review" size={16}/><span>Client approval</span></div>
 </div>
 </figure>}
export function HireOverviewArt(){return <figure className={`${s.overviewArt} ${s.automationOverview}`} aria-hidden="true">
 <div className={s.staffBar}><span className={s.artLogo}><Icon name="invoice" size={24}/></span><div><strong>Invoice exception workflow</strong></div></div>
 <div className={s.autoOverviewBody}>
  <div className={s.autoExampleHead}><div><span>RUN / EXAMPLE-042</span><strong>Document received</strong></div><span className={s.autoReviewLabel}><Icon name="flag" size={15}/> Needs review</span></div>
  <div className={s.autoTimeline}>{[["document","Receive invoice","File and reference captured","Complete"],["spark","Extract fields","Supplier, invoice ID and amount","Complete"],["review","Validate record","Purchase order reference missing","Review"],["team","Route to finance","Authorised owner checks source","Pending"],["entry","Update ERP","Only after approval","Blocked"]].map(([icon,title,desc,status])=><div className={s.autoTimelineRow} key={title}><span className={s.autoTimelineIcon}><Icon name={icon} size={20}/></span><div><strong>{title}</strong><small>{desc}</small></div><span className={`${s.autoStatus} ${status==='Complete'?s.autoDone:status==='Review'?s.autoWait:s.autoPending}`}>{status}</span></div>)}</div>
  <div className={s.autoEvidence}><Icon name="review" size={21}/><div><strong>No automatic payment</strong><small>Missing evidence stops the update until an authorised reviewer resolves it.</small></div></div>
 </div>
 </figure>}
export function RecordArt({type,large=false}){
 const info={invoice:["Invoice intake","Matching rules","ERP review"],document:["Resume source","Structured profile","ATS handover"],entry:["Source records","Data checks","Clean dataset"],list:["Raw samples","Defined labels","Label QA"],prompt:["Task brief","Prompt variants","Evaluation"],science:["Source data","Model or report","Validation"]}[type]||["Input","Workflow","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
