import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";

export function HireHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}
export function HireHeroArt(){
 const inputs=[["mail","Inbox & follow-ups"],["assistant","Calendar & tasks"],["cart","Business operations"]];
 return <figure className={s.entryHeroArt} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="assistant" size={22}/></span><div><strong>Virtual assistant workspace</strong><small>Daily support, managed from brief to handover</small></div><span className={s.artTag}>WORKFLOW</span></div>
  <div className={s.entryArtBody}>
   <div className={s.entrySourceLabel}>YOUR DAILY PRIORITIES</div>
   <div className={s.entrySources}>{inputs.map(([icon,label])=><div key={label}><Icon name={icon} size={22}/><b>{label}</b></div>)}</div>
   <div className={s.entryJoin}><i/><i/><i/></div>
   <div className={s.entryWorkstation}>
    <div className={s.entryWorkHeader}><span className={s.entryAvatar}><Icon name="team" size={24}/></span><div><span>YOUR DEDICATED VA</span><strong>Organise, execute, follow up</strong></div><span className={s.entryState}><i/>Managed</span></div>
    <div className={s.entryTaskGrid}>{[["list","Prioritise tasks"],["assistant","Complete work"],["flag","Escalate issues"]].map(([icon,label],i)=><div key={label}><Icon name={icon} size={19}/><span>{label}</span><small>{String(i+1).padStart(2,"0")}</small></div>)}</div>
   </div>
   <div className={s.entryDown}/>
   <div className={s.entryOutput}><span className={s.entryAvatar}><Icon name="review" size={23}/></span><div><strong>Organised daily operations</strong><small>Completed tasks · Updated systems · Clear handover</small></div><Icon name="check" size={23}/></div>
   <div className={s.entryArtFoot}>{["Agreed priorities","Task reviews","Client approvals"].map(label=><span key={label}><Icon name="check" size={14}/>{label}</span>)}</div>
  </div>
 </figure>;
}
export function HireOverviewArt(){
 const lanes=[{title:"To do",icon:"list",tasks:[["mail","Prepare inbox digest","Morning priority"],["assistant","Arrange team meeting","Confirm availability"]]}, {title:"In progress",icon:"clock",tasks:[["research","Research prospects","Check sources"],["cart","Update order tracker","Check status"]]}, {title:"Ready for review",icon:"review",tasks:[["document","Draft client reply","Needs approval"],["check","Weekly task summary","Ready to share"]]}];
 return <figure className={`${s.overviewArt} ${s.vaOverview}`} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="list" size={22}/></span><div><strong>Daily delegation board</strong><small>Assistant task handover</small></div></div>
  <div className={s.vaBoardBody}>
   <div className={s.vaBoardTop}><span><Icon name="assistant" size={17}/> Your agreed task queue</span><span>EXAMPLE</span></div>
   <div className={s.vaLanes}>{lanes.map((lane,i)=><div key={lane.title} className={s.vaLane}><div className={s.vaLaneHead}><Icon name={lane.icon} size={15}/><strong>{lane.title}</strong></div>{lane.tasks.map(([icon,title,note],j)=><div key={title} className={s.vaTask}><Icon name={icon} size={19}/><strong>{title}</strong><small className={i===2&&j===0?s.vaApproval:""}>{note}</small></div>)}</div>)}</div>
   <div className={s.entryReviewNote}><Icon name="flag" size={21}/><div><strong>Your assistant prepares. You approve.</strong><small>Decisions outside the agreed task scope stay with your team.</small></div></div>
  </div>
 </figure>;
}
export function RecordArt({type,large=false}){
 const info={house:["Property sources","Listing records","Verification"],cart:["Product records","Catalogue updates","Listing checks"],entry:["Business records","Structured data","Field checks"],research:["Research brief","Verified sources","Research review"],review:["Existing records","Cleaned data","Validation"],document:["Research scope","Findings report","Source review"]}[type]||["Task brief","Work output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
