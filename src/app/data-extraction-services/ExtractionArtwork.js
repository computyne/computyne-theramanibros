// Editable, local SVG artwork. Shapes illustrate the workflow; no customer records or performance claims.
const mining = false;
const C = {
  ink: "#17384c",
  muted: "#5b7687",
  line: "#d2e3e7",
  teal: "#247d82",
  aqua: "#a6e0da",
  blue: "#6b94b8",
  violet: "#9c8cba",
  pale: "#edf5f6",
};
function T({
  x,
  y,
  children,
  size = 12,
  weight = 500,
  fill = C.ink,
  anchor = "start",
  ...props
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily="Arial, sans-serif"
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      {...props}
    >
      {children}
    </text>
  );
}
function Sheet({ x, y, w = 104, h = 106, fill = "#fff", accent = C.teal }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="0"
        y="0"
        width={w}
        height={h}
        rx="9"
        fill={fill}
        stroke={C.line}
      />
      <rect
        x="13"
        y="14"
        width={w - 26}
        height="8"
        rx="3"
        fill={accent}
        opacity=".3"
      />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x="13"
            y={34 + i * 15}
            width="8"
            height="7"
            rx="2"
            fill={accent}
            opacity=".28"
          />
          <path
            d={`M28 ${38 + i * 15}h${w - 43 - (i % 2) * 11}`}
            stroke={accent}
            opacity=".3"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}
