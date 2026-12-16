/* Native, editable resume workflow artwork. Adjacent page copy supplies the accessible description. */
const C = {
  dark: "#102d3d", deep: "#0a2130", ink: "#17384c", muted: "#557286",
  teal: "#087e82", aqua: "#9ce2de", blue: "#3b7eaa", violet: "#76639f",
  line: "#cbdfe5", paper: "#ffffff", pale: "#eef6f7",
  blueWash: "#e9f1f8", tealWash: "#e4f3ef", violetWash: "#eee9f6",
};
const responsive = { display: "block", width: "100%", height: "auto", maxWidth: "100%" };
function Frame({ name, width, height, className, children }) {
  return <div className={className} data-resume-art={name} aria-hidden="true" style={{ width: "100%" }}><svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={width} height={height} focusable="false" fontFamily="inherit" style={responsive}>{children}</svg></div>;
}
function Check({ x, y, radius = 9, review = false }) {
  return <g transform={`translate(${x} ${y})`}><circle r={radius} fill={review ? C.violetWash : C.tealWash}/><path d={review ? "M0-4v5m0 3v.1" : "m-4 0 2.6 2.7 5-5.4"} fill="none" stroke={review ? C.violet : C.teal} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></g>;
}
function Person({ x, y, size = 28, color = C.blue, fill = C.blueWash }) {
  return <g transform={`translate(${x} ${y}) scale(${size / 28})`}><circle cx="14" cy="14" r="14" fill={fill}/><circle cx="14" cy="10" r="4" fill={color} opacity=".8"/><path d="M6 23c0-9 16-9 16 0" fill={color} opacity=".7"/></g>;
}
function DocumentIcon({ x = 0, y = 0, size = 23, color = C.blue }) {
  return <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke={color} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6M9 16h6"/></g>;
}
function Database({ x, y, scale = 1, color = C.teal }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth="1.7"><ellipse cx="15" cy="5" rx="13" ry="4"/><path d="M2 5v20c0 6 26 6 26 0V5M2 15c0 6 26 6 26 0"/></g>;
}
function Arrow({ x1, x2, y, color = "#8eb2be" }) {
  const direction = x2 > x1 ? 1 : -1;
  return <path d={`M${x1} ${y}H${x2}m${-5 * direction}-5 ${5 * direction} 5 ${-5 * direction} 5`} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>;
}
function ProfilePage({ x, y, width = 112, height = 151, tone = C.blue, heading, fields = false, branded = false }) {
  const personY = heading ? (branded ? 49 : 36) : (branded ? 29 : 20);
  const bodyY = Math.max(personY + 41, height - 67);
  return <g transform={`translate(${x} ${y})`}>
    <rect width={width} height={height} rx="7" fill={C.paper} stroke="#bfcfd9" strokeWidth="1.3"/>
    {branded && <path d={`M7 0h${width-14}q7 0 7 7v12H0V7q0-7 7-7Z`} fill={tone}/>}
    {heading && <text x="12" y={branded ? 38 : 24} fontSize="12" fontWeight="700" fill={C.ink}>{heading}</text>}
    <Person x={12} y={personY} size={25} color={tone} fill={branded ? C.tealWash : C.blueWash}/>
    <g stroke="#a9c0cd" strokeWidth="3" strokeLinecap="round"><path d={`M47 ${personY + 7}h${width-61}m-${width-61} 10h${width-70}`}/></g>
    {fields ? ["Experience", "Qualifications", "Skills"].map((label, i) => <g key={label}><text x="12" y={82+i*25} fontSize="9.9" fontWeight="650" fill={C.muted}>{label}</text><path d={`M12 ${90+i*25}h${width-25}`} stroke="#b9ced7" strokeWidth="2.7" strokeLinecap="round"/></g>) : <g fill="none" strokeLinecap="round"><path d={`M12 ${bodyY}h${width-24}m-${width-24} 17h${width-24}m-${width-24} 17h${width-36}`} stroke="#adc7cf" strokeWidth="3"/><path d={`M12 ${bodyY-11}h${Math.round((width-24)*.6)}`} stroke={tone} strokeWidth="3" opacity=".65"/></g>}
  </g>;
}

