import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";

export function HireHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}
export function HireHeroArt(){
 const sources=[["research","Company websites"],["document","Industry reports"],["entry","Approved databases"]];
 return <figure className={s.entryHeroArt} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="research" size={22}/></span><div><strong>Research intelligence workspace</strong><small>From online evidence to business-ready findings</small></div><span className={s.artTag}>WORKFLOW</span></div>
  <div className={s.entryArtBody}>
   <div className={s.entrySourceLabel}>APPROVED RESEARCH SOURCES</div>
   <div className={s.entrySources}>{sources.map(([icon,label])=><div key={label}><Icon name={icon} size={22}/><b>{label}</b></div>)}</div>
   <div className={s.entryJoin}><i/><i/><i/></div>
   <div className={s.entryWorkstation}>
    <div className={s.entryWorkHeader}><span className={s.entryAvatar}><Icon name="team" size={24}/></span><div><span>YOUR DEDICATED RESEARCHER</span><strong>Find, verify and structure</strong></div><span className={s.entryState}><i/>Managed</span></div>
    <div className={s.entryTaskGrid}>{[["research","Source discovery"],["review","Cross-check facts"],["flag","Flag evidence gaps"]].map(([icon,label],i)=><div key={label}><Icon name={icon} size={19}/><span>{label}</span><small>{String(i+1).padStart(2,"0")}</small></div>)}</div>
   </div>
   <div className={s.entryDown}/>
   <div className={s.entryOutput}><span className={s.entryAvatar}><Icon name="science" size={23}/></span><div><strong>Business-ready research</strong><small>Market briefs · Prospect lists · Competitor matrices</small></div><Icon name="check" size={23}/></div>
   <div className={s.entryArtFoot}>{["Source references","Quality review","Agreed refresh cycle"].map(label=><span key={label}><Icon name="check" size={14}/>{label}</span>)}</div>
  </div>
 </figure>;
}
export function HireOverviewArt(){
 const rows=[{title:"Company category",source:"Official company site",value:"B2B software",status:"Source checked",icon:"check"},{title:"Target market",source:"Published company profile",value:"United Kingdom",status:"Source checked",icon:"check"},{title:"Pricing model",source:"Published pricing page",value:"Subscription",status:"Source checked",icon:"check"},{title:"Team size",source:"Conflicting source estimates",value:"Not confirmed",status:"Review required",icon:"flag"}];
 return <figure className={`${s.overviewArt} ${s.researchOverview}`} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="entry" size={22}/></span><div><strong>Research evidence register</strong><small>Company profiling assignment</small></div></div>
  <div className={s.researchBoard}>
   <div className={s.researchBrief}><span className={s.researchBriefIcon}><Icon name="brief" size={22}/></span><div><small>RESEARCH BRIEF</small><strong>Profile a target company</strong><span>Example organisation · approved sources only</span></div><span className={s.researchExample}>EXAMPLE</span></div>
   <div className={s.researchMatrix}>
    <div className={s.researchMatrixHead}><span>Field &amp; evidence</span><span>Finding</span><span>Review status</span></div>
    {rows.map(row=><div className={s.researchMatrixRow} key={row.title}><div><strong>{row.title}</strong><small>{row.source}</small></div><strong>{row.value}</strong><span className={`${s.researchStatus} ${row.icon==='flag'?s.researchFlag:''}`}><Icon name={row.icon} size={15}/>{row.status}</span></div>)}
   </div>
   <div className={s.researchTrace}><span><Icon name="document" size={16}/>Source references</span><span><Icon name="clock" size={16}/>Access dates</span><span><Icon name="review" size={16}/>Review notes</span></div>
   <div className={s.entryReviewNote}><Icon name="flag" size={21}/><div><strong>Uncertain findings stay visible.</strong><small>Conflicting or missing information is flagged, not guessed.</small></div></div>
  </div>
 </figure>;
}
export function RecordArt({type,large=false}){
 const info={house:["Property sources","Market records","Source checks"],research:["Business directories","Company profiles","Evidence review"],entry:["Research records","Structured entries","Field checks"],review:["Existing data","Verified fields","Exception review"],document:["Research question","Findings report","Source references"],assistant:["Task priorities","Completed tasks","Handover"]}[type]||["Research brief","Work output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
