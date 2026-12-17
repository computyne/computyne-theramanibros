import s from './design.module.css';
const ink='#b5e6df', navy='#173d4c', teal='#347a80', orange='#f8ad79', white='#eaf8f6';
const label=(x,y,text,extra={})=><text x={x} y={y} fill={white} fontSize="9.5" fontWeight="600" stroke="none" {...extra}>{text}</text>;
const panel=(x,y,w,h)=><rect x={x} y={y} width={w} height={h} rx="5" fill={navy} stroke="#588c94"/>;
const check=(x,y)=><path d={`M${x} ${y}l4 4 8 -9`} fill="none" stroke="#9de8cb" strokeWidth="2"/>;
const link=(x1,y1,x2,y2)=><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={ink} strokeDasharray="3 3" fill="none"/>;
function Scene({x=0,y=0,w=100,h=55,shift=0,mask=false}){return <g transform={`translate(${x} ${y}) scale(${w/100} ${h/55})`}><rect width="100" height="55" rx="4" fill="#244c5b" stroke="#6996a0"/><path d="M0 36l24-16 21 12 19-18 36 22v19H0z" fill="#356b70"/><path d="M0 42h100v13H0" fill="#163b4d"/><path d="M0 47h100" stroke="#689c9d" strokeDasharray="6 6"/><g transform={`translate(${shift} 0)`}><path d="M15 33h30l8 8v6H15z" fill="#a1d6cc"/><circle cx="23" cy="48" r="3.5" fill="#142c39"/><circle cx="45" cy="48" r="3.5" fill="#142c39"/><rect x="12" y="29" width="45" height="23" stroke="#8ce4d1" fill="none" strokeDasharray="3 2"/><rect x="12" y="20" width="24" height="9" fill="#136960"/><text x="14" y="27" fontSize="6.5" fill="white">ID 07</text></g>{mask?<path d="M65 24l10-10 10 10-3 18H68z" fill="#eda775" fillOpacity=".7" stroke="#ffd6b6"/>:<><path d="M72 23v18m-5 8 5-8 5 8m-10-17 5-4 5 4" stroke="#f8b587" strokeWidth="2"/><circle cx="72" cy="19" r="4" fill="#f8b587"/><rect x="64" y="13" width="17" height="39" fill="none" stroke="#f8b587" strokeDasharray="2 2"/></>}</g>}
export function SampleVisual({kind, className}) {
  if (kind !== "imageann") return <AnnotationVisual kind={kind} className={className}/>;
  return (
    <svg viewBox="0 0 300 100" className={className} role="img"
      aria-label="The rejected box includes a pedestrian. The corrected box contains only the van.">
      {[false, true].map(correct => (
        <g key={String(correct)} transform={correct ? "translate(156)" : undefined}>
          <rect width="144" height="100" rx="6" fill="#1d4054"/>
          <text x="10" y="17" fill={correct ? "#97edd9" : "#ffb480"} fontSize="11" fontWeight="600">
            {correct ? "Corrected" : "Rejected"}
          </text>
          <path d="M8 85h128" stroke="#6d909f"/>
          <path d="M18 45h52v12h12l10 11v10H18Z" fill="#abdeda"/>
          <path d="M73 60h8l7 9H73Z" fill="#244c5b"/>
          <g fill="#101f30" stroke="#abdeda">
            <circle cx="35" cy="78" r="7"/><circle cx="75" cy="78" r="7"/>
          </g>
          <circle cx="114" cy="40" r="6" fill="#f8b587"/>
          <path d="M114 50v17m-10 16 10-16 10 16m-20-22 10-10 10 10"
            stroke="#f8b587" strokeWidth="4" strokeLinecap="round" fill="none"/>
          <rect x="15" y="42" width={correct ? 80 : 104} height="46"
            stroke={correct ? "#97edd9" : "#ff946a"} fill="none" strokeWidth="2" strokeDasharray="4 2"/>
          <text x="15" y="37" fill="white" fontSize="10">VAN · 07</text>
        </g>
      ))}
    </svg>
  );
}