/** Attached backdrop: 900×650 around a 650×500 foreground at x125/y95. No SVG IDs. */
export function HeroBackdrop({ className }) {
  return <svg className={className} data-cp-hero-background data-resume-hero-background xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 650" width="900" height="650" preserveAspectRatio="none" aria-hidden="true" focusable="false" style={{ display: "block", pointerEvents: "none", maxWidth: "none" }}>
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M151 92H822V598H151Z" fill="#153744" opacity=".5"/>
      <path d="M147 601H879v18H147Z" fill="#173b49" opacity=".8"/>
      <path d="M159 603h707M183 621h661" fill="none" stroke="#41616b" strokeWidth="1.2" opacity=".45"/>
      <g opacity=".85">
        <rect x="160" y="17" width="102" height="70" rx="5" fill="#1b3d4b" stroke="#365c69" transform="rotate(-6 211 52)"/>
        <rect x="170" y="10" width="102" height="77" rx="5" fill="#234753" stroke="#4b707a"/>
        <path d="M175 10h92q5 0 5 5v7H170v-7q0-5 5-5Z" fill="#34596b"/>
        <circle cx="190" cy="38" r="8" fill="#6d969f" opacity=".52"/><circle cx="190" cy="35" r="2.3" fill="#b2d3cc" opacity=".56"/><path d="M185 42c0-6 10-6 10 0" fill="#b2d3cc" opacity=".56"/>
        <path d="M207 34h48m-48 8h35M184 57h71m-71 12h59m-59 11h71" fill="none" stroke="#7fa5ab" strokeWidth="2.4" opacity=".6"/>
      </g>
      <g fill="none" stroke="#609198" strokeWidth="1.3" opacity=".44"><path d="M282 62h49m-6-4 6 4-6 4M540 62h58m-6-4 6 4-6 4"/><path d="M839 66h13q12 0 12 12v37"/></g>
      <g opacity=".82">
        <rect x="345" y="21" width="184" height="67" rx="10" fill="#1b3f4e" stroke="#3f6471"/>
        <path d="M359 36v-5h8m144 0h5v6m0 35v5h-7m-145 0h-5v-6" fill="none" stroke="#77a9ad" strokeWidth="1.3"/>
        {[39,55,71].map((y,i) => <g key={y}><path d={`M370 ${y}h${i===1?42:53}`} stroke="#7a9aa9" strokeWidth="2.6" opacity=".65"/><rect x="435" y={y-6} width="57" height="11" rx="3" fill={i===1?"#344e60":"#294c58"}/><path d={`M443 ${y}h37`} stroke="#82aaa9" strokeWidth="2.2" opacity=".57"/><path d={`m500 ${y} 2 2 4-5`} fill="none" stroke="#a1c8c0" strokeWidth="1.1" opacity=".57"/></g>)}
      </g>
      <g opacity=".83">
        <rect x="612" y="20" width="227" height="68" rx="10" fill="#193e49" stroke="#3d636d"/>
        {[631,699,767].map((x,i) => <g key={x}><rect x={x} y="32" width="51" height="43" rx="5" fill={i===1?"#304755":"#254a53"} stroke={i===1?"#5a687d":"#4f777d"}/><circle cx={x+12} cy="43" r="4" fill="#8cb4b4" opacity=".45"/><path d={`M${x+22} 42h17m-31 14h34m-34 9h24`} stroke="#7fa0a7" strokeWidth="2" opacity=".6"/><path d={`m${x+35} 69 2 2 4-5`} fill="none" stroke="#9ce2de" strokeWidth="1.1" opacity=".6"/></g>)}
      </g>
      <g opacity=".8">
        <rect x="800" y="114" width="90" height="472" rx="13" fill="#143441" stroke="#2f5260"/>
        <path d="M814 133h42m-42 7h27" fill="none" stroke="#618b94" strokeWidth="2.4" opacity=".55"/>
        {[157,253,349,445].map((y,i) => <g key={y}><rect x="810" y={y} width="68" height="78" rx="6" fill={i===2?"#283d4c":"#1f424e"} stroke={i===2?"#4b5f73":"#426774"}/><path d={`M816 ${y+8}h54`} stroke={i===2?"#777493":"#5a9290"} strokeWidth="3" opacity=".55"/><circle cx="825" cy={y+23} r="6" fill="#7197a2" opacity=".5"/><path d={`M837 ${y+20}h28m-28 8h19M820 ${y+42}h39m-39 11h29m-29 11h39`} stroke="#7396a0" strokeWidth="2.2" opacity=".58"/>{i===2?<path d={`M866 ${y+67}v4m0 3v.1`} fill="none" stroke="#a2a9c4" strokeWidth="1.2" opacity=".7"/>:<path d={`m859 ${y+69} 2.5 2.5 5-6`} fill="none" stroke="#9ce2de" strokeWidth="1.2" opacity=".58"/>}</g>)}
        <path d="M814 553h60m-60 11h42" stroke="#537782" strokeWidth="2" opacity=".5"/>
      </g>
      <g opacity=".48"><rect x="102" y="411" width="44" height="130" rx="4" fill="#1c3e4c" stroke="#385c68"/><rect x="112" y="398" width="44" height="130" rx="4" fill="#254752" stroke="#496e78"/><circle cx="124" cy="419" r="5" fill="#7197a2"/><path d="M119 436h25m-25 12h25m-25 12h18m-18 12h25" stroke="#6b929e" strokeWidth="2"/><path d="M580 603h259v16H580Z" fill="#254752"/><path d="M595 611h31m14 0h60m15 0h43m15 0h49" stroke="#7fa5a7" strokeWidth="2"/></g>
    </g>
  </svg>;
}

