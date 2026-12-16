import Icon from "./HireIcon";
import s from "./design.module.css";

// The only raster artwork on these two sections is the hero photograph/CGI.
// Responsive WebP sources are selected by the browser, not by client JS.
export function IndustryHeroPicture({image}) {
 const {desktop,medium,mobile}=image;
 return <picture className={s.industryHeroPicture} aria-hidden="true">
   <source media="(max-width: 760px)" srcSet={mobile.src}/>
   <img src={desktop.src} srcSet={`${medium.src} ${medium.width}w, ${desktop.src} ${desktop.width}w`} sizes="100vw" width={desktop.width} height={desktop.height} alt="" fetchPriority="high" loading="eager" decoding="async"/>
 </picture>;
}

// All object graphics below are inline vector elements. No raster image,
// third-party icon dependency, animation, canvas, or invented performance KPI.
const palettes={
 "real-estate":["#81e0c4","#218b7f","#134c50","#ffba7d"],
 "logistics-and-transportation":["#91d8ff","#237da8","#154568","#ffb36b"],
 "ecommerce":["#dec4ff","#825eb8","#453669","#ffbc85"],
 "ites":["#8de8ed","#257a9e","#164a69","#a7a6ff"],
 "finance-and-accounting":["#9fe4df","#267b8e","#123f60","#e9be76"],
 "energy-and-utilities":["#c9ed9e","#54855c","#24594b","#ffd078"],
 "healthcare":["#b3e8f3","#278ba3","#174e69","#e5b2ff"],
 "staffing-and-recruitment":["#e6c8ff","#8a61ac","#48365e","#ffbc88"],
};
function IsoBlock({x,y,w,h,d,front,side,top,stroke,children}){
 const z=d*.56;
 return <g stroke={stroke} strokeWidth=".85" strokeLinejoin="round">
  <path d={`M${x} ${y}l${d} ${-z}h${w}l${-d} ${z}z`} fill={top}/>
  <rect x={x} y={y} width={w} height={h} fill={front}/>
  <path d={`M${x+w} ${y}l${d} ${-z}v${h}l${-d} ${z}z`} fill={side}/>{children}
 </g>;
}
function Sheet({x,y,w=78,h=108,angle=0,palette,check=false,cross=false,person=false}){
 const [a,b,c,gold]=palette;
 return <g transform={`translate(${x} ${y}) rotate(${angle} ${w/2} ${h/2})`}>
  <rect x="4" y="6" width={w} height={h} rx="7" fill="#041823" opacity=".38"/>
  <rect width={w} height={h} rx="7" fill="#edf8f7" stroke="#c2e0e0" strokeWidth="1.2"/>
  <path d={`M0 7Q0 0 7 0H${w-8}L${w} 8V21H0Z`} fill={b}/>
  {cross?<path d={`M${w/2} 4v13m-6-6.5h12`} stroke="white" strokeWidth="3.6" strokeLinecap="round"/>:person?<g fill="#fff"><circle cx="13" cy="8" r="4"/><path d="M5 18q0-8 8-8t8 8z"/></g>:<g stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d={`M10 9h${w-24}M10 15h${w*.38}`}/></g>}
  {person&&<><circle cx="18" cy="39" r="9" fill={a}/><path d="M6 59q0-12 12-12t12 12z" fill={b}/></>}
  {[0,1,2,3].map((i)=><g key={i} stroke={i===3?b:"#91aeb8"} strokeWidth="2.8" strokeLinecap="round"><path d={`M${person&&i<2?38:11} ${33+i*14}h${(person&&i<2?w-49:w-22)*(i%2?.7:1)}`}/></g>)}
  {check?<><circle cx={w-17} cy={h-15} r="11" fill={b}/><path d={`M${w-22} ${h-15}l4 4 7-8`} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>:<rect x="11" y={h-15} width={w-22} height="5" rx="2.5" fill={gold} opacity=".85"/>}
 </g>;
}
function Pin({x,y,palette}){return <g transform={`translate(${x} ${y})`}><path d="M0 0c-15 0-20 16-11 27L0 42l11-15C20 16 15 0 0 0Z" fill={palette[3]} stroke="#ffebc6" strokeWidth="1.4"/><circle cy="14" r="6" fill="#15384a"/></g>}
function House({x,y,palette}){
 const [a,b,c,gold]=palette;
 return <g transform={`translate(${x} ${y})`}>
  <IsoBlock x={0} y={46} w={112} h={72} d={40} front="#e0e8e4" side="#7caba9" top="#eff7ed" stroke="#b5dad5"/>
  <path d="M-9 47 56-4 122 47 162 25 96-25 56-4 122 47Z" fill={c} stroke={a} strokeWidth="1.3" strokeLinejoin="round"/>
  <path d="M-9 47 56-4 122 47Z" fill={b} stroke={a} strokeWidth="1.3"/>
  <path d="M122 47 162 25 96-25 56-4Z" fill={c} stroke={a} strokeWidth="1.1"/>
  <rect x="43" y="79" width="26" height="39" rx="2" fill={c}/><circle cx="63" cy="101" r="2" fill={gold}/>
  {[11,81].map(v=><g key={v}><rect x={v} y="61" width="22" height="23" fill={gold} stroke="#517a80" strokeWidth="2"/><path d={`M${v+11} 61v23m${-11} -11h22`} stroke="#517a80" strokeWidth="1.6"/></g>)}
  <path d="M127 60l15-8v25l-15 8z" fill={gold} stroke="#517a80"/>
 </g>;
}
function Building({x,y,palette}){
 const [a,b,c,gold]=palette;
 return <g transform={`translate(${x} ${y})`}>
  <IsoBlock x={0} y={12} w={94} h={136} d={36} front={c} side={b} top={a} stroke={a}/>
  {Array.from({length:4},(_,r)=>Array.from({length:3},(_,i)=><rect key={`${r}-${i}`} x={12+i*25} y={24+r*29} width="16" height="17" rx="1.4" fill={(r+i)%3===0?gold:a} opacity=".85"/>))}
  {[0,1,2,3].map(i=><path key={i} d={`M103 ${31+i*29}l17-9v15l-17 9z`} fill={a} opacity=".75"/>)}
 </g>;
}
function Container({x,y,w=142,h=64,palette,orange=false}){
 const [a,b,c,gold]=palette;const f=orange?"#b77743":b;const side=orange?"#815133":c;
 return <g transform={`translate(${x} ${y})`}><IsoBlock x={0} y={0} w={w} h={h} d={28} front={f} side={side} top={orange?gold:a} stroke={orange?"#f0b175":a}/>{Array.from({length:Math.floor(w/13)-1},(_,i)=><path key={i} d={`M${12+i*13} 6v${h-12}`} stroke={side} strokeWidth="3.6" opacity=".65"/>)}<path d={`M${w+7} 3v${h-4}m12 ${-h-6}v${h-4}`} stroke={a} opacity=".6" strokeWidth="1.4"/><rect x="4" y={h-7} width={w-8} height="3" fill="#122e42" opacity=".5"/></g>;
}
function Parcel({x,y,w=70,h=65,palette}){
 return <g transform={`translate(${x} ${y})`}><IsoBlock x={0} y={0} w={w} h={h} d={25} front="#c89155" side="#96683f" top="#e7bb80" stroke="#f2c78e"/><path d={`M${w*.43} 0l25-14h${w*.13}l-25 14v${h}h${-w*.13}z`} fill="#ead3a1" opacity=".84"/><rect x="8" y={h-29} width="28" height="19" rx="2" fill="#f5eee0"/><g stroke="#46545c" strokeWidth="1">{[0,3,5,9,12,15,18].map(n=><path key={n} d={`M${12+n} ${h-26}v11`}/>)}</g></g>;
}
function Monitor({x,y,w=166,h=107,palette,children}){
 const [a,b,c,gold]=palette;return <g transform={`translate(${x} ${y})`}><rect x="6" y="6" width={w} height={h} rx="9" fill="#061924" opacity=".65"/><rect width={w} height={h} rx="9" fill="#c0d6da" stroke={a}/><rect x="7" y="7" width={w-14} height={h-21} rx="5" fill={c} stroke={b}/><circle cx={w/2} cy={h-6} r="2.6" fill={b}/><path d={`M${w*.43} ${h}v13l-20 7h${w*.14+40}l-20-7v-13Z`} fill="#8baab5" stroke={a} strokeWidth=".8"/>{children}</g>
}
function Scene({slug,art}){
 const p=palettes[slug], [a,b,c,gold]=p; const id=`ind-object-${slug}`;let objects;
 switch(slug){
 case "real-estate":objects=<>
  <g stroke="#70b8ae" fill="#1f5c60" strokeWidth="1.2" opacity=".8"><path d="M36 209 199 119 504 160 351 251Z"/><path d="M105 210 267 124M178 234 341 145M252 244 413 155M111 170 423 218M164 142 479 191"/><path d="M162 159 229 126 349 144 281 181Z" fill="#51948c"/></g>
  <Building x={330} y={51} palette={p}/><House x={184} y={100} palette={p}/><Pin x={240} y={49} palette={p}/>
  <Sheet x={58} y={102} w={95} h={126} angle={-9} palette={p} check/>
  <path d="M153 161 179 161 192 150" stroke={gold} fill="none" strokeDasharray="4 4" strokeWidth="2"/>
 </>;break;
 case "logistics-and-transportation":objects=<>
  <Container x={187} y={83} w={165} h={60} palette={p} orange/>
  <Container x={236} y={49} w={128} h={46} palette={p}/>
  <g transform="translate(177 149)"><rect y="0" width="209" height="62" rx="3" fill="#356c8f" stroke={a}/><path d="M0 0 23-14h202L209 0Z" fill="#98c6da"/><path d="M209 0h50l25 28v34h-75Z" fill="#dbe8ee" stroke="#99bfd0" strokeWidth="1.4"/><path d="M224 7h30l18 22h-48Z" fill="#17435b"/><path d="M209 37h75" stroke="#6e9cad" strokeWidth="2"/><path d="M282 43h5v8h-8" fill={gold}/><rect x="-3" y="59" width="290" height="8" rx="3" fill="#183c54"/>{[32,151,237].map(x=><g key={x}><circle cx={x} cy="66" r="14" fill="#071a28" stroke="#6e98aa" strokeWidth="2"/><circle cx={x} cy="66" r="6" fill="#a9c0cd"/></g>)}{Array.from({length:14},(_,i)=><path key={i} d={`M${11+i*13} 6v46`} stroke="#153e58" opacity=".7" strokeWidth="3"/>)}</g>
  <Sheet x={61} y={98} w={99} h={133} palette={p} angle={-9} check/>
  <path d="M152 112Q198 21 303 27T494 75" fill="none" stroke={gold} strokeDasharray="5 5" strokeWidth="1.8"/><Pin x={494} y={42} palette={p}/>
 </>;break;
 case "ecommerce":objects=<>
  <Monitor x={295} y={40} w={216} h={139} palette={p}><g fill="#f1e6ff"><rect x="20" y="20" width="65" height="62" rx="5"/><rect x="93" y="20" width="48" height="30" rx="3"/><rect x="148" y="20" width="48" height="30" rx="3"/><rect x="93" y="57" width="48" height="25" rx="3"/><rect x="148" y="57" width="48" height="25" rx="3"/></g><path d="m35 52 17-18 18 18-18 13z" fill={gold}/><g stroke={a} strokeWidth="3" strokeLinecap="round"><path d="M22 94h172M22 104h102"/></g></Monitor>
  <Parcel x={204} y={150} w={94} h={82} palette={p}/><Parcel x={111} y={176} w={72} h={58} palette={p}/><Parcel x={160} y={103} w={74} h={68} palette={p}/>
  <Sheet x={63} y={62} w={79} h={104} angle={-11} palette={p} check/>
  <path d="M141 94H244q17 0 17 17v19" stroke={a} strokeDasharray="5 5" strokeWidth="2" fill="none"/>
 </>;break;
 case "ites":objects=<>
  {[0,1,2].map((i)=><g key={i} transform={`translate(${260+i*71} ${51-i*8})`}><IsoBlock x={0} y={0} w={61} h={164} d={24} front={c} side={b} top={a} stroke={a}/>{Array.from({length:5},(_,j)=><g key={j}><rect x="6" y={9+j*29} width="49" height="23" rx="3" fill="#071f36" stroke="#527da0"/><path d={`M12 ${17+j*29}h22m-22 6h15`} stroke={b} strokeWidth="2.5"/><circle cx="45" cy={20+j*29} r="2.8" fill={j%2?gold:a}/></g>)}</g>)}
  <g transform="translate(79 130)"><path d="M0 18 24 0h111l18 20v40H0Z" fill="#b3cbd5" stroke={a}/><rect x="12" y="28" width="126" height="11" rx="4" fill="#102e48"/><rect x="20" y="31" width="110" height="4" fill={a}/><path d="M25 60h105l14 29H11Z" fill="#e7f5f5" stroke="#b9d6e2"/><path d="M30 70h91M27 77h78" stroke="#7a9cba" strokeWidth="2"/></g>
  <Sheet x={99} y={54} w={74} h={88} angle={-7} palette={p}/><path d="M222 140h23V98h15" stroke={gold} strokeWidth="2" strokeDasharray="5 4" fill="none"/>
 </>;break;
 case "finance-and-accounting":objects=<>
  <Sheet x={80} y={62} w={120} h={155} angle={-11} palette={p} check/>
  <g transform="translate(235 86) rotate(8 64 82)"><rect width="128" height="166" rx="12" fill="#182e45" stroke={a} strokeWidth="1.5"/><rect x="12" y="13" width="104" height="36" rx="5" fill="#cbe6e0"/><path d="M22 25h84M22 36h65" stroke={b} strokeWidth="3" strokeLinecap="round"/>{Array.from({length:4},(_,r)=>Array.from({length:3},(_,i)=><rect key={`${r}-${i}`} x={12+i*36} y={61+r*24} width="30" height="18" rx="3" fill={i===2&&r===3?gold:"#49677a"} stroke="#7b9aa9" strokeWidth=".7"/>))}</g>
  {[{x:405,y:204,n:5},{x:458,y:180,n:8},{x:503,y:215,n:3}].map(({x,y,n})=><g key={x}>{Array.from({length:n},(_,i)=><g key={i}><rect x={x-22} y={y-i*6-5} width="44" height="6" fill="#ab874e"/><ellipse cx={x} cy={y-i*6-5} rx="22" ry="7" fill={gold} stroke="#ffe0a3" strokeWidth="1"/></g>)}</g>)}
  <path d="M380 145V65h130M394 122l26-21 23 8 27-28 30-11" stroke={a} strokeWidth="2" fill="none" strokeLinecap="round"/><circle cx="500" cy="70" r="4" fill={gold}/>
 </>;break;
 case "energy-and-utilities":objects=<>
  <g transform="translate(91 115)"><path d="M0 32 137 0 212 56 75 89Z" fill="#143f60" stroke={a} strokeWidth="2"/><path d="M75 89 212 56v7L75 96 0 39v-7" fill="#38758a" stroke={a}/>{[1,2,3].map(i=><path key={i} d={`M${i*137/4} ${32-i*8}l75 56`} stroke="#96c4df" strokeWidth="1.1"/>)}{[1,2,3].map(i=><path key={i} d={`M${i*75/4} ${32+i*14}l137-32`} stroke="#96c4df" strokeWidth="1.1"/>)}<path d="M56 80 48 108m117-39 7 17" stroke="#a0b9c4" strokeWidth="5"/></g>
  {[{x:246,y:63},{x:335,y:37}].map(({x,y},i)=><g key={x} transform={`translate(${x} ${y})`} stroke={a} fill="#d1e4df"><path d={`M-3 0 3 0 8 ${i?153:124}h-16z`} strokeWidth="1"/><path d="M0 0 5-9 48-23 5 3 39 38 2 8-35 44-6 4-35-28-4-8z" fill="#b2d8cc" strokeWidth="1"/><circle r="6" fill={gold}/></g>)}
  <g transform="translate(423 98)"><rect width="98" height="123" rx="13" fill="#d7e4e5" stroke={a} strokeWidth="1.6"/><circle cx="49" cy="42" r="32" fill="#254c56" stroke={b} strokeWidth="3"/><path d="M25 48a25 25 0 1 1 48 0M49 42l17-15" stroke={a} strokeWidth="3" fill="none" strokeLinecap="round"/><circle cx="49" cy="42" r="5" fill={gold}/><rect x="14" y="81" width="70" height="25" rx="5" fill="#385c51"/><path d="M27 94h44" stroke={a} strokeWidth="3" strokeDasharray="8 4"/></g>
  <path d="M302 179Q358 215 422 179" stroke={gold} strokeDasharray="5 4" strokeWidth="2" fill="none"/>
 </>;break;
 case "healthcare":objects=<>
  <g transform="translate(108 96)"><path d="M0 28V9q0-9 10-9h56l17 19h119q10 0 10 10v106H0Z" fill={b} stroke={a} strokeWidth="1.5"/><rect x="13" y="26" width="184" height="99" rx="5" fill="#d8eaed"/><path d="M0 49h211l-17 87H16Z" fill={c} stroke={a} strokeWidth="1.5"/><circle cx="103" cy="90" r="25" fill="#dceff4"/><path d="M103 76v28M89 90h28" stroke={b} strokeWidth="10" strokeLinecap="round"/></g>
  <Sheet x={274} y={45} w={111} h={159} angle={6} palette={p} cross check/>
  <g transform="translate(424 125)"><path d="M38 0 74 15v35c0 28-36 47-36 47S2 78 2 50V15Z" fill={b} stroke={a} strokeWidth="2"/><rect x="21" y="37" width="34" height="31" rx="5" fill="#e1f3f6"/><path d="M27 37V28a11 11 0 0 1 22 0v9" stroke="#e1f3f6" strokeWidth="5" fill="none"/><path d="M38 48v10" stroke={c} strokeWidth="4" strokeLinecap="round"/></g>
  <path d="M392 103Q414 91 444 105" stroke={gold} strokeDasharray="4 4" strokeWidth="2" fill="none"/>
 </>;break;
 case "staffing-and-recruitment":objects=<>
  <Sheet x={65} y={82} w={93} h={131} angle={-12} palette={p} person/>
  <Sheet x={125} y={62} w={104} h={145} angle={-4} palette={p} person/>
  <Sheet x={201} y={72} w={103} h={143} angle={7} palette={p} person check/>
  <g transform="translate(363 59)"><rect width="140" height="113" rx="9" fill="#f3edf7" stroke={a} strokeWidth="1.5"/><rect width="140" height="27" rx="8" fill={b}/><path d="M30 -5v18m80-18v18" stroke="#d5c4ef" strokeWidth="5" strokeLinecap="round"/>{Array.from({length:3},(_,r)=>Array.from({length:5},(_,i)=><rect key={`${r}-${i}`} x={12+i*24} y={37+r*23} width="19" height="17" rx="3" fill={r===1&&i===3?gold:"#d2c8df"}/>))}</g>
  <g transform="translate(352 174)"><path d="M0 0h51l14 12h96v56H0Z" fill={b} stroke={a} strokeWidth="1.5"/><rect x="12" y="20" width="135" height="36" rx="6" fill={c} stroke={a}/><circle cx="30" cy="38" r="9" fill={a}/><path d="M25 38l4 4 6-8" stroke={c} strokeWidth="2" fill="none"/><path d="M47 34h82M47 43h61" stroke={a} strokeWidth="2.4" strokeLinecap="round"/></g>
  <path d="M298 137h38v-22h22M309 198h39" stroke={gold} strokeDasharray="5 4" strokeWidth="2" fill="none"/>
 </>;break;
 default:objects=null;
 }
 return <svg viewBox="0 0 580 270" className={s.industryObjectSvg} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id={`${id}-glow`} cx="53%" cy="51%" r="66%"><stop stopColor={b} stopOpacity=".4"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient><linearGradient id={`${id}-floor`} x1="0" x2="1" y1="0" y2="1"><stop stopColor={b} stopOpacity=".38"/><stop offset="1" stopColor={c} stopOpacity=".15"/></linearGradient></defs>
  <rect width="580" height="270" fill={`url(#${id}-glow)`}/>
  <g opacity=".21" stroke={a} strokeWidth=".7" fill="none"><path d="M16 218 206 107 565 164 375 264Z" fill={`url(#${id}-floor)`}/>{[0,1,2,3,4,5].map(i=><path key={i} d={`M${16+i*60} ${218+i*7.5}l190-111M${16+i*32} ${218-i*18.5}l359 57`}/>)}</g>
  <path d="M20 238Q180 250 330 233T560 222" fill="none" stroke={a} strokeOpacity=".5" strokeWidth="1.5"/>
  <g>{objects}</g>
 </svg>;
}

