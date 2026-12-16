import Icon from "./DigitisationIcon";
import s from "./digitisation.module.css";

const C = {
  dark: "#102d3d", deep: "#0a2130", ink: "#17384c", muted: "#557286",
  teal: "#087e82", aqua: "#9ce2de", blue: "#3b7eaa", violet: "#76639f",
  line: "#cbdfe5", white: "#ffffff", pale: "#eef6f7",
  blueWash: "#e9f1f8", tealWash: "#e4f3ef", violetWash: "#eee9f6",
};
const tones = ["teal", "blue", "violet", "green"];
const responsive = { display: "block", width: "100%", height: "auto", maxWidth: "100%" };

// Original service workflow labels, retained across the accessible solution panels.
export const serviceVisuals = [
  ["image", "Paper-to-digital capture", "Paper collection", "Scan & inspect", "Digital images"],
  ["ai", "Searchable text layer", "Document image", "Recognise & review", "Searchable PDF"],
  ["tag", "Metadata and retrieval", "Digital files", "Classify & index", "Searchable index"],
  ["layers", "Repository-ready formats", "Captured file", "Convert & format", "Agreed file formats"],
  ["verify", "Document acceptance", "Captured records", "Validate & reconcile", "Checked files"],
  ["database", "Controlled archive delivery", "Indexed collection", "Organise & deliver", "Digital archive"],
];
export function Tile({ name, index = 0, size = 23 }) {
  return <span className={`${s.tile} ${s[tones[index % tones.length]]}`}><Icon name={name} size={size}/></span>;
}
function Frame({ name, width, height, className, children }) {
  return <div className={className} data-digitisation-art={name} aria-hidden="true" style={{ width: "100%" }}><svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={responsive} focusable="false" fontFamily="inherit">{children}</svg></div>;
}
function Document({ x = 0, y = 0, width = 70, height = 92, color = C.blue, fill = C.white, image = false, form = false }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M8 0h${width - 28}l20 20v${height - 28}q0 8-8 8H8q-8 0-8-8V8q0-8 8-8Z`} fill={fill} stroke={C.line} strokeWidth="1.4"/>
    <path d={`M${width - 20} 0v14q0 6 6 6h14`} fill="none" stroke={color} strokeWidth="1.4"/>
    {image ? <g fill="none" stroke={color} strokeWidth="1.5"><rect x="12" y="30" width={width - 24} height="30" rx="2"/><circle cx="23" cy="39" r="3"/><path d={`m12 54 12-10 10 8 10-9 14 12`}/></g> : form ? <g fill="none" stroke={color} strokeWidth="1.5">{[33, 50, 67].map(n => <g key={n}><rect x="12" y={n} width="7" height="7" rx="1"/><path d={`M26 ${n+3.5}h${width-38}`}/></g>)}</g> : <g stroke={color} strokeWidth="3" strokeLinecap="round" opacity=".6"><path d={`M13 34h${width-31}M13 48h${width-26}M13 62h${width-31}`}/><path d={`M13 76h${width-42}`} opacity=".6"/></g>}
  </g>;
}
function DocumentIcon({ x = 0, y = 0, size = 23, color = C.blue }) {
  return <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke={color} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6M9 16h6"/></g>;
}
function Check({ x, y, radius = 9, color = C.teal, fill = C.tealWash }) {
  return <g transform={`translate(${x} ${y})`}><circle r={radius} fill={fill}/><path d="m-4 0 2.6 2.7 5-5.4" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></g>;
}
function Search({ x, y, color = C.muted }) {
  return <g transform={`translate(${x} ${y})`} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round"><circle cx="6" cy="6" r="5"/><path d="m10 10 4 4"/></g>;
}
function Database({ x = 0, y = 0, scale = 1, color = C.teal }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth="1.7"><ellipse cx="15" cy="5" rx="13" ry="4"/><path d="M2 5v20c0 6 26 6 26 0V5M2 15c0 6 26 6 26 0"/></g>;
}
function Arrow({ x1, x2, y, color = "#8eb2be" }) {
  return <path d={`M${x1} ${y}H${x2}m-5-5 5 5-5 5`} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>;
}

/** Native editable linework: document scanner, archive shelves and indexed transfer routes. */
export function HeroBackdrop({ className }) {
  return (
    <svg
      className={className}
      data-cp-hero-background
      data-digitisation-hero-background
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 650"
      width="900"
      height="650"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", pointerEvents: "none", maxWidth: "none" }}
    >
      {/* A connected capture bench: paper feeder, text recognition and indexed archive. */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M151 92H822V598H151Z" fill="#153744" opacity=".5" />
        <path d="M147 601H879v18H147Z" fill="#173b49" opacity=".8" />
        <path d="M159 603h707M183 621h661" fill="none" stroke="#41616b" strokeWidth="1.2" opacity=".45" />

        <g opacity=".86">
          <path d="M185 4h79l14 14v62h-93Z" fill="#1a3b49" stroke="#355966" />
          <path d="M177 10h79l14 14v62h-93Z" fill="#224450" stroke="#456a74" />
          <path d="M169 17h77l17 17v49h-94Z" fill="#2a4d59" stroke="#517780" />
          <path d="M246 17v17h17" fill="none" stroke="#628a91" />
          <path d="M183 36h38m-38 11h62m-62 11h51m-51 11h62" fill="none" stroke="#78a3a7" strokeWidth="2.3" opacity=".7" />
          <path d="M150 61h154l10 13v20H141V74Z" fill="#183d4b" stroke="#426773" />
          <path d="M151 74h153" stroke="#9ce2de" strokeWidth="2.2" opacity=".47" />
          <path d="M162 56h131l11 18H151Z" fill="#9ce2de" opacity=".07" />
          <path d="M154 84h103" stroke="#547983" strokeWidth="3" />
          <rect x="292" y="82" width="6" height="4" rx="2" fill="#9ce2de" opacity=".58" />
        </g>

        <g fill="none" stroke="#5f9297" strokeWidth="1.3" opacity=".44">
          <path d="M315 64h40m-6-4 6 4-6 4M566 64h61m-6-4 6 4-6 4" />
          <path d="M828 66h22q13 0 13 13v35" />
        </g>

        <g opacity=".82">
          <rect x="369" y="20" width="186" height="68" rx="10" fill="#1c404e" stroke="#3f6370" />
          <path d="M383 35v-5h8m145 0h6v6m0 36v5h-7m-145 0h-7v-6" fill="none" stroke="#7bafb0" strokeWidth="1.3" />
          {[38, 53, 68].map((y, i) => (
            <g key={y}>
              <rect x="393" y={y - 4} width="7" height="7" rx="1.5" fill="#739ea2" opacity={i === 1 ? ".7" : ".4"} />
              <path d={`M411 ${y}h${i === 1 ? 55 : 72}m12 0h${i === 1 ? 24 : 13}`} fill="none" stroke="#6b929e" strokeWidth="3" opacity=".66" />
            </g>
          ))}
        </g>

        <g opacity=".83">
          <rect x="640" y="20" width="188" height="68" rx="10" fill="#173e49" stroke="#40636c" />
          {[657, 711, 765].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 43v-9h16l6 6h21v30h-43Z`} fill={i === 1 ? "#2c505a" : "#254953"} stroke="#537c80" />
              <path d={`M${x + 9} 54h25m-25 7h17`} fill="none" stroke="#84aaa8" strokeWidth="2" opacity=".6" />
              <path d={`m${x + 28} 34 3 3 6-7`} fill="none" stroke="#9ce2de" strokeWidth="1.3" opacity=".55" />
            </g>
          ))}
        </g>

        {/* Narrow archive layers continue the same process outside the main artwork. */}
        <g opacity=".8">
          <rect x="799" y="113" width="91" height="473" rx="13" fill="#143441" stroke="#2d505e" />
          <path d="M813 132h42m-42 7h26" fill="none" stroke="#608c94" strokeWidth="2.4" opacity=".56" />
          {[155, 234, 313, 392, 471].map((y, i) => (
            <g key={y}>
              <path d={`M810 ${y + 11}v-8q0-3 3-3h17l6 7h38q4 0 4 4v45h-68Z`} fill={i % 2 ? "#244652" : "#1e414e"} stroke="#3d6370" />
              <path d={`M810 ${y + 15}h68`} stroke="#577b84" opacity=".48" />
              <rect x="821" y={y + 26} width="35" height="4" rx="2" fill="#75a1a4" opacity=".45" />
              <rect x="821" y={y + 37} width={i % 2 ? 26 : 42} height="3" rx="1.5" fill="#607f8e" opacity=".55" />
              <path d={`m862 ${y + 44} 3 3 6-7`} fill="none" stroke="#9ce2de" strokeWidth="1.3" opacity=".48" />
            </g>
          ))}
          <path d="M811 556h64m-64 10h45" stroke="#486e79" strokeWidth="2" opacity=".5" />
        </g>

        {/* Source paper edges and the archive manifest sit on the same restrained bench. */}
        <g opacity=".48">
          <path d="M101 406h43v146h-43Z" fill="#1a3c49" stroke="#365965" />
          <path d="M111 393h43v146h-43Z" fill="#20434f" stroke="#416673" />
          <path d="M118 421h22m-22 16h22m-22 16h22m-22 16h22" stroke="#648a93" strokeWidth="2" />
          <path d="M610 603h229v16H610Z" fill="#244650" />
          <path d="M627 611h39m15 0h58m15 0h40m14 0h15" stroke="#7ca4a6" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