export function HeroGraphic({ className }) {
  return <Frame name="hero" width={650} height={500} className={className}>
    <rect x="1" y="1" width="648" height="498" rx="20" fill="#f0f7f8" stroke="#c6dfe3"/>
    <DocumentIcon x={22} y={19} size={26} color={C.teal}/><text x="59" y="37" fontSize="12.8" fontWeight="750" letterSpacing=".9" fill={C.ink}>RESUME FORMATTING WORKSPACE</text>
    <rect x="524" y="20" width="101" height="24" rx="12" fill="#e1eeed"/><text x="574.5" y="36" fontSize="10.5" fontWeight="700" textAnchor="middle" letterSpacing=".6" fill={C.teal}>WORD · PDF</text><path d="M24 62h602" stroke={C.line}/>
    <rect x="24" y="83" width="185" height="289" rx="12" fill={C.paper} stroke={C.line}/><text x="40" y="111" fontSize="16" fontWeight="700" fill={C.ink}>Source CVs</text>
    <rect x="40" y="127" width="58" height="23" rx="5" fill={C.blueWash}/><text x="69" y="143" fontSize="11" fontWeight="700" fill={C.blue} textAnchor="middle">WORD</text><rect x="105" y="127" width="52" height="23" rx="5" fill={C.violetWash}/><text x="131" y="143" fontSize="11" fontWeight="700" fill={C.violet} textAnchor="middle">PDF</text>
    <rect x="59" y="165" width="126" height="163" rx="7" fill="#e5eef3" stroke="#c4d4dc"/><ProfilePage x={49} y={172} width={126} height={158} heading="Source CV" fields/>
    <text x="116.5" y="354" fontSize="11.2" fontWeight="600" fill={C.muted} textAnchor="middle">Source facts retained</text><Arrow x1={216} x2={233} y={231}/>
    <rect x="239" y="83" width="387" height="289" rx="12" fill={C.paper} stroke={C.line}/>
    <text x="258" y="111" fontSize="16" fontWeight="700" fill={C.ink}>Agency template</text><text x="258" y="132" fontSize="11.4" fill={C.muted}>Approved sections and layout</text>
    {["Experience", "Qualifications", "Skills"].map((label,index) => <g key={label}><text x="258" y={165+index*34} fontSize="12.6" fontWeight="600" fill={C.ink}>{label}</text><Check x={447} y={160+index*34} radius={8}/><path d={`M258 ${176+index*34}h198`} stroke="#e2ebee"/></g>)}
    <text x="258" y="267" fontSize="12.6" fontWeight="600" fill={C.ink}>Date field</text><rect x="403" y="252" width="53" height="21" rx="5" fill={C.violetWash}/><text x="429.5" y="267" fontSize="10.5" fontWeight="700" fill={C.violet} textAnchor="middle">Review</text>
    <ProfilePage x={482} y={145} width={124} height={157} tone={C.teal} branded/>
    <text x="544" y="320" fontSize="11.8" fontWeight="650" fill={C.muted} textAnchor="middle">Candidate CV</text>
    <rect x="258" y="329" width="348" height="27" rx="7" fill={C.tealWash} stroke="#cde2db"/><Check x={274} y={342} radius={8}/><text x="291" y="346" fontSize="11.9" fontWeight="650" fill={C.teal}>Human quality review</text>
    <path d="M432 378v14m-5-5 5 5 5-5" fill="none" stroke="#8eb5bf" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="24" y="400" width="602" height="76" rx="12" fill={C.dark}/><Database x={43} y={417} scale={.9} color={C.aqua}/><text x="83" y="428" fontSize="17" fontWeight="700" fill={C.paper}>Structured profile</text><text x="83" y="450" fontSize="11.2" fill="#c7dce4">Approved template · editable output</text>
    <rect x="441" y="415" width="78" height="22" rx="5" fill="#244958"/><text x="480" y="430" fontSize="10.6" fontWeight="650" textAnchor="middle" fill="#d9eeec">Word / PDF</text><rect x="527" y="415" width="81" height="22" rx="5" fill="#244958"/><text x="567.5" y="430" fontSize="10.6" fontWeight="650" textAnchor="middle" fill="#d9eeec">XLSX / CSV</text><text x="441" y="455" fontSize="11.2" fill="#c7dce4">Mapped fields · review status</text>
  </Frame>;
}