function Cylinder({
  x,
  y,
  w = 74,
  h = 83,
  fill = "#e1eef2",
  stroke = "#84abbc",
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 13v${h - 26}c0 17 ${w} 17 ${w} 0V13`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <ellipse
        cx={w / 2}
        cy="13"
        rx={w / 2}
        ry="13"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <path
        d={`M0 36c0 17 ${w} 17 ${w} 0M0 59c0 17 ${w} 17 ${w} 0`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      />
    </g>
  );
}
function Arrow({ x, y, vertical = false }) {
  return (
    <g
      transform={`translate(${x} ${y}) ${vertical ? "rotate(90)" : ""}`}
      fill="none"
      stroke="#67a3ab"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 0h25m-6-6 6 6-6 6" />
    </g>
  );
}
function Badge({ x, y, label, fill = "#e0f0eb", color = "#35776b" }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={label.length * 5.7 + 18}
        height="20"
        rx="4"
        fill={fill}
      />
      <T
        x={Number(x) + 9}
        y={Number(y) + 13}
        size={9}
        weight={700}
        fill={color}
      >
        {label}
      </T>
    </g>
  );
}
function SourceRow({ y, title, detail, index }) {
  return (
    <g>
      <rect
        x="28"
        y={y}
        width="160"
        height="70"
        rx="9"
        fill="#fff"
        stroke={C.line}
      />
      <rect
        x="40"
        y={y + 14}
        width="29"
        height="32"
        rx="5"
        fill={["#e4eff6", "#f0edf7", "#e0f1ee"][index]}
      />
      {index === 2 ? (
        <g
          transform={`translate(45 ${y + 21})`}
          fill="none"
          stroke="#568b80"
          strokeWidth="1.2"
        >
          <ellipse cx="9" cy="2" rx="8" ry="3" />
          <path d="M1 2v12c0 4 16 4 16 0V2M1 8c0 4 16 4 16 0" />
        </g>
      ) : (
        <g stroke={index === 1 ? "#9984b0" : "#7096b7"} strokeWidth="1.5">
          <path d={`M47 ${y + 24}h15M47 ${y + 30}h12M47 ${y + 36}h15`} />
        </g>
      )}
      <T x="78" y={y + 27} size={11} weight={700}>
        {title}
      </T>
      <T x="78" y={y + 44} size={9} fill={C.muted}>
        {detail}
      </T>
    </g>
  );
}
function Clusters({ x = 0, y = 0, w = 180, h = 145 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M10 5v${h - 20}h${w - 20}`} fill="none" stroke="#b5cfd8" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M10 ${27 + i * 34}H${w - 10}`} stroke="#e0ebef" />
      ))}
      <ellipse
        cx="52"
        cy="87"
        rx="33"
        ry="29"
        fill="#e1eaf7"
        stroke="#a3bad6"
        strokeDasharray="3 3"
      />
      <ellipse
        cx="126"
        cy="45"
        rx="32"
        ry="28"
        fill="#dff1e8"
        stroke="#8fbcab"
        strokeDasharray="3 3"
      />
      {[
        [30, 81],
        [48, 68],
        [61, 83],
        [42, 103],
        [66, 105],
        [35, 92],
      ].map(([a, b], i) => (
        <circle key={"b" + i} cx={a} cy={b} r="4" fill="#658db9" />
      ))}
      {[
        [108, 29],
        [127, 24],
        [141, 43],
        [114, 50],
        [129, 62],
        [147, 61],
      ].map(([a, b], i) => (
        <circle key={"g" + i} cx={a} cy={b} r="4" fill="#54a18a" />
      ))}
      <circle
        cx="151"
        cy="106"
        r="9"
        fill="#fff0d9"
        stroke="#cba25b"
        strokeDasharray="3 2"
      />
      <circle cx="151" cy="106" r="4" fill="#bc9450" />
    </g>
  );
}
export function HeroBackdrop({ className }) {
  return (
    <svg
      className={className}
      data-cp-hero-background
      data-service-hero-background
      viewBox="0 0 900 650"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ pointerEvents: "none" }}
    >
      <g stroke="#65a3b6" strokeWidth="1.5" opacity=".65">
        <path
          d="M122 150V68q0-18 18-18h124m170 0h128q18 0 18 18v32M745 72h54q20 0 20 20v128M834 393v137q0 20-20 20h-94M176 535v55q0 20 20 20h149m202 0h147"
          strokeDasharray="6 6"
        />
        <path d="M108 306h30m649-32h50M376 35v33m263 493v44" stroke="#8ccacb" />
      </g>
      <g opacity=".88">
        <rect
          x="250"
          y="22"
          width="167"
          height="58"
          rx="12"
          fill="#1a4254"
          stroke="#3e758a"
        />
        <rect x="264" y="37" width="31" height="28" rx="5" fill="#345b71" />
        <path
          d="M304 41h88m-88 11h62m-62 11h77"
          stroke="#7aabbb"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {mining ? (
          <g>
            <circle cx="270" cy="51" r="4" fill="#b5b7d8" />
            <circle cx="285" cy="45" r="4" fill="#a7ded6" />
            <path d="m273 50 9-4" stroke="#c4e2e4" />
          </g>
        ) : (
          <path d="m271 49 5 5 10-11" stroke="#a7ded6" strokeWidth="2" />
        )}
        <rect
          x="703"
          y="43"
          width="104"
          height="83"
          rx="10"
          fill="#1d4656"
          stroke="#4c7b8c"
        />
        <path
          d="M720 63h68m-68 14h47m-47 14h61m-61 14h39"
          stroke="#79a5b7"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="819" cy="263" r="31" fill="#224e5f" stroke="#5d8c9d" />
        {mining ? (
          <g stroke="#a4d5d4">
            <path d="m803 270 9-18 20 7-10 20-19-9m9-18 10 27m-19-9 29-11" />
            {[
              [803, 270],
              [812, 252],
              [832, 259],
              [822, 279],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="4" fill="#9ed8d1" />
            ))}
          </g>
        ) : (
          <g stroke="#a4d5d4" strokeWidth="2">
            <path d="M805 250v26h27M810 267l7-7 7 3 8-14" />
          </g>
        )}
        <rect
          x="111"
          y="343"
          width="42"
          height="108"
          rx="8"
          fill="#244b5e"
          stroke="#4c7d91"
        />
        <path
          d="M125 358h14m-14 11h14m-14 11h14m-14 11h14m-14 11h14m-14 11h14"
          stroke="#84b6c4"
          strokeWidth="2"
        />
        <g transform="translate(353 564)">
          <path
            d="M0 10v37c0 13 80 13 80 0V10"
            fill="#254b60"
            stroke="#568798"
          />
          <ellipse
            cx="40"
            cy="10"
            rx="40"
            ry="10"
            fill="#355d71"
            stroke="#6897a8"
          />
          <path d="M0 28c0 13 80 13 80 0" stroke="#709daf" />
        </g>
        <rect
          x="602"
          y="572"
          width="126"
          height="43"
          rx="9"
          fill="#234d5c"
          stroke="#4d8691"
        />
        <path
          d="M616 584h97m-97 11h65m-65 11h85"
          stroke="#8cc5c9"
          strokeWidth="2"
        />
        <circle cx="188" cy="67" r="5" fill="#9edbd4" />
        <circle cx="766" cy="549" r="5" fill="#b3a9ce" />
        <circle cx="540" cy="607" r="4" fill="#91bad2" />
      </g>
    </svg>
  );
}
export function HeroGraphic({ className }) {
  return (
    <svg
      className={className}
      data-service-art="hero"
      viewBox="0 0 650 500"
      role="img"
      aria-label={
        mining
          ? "Approved source datasets, pattern discovery and analyst review of illustrative clusters."
          : "Approved web, document and database sources mapped into a structured sample record with human exception review."
      }
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="650" height="500" rx="17" fill="#eef5f6" />
      <path d="M0 54h650" stroke="#d0e2e8" />
      <circle cx="25" cy="27" r="5" fill="#63a49d" />
      <T x="41" y="31" size={11} weight={700}>
        {mining
          ? "DATA MINING / PATTERN DISCOVERY"
          : "MULTI-SOURCE DATA EXTRACTION"}
      </T>
      <Badge
        x={mining ? 512 : 506}
        y="18"
        label={mining ? "ILLUSTRATIVE DATA" : "SYNTHETIC RECORD"}
        fill="#e0eaf1"
        color="#507084"
      />
      <T x="28" y="84" size={9} weight={700} fill={C.muted}>
        {mining ? "01 / SOURCE DATASETS" : "01 / APPROVED SOURCES"}
      </T>
      <T x="236" y="84" size={9} weight={700} fill={C.muted}>
        {mining ? "02 / MINE PATTERNS" : "02 / CAPTURE & MAP"}
      </T>
      <T x="432" y="84" size={9} weight={700} fill={C.muted}>
        {mining ? "03 / REVIEW FINDINGS" : "03 / STRUCTURED RECORD"}
      </T>
      {(mining
        ? [
            ["Customer data", "CRM & transactions"],
            ["Documents", "PDF & legacy files"],
            ["Market data", "Permitted web sources"],
          ]
        : [
            ["Web & API", "Approved fields"],
            ["PDF & documents", "OCR / parsing"],
            ["Database", "Authorised export"],
          ]
      ).map(([title, detail], i) => (
        <SourceRow
          key={title}
          y={107 + i * 85}
          title={title}
          detail={detail}
          index={i}
        />
      ))}
      <Arrow x="198" y="226" />
      <rect
        x="234"
        y="126"
        width="170"
        height="208"
        rx="15"
        fill="#153f52"
        stroke="#4e7b90"
      />
      <path d="M247 158h144" stroke="#406d81" />
      <circle cx="249" cy="143" r="3" fill="#89c7ca" />
      <circle cx="260" cy="143" r="3" fill="#779db7" />
      <circle cx="271" cy="143" r="3" fill="#a196c2" />
      <T x="319" y="186" size="13" weight="700" fill="#e9f6f7" anchor="middle">
        {mining ? "Pattern engine" : "FIELD MAPPING"}
      </T>
      {mining ? (
        <g>
          <path
            d="m269 232 40-26 43 15 23 39-46 25-42-17-18-36m40-26 20 79m-60-53 106 28m-23-39-65 47"
            stroke="#7cc3ca"
            strokeWidth="1.8"
            fill="none"
          />
          {[
            [269, 232],
            [309, 206],
            [352, 221],
            [375, 260],
            [329, 285],
            [287, 268],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="11"
                fill={i % 2 ? "#426784" : "#356e78"}
              />
              <circle
                cx={x}
                cy={y}
                r="5"
                fill={i % 2 ? "#b6b5d5" : "#afe0d8"}
              />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x="252"
                y={207 + i * 23}
                width={47 - (i % 2) * 8}
                height="8"
                rx="3"
                fill="#709eb6"
              />
              <path
                d={`M304 ${211 + i * 23}h25l-5-4m5 4-5 4`}
                stroke="#83c7c9"
                strokeWidth="1.5"
              />
              <rect
                x="338"
                y={205 + i * 23}
                width="47"
                height="12"
                rx="3"
                fill={i === 2 ? "#ba9b66" : "#8acac3"}
              />
            </g>
          ))}
        </g>
      )}
      <T x="319" y="315" size="9" weight="600" fill="#bddde4" anchor="middle">
        {mining
          ? "Prepare · Discover · Review"
          : "Parse / OCR · Map · Validate"}
      </T>
      <Arrow x="407" y="226" />
      <rect
        x="439"
        y="107"
        width="184"
        height="240"
        rx="12"
        fill="#fff"
        stroke={C.line}
      />
      <T x="453" y="132" size="12" weight="700">
        {mining ? "Pattern discovery" : "Structured output"}
      </T>
      <T x="453" y="149" size="9" fill={C.muted}>
        {mining ? "Illustrative segments" : "EX-001 · agreed schema"}
      </T>
      {mining ? (
        <>
          <Clusters x="440" y="165" w="180" h="145" />
          <T x="458" y="331" size="9" fill="#5a7c97">
            A
          </T>
          <T x="504" y="331" size="9" fill="#4b8879">
            B
          </T>
          <T x="547" y="331" size="9" fill="#a78344">
            Outlier
          </T>
        </>
      ) : (
        <>
          {[
            ["record_id", "EX-001"],
            ["source_ref", "sample.pdf / p.2"],
            ["item_code", "DEMO-17"],
            ["quantity", "12"],
            ["unit", "Unclear"],
          ].map(([a, b], i) => (
            <g key={a}>
              <path d={`M452 ${167 + i * 29}h158`} stroke="#e5edef" />
              <T x="452" y={184 + i * 29} size="8" fill={C.muted}>
                {a}
              </T>
              <T
                x="510"
                y={184 + i * 29}
                size="9"
                weight="600"
                fill={i === 4 ? "#98723c" : C.ink}
              >
                {b}
              </T>
              {i === 4 && (
                <circle cx="610" cy={180 + i * 29} r="3" fill="#c69c55" />
              )}
            </g>
          ))}
          <T x="452" y="334" size="9" fill="#547783">
            CSV · XLSX · JSON · XML
          </T>
        </>
      )}
      <rect
        x="28"
        y="373"
        width="594"
        height="77"
        rx="11"
        fill="#fff"
        stroke={C.line}
      />
      <path d="M324 388v48" stroke="#dbe7eb" />
      <circle cx="51" cy="407" r="15" fill="#e6eff5" />
      <path
        d="m44 407 5 5 10-12"
        fill="none"
        stroke="#6289a6"
        strokeWidth="2"
      />
      <T x="76" y="399" size="12" weight="700">
        {mining ? "Analyst review" : "Source lineage"}
      </T>
      <T x="76" y="419" size="9" fill={C.muted}>
        {mining
          ? "Outlier · source coverage · assumptions"
          : "Reference · mapping · observation"}
      </T>
      <circle cx="351" cy="407" r="15" fill="#e7f2ed" />
      <path
        d="m344 410 5-7 5 4 5-10"
        fill="none"
        stroke="#6b9c88"
        strokeWidth="2"
      />
      <T x="376" y="399" size="12" weight="700">
        {mining ? "Decision support" : "Unit unclear · Review required"}
      </T>
      <T x="376" y="419" size="9" fill={C.muted}>
        {mining
          ? "Traceable records · findings · limitations"
          : "Retain original source value."}
      </T>
    </svg>
  );
}
export function OverviewGraphic({ className }) {
  const labels = mining
    ? [
        ["Prepare data", "Business records and sources"],
        ["Explore relationships", "Patterns and record groups"],
        ["Review assumptions", "Source coverage and exceptions"],
        ["Deliver findings", "Traceable evidence and limitations"],
      ]
    : [
        ["Confirm sources", "Web, documents and records"],
        ["Extract & map", "Defined fields and schema"],
        ["Review exceptions", "Original source values retained"],
        ["Deliver records", "Structured outputs and references"],
      ];
  return (
    <svg
      className={className}
      data-service-art="overview"
      viewBox="0 0 620 410"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1"
        y="1"
        width="618"
        height="408"
        rx="17"
        fill="#eff6f6"
        stroke="#d1e3e7"
      />
      <T x="27" y="37" size="11" weight="700" fill="#4b7481">
        {mining
          ? "SOURCE DATA TO REVIEWED FINDINGS"
          : "SOURCE FIELDS TO STRUCTURED RECORDS"}
      </T>
      {labels.map(([title, desc], i) => {
        let x = 27 + (i % 2) * 289,
          y = 64 + Math.floor(i / 2) * 161;
        return (
          <g key={title}>
            <rect
              x={x}
              y={y}
              width="266"
              height="140"
              rx="11"
              fill="#fff"
              stroke={C.line}
            />
            <T x={x + 17} y={y + 26} size="10" weight="700" fill="#548c94">
              0{i + 1}
            </T>
            <T x={x + 17} y={y + 57} size="16" weight="700">
              {title}
            </T>
            <T x={x + 17} y={y + 80} size="10" fill={C.muted}>
              {desc}
            </T>
            {i === 1 && mining ? (
              <g transform={`translate(${x + 163} ${y + 90})`} fill="#75a3ad">
                {[
                  [0, 4],
                  [13, 16],
                  [26, 8],
                  [52, 18],
                  [67, 4],
                  [79, 14],
                ].map(([a, b], j) => (
                  <circle key={j} cx={a} cy={b} r="4" />
                ))}
              </g>
            ) : (
              <g
                stroke={i === 2 ? "#b9a578" : "#9abec5"}
                strokeWidth="5"
                strokeLinecap="round"
              >
                <path
                  d={`M${x + 19} ${y + 106}h73m15 0h37m15 0h${i === 3 ? 62 : 39}`}
                />
              </g>
            )}
          </g>
        );
      })}
      <Arrow x="296" y="136" />
      <Arrow x="296" y="297" />
    </svg>
  );
}
export function CaseGraphic({ index = 0, className }) {
  const property = mining && index === 0,
    health = mining && index === 1,
    consult = !mining && index === 0;
  return (
    <svg
      className={className}
      data-service-art={`case-${index}`}
      viewBox="0 0 620 230"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="620" height="230" fill="#edf5f6" />
      <g opacity=".5" stroke="#d0e3e9">
        <path d="M0 40h620M0 85h620M0 130h620M0 175h620M60 0v230M120 0v230M180 0v230M240 0v230M300 0v230M360 0v230M420 0v230M480 0v230M540 0v230" />
      </g>
      {property ? (
        <g>
          <rect
            x="38"
            y="56"
            width="108"
            height="130"
            rx="7"
            fill="#d8e6ed"
            stroke="#99b4c3"
          />
          <path d="M24 186h156" stroke="#829fb1" strokeWidth="3" />
          {[0, 1, 2].map((i) =>
            [0, 1, 2].map((j) => (
              <rect
                key={i + "-" + j}
                x={53 + j * 27}
                y={75 + i * 28}
                width="12"
                height="15"
                rx="2"
                fill="#95b2c4"
              />
            )),
          )}
          <T x="92" y="211" size="11" weight="600" anchor="middle">
            Property records
          </T>
        </g>
      ) : (
        <g>
          <Sheet
            x="37"
            y="43"
            w="112"
            h="139"
            accent={health ? "#6a9b91" : "#7393b6"}
          />
          <T x="93" y="211" size="11" weight="600" anchor="middle">
            {health
              ? "Physician profiles"
              : consult
                ? "Business listings"
                : "Candidate records"}
          </T>
        </g>
      )}
      <Arrow x="167" y="114" />
      <rect
        x="208"
        y="45"
        width="196"
        height="141"
        rx="12"
        fill="#fff"
        stroke="#bad4dc"
      />
      <T x="306" y="72" size="13" weight="700" anchor="middle">
        {mining ? "Prepare and verify" : "Capture and validate"}
      </T>
      <path
        d="M232 95h145m-145 24h145m-145 24h145"
        stroke="#dde8ee"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`m241 ${91 + i * 24} 4 4 7-9`}
          fill="none"
          stroke="#73a99a"
          strokeWidth="2"
        />
      ))}
      <Arrow x="421" y="114" />
      <rect
        x="462"
        y="43"
        width="124"
        height="143"
        rx="12"
        fill="#ddedea"
        stroke="#a7c8c6"
      />
      <Cylinder x="480" y="64" w="88" h="92" fill="#e6f4ef" stroke="#73aaa1" />
      <T x="524" y="211" size="11" weight="600" anchor="middle">
        {mining ? "Reviewed dataset" : "Structured delivery"}
      </T>
    </svg>
  );
}
export function RelatedGraphic({ index = 0, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 164"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="360" height="164" fill={index % 2 ? "#edf2f8" : "#eaf4f4"} />
      <Sheet
        x="43"
        y="28"
        w="88"
        h="108"
        accent={index % 2 ? "#7c91b2" : "#68a49f"}
      />
      <path
        d="M145 81h55m-10-10 10 10-10 10"
        fill="none"
        stroke="#7ea8b9"
        strokeWidth="2"
      />
      <rect
        x="224"
        y="29"
        width="91"
        height="106"
        rx="10"
        fill="#fff"
        stroke="#c6dde1"
      />
      {index % 2 === 0 ? (
        <g stroke="#9dbcb9" strokeWidth="5" strokeLinecap="round">
          <path d="M240 52h57m-57 18h40m-40 18h57m-57 18h48" />
        </g>
      ) : (
        <g
          transform="translate(235 49)"
          fill="none"
          stroke="#8ca7c3"
          strokeWidth="2"
        >
          <path d="m5 45 17-25 24 9 19-22M5 45h61" />
          {[
            [5, 45],
            [22, 20],
            [46, 29],
            [65, 7],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#a7bacf" />
          ))}
        </g>
      )}
    </svg>
  );
}
