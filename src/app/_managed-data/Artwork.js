import Icon from "./Icon";
import s from "./artwork.module.css";

// The illustration is server-rendered. The visible table below the hero
// contains the same example with the full field names and review notes.
function Materials() {
  return (
    <defs>
      <linearGradient id="seaGlass" x2=".8" y2="1">
        <stop stopColor="#2c96a9" /><stop offset=".58" stopColor="#0e5069" />
        <stop offset="1" stopColor="#07374f" />
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="#117b89" /><stop offset=".46" stopColor="#35d7ce" />
        <stop offset=".5" stopColor="#8ffff0" /><stop offset=".51" stopColor="#189ba9" />
        <stop offset="1" stopColor="#0f506b" />
      </linearGradient>
      <linearGradient id="mint" x1=".2" x2=".65" y2="1">
        <stop stopColor="#f2fff8" /><stop offset=".45" stopColor="#9af7e4" />
        <stop offset="1" stopColor="#36baaf" />
      </linearGradient>
      <linearGradient id="paper" x1=".15" x2=".68" y2="1">
        <stop stopColor="white" /><stop offset=".64" stopColor="#e4f6f8" />
        <stop offset="1" stopColor="#a4d5dc" />
      </linearGradient>
      <linearGradient id="orange" x2=".5" y2="1">
        <stop stopColor="#ffda94" /><stop offset="1" stopColor="#ff7e38" />
      </linearGradient>
      <linearGradient id="lens" x1=".18" x2=".8" y2="1">
        <stop stopColor="#61eada" stopOpacity=".67"/><stop offset=".55" stopColor="#0f6076" stopOpacity=".92"/>
        <stop offset="1" stopColor="#03223c" stopOpacity=".96"/>
      </linearGradient>
      <filter id="softLight" x="-80%" y="-100%" width="260%" height="300%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <pattern id="circuit" width="80" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 0 80 40M0 40 80 0" stroke="#88ece3" strokeWidth=".7" opacity=".35" />
        <circle cx="40" cy="20" r="1.6" fill="#aaffec" opacity=".7"/>
      </pattern>
      <radialGradient id="falloff"><stop offset=".32" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="fadeGrid"><rect width="640" height="450" fill="url(#falloff)"/></mask>
    </defs>
  );
}

function Platform({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-90 5Q-98 1-90-3L-6-45Q0-48 6-45L90-3Q98 1 90 5L6 47Q0 50-6 47Z" fill="#031e32" transform="translate(0 14)" opacity=".8" />
      <path d="M-94 0v9q0 3 5 6l81 40q8 4 16 0l81-40q5-3 5-6V0" fill="url(#edge)" stroke="#4dc8cb" />
      <path d="M-90 4Q-98 0-90-4L-6-46Q0-49 6-46L90-4Q98 0 90 4L6 46Q0 49-6 46Z" fill="url(#seaGlass)" stroke="#8bf5eb" strokeWidth="1.6"/>
      <path d="M-79 0 0-39 79 0 0 39Z" fill="#063951" stroke="#63c8ca" strokeWidth="1" />
      <path d="m57 24 22-11" stroke="#a3fff3" strokeWidth="3" strokeLinecap="round"/>
    </g>
  );
}

function Signal({ path }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <path d={path} stroke="#4dfce0" strokeOpacity=".36" strokeWidth="7" filter="url(#softLight)" />
      <path d={path} stroke="#43cfca" />
      <path d={path} strokeDasharray="12 108" stroke="#ffe2a2" strokeWidth="4" className={s.pulse} />
    </g>
  );
}