export function OverviewGraphic({ className }) {
  return <Frame name="overview" width={620} height={410} className={className}>
    <rect width="620" height="410" rx="16" fill="#eef6f7"/>
    <text x="24" y="34" fontSize="12" fontWeight="750" letterSpacing=".8" fill={C.ink}>FROM SOURCE CV TO RECRUITER OUTPUT</text><path d="M24 54h572" stroke={C.line}/>
    <rect x="24" y="76" width="254" height="132" rx="11" fill={C.paper} stroke={C.line}/><rect x="39" y="91" width="23" height="23" rx="6" fill={C.blueWash}/><text x="50.5" y="107" fontSize="10.3" fontWeight="700" fill={C.blue} textAnchor="middle">01</text><text x="74" y="108" fontSize="16" fontWeight="700" fill={C.ink}>CV intake</text>
    <rect x="45" y="127" width="45" height="59" rx="4" fill="#e2eaf3" stroke="#bdcfda"/><rect x="54" y="121" width="45" height="59" rx="4" fill="#fff" stroke="#bdcfda"/><Person x={62} y={130} size={14}/><path d="M62 152h29m-29 8h29m-29 8h20" stroke="#a8c1cf" strokeWidth="2.3" strokeLinecap="round"/><text x="116" y="145" fontSize="12.1" fontWeight="650" fill={C.ink}>Word / PDF / scans</text><text x="116" y="166" fontSize="11" fill={C.muted}>Original candidate facts</text>
    <Arrow x1={289} x2={330} y={143}/>
    <rect x="342" y="76" width="254" height="132" rx="11" fill={C.tealWash} stroke="#c5ded7"/><rect x="357" y="91" width="23" height="23" rx="6" fill="#fff"/><text x="368.5" y="107" fontSize="10.3" fontWeight="700" fill={C.teal} textAnchor="middle">02</text><text x="392" y="108" fontSize="16" fontWeight="700" fill={C.ink}>Agency template</text>
    <g fill="none" strokeLinecap="round">{[132,150,168].map((y,i) => <g key={y}><path d={`M361 ${y}h${i===1?42:53}`} stroke="#6d989e" strokeWidth="3"/><rect x="427" y={y-6} width="43" height="12" rx="3" fill="#fff" stroke="#bfd8d3"/></g>)}</g><rect x="494" y="125" width="77" height="51" rx="5" fill="#fff" stroke="#b6d5ce"/><path d="M494 136h77" stroke={C.teal} strokeWidth="4"/><path d="M505 148h54m-54 9h40m-40 9h54" stroke="#b2cdcc" strokeWidth="2.5" strokeLinecap="round"/><text x="360" y="195" fontSize="11.2" fill={C.muted}>Branding · sections · fields</text>
    <path d="M469 218v17m-5-5 5 5 5-5" fill="none" stroke="#8eb2be" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="342" y="247" width="254" height="132" rx="11" fill={C.paper} stroke={C.line}/><rect x="357" y="262" width="23" height="23" rx="6" fill={C.violetWash}/><text x="368.5" y="278" fontSize="10.3" fontWeight="700" fill={C.violet} textAnchor="middle">03</text><text x="392" y="279" fontSize="16" fontWeight="700" fill={C.ink}>Human review</text>
    {[["Source facts",false],["Layout and fields",false],["Unclear values flagged",true]].map(([label,review],i) => <g key={label}><Check x={366} y={303+i*24} radius={8} review={review}/><text x="385" y={307+i*24} fontSize="11.8" fill={review?C.violet:C.muted} fontWeight={review?650:500}>{label}</text></g>)}
    <Arrow x1={330} x2={289} y={315}/>
    <rect x="24" y="247" width="254" height="132" rx="11" fill={C.paper} stroke={C.line}/><rect x="39" y="262" width="23" height="23" rx="6" fill={C.tealWash}/><text x="50.5" y="278" fontSize="10.3" fontWeight="700" fill={C.teal} textAnchor="middle">04</text><text x="74" y="279" fontSize="16" fontWeight="700" fill={C.ink}>Recruiter output</text>
    <rect x="43" y="297" width="50" height="57" rx="4" fill="#fff" stroke="#aacbc8"/><path d="M43 306h50" stroke={C.teal} strokeWidth="4"/><Person x={51} y={312} size={14} color={C.teal} fill={C.tealWash}/><path d="M51 335h34m-34 8h25" stroke="#aac7ce" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="113" y="297" width="140" height="52" rx="5" fill="#f2f8f7" stroke="#cbdfe2"/><path d="M113 312h140m-140 18h140M153 312v37m51-37v37" fill="none" stroke="#cbdfe2"/><path d="M124 321h19m21 0h29m22 0h26M124 339h19m21 0h29m22 0h26" stroke="#87b2b6" strokeWidth="2.3" strokeLinecap="round"/><text x="42" y="369" fontSize="11.3" fill={C.muted}>Editable CV + agreed fields</text>
  </Frame>;
}

