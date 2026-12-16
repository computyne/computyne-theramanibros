import Icon from "./HireIcon";
import s from "./design.module.css";

export function DataHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}
const shapeIcons={pipeline:"entry",document:"document",research:"research",web:"prompt",mining:"science",list:"team",property:"house"};
// The artwork is static, illustrative and service-specific, with no invented client data.
function CoreVisual({kind}){
 const paths={
 pipeline:<><rect x="19" y="13" width="65" height="41" rx="5"/><rect x="27" y="22" width="49" height="6" rx="2" className={s.artFill}/><path d="M27 36h32M27 43h43M84 34h30m-6-6 6 6-6 6"/><rect x="119" y="13" width="64" height="41" rx="5"/><path d="M127 22h48m-48 8h48m-48 8h48m-48 8h48m-32-25v25m16-25v25"/><path d="M183 34h28m-6-6 6 6-6 6"/><path d="M223 15h42l14 14v25h-56zM265 15v14h14m-45 6h32m-32 8h25"/></>,
 document:<><path d="M37 8h52l15 15v39H37zM89 8v15h15"/><path d="M45 30h46m-46 8h46m-46 8h30"/><rect className={s.artGlow} x="42" y="27" width="52" height="14" rx="3"/><path d="M111 34h40m-7-7 7 7-7 7"/><rect x="161" y="11" width="103" height="46" rx="6"/><path d="M170 22h84m-84 12h84m-84 12h84m-54-24v24"/><circle className={s.artFill} cx="249" cy="34" r="3"/></>,
 research:<><circle cx="61" cy="32" r="22"/><path d="M77 49l13 13M48 25h26M48 32h20M48 39h16"/><path d="M95 32h32m-6-6 6 6-6 6"/><rect x="135" y="7" width="128" height="18" rx="5"/><rect x="135" y="28" width="128" height="18" rx="5"/><rect x="135" y="49" width="128" height="18" rx="5"/><path d="M145 16h75m-75 21h75m-75 21h55m36-42 4 4 8-9m-12 26 4 4 8-9"/><circle className={s.artWarn} cx="242" cy="58" r="3.5"/></>,
 web:<><rect x="23" y="9" width="109" height="51" rx="5"/><path d="M23 20h109m-98 11 10 9-10 9m87-18-10 9 10 9M71 49l10-20"/><circle className={s.artFill} cx="32" cy="15" r="2"/><circle cx="40" cy="15" r="2"/><path d="M132 35h24m-6-6 6 6-6 6"/><path d="M168 58V11m0 47h110m-100-12 18-11 15 5 22-24 21 11 17-13"/><circle className={s.artFill} cx="271" cy="14" r="3"/></>,
 mining:<><path d="M24 59V10m0 49h104"/><g className={s.artDots}>{[[41,44],[47,36],[55,46],[54,31],[62,38],[80,20],[88,25],[95,14],[100,22],[107,31],[101,46],[111,49]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="3"/>)}</g><ellipse cx="52" cy="39" rx="23" ry="16" strokeDasharray="3 3"/><ellipse cx="93" cy="23" rx="25" ry="15" strokeDasharray="3 3"/><path d="M136 33h29m-6-6 6 6-6 6"/><path d="M181 59V10m0 49h97"/><rect x="192" y="36" width="17" height="23" className={s.artFill}/><rect x="222" y="22" width="17" height="37" className={s.artGlow}/><rect x="252" y="12" width="17" height="47" className={s.artFill}/></>,
 list:<><path d="M28 10h96l-37 28v17l-22 9V38z"/><path d="M39 18h74M49 25h54M60 33h32"/><path d="M126 34h29m-7-6 7 6-7 6"/><rect x="162" y="8" width="113" height="55" rx="5"/><path d="M162 22h113M162 35h113m-113 14h113m-78-26v39m44-39v39"/><path d="M249 28l3 3 7-7m-10 18 3 3 7-7"/><circle className={s.artWarn} cx="253" cy="55" r="3"/></>,
 property:<><path d="M20 10h102v50H20zM20 29h102M53 10v50m42-50v50M20 46h102" opacity=".45"/><path d="M35 20l22 10 20-9 27 19" strokeDasharray="3 3"/><path d="M65 20c-10 0-13 10-7 16l7 9 7-9c6-6 3-16-7-16z" className={s.artGlow}/><circle cx="65" cy="29" r="3"/><path d="M130 35h25m-6-6 6 6-6 6M165 35l24-20 24 20m-42-6v30h36V29m-21 30V45h8v14"/><rect x="225" y="13" width="52" height="46" rx="5"/><path d="M234 24h34m-34 9h34m-34 9h26m-26 9h34"/></>
 };
 return <svg viewBox="0 0 300 72" className={s.dataCoreVisual} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]||paths.pipeline}</svg>;
}
export function DataHeroArt({art}){return <figure className={`${s.dataHeroArt} ${s[`art_${art.kind}`]||""}`} aria-hidden="true">
 <div className={s.staffBar}><span className={s.artLogo}><Icon name={shapeIcons[art.kind]} size={24}/></span><div><strong>{art.title}</strong></div><span className={s.artTag}>MANAGED DATA</span></div>
 <div className={s.dataHeroCanvas}><div className={s.dataLabelRow}><span>01 / APPROVED INPUTS</span><Icon name="lock" size={14}/></div>
 <div className={s.dataSources}>{art.sources.map(([icon,label])=><div key={label}><Icon name={icon} size={22}/><span>{label}</span></div>)}</div>
 <div className={s.dataFlowDown}><span/><Icon name="arrow" size={14}/><span/></div>
 <div className={s.dataCore}><div className={s.dataLabelRow}><span>02 / COMPUTYNE WORKSPACE</span><span className={s.dataTinyStatus}>IN SCOPE</span></div><CoreVisual kind={art.kind}/><div className={s.dataStages}>{art.stages.map((stage,i)=><span key={stage}><b>0{i+1}</b>{stage}</span>)}</div></div>
 <div className={s.dataFlowDown}><span/><Icon name="arrow" size={14}/><span/></div>
 <div className={s.dataOutput}><span className={s.dataOutputIcon}><Icon name="review" size={27}/></span><div><small>03 / REVIEWED OUTPUT</small><strong>{art.output}</strong></div><Icon name="check" size={19}/></div>
 <div className={s.dataMetricRow}>{art.metrics.map(t=><span key={t}><Icon name="check" size={14}/>{t}</span>)}</div></div>
 </figure>}
