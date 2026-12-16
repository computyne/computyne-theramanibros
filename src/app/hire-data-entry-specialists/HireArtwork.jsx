import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";

export function HireHeroBackdrop() { return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>; }
export function HireHeroArt() {
 const inputs=[["invoice","Invoices"],["entry","CRM files"],["cart","Product data"]];
 return <figure className={s.entryHeroArt} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="entry" size={22}/></span><div><strong>Managed data entry</strong><small>From source information to reliable records</small></div><span className={s.artTag}>WORKFLOW</span></div>
  <div className={s.entryArtBody}>
   <div className={s.entrySourceLabel}>SOURCE INFORMATION</div>
   <div className={s.entrySources}>{inputs.map(([icon,label])=><div key={label}><Icon name={icon} size={22}/><b>{label}</b></div>)}</div>
   <div className={s.entryJoin}><i/><i/><i/></div>
   <div className={s.entryWorkstation}>
    <div className={s.entryWorkHeader}><span className={s.entryAvatar}><Icon name="team" size={24}/></span><div><span>COMPUTYNE SPECIALIST</span><strong>Capture, map and validate</strong></div><span className={s.entryState}><i/>Managed</span></div>
    <div className={s.entryTaskGrid}>{[["entry","Capture fields"],["review","Check records"],["flag","Flag exceptions"]].map(([icon,label],i)=><div key={label}><Icon name={icon} size={19}/><span>{label}</span><small>{String(i+1).padStart(2,"0")}</small></div>)}</div>
   </div>
   <div className={s.entryDown}/>
   <div className={s.entryOutput}><span className={s.entryAvatar}><Icon name="review" size={23}/></span><div><strong>Validated business data</strong><small>Updated systems · Structured files · Exception report</small></div><Icon name="check" size={23}/></div>
   <div className={s.entryArtFoot}>{["Defined SOPs","Quality review","Client control"].map(label=><span key={label}><Icon name="check" size={14}/>{label}</span>)}</div>
  </div>
 </figure>;
}
export function HireOverviewArt(){
 const fields=[["Invoice ID","INV-1042","INV-1042"],["Supplier","Example Supplier","Example Supplier"],["Amount","$1,250.00","1250.00"],["PO reference","Not provided","Requires review"]];
 return <figure className={`${s.overviewArt} ${s.entryOverview}`} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="research" size={22}/></span><div><strong>Record validation workspace</strong></div></div>
  <div className={s.entryOverviewBody}>
   <div className={s.entryCompareHeads}><div><Icon name="invoice" size={19}/>Source document</div><div><Icon name="entry" size={19}/>Structured record</div></div>
   <div className={s.entryFieldGrid}>{fields.map(([label,input,output],i)=><div key={label} className={s.entryFieldRow}><div><small>{label}</small><strong>{input}</strong></div><Icon name="arrow" size={14}/><div><small>{label}</small><strong className={i===3?s.entryException:""}>{output}</strong><Icon name={i===3?"flag":"check"} size={15}/></div></div>)}</div>
   <div className={s.entryReviewNote}><Icon name="review" size={21}/><div><strong>Missing information is flagged, not guessed.</strong><small>Your authorised reviewer decides how to resolve the exception.</small></div></div>
  </div>
 </figure>;
}
export function RecordArt({type,large=false}) {
 const info={house:["Property sources","CRM records","Verification"],review:["Source records","Validated fields","Review"],document:["Source documents","Structured data","Field checks"],cart:["Product records","Catalogue data","Review"],research:["Source records","Verified list","Source review"],entry:["Invoice inputs","Structured register","Quality check"],invoice:["Supplier invoices","Captured fields","Exception review"],design:["Product data","Catalogue updates","Asset review"],prompt:["Task brief","AI workflow","Human review"]}[type] || ["Task brief","Work output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
