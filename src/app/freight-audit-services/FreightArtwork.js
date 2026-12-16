/* Editable, decorative freight illustrations. No external assets or SVG IDs. */
const C = {
  dark: "#102d3d", deep: "#0a2130", ink: "#17384c", muted: "#557286",
  teal: "#087e82", aqua: "#9ce2de", blue: "#3b7eaa", violet: "#76639f",
  line: "#cbdfe5", paper: "#ffffff", pale: "#eef6f7",
  blueWash: "#e9f1f8", tealWash: "#e4f3ef", violetWash: "#eee9f6",
};
const responsive = { display: "block", width: "100%", height: "auto", maxWidth: "100%" };

function Frame({ name, width, height, className, children }) {
  return (
    <figure className={className} data-freight-art={name} aria-hidden="true" style={{ margin: 0, width: "100%" }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={responsive} focusable="false" fontFamily="inherit">
        {children}
      </svg>
    </figure>
  );
}

function DocumentIcon({ x = 0, y = 0, size = 22, color = C.blue }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6M9 16h6" />
    </g>
  );
}

function Check({ x, y, radius = 10, alert = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={radius} fill={alert ? "#ddd5ed" : "#dff1eb"} />
      <path d={alert ? "M0 -4v5m0 3v.1" : "m-4 0 2.6 2.7 5-5.4"} fill="none" stroke={alert ? C.violet : C.teal} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Shield({ x, y, size = 34, color = C.teal }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 40})`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m20 3 13 6v9c0 9-6 14-13 19C13 32 7 27 7 18V9Z" />
      <path d="m13 19 5 5 10-11" />
    </g>
  );
}

function Arrow({ x1, x2, y, color = "#90b7c1" }) {
  return <path d={`M${x1} ${y}H${x2}m-5-5 5 5-5 5`} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />;
}

function Truck({ x = 0, y = 0, scale = 1, lineOnly = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={lineOnly ? "currentColor" : C.blue} strokeWidth="1.6" strokeLinejoin="round">
      <rect x="0" y="4" width="112" height="65" rx="5" fill={lineOnly ? "none" : "#e7f0f6"} />
      {[16, 33, 50, 67, 84, 101].map((n) => <path key={n} d={`M${n} 13v47`} stroke={lineOnly ? "currentColor" : "#c0d6e3"} />)}
      <path d="M112 27h32l23 25v20h-55Z" fill={lineOnly ? "none" : C.blue} />
      <path d="M122 35h18l14 17h-32Z" fill={lineOnly ? "none" : "#d6edf4"} />
      <path d="M0 72h171" strokeWidth="5" strokeLinecap="round" stroke={lineOnly ? "currentColor" : C.dark} />
      {[27, 96, 143].map((n) => (
        <g key={n}>
          <circle cx={n} cy="76" r="11" fill={lineOnly ? "none" : C.dark} stroke={lineOnly ? "currentColor" : C.dark} />
          {!lineOnly && <circle cx={n} cy="76" r="5" fill="#c8dce3" stroke="none" />}
        </g>
      ))}
    </g>
  );
}

/** Position this SVG directly inside the hero, behind its content wrapper. */
export function FreightHeroBackdrop({ className }) {
  return (
    <svg className={className} data-freight-hero-background aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMaxYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none", maxWidth: "100%" }}>
      <g fill="none" stroke={C.aqua} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <g opacity=".105">
          <path d="M751 729h797M751 745h797M790 789h758" />
          <path d="M814 767h49m28 0h49m28 0h49m28 0h49m28 0h49m28 0h49m28 0h49m28 0h49m28 0h49" />
          <path d="M1100 576v153h315V576l-157-71Z" />
          <path d="M1081 582l177-85 178 85M1130 600h255M1142 729V624h61v105m42 0V624h61v105m42 0V624h43v105" />
          <path d="M1142 643h61m-61 18h61m-61 18h61m-61 18h61m-61 18h61M1245 643h61m-61 18h61m-61 18h61m-61 18h61m-61 18h61M1348 643h43m-43 18h43m-43 18h43m-43 18h43m-43 18h43" />
          <path d="M1237 555h42v25h-42Z" />
          <path d="M1423 649h115v80h-115Zm0 40h115m-97-40v80m19-80v80m20-80v80m20-80v80m19-80v80" />
        </g>
        <g opacity=".14">
          <path d="M1210 365V126l68-35v274m-68-194 224-76h55m-279 76v-34l224-76h55v34m-279 50 68 31m-68 70 68-70m-68 70 68 52m-68 64 68-64" />
          <path d="M1203 365h82M1411 100v127m0 0v34m-13-34h26m-26 34h26" />
          <path d="M1303 339h229l-27 36h-186Zm24 0v-45h53v45m-53-21h53m-40-24v45m14-45v45m13-45v45m18 0v-45h56v45m-56-21h56m-42-24v45m14-45v45m14-45v45m19 0v-65h58v65m-58-43h58m-43-22v65m14-65v65m14-65v65" />
          <path d="M1301 389c19-9 38-9 57 0s38 9 57 0 38-9 57 0 38 9 57 0M1301 404c19-9 38-9 57 0s38 9 57 0 38-9 57 0 38 9 57 0" />
        </g>
        <g opacity=".105" color={C.aqua}>
          <Truck x={809} y={651} scale={0.82} lineOnly />
          <path d="M785 630h161v-48H785Zm12-48v48m18-48v48m18-48v48m18-48v48m18-48v48m18-48v48m18-48v48m18-48v48" />
        </g>
        <g opacity=".15" strokeDasharray="5 10">
          <path d="M716 233h193q36 0 36 36v162q0 34 34 34h312q34 0 34 34v43" />
          <path d="M971 704v-94q0-30 30-30h91" />
          <path d="M1278 233h-140q-33 0-33 33v165" />
        </g>
        <g opacity=".2" fill={C.dark}>
          {[[716,233],[945,308],[1105,431],[1325,542],[971,704]].map(([x,y]) => <rect key={`${x}-${y}`} x={x-5} y={y-5} width="10" height="10" rx="2" />)}
        </g>
      </g>
    </svg>
  );
}

export function FreightHeroArt({ className }) {
  return (
    <Frame name="hero" width={650} height={500} className={className}>
      <rect x="1" y="1" width="648" height="498" rx="22" fill="#f0f7f8" stroke="#c4dee3" />
      <DocumentIcon x={24} y={20} size={25} color={C.teal} />
      <text x="60" y="37" fontSize="13" fontWeight="750" letterSpacing="1.1" fill={C.ink}>FREIGHT AUDIT WORKSPACE</text>
      <rect x="548" y="19" width="77" height="25" rx="12.5" fill="#dfeeed" />
      <text x="586.5" y="35.5" textAnchor="middle" fontSize="10.5" fontWeight="750" letterSpacing=".9" fill={C.teal}>SAMPLE</text>
      <path d="M24 61h602" stroke={C.line} />

      <g transform="translate(24 83)">
        <rect width="182" height="133" rx="12" fill={C.paper} stroke={C.line} />
        <path d="M12 0h158q12 0 12 12v28H0V12Q0 0 12 0Z" fill={C.blueWash} />
        <DocumentIcon x={12} y={9} size={22} />
        <text x="42" y="26" fontSize="14.5" fontWeight="700" fill={C.ink}>Rate card</text>
        <text x="14" y="65" fontSize="12" fill={C.muted}>Base rate</text>
        <text x="168" y="65" textAnchor="end" fontSize="13.5" fontWeight="700" fill={C.ink}>£1,000</text>
        <path d="M14 77h154" stroke="#e4ecef" />
        <text x="14" y="98" fontSize="12" fill={C.muted}>Fuel rule</text>
        <text x="168" y="98" textAnchor="end" fontSize="13.5" fontWeight="700" fill={C.blue}>15%</text>
        <text x="14" y="120" fontSize="10.5" fill={C.muted}>Effective date checked</text>
      </g>
      <g transform="translate(24 235)">
        <rect width="182" height="123" rx="12" fill={C.paper} stroke={C.line} />
        <path d="M12 0h158q12 0 12 12v28H0V12Q0 0 12 0Z" fill={C.tealWash} />
        <DocumentIcon x={11} y={9} size={22} color={C.teal} />
        <text x="40" y="26" fontSize="14" fontWeight="700" fill={C.ink}>Bill of lading</text>
        <text x="14" y="65" fontSize="12" fill={C.muted}>Shipment ID</text>
        <text x="168" y="65" textAnchor="end" fontSize="12" fontWeight="700" fill={C.teal}>Linked</text>
        <path d="M14 77h154" stroke="#e4ecef" />
        <text x="14" y="100" fontSize="12" fill={C.muted}>Delivery</text>
        <text x="168" y="100" textAnchor="end" fontSize="12" fontWeight="700" fill={C.teal}>Matched</text>
      </g>
      <path d="M207 150h10q7 0 7 7v46m-17 94h10q7 0 7-7v-66m0-21v21m0-11h13" fill="none" stroke="#9cbcc5" strokeWidth="1.7" />
      <path d="m232 208 5 5-5 5" fill="none" stroke="#9cbcc5" strokeWidth="1.7" strokeLinecap="round" />

      <g transform="translate(241 83)">
        <rect x="3" y="5" width="385" height="290" rx="14" fill="#d7e6e9" opacity=".6" />
        <rect width="385" height="290" rx="14" fill={C.paper} stroke="#c8dce3" />
        <path d="M14 0h357q14 0 14 14v35H0V14Q0 0 14 0Z" fill={C.dark} />
        <DocumentIcon x={16} y={13} size={24} color={C.aqua} />
        <text x="49" y="32" fontSize="17" fontWeight="700" fill="#fff">Carrier invoice</text>
        <rect x="279" y="15" width="89" height="22" rx="11" fill="#2d4958" />
        <text x="323.5" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing=".6" fill="#d5f0ee">IN REVIEW</text>
        <text x="17" y="78" fontSize="10.5" fontWeight="700" fill={C.muted}>CHARGE</text>
        <text x="232" y="78" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.muted}>EXPECTED</text>
        <text x="317" y="78" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.muted}>BILLED</text>
        <path d="M17 89h350" stroke="#dce7eb" />
        <text x="17" y="116" fontSize="13" fill={C.ink}>Base freight</text>
        <text x="232" y="116" textAnchor="end" fontSize="13" fontWeight="650" fill={C.ink}>£1,000</text>
        <text x="317" y="116" textAnchor="end" fontSize="13" fontWeight="650" fill={C.ink}>£1,000</text>
        <Check x={350} y={111} radius={9} />
        <rect x="10" y="132" width="365" height="41" rx="7" fill="#f2eef8" />
        <text x="17" y="157" fontSize="13" fill={C.ink}>Fuel surcharge</text>
        <text x="232" y="157" textAnchor="end" fontSize="13" fontWeight="650" fill={C.ink}>£150</text>
        <text x="317" y="157" textAnchor="end" fontSize="13" fontWeight="700" fill={C.violet}>£180</text>
        <Check x={350} y={152} radius={9} alert />
        <rect x="17" y="190" width="350" height="65" rx="10" fill={C.violetWash} stroke="#ddd4ec" />
        <Check x={39} y={214} radius={11} alert />
        <text x="59" y="216" fontSize="14" fontWeight="700" fill="#625285">Fuel variance</text>
        <text x="59" y="239" fontSize="11.5" fill="#75658c">Route for evidence review</text>
        <text x="349" y="233" textAnchor="end" fontSize="31" fontWeight="750" fill={C.violet}>£30</text>
        <text x="17" y="276" fontSize="11" fill={C.muted}>Subject to the authorised owner’s decision</text>
      </g>

      <text x="325" y="399" textAnchor="middle" fontSize="12" fill={C.muted}>£1,000 × 15% = £150 expected fuel</text>
      <rect x="24" y="418" width="602" height="58" rx="11" fill="#e3f0f0" stroke="#cce1e4" />
      {[
        [42, "Source evidence", C.blue],
        [244, "Charge checks", C.teal],
        [445, "Owner review", C.violet],
      ].map(([x, label, color], i) => (
        <g key={label} transform={`translate(${x} 436)`}>
          <rect width="23" height="23" rx="6" fill="#fff" stroke="#c6dde2" />
          {i === 2 ? <Shield x={3} y={3} size={17} color={color} /> : <DocumentIcon x={2} y={2} size={19} color={color} />}
          <text x="32" y="16" fontSize="12" fontWeight="650" fill={C.ink}>{label}</text>
          {i < 2 && <Arrow x1={160} x2={174} y={11} />}
        </g>
      ))}
    </Frame>
  );
}

export function FreightOverviewArt({ className }) {
  return (
    <Frame name="overview" width={620} height={390} className={className}>
      <rect x="1" y="1" width="618" height="388" rx="20" fill="#f0f6f8" stroke={C.line} />
      <text x="25" y="34" fontSize="12" fontWeight="750" letterSpacing="1" fill={C.teal}>EVIDENCE TO AUDIT RECORD</text>
      <path d="M25 49h570" stroke={C.line} />
      {[["Carrier bill", C.blueWash, C.blue], ["Rate card", C.tealWash, C.teal], ["Shipment / BOL", "#f0ebf7", C.violet]].map(([label, fill, tone], i) => (
        <g key={label} transform={`translate(24 ${70 + i * 75})`}>
          <rect width="171" height="61" rx="10" fill="#fff" stroke={C.line} />
          <rect x="12" y="13" width="34" height="34" rx="8" fill={fill} />
          <DocumentIcon x={17} y={18} size={24} color={tone} />
          <text x="57" y="30" fontSize="13.5" fontWeight="700" fill={C.ink}>{label}</text>
          <path d="M57 43h77" stroke="#d5e2e8" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <Arrow x1={201} x2={225} y={181} />
      <g transform="translate(233 79)">
        <rect width="157" height="213" rx="13" fill="#fff" stroke="#bcdcd7" />
        <rect x="54" y="18" width="49" height="49" rx="12" fill={C.tealWash} />
        <Shield x={63} y={26} size={31} />
        <text x="78.5" y="93" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.ink}>Audit review</text>
        {["Rate rules", "Shipment match", "Charge checks"].map((label, i) => (
          <g key={label} transform={`translate(18 ${118 + i * 29})`}>
            <Check x={9} y={0} radius={8} />
            <text x="24" y="4" fontSize="12" fill={C.muted}>{label}</text>
          </g>
        ))}
      </g>
      <path d="M391 181h14q7 0 7-7v-49m0 56v58q0 7 7 7h5m-12-121h12" fill="none" stroke="#95b7c1" strokeWidth="1.7" />
      <g transform="translate(427 78)">
        <rect width="169" height="105" rx="12" fill="#fff" stroke="#bfddd4" />
        <path d="M12 0h145q12 0 12 12v28H0V12Q0 0 12 0Z" fill={C.tealWash} />
        <text x="14" y="26" fontSize="14" fontWeight="700" fill={C.ink}>Accepted record</text>
        <Check x={22} y={61} radius={8} />
        <text x="39" y="65" fontSize="11.5" fill={C.muted}>Source-linked fields</text>
        <Check x={22} y={85} radius={8} />
        <text x="39" y="89" fontSize="11.5" fill={C.muted}>Approved handover</text>
      </g>
      <g transform="translate(427 208)">
        <rect width="169" height="89" rx="12" fill={C.violetWash} stroke="#d8cfe7" />
        <Check x={23} y={26} radius={10} alert />
        <text x="42" y="30" fontSize="13.5" fontWeight="700" fill="#66538b">Exception queue</text>
        <text x="15" y="57" fontSize="11.5" fill="#77658e">Evidence and owner</text>
        <text x="15" y="75" fontSize="11.5" fill="#77658e">decision retained</text>
      </g>
      <rect x="24" y="324" width="572" height="42" rx="9" fill="#e4eff1" />
      <text x="310" y="350" textAnchor="middle" fontSize="13" fontWeight="600" fill={C.ink}>Traceable source references and review decisions</text>
    </Frame>
  );
}

function CaseFreight() {
  return (
    <>
      <Truck x={25} y={80} scale={0.72} />
      <text x="86" y="177" textAnchor="middle" fontSize="12.5" fontWeight="650" fill={C.muted}>Carrier network</text>
      <Arrow x1={163} x2={188} y={113} />
      <g transform="translate(202 30)">
        <rect width="178" height="171" rx="12" fill="#fff" stroke={C.line} />
        <path d="M12 0h154q12 0 12 12v29H0V12Q0 0 12 0Z" fill={C.dark} />
        <text x="15" y="27" fontSize="14" fontWeight="700" fill="#fff">Freight audit</text>
        {["Carrier invoice", "Rate agreement", "Shipment record"].map((label,i) => (
          <g key={label} transform={`translate(13 ${57+i*35})`}>
            <rect width="152" height="27" rx="6" fill={i === 1 ? C.tealWash : "#f0f5f8"} />
            <text x="10" y="18" fontSize="11.5" fill={C.ink}>{label}</text>
            <Check x={137} y={13.5} radius={7} />
          </g>
        ))}
      </g>
      <Arrow x1={391} x2={414} y={113} />
      <g transform="translate(428 56)">
        <rect width="108" height="118" rx="12" fill="#fff" stroke="#d7cde7" />
        <rect x="34" y="14" width="40" height="40" rx="10" fill={C.violetWash} />
        <Shield x={42} y={21} size={25} color={C.violet} />
        <text x="54" y="78" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Review log</text>
        <text x="54" y="98" textAnchor="middle" fontSize="10.5" fill={C.muted}>Linked evidence</text>
      </g>
    </>
  );
}

function CaseAp() {
  return (
    <>
      {[
        [25, "Invoice capture", C.blueWash, C.blue],
        [209, "Matching", C.tealWash, C.teal],
        [393, "ERP delivery", C.violetWash, C.violet],
      ].map(([x, title, fill, tone], i) => (
        <g key={title} transform={`translate(${x} 36)`}>
          <rect width="142" height="158" rx="12" fill="#fff" stroke={C.line} />
          <rect x="48" y="16" width="46" height="46" rx="11" fill={fill} />
          {i === 1 ? <Shield x={57} y={24} size={28} color={tone} /> : <DocumentIcon x={57} y={25} size={28} color={tone} />}
          <text x="71" y="88" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink}>{title}</text>
          <rect x="19" y="105" width="104" height="9" rx="4.5" fill={fill} />
          <path d="M23 130h65" stroke="#d4e1e8" strokeWidth="4" strokeLinecap="round" />
          <Check x={113} y={130} radius={8} />
        </g>
      ))}
      <Arrow x1={176} x2={199} y={114} />
      <Arrow x1={360} x2={383} y={114} />
    </>
  );
}

/** 0: European freight audit; 1: adjacent logistics AP automation. */
export function FreightCaseArt({ index = 0, className }) {
  return (
    <Frame name={`case-${index}`} width={560} height={230} className={className}>
      <rect width="560" height="230" fill={index === 0 ? "#eef5f7" : "#f0f4f8"} />
      {index === 0 ? <CaseFreight /> : <CaseAp />}
    </Frame>
  );
}

function MiniPaper({ x, y, title, tone = C.blue, wash = C.blueWash, width = 117, height = 116 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height={height} rx="10" fill="#fff" stroke={C.line} />
      <path d={`M10 0h${width-20}q10 0 10 10v23H0V10Q0 0 10 0Z`} fill={wash} />
      <text x="11" y="22" fontSize="12" fontWeight="700" fill={C.ink}>{title}</text>
      <DocumentIcon x={11} y={46} size={25} color={tone} />
      <path d={`M45 54h${width-60}M45 65h${width-73}M13 86h${width-42}`} fill="none" stroke="#d1e1e7" strokeWidth="4" strokeLinecap="round" />
      <Check x={width-20} y={height-20} radius={8} />
    </g>
  );
}

/** Active page order: invoice, logistics data, BOL, documents, validation. */
export function FreightRelatedArt({ index = 0, className }) {
  return (
    <Frame name={`related-${index}`} width={360} height={164} className={className}>
      <rect width="360" height="164" fill={["#edf4f8", "#eef6f5", "#f1eef7", "#eef3f8", "#edf5f4"][index] || C.pale} />
      {index === 0 ? (
        <>
          <MiniPaper x={39} y={23} title="Invoice" />
          <Arrow x1={170} x2={198} y={81} />
          <g transform="translate(215 39)">
            <rect width="108" height="86" rx="11" fill="#fff" stroke={C.line} />
            <rect x="12" y="13" width="30" height="30" rx="8" fill={C.tealWash} />
            <Shield x={18} y={18} size={20} />
            <text x="14" y="65" fontSize="13" fontWeight="700" fill={C.ink}>AP record</text>
            <Check x={88} y={28} radius={8} />
          </g>
        </>
      ) : index === 1 ? (
        <>
          <Truck x={24} y={59} scale={0.83} />
          <Arrow x1={176} x2={199} y={83} />
          <MiniPaper x={215} y={24} title="Shipment" tone={C.teal} wash={C.tealWash} />
        </>
      ) : index === 2 ? (
        <>
          <MiniPaper x={35} y={23} title="Bill of lading" tone={C.violet} wash={C.violetWash} width={132} />
          <Arrow x1={181} x2={205} y={82} />
          <g transform="translate(222 48)" stroke="#92b8bf" strokeWidth="1.4" fill="#fff">
            <rect width="101" height="64" rx="5" />
            {[16, 33, 50, 67, 84].map(x => <path key={x} d={`M${x} 8v48`} />)}
            <rect x="22" y="18" width="57" height="28" rx="5" stroke="none" fill={C.tealWash} />
            <text x="50.5" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.teal} stroke="none">CARGO</text>
          </g>
          <text x="272" y="135" textAnchor="middle" fontSize="11.5" fill={C.muted}>Linked shipment</text>
        </>
      ) : index === 3 ? (
        <>
          <rect x="27" y="33" width="113" height="108" rx="9" fill="#dfeaf2" stroke="#c1d5e1" />
          <MiniPaper x={39} y={22} title="Source files" />
          <Arrow x1={171} x2={199} y={82} />
          <g transform="translate(215 29)">
            <rect width="113" height="106" rx="10" fill="#fff" stroke={C.line} />
            <text x="12" y="25" fontSize="12" fontWeight="700" fill={C.ink}>Structured data</text>
            {[0,1,2].map(i => <g key={i}><rect x="12" y={40+i*18} width="48" height="10" rx="3" fill={C.blueWash} /><rect x="67" y={40+i*18} width="34" height="10" rx="3" fill={C.tealWash} /></g>)}
          </g>
        </>
      ) : (
        <>
          <g transform="translate(28 29)">
            <rect width="188" height="106" rx="10" fill="#fff" stroke={C.line} />
            <text x="14" y="26" fontSize="13" fontWeight="700" fill={C.ink}>Record checks</text>
            {["Source", "Fields", "References"].map((t,i) => <g key={t}><text x="14" y={49+i*20} fontSize="11" fill={C.muted}>{t}</text><path d={`M82 ${45+i*20}h50`} stroke="#d9e6e9" strokeWidth="4" strokeLinecap="round" /><Check x={164} y={45+i*20} radius={7} /></g>)}
          </g>
          <Arrow x1={228} x2={250} y={82} />
          <rect x="264" y="49" width="66" height="66" rx="17" fill="#dcefe9" stroke="#badad2" />
          <Shield x={277} y={61} size={40} />
        </>
      )}
    </Frame>
  );
}