export function IndustryOverviewArtwork({slug,art}){
 return <figure className={s.industryOverviewFigure} data-overview-vector="true">
  <div className={s.industryVisualHeader}><div><strong>{art.title}</strong></div><span className={s.industryVisualIcon}><Icon name={art.sources[0][0]} size={26}/></span></div>
  <div className={s.industryObjectStage}><Scene slug={slug} art={art}/></div>
  <div className={s.industrySourceStrip}>{art.sources.map(([icon,label])=><span key={label}><Icon name={icon} size={17}/>{label}</span>)}</div>
  <div className={s.industryVisualBody}>
    <ol className={s.industryVisualSteps} aria-label="Example processing stages">{art.stages.map((stage,i)=><li key={stage}><span className={s.industryStepNum}>{String(i+1).padStart(2,"0")}</span><span>{stage}</span>{i<art.stages.length-1&&<Icon name="arrow" size={15}/>}</li>)}</ol>
    <div className={s.industryVisualOutput}><span className={s.industryOutputIcon}><Icon name="review" size={23}/></span><div><small>REVIEWED DELIVERABLE</small><strong>{art.output}</strong></div></div>
    <div className={s.industryVisualChecks} aria-label={art.overview}>{art.rows.map(([field,evidence,status])=><div key={field}><strong>{field}</strong><small>{evidence}</small><span className={status==="Review"?s.industryCheckReview:s.industryCheckPass}><Icon name={status==="Review"?"flag":"check"} size={13}/>{status}</span></div>)}</div>
  </div>
  <figcaption className={s.industryVisualNote}><Icon name="review" size={16}/><span>{art.note} </span></figcaption>
 </figure>;
}