export function HeroGraphic({ className }) {
  return <Frame name="hero" width={650} height={500} className={className}>
    <rect x="1" y="1" width="648" height="498" rx="20" fill="#f0f7f8" stroke="#c6dfe3"/>
    <DocumentIcon x={22} y={19} size={26} color={C.teal}/><text x="59" y="37" fontSize="12.8" fontWeight="750" letterSpacing=".95" fill={C.ink}>DOCUMENT TO DIGITAL ARCHIVE</text>
    <rect x="523" y="20" width="103" height="24" rx="12" fill="#e1eeed"/>
    <path d="M24 62h602" stroke={C.line}/>
    <rect x="24" y="83" width="220" height="290" rx="12" fill={C.white} stroke={C.line}/>
    <text x="41" y="110" fontSize="14" fontWeight="700" fill={C.ink}>Paper &amp; existing scans</text>
    <path d="M88 133h98v134H88Z" fill="#e6eef5" stroke="#c1d4e1"/>
    <path d="M81 140h98v134H81Z" fill="#f0f5f8" stroke="#c1d4e1"/>
    <path d="M76 147h83l22 22v133H76Z" fill={C.white} stroke="#b7ced7" strokeWidth="1.5"/>
    <path d="M159 147v22h22" fill="none" stroke={C.blue} strokeWidth="1.5"/>
    <DocumentIcon x={87} y={176} size={20} color={C.blue}/><text x="91" y="213" fontSize="10.5" fontWeight="700" letterSpacing=".5" fill={C.ink}>SOURCE FILE</text>
    <g stroke="#9db8c7" strokeWidth="3" strokeLinecap="round"><path d="M91 230h71M91 243h71M91 256h49"/></g>
    <path d="M58 278h151l16 17v36H43v-36Z" fill="#e6eff3" stroke="#8eafc0" strokeWidth="1.6"/>
    <rect x="43" y="294" width="182" height="37" rx="5" fill={C.dark}/>
    <path d="M62 287h142" stroke={C.teal} strokeWidth="3" strokeLinecap="round"/>
    <text x="58" y="316" fontSize="10" fontWeight="650" letterSpacing=".6" fill="#ecf9fb">DOCUMENT SCAN</text>
    <circle cx="202" cy="313" r="4" fill={C.aqua}/><path d="M58 337h151" stroke="#91adbb" strokeWidth="3" strokeLinecap="round"/>
    <text x="134" y="356" fontSize="11.5" fontWeight="650" fill={C.muted} textAnchor="middle">Capture &amp; check</text>
    <Arrow x1={251} x2={272} y={229}/>
    <rect x="280" y="83" width="346" height="290" rx="12" fill={C.white} stroke={C.line}/>
    <text x="298" y="110" fontSize="16" fontWeight="700" fill={C.ink}>Digital records</text><text x="298" y="127" fontSize="10.8" fill={C.muted}>Repository</text><Database x={582} y={98} scale={.8}/>
    <rect x="297" y="141" width="312" height="30" rx="6" fill="#f3f7f9" stroke="#e0eaed"/><Search x={309} y={149}/><text x="334" y="161" fontSize="11.4" fill={C.muted}>Search indexed documents</text>
    {[["Searchable PDF", "Checked OCR text layer", C.blue, C.blueWash], ["Metadata index", "Document ID · type · date", C.violet, C.violetWash], ["Reviewed record", "Page count and file checks", C.teal, C.tealWash]].map(([title, detail, tone, tint], index) => <g key={title} transform={`translate(297 ${183 + index * 51})`}>
      <rect width="312" height="44" rx="7" fill={index === 2 ? "#f4faf7" : "#fbfdfd"} stroke="#e2ebed"/><rect x="9" y="8" width="29" height="28" rx="6" fill={tint}/><DocumentIcon x={12} y={10} size={23} color={tone}/><text x="49" y="19" fontSize="13.1" fontWeight="700" fill={C.ink}>{title}</text><text x="49" y="34" fontSize="10.5" fill={C.muted}>{detail}</text><Check x={292} y={22} radius={8}/>
    </g>)}
    <g transform="translate(299 348)" fill="none" stroke={C.teal} strokeWidth="1.4"><rect x="0" y="3" width="9" height="8" rx="1"/><path d="M2 3V0a2.5 2.5 0 0 1 5 0v3"/></g><text x="319" y="357" fontSize="10.5" fill={C.muted}>Agreed access and retention</text>
    <rect x="24" y="394" width="602" height="82" rx="12" fill={C.tealWash} stroke="#c3dfd7"/>
    <Database x={41} y={408} scale={.83}/><text x="80" y="420" fontSize="16" fontWeight="700" fill={C.ink}>Organised digital archive</text><text x="80" y="438" fontSize="11.6" fill={C.muted}>Prepared for the agreed repository</text>
    {[["Searchable files", 45], ["Indexed metadata", 241], ["Checked delivery", 438]].map(([label, x]) => <g key={label}><Check x={x} y={458} radius={7}/><text x={x + 14} y="462" fontSize="10.8" fontWeight="650" fill={C.teal}>{label}</text></g>)}
  </Frame>;
}