function Mill() {
  return (
    <g transform="translate(128 222)">
      <path d="M-51-40v-65l19-10 15 8v60" fill="url(#edge)" stroke="#8ae9df"/>
      <path d="m-51-105 18 9 16-11-15-8Z" fill="url(#mint)"/>
      <path d="m-51-88 18 9 16-11" stroke="#ffa159" strokeWidth="9" fill="none"/>
      <path d="M0 32-65 0v-53l65 32Z" fill="url(#paper)"/>
      <path d="M0 32V-21l22-32v20l22-32v20l22-32V-1Z" fill="url(#edge)"/>
      {[0,1,2].map(i=><g key={i} transform={`translate(${i*22} ${-12*i})`}>
        <path d="M0-21-65-53l22-32 65 32Z" fill="url(#mint)" stroke="#bbfff3" />
        <path d="M4-15 18-22v12L4-3Z" fill="#093f54"/>
        <path d="M4 4 18-3V9L4 16Z" fill="#1a7180"/>
      </g>)}
      <path d="m-52-32 17 8v12l-17-8Zm22 11 17 8v12l-17-8Z" fill="#20788c"/>
    </g>
  );
}

function Sources() {
  return (
    <>
      <Signal path="M128 230v36l143 72M516 230v36L373 338M322 141v184" />
      <path d="m48 269 197 98m150 0 197-98M175 145l148-74 145 73" stroke="#6296a5" strokeDasharray="4 7" fill="none"/>
      <Platform x={128} y={222} /><Mill />
      <Platform x={515} y={222}/>
      <g transform="translate(515 221)">
        <path d="M0 32-59 2v-67l59 30Z" fill="url(#orange)"/>
        <path d="M0 32 59 2v-67L0-35Z" fill="#d8612c"/>
        <path d="M0-35-59-65 0-95 59-65Z" fill="#ffcf88" stroke="#ffe4af"/>
        <path d="m-39-75 60 30v23l15-7v-23L-24-83Z" fill="#fff3d6"/>
        <path d="m-49-37 29 15v20l-29-15Z" fill="#fff9e9"/>
        <path d="m-44-29 18 9m-18-3 11 5" stroke="#985025" strokeWidth="3"/>
      </g>
      <Platform x={322} y={141} scale={1.12} />
      <g transform="translate(240 62) skewY(-10)">
        <rect x="21" y="-9" width="138" height="94" rx="9" fill="#158793" stroke="#74eddd" />
        <rect x="11" y="-4" width="138" height="94" rx="9" fill="#226478" stroke="#74eddd" />
        <rect width="138" height="94" rx="9" fill="url(#paper)" />
        <path d="M0 22V9Q0 0 9 0H129Q138 0 138 9V22" fill="url(#mint)"/>
        {[12,22,32].map(x=><circle key={x} cx={x} cy="11" r="2.8" fill="#147488"/>)}
        <g stroke="#187b89" strokeWidth="2" fill="none" transform="translate(34 57)">
          <circle r="19"/><ellipse rx="9" ry="19"/><path d="M-19 0h38M-17-9h34M-17 9h34"/>
        </g>
        <path d="M68 41h54m-54 13h39M68 67h46" stroke="#5795a3" strokeWidth="6" strokeLinecap="round" />
      </g>
      <Platform x={322} y={343} scale={1.35}/>
      {[330,296,262].map(y=><g key={y} transform={`translate(322 ${y})`}>
        <path d="M-79 0v22a79 28 0 0 0 158 0V0" fill="url(#edge)" stroke="#55d4cd"/>
        <ellipse rx="79" ry="28" fill="url(#mint)" stroke="#d2fff8" strokeWidth="2"/>
        <path d="M-63 30l9 4m8 3 9 3" stroke="#075061" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="55" cy="33" r="3" fill="#ffcb83"/>
      </g>)}
      <ellipse cx="322" cy="262" rx="62" ry="19" fill="#197786" stroke="white"/>
      <ellipse cx="322" cy="262" rx="34" ry="10" fill="#41ebce" filter="url(#softLight)"/>
      <path d="M322 261c-6-10-32-34-32-56a32 32 0 0 1 64 0c0 22-26 46-32 56Z" fill="url(#orange)" stroke="#ffe1a9" strokeWidth="2"/>
      <circle cx="322" cy="205" r="13" fill="#085164" stroke="#ffe8c0" strokeWidth="4"/>
    </>
  );
}

