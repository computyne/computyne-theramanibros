import s from './documents.module.css';

const processes = {
  'document-processing-services': ['From mixed files to verified data', 'files', 'Incoming files', 'Field checks', 'Verified records'],
  'freight-audit-services': ['How a freight charge is checked', 'truck', 'Shipment details', 'Rate comparison', 'Audit report'],
  'resume-formatting-services': ['How a CV takes shape', 'cv', 'Original CV', 'Agency template', 'Branded CV'],
  'document-digitization-services': ['From bound volumes to digital archives', 'book', 'Paper records', 'Scanning & OCR', 'Indexed archive'],
  'invoice-processing-services': ['Three-way invoice matching', 'bill', 'Supplier invoice', 'Order & receipt', 'Match report'],
  'forms-processing-services': ['From form entries to structured data', 'form', 'Completed form', 'Entry review', 'Validated data'],
};

function Sheet({ type }) {
  const form = type === 'form';
  const cv = type === 'cv';
  return (
    <g>
      <rect x="-67" y="-83" width="134" height="170" rx="6" fill="url(#doc-paper)" stroke="#bbe4ef" />
      {form && <g>
        <rect x="-75" y="-90" width="150" height="192" rx="9" fill="#2e6377" stroke="#77aab9" />
        <rect x="-67" y="-83" width="134" height="174" rx="4" fill="url(#doc-paper)" />
        <path fill="url(#doc-steel)" stroke="#688ca0" d="M-32-67v-14q0-6 6-6h13a13 13 0 0 1 26 0h13q6 0 6 6v14Z" />
        <circle cy="-87" r="5" fill="#174053" />
      </g>}
      <rect x="-53" y="-57" width="78" height="7" rx="2" fill="#195269" />
      <rect x="-53" y="-43" width="48" height="4" rx="2" fill="#74a2b3" />
      {cv && <g fill="#49869b"><circle cx="41" cy="-57" r="9"/><path d="M26-36q15-24 30 0Z"/></g>}
      {[0,1,2,3].map(i => (
        <g key={i} transform={'translate(-52 '+(-25+21*i)+')'}>
          {form && <rect width="12" height="12" rx="2" fill="none" stroke="#5991a4" strokeWidth="1.5" />}
          {form && i!==2 && <path d="m2 5 4 4 9-11" fill="none" stroke="#007b75" strokeWidth="3" />}
          <g transform={form ? 'translate(20 0)' : undefined}>
            <rect width={cv ? 90-i*7 : 55} height="4" rx="2" fill="#5c8a9e" />
            <rect y="8" width={cv ? 70 : 39} height="3" rx="1.5" fill="#b1cbd5" />
            {!cv && !form && <rect x="74" width="29" height="8" rx="2" fill={i===2 ? '#f49a52' : '#9fbec9'}/>}
          </g>
        </g>
      ))}
      <path d="M-53 64H53" stroke="#e89d56" strokeWidth="3" />
    </g>
  );
}