export function OverviewGraphic({ className }) {
  return <Frame name="overview" width={620} height={350} className={className}>
    <rect width="620" height="350" fill="#eef6f7"/>
    <text x="24" y="34" fontSize="12.4" fontWeight="750" letterSpacing="1.05" fill={C.ink}>DOCUMENT CONVERSION</text><text x="595" y="34" fontSize="10.4" textAnchor="end" fill={C.muted}>Source-linked review</text><path d="M24 54h572" stroke={C.line}/>
    <rect x="24" y="77" width="157" height="202" rx="11" fill={C.white} stroke={C.line}/><text x="40" y="103" fontSize="10" fontWeight="700" letterSpacing=".8" fill={C.muted}>SOURCE RECORDS</text><text x="40" y="126" fontSize="15.5" fontWeight="700" fill={C.ink}>Paper &amp; scans</text><Document x={63} y={143} width={79} height={90}/><text x="102.5" y="258" fontSize="10.2" textAnchor="middle" fill={C.muted}>Page count · reference</text>
    <Arrow x1={189} x2={211} y={176}/>
    <rect x="219" y="77" width="157" height="202" rx="11" fill={C.tealWash} stroke="#c5ded7"/><text x="237" y="107" fontSize="14.5" fontWeight="700" fill={C.ink}>OCR &amp; indexing</text>
    {["Recognise", "Classify", "Validate"].map((label, index) => <g key={label}><Check x={244} y={151+index*37} radius={9} fill="#fff"/><text x="264" y={155+index*37} fontSize="12.5" fontWeight="600" fill={C.teal}>{label}</text></g>)}
    <Arrow x1={384} x2={406} y={176}/>
    <rect x="414" y="77" width="182" height="202" rx="11" fill={C.white} stroke={C.line}/><path d="M425 77h160q11 0 11 11v32H414V88q0-11 11-11Z" fill={C.dark}/><text x="431" y="103" fontSize="13.4" fontWeight="700" fill={C.white}>Digital archive</text>
    {[["Searchable PDF", "Text layer"], ["Metadata", "Document ID"], ["Reviewed files", "Page checks"]].map(([title, detail], index) => <g key={title} transform={`translate(429 ${137+index*44})`}><text x="0" y="0" fontSize="11.8" fontWeight="700" fill={C.ink}>{title}</text><text x="0" y="16" fontSize="10.4" fill={C.muted}>{detail}</text><Check x={144} y={5} radius={8}/>{index < 2 && <path d="M0 28h151" stroke="#e0eaed"/>}</g>)}
    <Check x={37} y={314} radius={12}/><text x="60" y="318" fontSize="13" fontWeight="700" fill={C.ink}>Searchable, indexed and reviewed documents</text><text x="60" y="335" fontSize="10.5" fill={C.muted}>Preserve source references · agree repository requirements</text>
  </Frame>;
}