export function AnnotationVisual({kind,className}){
 let art;
 switch(kind){
 case 'annotation': art=<>{panel(3,4,89,66)}{label(10,16,'LANGUAGE')}<rect x="10" y="23" width="47" height="9" rx="2" fill={teal}/>{label(13,30,'Entity')}{label(10,44,'Intent label')}{check(11,56)}{panel(105,4,89,66)}{label(112,16,'VISION')}<Scene x={112} y={21} w={75} h={44}/>{panel(207,4,89,66)}{label(214,16,'SEQUENCE')}{[0,1,2].map(i=><g key={i}><rect x={215+i*24} y="26" width="20" height="23" rx="2" fill={teal} stroke={ink}/><rect x={219+i*24} y={31+i*2} width="11" height="11" fill="none" stroke={orange}/></g>)}<path d="M216 56h71" stroke={ink} strokeDasharray="4 3"/></>;break;
 case 'textann':art=<>{panel(4,4,188,66)}{label(13,15,'ANNOTATED SENTENCE')}<rect x="12" y="21" width="69" height="18" rx="3" fill={teal}/>{label(19,33,'Aster Labs')}{label(88,33,'opened in') }<rect x="12" y="45" width="47" height="18" rx="3" fill="#885a40"/>{label(19,57,'Pune')}{label(66,57,'on') }<rect x="85" y="45" width="61" height="18" rx="3" fill={teal}/>{label(91,57,'12 June')}{panel(204,4,92,66)}{label(214,16,'ENTITY TYPES')}{label(214,31,'ORG')}{check(272,26)}{label(214,46,'LOC')}{check(272,41)}{label(214,61,'DATE')}{check(272,56)}{link(192,37,204,37)}</>;break;
 case 'labelann':art=<>{panel(4,4,100,66)}{label(13,16,'CLASS MAP')}{['01 · Package','02 · Pallet','03 · Cart'].map((t,i)=><g key={t}><rect x="12" y={22+i*15} width="84" height="12" rx="3" fill={i===1?'#855a40':teal}/>{label(17,31+i*15,t,{fontSize:8.5})}</g>)}{panel(115,4,84,66)}{label(123,16,'LABEL TASK')}<g stroke="#fff2d6" strokeLinejoin="round"><path d="M137 34l20-9 20 9v20l-20 9-20-9Z" fill="#a86837"/><path d="M137 34l20 9 20-9-20-9Z" fill="#f8ad79"/><path d="M157 43v20m-10-33 20 9v7" fill="none"/></g>{panel(210,4,86,66)}{label(218,16,'EXPORT')}{label(218,31,'class: 01')}{label(218,44,'item: 025')}{check(218,57)}{label(234,61,'Valid')}{link(104,37,115,37)}{link(199,37,210,37)}</>;break;
 case 'multiann':art=<>{panel(4,4,90,66)}{label(13,16,'IMAGE REGION')}<Scene x={12} y={22} w={74} h={42} mask/>{panel(105,4,90,66)}{label(114,16,'TEXT / AUDIO')}{label(114,31,'Object R-04')}<path d="M113 47h5l4-9 5 17 5-20 4 24 5-13 4 5 5-16 5 18 5-7 4 1h20" fill="none" stroke={ink}/>{label(114,63,'00:12–00:15',{fontSize:8.5})}{panel(206,4,90,66)}{label(216,16,'ALIGNED PAIR')}{label(216,34,'Region R-04')}{label(216,48,'Span T-02')}{check(218,58)}{label(234,62,'Linked')}{link(94,37,105,37)}{link(195,37,206,37)}</>;break;
 case 'imageann':art=<>{panel(4,4,183,66)}<Scene x={11} y={9} w={110} h={55} mask/><path d="M134 15l28-8 18 11-28 9zM134 15v33l18 12 28-10V18M152 27v33" stroke={orange} fill="none" strokeWidth="1.3"/><rect x="131" y="5" width="51" height="58" fill="none" stroke={ink} strokeDasharray="3 3"/>{panel(198,4,98,66)}{label(207,16,'GEOMETRY')}{label(207,31,'Box')}{check(275,26)}{label(207,45,'Polygon')}{check(275,40)}{label(207,59,'3D cuboid')}{check(275,54)}</>;break;
 case 'videoann':art=<>{[0,1,2].map(i=><g key={i}>{panel(4+i*99,3,92,53)}{label(10+i*99,13,'F'+(10+i*7),{fontSize:8})}<Scene x={9+i*99} y={17} w={82} h={35} shift={i*6}/></g>)}<path d="M22 63h255" stroke={ink} strokeDasharray="4 4"/>{[27,148,267].map((x,i)=><circle key={x} cx={x} cy="63" r="3.5" fill={i===1?orange:ink}/>)}{label(150,71,'TRACK 07 · SAME ID',{fontSize:7.5,textAnchor:'middle'})}</>;break;
 case 'modelann':art=<>{panel(4,4,104,66)}{label(12,16,'TRAINING DATA')}<path d="M13 59V25m0 34h83m-77-7 16-12 15 5 17-16 18 7" stroke={ink} fill="none" strokeWidth="2"/>{panel(126,4,78,66)}{label(137,16,'MODEL')}{[0,1,2].map(i=><g key={i}><circle cx="142" cy={28+i*13} r="3" fill={teal} stroke={ink}/><path d={`M145 ${28+i*13}L184 41`} stroke={ink}/></g>)}<circle cx="186" cy="41" r="5" fill={orange}/>{panel(222,4,74,66)}{label(229,16,'EVALUATE')}{label(229,34,'Test set')}{check(232,48)}{label(229,64,'Review')}</>;break;
 default:art=<>{panel(4,4,135,66)}{label(13,16,'PROMPT V2')}{label(13,32,'Task instruction')}{label(13,46,'Output schema')}{label(13,60,'Examples')}{panel(155,4,141,66)}{label(165,16,'EVALUATION')}{label(165,34,'Format check')}{check(274,28)}{label(165,50,'Rubric review')}{check(274,44)}{label(165,64,'Versioned result')}</>;
 }
 return <svg viewBox="0 0 300 74" className={className} role="presentation" aria-hidden="true">{art}</svg>;
}
// A second, distinct sample visualization supplements the review register.
export function AnnotationReview({kind}){
 let art;
 switch(kind){
 case 'textann': art=<><div className={s.annotationReviewCaption}>ENTITY SPAN CHECK </div><p className={s.annotationSentence}><mark>Aster Labs<small>ORG</small></mark> opened an office in <mark className={s.annotationOrange}>Pune<small>LOC</small></mark> on <mark>12 June<small>DATE</small></mark>.</p></>;break;
 case 'imageann':art=<><div className={s.annotationReviewCaption}>GEOMETRY REVIEW </div><svg viewBox="0 0 300 78" className={s.annotationSampleSvg} aria-hidden="true"><Scene x={3} y={4} w={294} h={70} mask/></svg></>;break;
 case 'videoann':art=<><div className={s.annotationReviewCaption}>TEMPORAL REVIEW </div><div className={s.annotationTimeline}>{['F010','F017','F024','F031'].map((t,i)=><div key={t}><small>{t}</small><b className={i===2?s.annotationGap:''}>{i===2?'Occluded':'ID 07'}</b></div>)}</div></>;break;
 case 'multiann':art=<><div className={s.annotationReviewCaption}>CROSS-MODAL ALIGNMENT </div><div className={s.annotationTimeline}><div><small>Image region</small><b>R-04</b></div><div><small>Text span</small><b>T-02</b></div><div><small>Audio time</small><b>00:12–15</b></div></div></>;break;
 case 'labelann':art=<><div className={s.annotationReviewCaption}>CLASS DICTIONARY </div><div className={s.annotationTimeline}>{['01 / Package','02 / Pallet','03 / Cart'].map(t=><div key={t}><small>CLASS ID</small><b>{t}</b></div>)}</div></>;break;
 default:art=<><div className={s.annotationReviewCaption}>DATASET CONTROL </div><div className={s.annotationTimeline}><div><small>Text batch</small><b>NER v2</b></div><div><small>Image batch</small><b>CV v3</b></div><div><small>Video batch</small><b>Track v1</b></div></div></>;
 }
 return <div className={s.annotationReview}>{art}</div>;
}
