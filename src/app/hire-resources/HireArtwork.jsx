import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";
import c from "./content.json";

// CSS-rendered illustrations: no raster image, external request, animation or chart library.
// The adjoining page content explains the service; the graphics show illustrative flows.
const roleTones = ["teal", "blue", "violet", "green", "blue", "violet"];
export function HireHeroBackdrop() { return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>; }
export function HireHeroArt() {
  return <figure className={s.staffArt} aria-hidden="true">
    <div className={s.staffBar}><span className={s.artLogo}><Icon name="team" size={20}/></span><div><strong>Managed staffing</strong><small>From your brief to reviewed work</small></div><span className={s.artTag}>WORKFLOW</span></div>
    <div className={s.staffBody}>
      <div className={s.briefStrip}><span className={s.artIcon}><Icon name="brief" size={22}/></span><div><strong>Your team sets the brief</strong><small>Priorities · approved tools · acceptance criteria</small></div><span className={s.artOwner}>YOU</span></div>
      <div className={s.artConnector}/>
      <div className={s.staffDesk}>
        <div className={s.deskHeading}><div><span className={s.artOverline}>COMPUTYNE</span><strong>Dedicated specialist team</strong></div><span className={s.deskCount}>06 ROLES</span></div>
        <div className={s.roleTiles}>{c.roles.map((r,i)=><div key={r.key} className={`${s.roleTile} ${s[roleTones[i]]}`}><span><Icon name={r.key} size={19}/></span><b>{r.short}</b></div>)}</div>
        <div className={s.deskFooter}><Icon name="review" size={17}/><span>Account manager · supervision · quality checks</span></div>
      </div>
      <div className={s.artConnector}/>
      <div className={s.handoffStrip}><span className={s.artIcon}><Icon name="handover" size={22}/></span><div><strong>Reviewed work, back to you</strong><small>Deliverables · weekly reporting · exceptions</small></div><Icon name="check" size={20}/></div>
      
    </div>
  </figure>;
}
export function HireOverviewArt() {
 return <figure className={`${s.overviewArt} ${s.overviewExample}`} aria-hidden="true">
    <div className={s.staffBar}><span className={s.artLogo}><Icon name="review" size={20}/></span><div><strong>Control stays with your team</strong><small>Example: a supplier invoice exception</small></div></div>
    <div className={s.exampleBody}>
      <div className={s.exampleInput}><span className={s.artIcon}><Icon name="invoice" size={24}/></span><div><strong>Supplier invoice</strong></div><span className={s.exampleFlag}>PO missing</span></div>
      <div className={s.exampleTrack}>{c.overviewArt.rows.map(([actor,action,text,icon],i)=><div key={actor} className={`${s.exampleStep} ${s[roleTones[i]]}`}><span className={s.stepMarker}><Icon name={icon} size={22}/></span><div className={s.stepCopy}><span className={s.artOverline}>{actor}</span><strong>{action}</strong><small>{text}</small></div>{i===2?<span className={s.approvalMark}><Icon name="lock" size={15}/></span>:<span className={s.stepNumber}>0{i+1}</span>}</div>)}</div>
      <div className={s.exampleFooter}><Icon name="review" size={20}/><span>Specialist flags the issue. Your authorised approver decides.</span></div>
    </div>
 </figure>;
}
export function RecordArt({type,large=false}) {
 const info={research:["Source records","Verified list","Source review"],entry:["Invoice inputs","Structured register","Quality check"],invoice:["Supplier invoices","Captured fields","Exception review"],design:["Product data","Catalogue updates","Asset review"],prompt:["Task brief","AI workflow","Human review"]}[type] || ["Task brief","Work output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