export function CaseGraphic({ index = 0, className }) {
  const resume = index === 1;
  return <Frame name={`case-${index}`} width={560} height={220} className={className}>
    <rect width="560" height="220" fill={resume ? "#eef0f8" : "#edf6f5"}/>
    <text x="27" y="31" fontSize="10.8" fontWeight="700" letterSpacing=".4" fill={C.muted}>{resume ? "Word · PDF · scans · text" : "PDF · scanned paper · EDI"}</text>
    <g transform="translate(35 55)"><Document x={0} y={14} width={86} height={117} fill="#e2edf3"/><Document x={28} y={7} width={86} height={117} fill="#f5f8fb"/><Document x={56} y={0} width={86} height={117} color={resume ? C.violet : C.blue}/></g>
    <Arrow x1={194} x2={243} y={118}/>
    <rect x="263" y="49" width="269" height="146" rx="10" fill={C.white} stroke={C.line}/>
    <path d="M273 49h249q10 0 10 10v25H263V59q0-10 10-10Z" fill={resume ? C.violetWash : C.tealWash}/><DocumentIcon x={276} y={56} size={21} color={resume ? C.violet : C.teal}/><text x="306" y="72" fontSize="13" fontWeight="700" fill={C.ink}>{resume ? "Editable Word / PDF" : "Invoice processing"}</text>
    {resume ? <g><circle cx="292" cy="111" r="12" fill={C.violetWash}/><path d="M316 104h129m-129 13h94" stroke="#9caac5" strokeWidth="4" strokeLinecap="round"/><path d="M281 143h222m-222 16h177m-177 16h196" stroke="#c7d6e2" strokeWidth="4" strokeLinecap="round"/><Check x={506} y={112} radius={10} color={C.violet} fill={C.violetWash}/></g> : <g>{[101,129,157].map((y, row) => <g key={y}><rect x="280" y={y} width="235" height="22" rx="4" fill={row%2 ? "#f7fafb" : "#eff6f6"}/><path d={`M291 ${y+11}h62m17 0h58m17 0h28`} stroke="#9fbfc5" strokeWidth="3" strokeLinecap="round"/><Check x={502} y={y+11} radius={7}/></g>)}</g>}
    <text x="36" y="205" fontSize="10.3" fill={C.muted}>{resume ? "Human quality checks" : "AI-assisted extraction"}</text>
  </Frame>;
}

