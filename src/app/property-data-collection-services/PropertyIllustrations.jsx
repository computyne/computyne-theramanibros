import s from "./propertyPage.module.css";

// The two visible faces use the same half-height isometric projection as the street grid.
function Tower({ x, y, width, floors, light = false }) {
  const height = 17 * floors + 10;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0l${width} ${-width/2} 48 6 -${width} ${width/2}Z`} fill="#0b4a5d" opacity=".24"/>
      {[-1,1].map(side => (
        <g key={side} transform={`matrix(${side} -.5 0 1 0 0)`}>
          <rect y={-height} width={width} height={height}
            fill={side === -1 ? (light ? "#e0fbf2" : "#287689") : (light ? "#85c5c9" : "#104562")}/>
          {Array.from({length:floors},(_,i) => (
            <g key={i} transform={`translate(0 ${5-height+i*17})`}>
              <rect x="4" width={width-8} height="11" fill={light ? "#307785" : "#71c2cf"}/>
              <rect x="5" width={width-11} height="3" fill="#164055" opacity=".32"/>
              {(i+side)%3===0 && <rect x={width/2+1} width={width/4-2} height="11" fill="#ffc07c"/>}
              <path d={`M${width/4} 0v11m${width/4} 0V0m${width/4} 0v11`} stroke={light ? "#a8d3d2" : "#14425b"} strokeWidth="2"/>
            </g>
          ))}
          <rect y={-height} width={width} height="4" fill="#f5fffb"/>
        </g>
      ))}
      <g transform={`translate(0 ${-height-width/2})`}>
        <path d={`M0 ${width/2}L${width} 0 0 ${-width/2} ${-width} 0Z`} fill="#c8e8e4" stroke="#fff" strokeWidth="3"/>
        <path d="m-25 0 21-11L17 0-4 11z" fill="#789fa8"/>
        <path d="m-25-6 21-11 21 11L-4 5z" fill="#fff"/>
      </g>
    </g>
  );
}

export function VerifiedCity() {
  return (
    <svg className={s.city} viewBox="0 0 580 416" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="district-side">
          <stop stopColor="#39a795"/><stop offset=".5" stopColor="#267d81"/><stop offset=".501" stopColor="#164e65"/><stop offset="1" stopColor="#0c384d"/>
        </linearGradient>
        <linearGradient id="district-shield" x2=".4" y2="1">
          <stop stopColor="#30c9b0"/><stop offset=".5" stopColor="#008583"/><stop offset="1" stopColor="#005164"/>
        </linearGradient>
        <pattern id="district-grid" width="60" height="30" patternUnits="userSpaceOnUse">
          <path d="m0 0 60 30m0-30L0 30" stroke="#4aa9a6" opacity=".25"/>
        </pattern>
        <g id="district-tree">
          <ellipse rx="11" ry="4" fill="#236976" opacity=".22"/>
          <path d="M0 0v-20" stroke="#165260" strokeWidth="3"/>
          <ellipse cy="-25" rx="10" ry="19" fill="#00887c"/>
          <ellipse cy="-29" cx="-3" rx="7" ry="14" fill="#46c99d"/>
        </g>
      </defs>
      <circle cx="288" cy="198" r="184" fill="#e0f4f0"/>
      <circle cx="288" cy="198" r="196" fill="none" stroke="#92d1c6" strokeDasharray="3 7" strokeWidth="2"/>
      <path d="M0 228 284 86l296 148v34L293 414 0 265Z" fill="url(#district-grid)"/>
      <path d="m42 260 245 124 239-120-236-131Z" fill="#125163" opacity=".13"/>
      <path d="M37 226v21l247 124 247-124v-21" fill="url(#district-side)"/>
      <path d="m37 226 247-124 247 124-247 124Z" fill="#abded5" stroke="#fafffd" strokeWidth="3"/>
      <g transform="matrix(1 .5 -1 .5 284 102)">
        <path d="M0 112h247M96 0v247M193 0v247" fill="none" stroke="white" strokeWidth="27"/>
        <path d="M0 112h247M96 0v247M193 0v247" fill="none" stroke="#789aa6" strokeWidth="20"/>
        <path d="M0 112h247M96 0v247M193 0v247" fill="none" stroke="#fffdf0" strokeWidth="1.5" strokeDasharray="10 7"/>
        <rect x="110" y="126" width="69" height="116" rx="3" fill="#ffe3b5" stroke="#f87730" strokeWidth="3"/>
        <path d="M20 5V98M42 5V98M68 5V98M2 36h78M2 69h78" fill="none" stroke="#6eaea2"/>
      </g>
      <Tower x={302} y={203} width={44} floors={5} light/>
      <Tower x={386} y={231} width={55} floors={7}/>
      <Tower x={186} y={250} width={57} floors={4}/>
      <Tower x={238} y={300} width={49} floors={2} light/>
      {[[109,237],[140,253],[171,266],[294,310],[322,296],[456,213],[425,242]].map(([x,y]) => (
        <use key={x} x={x} y={y} href="#district-tree"/>
      ))}
      <g transform="translate(186 120)">
        <ellipse rx="15" ry="5" fill="#013044" opacity=".25"/>
        <path d="M0 0C-8-13-33-34-33-54a33 33 0 1 1 66 0C33-34 8-13 0 0Z" fill="#ff792e" stroke="#fff" strokeWidth="4"/>
        <circle cy="-54" r="12" fill="white"/>
      </g>
      <g transform="translate(410 256)">
        <path d="M0-61Q30-41 67-40V3Q66 64 0 95Q-66 64-67 3v-43Q-30-41 0-61Z" fill="#143d51" opacity=".4" transform="translate(4 9)"/>
        <path d="M0-61Q30-41 67-40V3Q66 64 0 95Q-66 64-67 3v-43Q-30-41 0-61Z" fill="url(#district-shield)" stroke="white" strokeWidth="6"/>
        <path d="M0-49Q25-33 55-31V3Q55 54 0 82Z" fill="#094460" opacity=".23"/>
        <g className={s.checkmark}>
          <path d="m-29 9 21 21 37-40" stroke="white" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </g>
        <g className={s.padlock}>
          <path d="M-19 6v-12a19 19 0 0 1 38 0V6" stroke="white" strokeWidth="7" fill="none"/>
          <rect x="-29" y="2" width="58" height="43" rx="7" fill="white"/>
          <path d="M0 20v10" stroke="#006569" strokeWidth="6" strokeLinecap="round"/>
          <circle cy="19" r="6" fill="#006569"/>
        </g>
      </g>
    </svg>
  );
}

function DataSheet({x=0, y=0, angle=0, color="#006e76"}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-36" y="-44" width="78" height="98" rx="7" fill="#123b53" opacity=".17"/>
      <rect x="-40" y="-49" width="78" height="98" rx="7" fill="white" stroke={color} strokeWidth="2"/>
      <rect x="-29" y="-36" width="32" height="7" rx="2" fill={color}/>
      <path d="M-29-18H27M-29-7H14M-29 4H27M-29 15H14M-29 26H6" stroke="#98bbc4" strokeWidth="4"/>
    </g>
  );
}

export function ServiceSketch({ type }) {
  return (
    <svg className={s.sketch} viewBox="0 0 300 152" focusable="false" aria-hidden="true">
      {type === "collection" && <>
        <path d="M71 45h46q12 0 12 12v17q0 12 12 12h21M71 115h46q12 0 12-12V86" fill="none" stroke="#087b77" strokeWidth="2.5" strokeDasharray="5 4"/>
        <g transform="translate(76 43)">
          <circle r="23" fill="#047f7e"/>
          <g stroke="white" fill="none" strokeWidth="1.6"><ellipse rx="10" ry="18"/><circle r="18"/><path d="M-16-7h32M-16 7h32M-18 0h36"/></g>
        </g>
        <g transform="translate(76 109) scale(.47)"><DataSheet angle={-9}/></g>
        {[95,68,41].map(y=><g key={y} transform={`translate(198 ${y})`}>
          <path d="M-42 0v20a42 13 0 0 0 84 0V0" fill="#164761"/>
          <ellipse rx="42" ry="13" fill="#61caba" stroke="white" strokeWidth="2"/>
          <circle cx="26" cy="19" r="3" fill="#ff9851"/>
        </g>)}
      </>}
      {type === "extraction" && <>
        <DataSheet x={107} y={79} angle={-9} color="#1c536c"/>
        <path d="M44 79h112l25-20h32" fill="none" stroke="#ff7635" strokeWidth="3"/>
        <rect x="180" y="41" width="80" height="37" rx="6" fill="#153f5b"/>
        <path d="M194 52h31m-31 12h51" stroke="white" strokeWidth="4"/>
        <rect x="166" y="88" width="71" height="28" rx="5" fill="#008585"/>
        <path d="M177 102h49" stroke="white" strokeWidth="4"/>
      </>}
      {type === "mining" && <>
        {[30,51,46,81,65,105].map((h,i)=><rect key={h} x={61+i*28} y={128-h} width="18" height={h} fill={i===5 ? "#ea7532" : "#57b5b0"} rx="4"/>)}
        <circle cx="149" cy="69" r="44" fill="#edfffd" fillOpacity=".8" stroke="#123f57" strokeWidth="9"/>
        <path d="m180 100 34 29" stroke="#123f57" strokeWidth="14" strokeLinecap="round"/>
        <path d="m117 86 22-26 16 10 24-24" fill="none" stroke="#008482" strokeWidth="4"/>
        <circle cx="155" cy="70" r="6" fill="#ff7b36" stroke="white" strokeWidth="2"/>
      </>}
      {type === "cleansing" && <>
        <DataSheet x={130} y={77} angle={-13} color="#7295ab"/>
        <DataSheet x={160} y={73} angle={7}/>
        <circle cx="198" cy="100" r="29" fill="#008275" stroke="white" strokeWidth="4"/>
        <path d="m186 101 8 8 17-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m219 18 5 13 13 5-13 5-5 13-5-13-13-5 13-5ZM70 41l3 10 10 3-10 4-3 10-4-10-10-4 10-3Z" fill="#f37938"/>
      </>}
    </svg>
  );
}
