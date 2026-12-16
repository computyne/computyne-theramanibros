import Icon from './HireIcon';
import s from './resumeGraphics.module.css';

function Lines({count=3}) {
  return <div className={s.lines}>{Array.from({length:count}, (_,i)=><i key={i}/>)}</div>;
}

// All three visuals are decorative HTML/CSS compositions. No image requests.
export function HeroGraphic() {
  return <div className={`${s.art} ${s.heroArt}`} aria-hidden="true">
    <div className={s.heroTop}><span><i/> FORMATTING WORKSPACE</span><span className={s.topRight}><Icon name="security"/> Controlled workflow</span></div>
    <div className={s.heroBody}>
      <div className={s.sources}>
        <span className={s.kicker}>01 / INPUT</span>
        <strong>Source resumes</strong>
        <div className={s.sourceStack}>
          {[['DOCX','Word document'],['PDF','PDF resume'],['SCAN','Scanned CV']].map(([ext,label],i)=><div key={ext} className={`${s.sourceCard} ${s[`source${i}`]}`}><div className={s.fileIcon}><Icon name="documents"/><b>{ext}</b></div><div><strong>{label}</strong><Lines count={2}/></div></div>)}
        </div>
        <span className={s.subLabel}>Different formats & layouts</span>
      </div>
      <div className={s.connector}><span/><div><Icon name="define"/></div><span/><b>Format</b></div>
      <div className={s.output}>
        <div className={s.outputLabel}><span className={s.kicker}>02 / OUTPUT</span><span className={s.reviewPill}><Icon name="validate"/> Reviewed</span></div>
        <div className={s.profileSheet}>
          <div className={s.sheetTop}><span className={s.brandMark}><i/><i/></span><div><b>YOUR AGENCY</b><small>CANDIDATE PROFILE</small></div><span className={s.pageNo}>01</span></div>
          <div className={s.identity}><div className={s.avatar}><Icon name="experts"/></div><div><b>Candidate profile</b><Lines count={2}/></div></div>
          {['Professional summary','Work experience','Education & skills'].map((label,i)=><div className={s.sheetSection} key={label}><b>{label}</b><Lines count={i===1?3:2}/></div>)}
          <div className={s.sheetBottom}><span>Agency-branded template</span><Icon name="validate"/></div>
        </div>
        <div className={s.outputFiles}>{['Word','PDF','Google Docs'].map(x=><span key={x}>{x}</span>)}</div>
      </div>
    </div>
    <div className={s.heroBottom}>{[['define','Template applied'],['capture','Content structured'],['accuracy','Quality checked']].map(([icon,label])=><div key={label}><Icon name={icon}/><span>{label}</span></div>)}</div>
  </div>;
}

export function OverviewGraphic() {
  return <div className={`${s.art} ${s.overviewArt}`} aria-hidden="true">
    <div className={s.overviewTop}><span><i/> DOCUMENT STANDARDIZATION</span><span>Before / after</span></div>
    <div className={s.compareBody}>
      <div className={s.compareColumn}><span className={s.kicker}>SOURCE CV</span><div className={s.rawSheet}><div className={s.rawHeading}>Candidate CV</div><div className={s.rawRule}/><Lines count={4}/><div className={s.rawBlock}><b>Employment</b><Lines count={3}/></div><div className={s.rawBlock}><b>Qualifications</b><Lines count={2}/></div><div className={s.rawFooter}>Mixed formatting</div></div><span className={s.rawTag}><i/> Variable structure</span></div>
      <div className={s.compareArrow}><span>→</span></div>
      <div className={s.compareColumn}><span className={s.kicker}>FORMATTED CV</span><div className={s.cleanSheet}><div className={s.cleanHeader}><span className={s.brandMark}><i/><i/></span><div><b>YOUR AGENCY</b><small>Candidate profile</small></div></div>{['Summary','Experience','Education','Skills'].map(label=><div className={s.cleanRow} key={label}><b>{label}</b><Lines count={2}/><Icon name="validate"/></div>)}</div><span className={s.cleanTag}><Icon name="accuracy"/> Consistent structure</span></div>
    </div>
    <div className={s.overviewBottom}><Icon name="validate"/><span>Approved template</span><i/><Icon name="security"/><span>Content fidelity</span></div>
  </div>;
}

export function FaqGraphic() {
  return <div className={`${s.art} ${s.faqArt}`} aria-hidden="true">
    <div className={s.faqTop}><span><i/> FORMATTING KNOWLEDGE BASE</span><Icon name="support"/></div>
    <div className={s.faqCanvas}>
      <div className={s.questionTile}><span>?</span><small>Q &amp; A</small></div>
      <div className={s.answerStack}>{[['define','Templates & formats'],['speed','Delivery & pricing'],['security','Data & privacy']].map(([icon,label],i)=><div key={label} className={s.answerCard}><div className={s.answerIcon}><Icon name={icon}/></div><div><b>{label}</b><Lines count={1}/></div><span className={s.answerCheck}>{i===0?'−':'+'}</span></div>)}</div>
    </div>
    <div className={s.faqBottom}><span className={s.answerDot}/><b>Clear answers.</b><span>Informed decisions.</span></div>
  </div>;
}
