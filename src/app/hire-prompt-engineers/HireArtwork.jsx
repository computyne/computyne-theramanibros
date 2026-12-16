import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";
export function HireHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}
// Original illustrative UI. No client data, performance claims or actual model execution.
export function HireHeroArt(){return <figure className={s.promptHeroArt} aria-hidden="true">
 <div className={s.staffBar}><span className={s.artLogo}><Icon name="prompt" size={24}/></span><div><strong>Prompt engineering workspace</strong></div><span className={s.artTag}>DESIGN / TEST / REVIEW</span></div>
 <div className={s.promptWorkspace}>
  <div className={s.promptContext}><div><Icon name="brief" size={17}/><strong>Business task</strong></div><span>Instructions</span><span>Context</span><span>Expected output</span></div>
  <div className={s.promptWorkbench}>
   <div className={s.promptEditor}><div className={s.promptPanelHead}><span><Icon name="prompt" size={15}/> Prompt editor</span><small>v02</small></div><div className={s.promptCode}><small>01 / TASK</small><b>Extract invoice fields</b><small>02 / CONSTRAINTS</small><span>Use supplied evidence.</span><span>Flag missing values.</span><small>03 / OUTPUT</small><span>Return structured JSON.</span></div></div>
   <div className={s.promptModel}><div className={s.modelCore}><Icon name="spark" size={26}/></div><strong>LLM</strong><small>Run test</small><span className={s.modelTrace}/></div>
   <div className={s.promptOutput}><div className={s.promptPanelHead}><span><Icon name="entry" size={15}/> Sample output</span><small>JSON</small></div><div className={s.promptJson}><span>{"{"}</span><span> <b>"id":</b> "INV-042",</span><span> <b>"total":</b> 1250,</span><span> <b>"currency":</b> "USD",</span><span> <b>"po":</b> <em>null</em></span><span>{"}"}</span></div><div className={s.promptWarning}><Icon name="flag" size={13}/> Missing PO: review</div></div>
  </div>
  <div className={s.promptReview}><div className={s.promptReviewTitle}><Icon name="review" size={20}/><div><strong>Evaluation before release</strong><small>Test against agreed task criteria</small></div></div><div className={s.promptReviewGrid}>{[['Format','Pass','check'],['Source fields','Match','check'],['Missing data','Review','flag']].map(([a,b,icon])=><div key={a}><span>{a}</span><b className={icon==='flag'?s.promptAmber:''}><Icon name={icon} size={14}/>{b}</b></div>)}</div></div>
  <div className={s.promptRelease}><Icon name="document" size={18}/><span>Versioned prompt + evaluation notes</span><Icon name="arrow" size={16}/><span>Client approval</span></div>
 </div></figure>}
export function HireOverviewArt(){return <figure className={`${s.overviewArt} ${s.promptOverview}`} aria-hidden="true"><div className={s.staffBar}><span className={s.artLogo}><Icon name="science" size={23}/></span><div><strong>Prompt evaluation register</strong><small>Test case comparison</small></div></div><div className={s.evalBody}>
 <div className={s.evalHeading}><div><small>TEST SET / DOCUMENT EXTRACTION</small><strong>Compare before you deploy</strong></div><span>EXAMPLE</span></div>
 <div className={s.evalVersions}><div><Icon name="document" size={19}/><span><b>Baseline v01</b><small>Initial instructions</small></span></div><Icon name="arrow" size={17}/><div><Icon name="prompt" size={19}/><span><b>Candidate v02</b><small>Defined output rules</small></span></div></div>
 <div className={s.evalTable}><div className={s.evalTableHead}><span>TEST CASE</span><span>v01</span><span>v02</span></div>{[['Complete invoice','Pass','Pass'],['Missing PO','Fail','Pass'],['Invalid amount','Fail','Review'],['Unexpected format','Review','Pass']].map(([title,a,b])=><div className={s.evalRow} key={title}><span>{title}</span>{[a,b].map((v,i)=><span className={`${s.evalStatus} ${v==='Fail'?s.evalFail:v==='Review'?s.evalReview:s.evalPass}`} key={i}><Icon name={v==='Pass'?'check':'flag'} size={12}/>{v}</span>)}</div>)}</div>
 <div className={s.evalDecision}><span className={s.evalIcon}><Icon name="flag" size={20}/></span><div><strong>Review the remaining failure</strong><small>Investigate invalid amounts and retest before approval.</small></div></div>
 <div className={s.evalFoot}><Icon name="review" size={17}/> Preserve versions, test evidence and approval decisions.</div>
 </div></figure>}
export function RecordArt({type,large=false}){
 const info={invoice:["Invoice inputs","AI-assisted capture","Exception review"],document:["Source resumes","Structured profiles","ATS handover"],science:["Raw datasets","Annotated examples","Dataset QA"],list:["Source records","Defined labels","Label review"],spark:["Mixed media","Aligned examples","Quality checks"],team:["Model brief","Specialist skills","Technical review"]}[type]||["AI use case","Prepared output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