export function CaseGraphic({ index = 0, className }) {
  const australia = index === 1;
  return <Frame name={`case-${index}`} width={620} height={230} className={className}>
    <rect width="620" height="230" fill={australia ? "#eef2f8" : "#edf6f4"}/>
    <text x="28" y="30" fontSize="12" fontWeight="700" fill={C.muted}>{australia ? "Word preparation" : "Mixed incoming formats"}</text><text x={australia?317:304} y="30" fontSize="12" fontWeight="700" fill={C.muted}>{australia ? "Excel tracking" : "Agency template and review"}</text>
    {!australia && <rect x="42" y="73" width="112" height="139" rx="7" fill="#e0ebf0" stroke="#b9ceda"/>}
    <ProfilePage x={australia?69:63} y={53} width={122} height={151} tone={australia?C.blue:C.violet} branded={australia}/>
    <Arrow x1={216} x2={279} y={132}/>
    {australia ? <g><rect x="317" y="53" width="274" height="151" rx="10" fill={C.paper} stroke={C.line}/><path d="M327 53h254q10 0 10 10v28H317V63q0-10 10-10Z" fill="#dde9f2"/><path d="M335 74h79m24 0h73" stroke="#6d97ae" strokeWidth="4" strokeLinecap="round"/><path d="M317 119h274m-274 28h274m-274 28h274M371 91v113m92-113v113m74-113v113" fill="none" stroke="#dae5eb"/>{[106,134,162,190].map((y,i) => <g key={y}><path d={`M333 ${y}h22m30 0h60m32 0h42`} stroke={i===2?"#a5b4ca":"#93b4c2"} strokeWidth="3.3" strokeLinecap="round"/><Check x={564} y={y} radius={8}/></g>)}</g> : <g><ProfilePage x={304} y={53} width={125} height={151} tone={C.teal} branded/><rect x="451" y="69" width="140" height="119" rx="10" fill={C.paper} stroke={C.line}/><text x="467" y="94" fontSize="12.2" fontWeight="700" fill={C.ink}>Manual review</text>{["Template","Source facts","Layout"].map((label,i) => <g key={label}><Check x={468} y={117+i*25} radius={7}/><text x="483" y={121+i*25} fontSize="10.5" fill={C.muted}>{label}</text></g>)}</g>}
  </Frame>;
}