export function RelatedGraphic({ index = 0, className }) {
  const names = [["DOCUMENT", "DATA"], ["IMAGE", "FIELDS"], ["FORM", "CHECK"], ["RECORD", "INDEX"], ["FILE", "ARCHIVE"]];
  const [source, output] = names[index % names.length];
  const color = [C.teal, C.blue, C.violet, C.blue, C.teal][index % 5];
  return <Frame name={`related-${index}`} width={360} height={164} className={className}>
    <rect width="360" height="164" fill={index === 2 ? "#f0edf7" : index === 1 || index === 3 ? "#edf3f8" : "#edf6f4"}/>
    <text x="44" y="30" fontSize="10.7" fontWeight="700" letterSpacing="1.1" fill={C.muted}>{source}</text><text x="218" y="30" fontSize="10.7" fontWeight="700" letterSpacing="1.1" fill={C.muted}>{output}</text>
    <Document x={40} y={45} width={73} height={96} color={color} image={index === 1} form={index === 2}/><Arrow x1={134} x2={183} y={91} color="#90b4c1"/>
    <rect x="206" y="45" width="118" height="96" rx="9" fill={C.white} stroke={C.line}/>
    {index === 4 ? <g><Database x={249} y={63} scale={1.25} color={color}/><path d="M226 117h47m9 0h19" stroke="#a6c5c8" strokeWidth="3" strokeLinecap="round"/></g> : <g>{[66,88,110].map((y,row) => <g key={y}><rect x="220" y={y-4} width="7" height="7" rx="2" fill={color} opacity={row===0 ? 1 : .4}/><path d={`M237 ${y}h42`} stroke="#9bbbc9" strokeWidth="3" strokeLinecap="round"/><path d={`M287 ${y}h19`} stroke={color} strokeWidth="3" opacity=".55" strokeLinecap="round"/></g>)}</g>}
    <Check x={316} y={135} radius={12} color={color}/>
  </Frame>;
}