function Invoice() {
  return (
    <>
      <Platform x={312} y={314} scale={2.31}/>
      <g transform="translate(91 29) skewY(9)">
        {[-28,-14].map(x=><rect key={x} x={x} y={-x} width="230" height="288" rx="11" fill="url(#seaGlass)" stroke="#7bcdc9" strokeWidth="1.7"/>)}
        <path d="M12 0H193l42 42V276q0 12-12 12H12q-12 0-12-12V12Q0 0 12 0" fill="url(#paper)" />
        <path d="M193 0v33q0 9 9 9h33" fill="#87c6d0" />
        <text x="22" y="44" fontSize="23" fontWeight="800" fill="#123e50">INVOICE</text>
        <text x="23" y="69" fontSize="16" fontWeight="650" fill="#2d6470">No. 00481</text>
        <path d="M24 94h124m-124 12h76m-76 49h187m-187 39h187" stroke="#a2c8cd" strokeWidth="5" strokeLinecap="round"/>
        <path d="M24 137h36m24 0h37m31 0h59" stroke="#4b8291" strokeWidth="7" />
        <g fill="#163f50" fontSize="17" fontWeight="700">
          <text x="25" y="181">3 × $40</text>
          <text x="150" y="181">$120</text>
          <text x="22" y="245">Total due</text>
          <text x="142" y="245">$125</text>
        </g>
        <rect x="12" y="221" width="208" height="36" rx="4" fill="#ffad581a" stroke="#ef743d" strokeWidth="2.5" strokeDasharray="7 3" />
        <g className={s.scan}>
          <path d="M-13 168H248" stroke="#00efd0" strokeWidth="15" filter="url(#softLight)"/>
          <path d="M-13 168H248" stroke="#00aa9c" strokeWidth="2"/>
          <circle cx="-12" cy="168" r="6" fill="#6affeb"/><circle cx="247" cy="168" r="6" fill="#6affeb"/>
        </g>
      </g>
      <Signal path="M320 125h31l34-34h90v42M320 177h122M320 220h122M320 270h122"/>
      <g transform="translate(374 162) skewY(-12)">
        <rect x="9" y="10" width="217" height="174" rx="14" fill="#0b3448" stroke="#2eb5b0" strokeWidth="2"/>
        <rect width="217" height="174" rx="14" fill="url(#seaGlass)" stroke="#7ef2da" strokeWidth="2"/>
        <path d="M0 48V14Q0 0 14 0H203q14 0 14 14V48" fill="url(#mint)"/>
        <text x="20" y="31" fontSize="18" fontWeight="800" fill="#0b4251">IMPORT FILE</text>
        <path d="M0 89H217M0 130H217M115 48v126" stroke="#84ebe6" opacity=".45"/>
        <g fill="#e7fffc" fontSize="17" fontWeight="600">
          <text x="17" y="76">Invoice</text><text x="134" y="76">00481</text>
          <text x="17" y="116">Items</text><text x="134" y="116">120.00</text>
          <text x="17" y="157">Due</text><text x="134" y="157" fill="#ffbe80">125.00</text>
        </g>
      </g>
    </>
  );
}