function Source({ type }) {
  if (type === 'truck') return (
    <g>
      <g transform="translate(8 -18) rotate(-8) scale(.86)"><Sheet type="bill"/></g>
      <path fill="#0c293c" d="M-103 38H96V63H-103Z" />
      <path fill="url(#doc-orange)" stroke="#ffd4aa" d="M-106-27H28V48H-106Z" />
      {Array.from({length:14},(_,i) => <path key={i} d={'M'+(-100+9*i)+'-22v65'} stroke="#a74518" opacity=".45" strokeWidth="4"/>)}
      <path fill="url(#doc-aqua)" stroke="#64dfe0" d="M34-20H69L91 16L101 21V53H34Z"/>
      <path fill="#12384a" stroke="#ace7ee" d="M46-11H65L81 14H46Z"/>
      <path d="M45 23h10M96 33h-9" stroke="#fff8d2" strokeWidth="5"/>
      {[-83,-49,64].map(x=><g key={x}><circle cx={x} cy="59" r="17" stroke="#355168" strokeWidth="3" fill="#081c2c"/><circle cx={x} cy="59" r="9" fill="url(#doc-steel)"/></g>)}
    </g>
  );
  if (type === 'book') return (
    <g transform="rotate(-8)">
      {[-1,1].map(x=><g key={x} transform={'scale('+x+' 1)'}>
        <path d="M0-36Q44-72 103-39V79Q46 50 0 88Z" fill="#a4552c" stroke="#f9af76" strokeWidth="3"/>
        <path d="M0-44Q45-80 98-49V70Q42 42 0 79Z" fill="#d1ac83"/>
        <path d="M0-53Q45-89 98-58V59Q42 31 0 68Z" fill="url(#doc-page)" />
        {Array.from({length:8},(_,i)=><path key={i} d={'M10 '+(-43+i*12)+' q32-18 76-4'} stroke={i===0?'#b97741':'#8a8e83'} opacity=".74" fill="none" strokeWidth={i===0?6:2}/>)}
      </g>)}
      <path d="M-115-8H111" stroke="#0ff" strokeWidth="12" opacity=".4" />
      <path d="M-115-8H111" stroke="#aaffff" strokeWidth="3" />
      <path d="M-21-12v99l-6-8-6 8v-99" fill="#c46b33"/>
    </g>
  );
  return (
    <g transform="rotate(-8)">
      {type!=='form' && <>
        <rect x="-81" y="-70" width="132" height="164" rx="5" transform="rotate(-6)" fill="#82a6b2" />
        <rect x="-74" y="-77" width="132" height="164" rx="5" fill="#d5e3e8" />
      </>}
      <Sheet type={type}/>
      {type==='files' && <path d="M-94 0H-29L-16 14H81L66 100H-93Z" fill="url(#doc-orange)" stroke="#ffd6a7" strokeWidth="2" />}
      {type==='bill' && <path d="M-61 10H59V35H-61Z" fill="#ff992329" stroke="#f09845" strokeWidth="2"/>}
      {type==='form' && <g transform="translate(64 24) rotate(26)">
        <rect x="-7" y="-66" width="14" height="121" rx="6" fill="url(#doc-steel)"/>
        <rect x="-7" y="-62" width="14" height="82" rx="4" fill="#0e4256"/>
        <path d="M-7 52H7L0 74Z" fill="#e69551"/><path d="M-7-32H7M-7 19H7" stroke="#f6a45f" strokeWidth="4"/>
      </g>}
    </g>
  );
}
function Check({ type }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="-53" y="-47" width="106" height="106" rx="24" fill="#062337" />
      <rect x="-53" y="-53" width="106" height="106" rx="24" fill="url(#doc-glass)" stroke="#96d6f5" strokeWidth="2" />
      <g fill="none" stroke="#d6f5ff" strokeWidth="5">
        {type === 'book' ? <>
          <path d="M-26-13v-13h13m26 0h13v13m0 26v13H13m-26 0h-13V13"/>
          <path d="M-32 0H32" stroke="#66f6e4"/>
        </> : type === 'cv' ? <>
          <rect x="-23" y="-28" width="46" height="56" rx="5"/>
          <path d="M-8-28v56M2-12h11M2 0h9M2 12h6"/>
        </> : type === 'bill' ? <>
          <path d="M-7-16v-12h34v40H14M-28-15H9v44h-37Z"/>
          <path d="m-20 6 8 8L0 0" stroke="#72ebcf"/>
        </> : <>
          <circle cx="-6" cy="-6" r="21"/><path d="M10 10 29 29" strokeWidth="8"/>
          <path d="m-16-6 7 7 13-14" stroke="#72ebcf"/>
        </>}
      </g>
    </g>
  );
}

