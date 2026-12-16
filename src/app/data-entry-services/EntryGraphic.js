import s from './service.module.css';

const artwork = {
  hero: 'A source form passes through a capture guide into a table of validated records.',
  overview: 'A source reference is matched to the same reference in a reviewed output record.',
  faq: 'A glass FAQ panel with expandable questions and a checked answer.',
};

function Capture() {
  return <>
    <div className={s.entrySignal} />
    <div className={s.entryDocument}>
      <div className={s.entryDocTitle}>Source form</div>
      <div className={s.entryDocKey}>Reference</div><div className={s.entryDocValue}>DE–2048</div>
      <div className={s.entryRuling} /><div className={s.entryBarcode} />
    </div>
    <div className={s.entryGate} />
    <div className={s.entryMatrix}>
      <div className={s.entryChrome}><i /><i /><i /></div>
      <div className={s.entryMatrixTitle}>Validated records</div>
      <div className={s.entryTable}>{Array.from({length:12},(_,i)=><i key={i} />)}</div>
    </div>
    <span className={s.entrySeal}>✓</span>
  </>;
}

function Review() {
  return <>
    <div className={s.entryReviewPlate}>
      <div className={s.entryChrome}><i /><i /><i /></div>
      <div className={s.entryMatrixTitle}>Field review</div>
      <div className={s.entryReviewRow}><span>Reference</span><b>DE–2048</b></div>
      <div className={s.entryReviewRow}><span>Quantity</span><b>12</b></div>
      <div className={s.entryRuling} />
    </div>
    <div className={s.entryCheckCard}><span className={s.entryTick}>✓</span><div><small>Matched reference</small><b>DE–2048</b></div></div>
  </>;
}

function Questions() {
  return <>
    <div className={s.entryQuestionsPanel}><div className={s.entryFaqBubble}>FAQ</div>
      {[0,1,2].map(i=><div key={i} className={s.entryQuestionLine}><i/><b>{i===2?'✓':'+'}</b></div>)}
    </div>
    <span className={s.entryQuestionMark}>?</span>
  </>;
}

export default function EntryGraphic({variant}) {
  const types = {hero:s.captureScene,overview:s.reviewScene,faq:s.questionsScene};
  return <div className={`${s.entryScene} ${types[variant]}`} role="img" aria-label={artwork[variant]}>
    <div className={s.entryStage} aria-hidden="true"><div className={s.entryGround}/>
      {variant==='hero'?<Capture/>:variant==='overview'?<Review/>:<Questions/>}
    </div>
  </div>;
}