export function RelatedGraphic({ index = 0, className }) {
  const tone = [C.teal,C.blue,C.violet,C.teal,C.blue][index % 5];
  return <Frame name={`related-${index}`} width={360} height={164} className={className}>
    <rect width="360" height="164" fill={index===2?"#f0edf7":index%2?"#edf3f8":"#edf6f4"}/>
    {index===1 ? <g><rect x="56" y="25" width="68" height="79" rx="4" fill="#fff" stroke="#bcd2dc"/><Person x={66} y={35} size={18}/><path d="M66 64h47m-47 11h36m-36 11h47" stroke="#acc5d1" strokeWidth="3" strokeLinecap="round"/><path d="M40 96h102l11 12v28H29v-28Z" fill="#ddeaf0" stroke="#9dbfca"/><rect x="29" y="109" width="124" height="27" rx="4" fill={C.dark}/><path d="M43 104h96" stroke={C.teal} strokeWidth="2.5"/><circle cx="138" cy="122" r="3" fill={C.aqua}/></g> : index===4 ? <g><rect x="33" y="30" width="110" height="106" rx="8" fill="#fff" stroke="#bed3dd"/>{[51,75,99,123].map((y,i) => <g key={y}><rect x="46" y={y-5} width="7" height="7" rx="1.5" fill={i===1?C.violet:"#99b6c8"}/><path d={`M62 ${y}h${i===1?45:64}`} stroke={i===1?"#bbb3cf":"#afc7d3"} strokeWidth="3" strokeLinecap="round"/></g>)}</g> : <g>{index===0 && <rect x="33" y="37" width="86" height="108" rx="6" fill="#dbe9ed" stroke="#b7cfd9"/>}<ProfilePage x={index===0?45:42} y={25} width={94} height={112} tone={tone}/></g>}
    <Arrow x1={160} x2={196} y={82}/>
    {index===3 ? <g><rect x="216" y="29" width="112" height="108" rx="9" fill="#fff" stroke="#bcd5da"/>{[53,80,107].map((y,i) => <g key={y}><path d={`M230 ${y}h53`} stroke="#a7c4cb" strokeWidth="3.3" strokeLinecap="round"/><Check x={309} y={y} radius={8} review={i===1}/></g>)}</g> : index===1 ? <g><ProfilePage x={227} y={25} width={91} height={112} tone={C.blue}/><g transform="translate(296 124)" fill="none" stroke={C.teal} strokeWidth="2.2"><circle r="10" fill="#f1f8f5"/><path d="m7 7 9 9"/></g></g> : <g><rect x="216" y="29" width="112" height="108" rx="9" fill="#fff" stroke="#bdd6db"/><path d="M216 53h112M216 82h112m-112 29h112M252 53v84m37-84v84" fill="none" stroke="#d4e3e8"/><path d="M230 43h48" stroke={tone} strokeWidth="4" strokeLinecap="round" opacity=".8"/>{[68,97,126].map(y => <path key={y} d={`M228 ${y}h12m24 0h13m24 0h13`} stroke="#91b5c1" strokeWidth="3" strokeLinecap="round"/>)}<Check x={322} y={136} radius={12}/></g>}
  </Frame>;
}