export function DataOverviewArt({art}){return <figure className={`${s.overviewArt} ${s.dataOverviewArt}`} aria-hidden="true">
 <div className={s.staffBar}><span className={s.artLogo}><Icon name={shapeIcons[art.kind]} size={23}/></span><div><strong>{art.overview}</strong></div></div>
 <div className={s.dataOverviewBody}><div className={s.dataOverviewTop}><div><span>REVIEW / SAMPLE BATCH</span><strong>Evidence and exceptions</strong></div><span className={s.dataReviewTag}><Icon name="flag" size={14}/> Review required</span></div>
 <div className={s.dataRecordTable}><div className={s.dataRecordHeader}>{art.columns.map(t=><span key={t}>{t}</span>)}</div>{art.rows.map(([label,value,status])=><div className={s.dataRecordRow} key={label}><strong>{label}</strong><span>{value}</span><span className={status==="Review"?s.dataRowReview:s.dataRowPass}><Icon name={status==="Review"?"flag":"check"} size={15}/>{status}</span></div>)}</div>
 <div className={s.dataEvidence}><span className={s.dataEvidenceIcon}><Icon name="review" size={22}/></span><div><strong>Review before release</strong><small>{art.note}</small></div></div></div></figure>}
const recordTypes={
 invoiceProcessing:["document","Vendor invoices","Order matching","Invoice checks"],
 propertyResearch:["house","Property records","Market data","Source checks"],
 house:["house","Property records","Comparable dataset","Identity review"],science:["science","Raw observations","Analytical findings","Method check"],team:["team","Account criteria","Prospect register","Field check"],cart:["cart","Product sources","Matched offers","Price review"],research:["research","Source evidence","Research register","Source check"],document:["document","Source files","Extracted fields","Sample review"],entry:["entry","Source records","Mapped output","Quality review"],prompt:["prompt","Approved pages","Web dataset","Run check"],review:["review","Existing records","Clean dataset","Validation"],spark:["spark","Approved inputs","Training dataset","Quality review"]};
export function RecordArt({type,large=false}){const [icon,a,b,c]=recordTypes[type]||recordTypes.entry;return <div className={`${s.dataRecordArt} ${large?s.dataRecordLarge:""}`} aria-hidden="true">{[[icon,a],["list",b],["review",c]].map(([name,label],i)=><div key={label}><Icon name={name} size={large?29:22}/><span>{label}</span>{i<2&&<span className={s.dataRecordArrow}><Icon name="arrow" size={13}/></span>}</div>)}</div>}