function Output({ type }) {
  if (type==='cv') return (
    <g transform="rotate(5)">
      <rect x="-75" y="-95" width="150" height="190" rx="5" fill="url(#doc-paper)" />
      <path d="M-75-90Q-75-95-70-95H-27V95H-70Q-75 95-75 90Z" fill="url(#doc-aqua)"/>
      <circle cx="-51" cy="-64" r="14" fill="#c6f6f3" />
      <path d="M-16-69H58M-65-25H-36" stroke="#e79c51" strokeWidth="6"/>
      {[0,1,2].map(i=><g key={i} transform={'translate(-16 '+(-40+i*43)+')'}>
        <rect width="46" height="5" rx="2" fill="#1a5a72"/>
        <path d="M0 13H75M0 20H64M0 27H68" stroke="#9fbec9" strokeWidth="3"/>
        <path d="M-49 27H-20M-49 34H-26" stroke="#bce8ef" strokeWidth="3"/>
      </g>)}
    </g>
  );
  return (
    <g>
      {type==='book' && <path d="M-106 49V-76Q-106-86-96-86H-38L-25-71H86V48Z" fill="url(#doc-orange)" />}
      <rect x="-95" y="-69" width="190" height="142" rx="10" fill="url(#doc-paper)" stroke="#a3d4de" />
      <path d="M-95-42V-60Q-95-69-85-69H85Q95-69 95-60V-42Z" fill="url(#doc-aqua)"/>
      <path d="M-80-55H-22M59-55H80" stroke="#dbfffb" strokeWidth="5" strokeLinecap="round"/>
      {[0,1,2,3].map(i=><g key={i} transform={'translate(0 '+(-27+i*28)+')'}>
        <path d="M-94 14H94M-11-14V14M42-14V14" stroke="#b5ced6"/>
        <rect x="-80" y="-3" width={54+9*(i%2)} height="6" rx="3" fill="#6e9aa9" />
        <rect x="0" y="-3" width="29" height="6" rx="3" fill="#90b8c3" />
        {i===2 && ['truck','bill','form'].includes(type) ?
          <g><circle cx="68" r="9" fill="#ffc387"/><path d="M68-5V1M68 3V6" stroke="#833f10" strokeWidth="3"/></g> :
          <g><circle cx="68" r="9" fill="#79e1cf"/><path d="m63 0 4 4 7-9" stroke="#015852" strokeWidth="3" fill="none"/></g>}
      </g>)}
    </g>
  );
}

export default function DocumentOverview({ slug, paragraphs }) {
  const [heading, type, source, review, output] = processes[slug];
  return (
    <div className={s.overview} data-overview-grid>
      <div className={s.text} data-overview-copy>
        {paragraphs.map(text => <p key={text}>{text}</p>)}
      </div>
      <figure className={s.workflow}>
        <strong>{heading}</strong>
        <div className={s.objects}>
          <svg viewBox="0 0 720 245" aria-hidden="true" focusable="false">
            <defs>
              {[
                ['paper','#ffffff','#cde6ed'], ['page','#cba67a','#fff3d3'],
                ['orange','#ffce89','#dc6e23'], ['aqua','#38b7b3','#086074'],
                ['steel','#fcfcff','#627e94'], ['glass','#34768f','#0c3048']
              ].map(([id,start,end])=>(
                <linearGradient key={id} id={'doc-'+id} x2="100%" y2={id==='page'?'0%':'100%'}>
                  <stop stopColor={start}/><stop offset="1" stopColor={end}/>
                </linearGradient>
              ))}
              <filter id="doc-object-shadow" x="-50%" y="-50%" width="200%" height="210%">
                <feDropShadow dx="3" dy="10" stdDeviation="6" floodColor="#031b27" floodOpacity=".52" />
              </filter>
              <pattern id="doc-floor" width="55" height="22" patternUnits="userSpaceOnUse" patternTransform="skewX(-52)">
                <path d="M0 22V0H55" fill="none" stroke="#96cadd" strokeOpacity=".26" />
              </pattern>
            </defs>
            <rect x="0" y="139" width="720" height="106" fill="url(#doc-floor)"/>
            <path d="M188 119H532" stroke="#ffb873" strokeWidth="3" strokeDasharray="7 7"/>
            <path d="m277 110 10 9-10 9m192-18 10 9-10 9" stroke="#ffc794" strokeWidth="4" fill="none"/>
            <g filter="url(#doc-object-shadow)">
              <g transform="translate(120 117)"><Source type={type}/></g>
              <g transform="translate(360 117)"><Check type={type}/></g>
              <g transform="translate(600 117)"><Output type={type}/></g>
            </g>
          </svg>
        </div>
        <figcaption><span>{source}</span><span>{review}</span><span>{output}</span></figcaption>
      </figure>
    </div>
  );
}