function Contact() {
  return (
    <>
      <Platform x={316} y={310} scale={2.4}/>
      <g transform="translate(85 125) skewY(-10)">
        {[2,1].map(i=><rect key={i} x={i*21} y={-i*15} width="332" height="214" fill="url(#seaGlass)" stroke="#50c6c1" strokeWidth="2" rx="19"/>)}
        <rect width="332" height="214" rx="19" fill="url(#paper)" />
        <circle cx="59" cy="62" r="36" fill="#aadfdc" />
        <circle cx="59" cy="53" r="12" fill="#156575"/>
        <path d="M36 84q3-16 23-16t23 16a32 32 0 0 1-46 0" fill="#156575"/>
        <text x="114" y="54" fill="#12364b" fontSize="24" fontWeight="750">Birch Lane Ltd</text>
        <text x="115" y="81" fill="#316477" fontSize="18" fontWeight="600">birch.example</text>
        <path d="M24 113H308" stroke="#85b4c2" />
        <text x="26" y="143" fill="#2c6375" fontSize="17" fontWeight="600">Country</text>
        <text x="124" y="143" fill="#143b50" fontSize="17" fontWeight="700">United States</text>
        <rect x="14" y="158" width="299" height="40" rx="6" fill="#ffe7c9" stroke="#f1984a" strokeWidth="2" />
        <text x="26" y="184" fill="#81421f" fontSize="17" fontWeight="600">Job title</text>
        <text x="124" y="184" fill="#733315" fontSize="17" fontWeight="750">Director</text>
      </g>
      {[0,1].map(i=><g key={i} transform={`translate(469 ${74+58*i})`}>
        <path d="M-56 0h56" stroke="#7ae5dc" strokeDasharray="4 5" strokeWidth="2"/>
        <rect width="100" height="40" x="-4" y="-20" rx="10" fill="url(#seaGlass)" stroke="#4fb5b6"/>
        <circle cx="18" cy="0" r="12" fill="url(#mint)"/>
        <path d="m12 0 4 4 8-9" stroke="#005161" strokeWidth="3" fill="none"/>
        <path d="M40-4h40M40 5h30" stroke="#94e6d9" strokeWidth="4" strokeLinecap="round"/>
      </g>)}
      <g transform="translate(409 237) rotate(-6)">
        <path d="m64 63 89 89" stroke="#022337" strokeWidth="40" strokeLinecap="round"/>
        <path d="m67 61 90 90" stroke="#76c0c6" strokeWidth="30" strokeLinecap="round"/>
        <path d="m100 93 58 58" stroke="#209293" strokeWidth="42" strokeLinecap="round"/>
        <path d="m101 90 58 58" stroke="url(#mint)" strokeWidth="34" strokeLinecap="round"/>
        <circle cy="7" r="92" fill="#0d475b" stroke="#1baab0" strokeWidth="9"/>
        <circle r="87" fill="url(#lens)" stroke="url(#mint)" strokeWidth="14"/>
        <circle r="77" fill="none" stroke="#63dad6" strokeWidth="2"/>
        <path d="M-61-27a68 68 0 0 1 65-40" fill="none" stroke="#a2fcf7" strokeLinecap="round" strokeWidth="5" opacity=".72"/>
        <path d="M-7-38q7-12 14 0l40 67q6 12-6 12h-82q-12 0-6-12Z" fill="url(#orange)" stroke="#ffdfa3" strokeWidth="2"/>
        <path d="M0-11V9m0 15v1" stroke="#523019" strokeWidth="9" strokeLinecap="round"/>
      </g>
    </>
  );
}

const scenes = {
  collection: [Sources, "North Mill Ltd.", "Leeds, GB", "Source linked", "link"],
  extraction: [Invoice, "Invoice 00481", "$5 difference", "Check total", "receipt"],
  validation: [Contact, "Job title", "Sources differ", "On hold", "user"],
};

export default function Artwork({ kind }) {
  const [Scene, label, value, status, icon] = scenes[kind];
  return (
    <div className={s.scene} aria-hidden="true">
      <svg className={s.art} viewBox="0 0 640 450" fill="none" focusable="false">
        <Materials />
        <rect width="640" height="450" fill="url(#circuit)" mask="url(#fadeGrid)"/>
        <g stroke="#83ded6" opacity=".75">
          {[[62,100],[430,45],[608,186],[146,381],[556,318],[209,46]].map(([x,y])=>(
            <path key={x} d={`M${x-5} ${y}h10m-5-5v10`}/>
          ))}
        </g>
        <Scene />
      </svg>
      <div className={s.ticket + " " + s[kind]}>
        <i><Icon name={icon} /></i>
        <div><strong>{label}</strong><small>{value}</small></div>
        <b>{status}</b>
      </div>
    </div>
  );
}
