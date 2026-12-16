import Icon from "./FormsIcon";
import s from "./forms.module.css";

const tones = [
  "teal",
  "blue",
  "orange",
  "violet",
  "green",
  "gold",
  "blue",
  "violet",
];
// Existing service-flow wording is preserved. The SVGs below are illustrative only.
export const serviceVisuals = [
  [
    "ai",
    "OCR and ICR capture",
    "Incoming forms",
    "Recognise & review",
    "Mapped fields",
  ],
  [
    "image",
    "Searchable document conversion",
    "Paper form",
    "Scan & index",
    "Digital files",
  ],
  [
    "verify",
    "Source-linked field validation",
    "Captured fields",
    "Check & reconcile",
    "Accepted records",
  ],
  [
    "chart",
    "Preserve survey responses",
    "Survey responses",
    "Map response codes",
    "Analysis-ready data",
  ],
  [
    "building",
    "Workflow-specific forms",
    "Sector forms",
    "Apply agreed rules",
    "Structured records",
  ],
  [
    "user",
    "Dedicated delivery coordination",
    "Work priorities",
    "Assign & review",
    "Agreed reporting",
  ],
];
export function Tile({ name, index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
const C = {
  ink: "#16384c",
  muted: "#536e80",
  teal: "#087e82",
  blue: "#356f9e",
  violet: "#705e9c",
  line: "#cbdfe5",
  pale: "#eff7f7",
  aqua: "#9ce2de",
};
const responsive = { width: "100%", height: "auto", display: "block" };
function Check({ x, y, color = C.teal, size = 8 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size} fill="#e0f1ec" />
      <path
        d="m-3.5 0 2.5 3 5-6"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
function Arrow({ x, y, width = 28 }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="none"
      stroke="#70a9b0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M0 0h${width}m-6-5 6 5-6 5`} />
    </g>
  );
}
function Sheet({ x, y, width = 180, height = 220, tone = C.blue, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="4"
        y="6"
        width={width}
        height={height}
        rx="12"
        fill="#123b4c0a"
      />
      <rect width={width} height={height} rx="12" fill="#fff" stroke={C.line} />
      <path d={`M12 0h${width - 24}q12 0 12 12v7H0v-7Q0 0 12 0Z`} fill={tone} />
      {children}
    </g>
  );
}

export function HeroBackdrop({ className }) {
  return (
    <svg
      className={className}
      data-cp-hero-background
      data-forms-hero-background
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 650"
      width="900"
      height="650"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", pointerEvents: "none", maxWidth: "none" }}
    >
      {/* One form-processing environment: incoming forms, mapped fields and review records. */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M151 92H822V598H151Z" fill="#153744" opacity=".5" />
        <path d="M147 601H879v18H147Z" fill="#173b49" opacity=".8" />
        <path d="M159 603h707M183 621h661" fill="none" stroke="#41616b" strokeWidth="1.2" opacity=".45" />

        <g opacity=".85">
          <rect x="159" y="13" width="103" height="76" rx="5" fill="#1b3d4b" stroke="#365c69" transform="rotate(-7 210 51)" />
          <rect x="169" y="10" width="103" height="77" rx="5" fill="#234753" stroke="#4b707a" />
          <path d="M174 10h93q5 0 5 5v7H169v-7q0-5 5-5Z" fill="#34596b" />
          {[36, 54, 72].map((y, i) => (
            <g key={y}>
              <rect x="183" y={y - 5} width="8" height="8" rx="1.5" fill="#6f9b9d" opacity={i === 2 ? ".24" : ".4"} stroke="#8eb8b4" strokeWidth=".8" />
              <path d={`M201 ${y - 1}h${i === 1 ? 44 : 55}`} stroke="#7fa5ab" strokeWidth="2.6" opacity=".6" />
              {i !== 2 && <path d={`m185 ${y - 1} 2 2 4-5`} fill="none" stroke="#aad1c7" strokeWidth="1" opacity=".72" />}
            </g>
          ))}
        </g>

        <g fill="none" stroke="#609198" strokeWidth="1.3" opacity=".44">
          <path d="M282 62h49m-6-4 6 4-6 4M540 62h58m-6-4 6 4-6 4" />
          <path d="M839 66h13q12 0 12 12v37" />
        </g>

        <g opacity=".82">
          <rect x="345" y="21" width="184" height="67" rx="10" fill="#1b3f4e" stroke="#3f6471" />
          <path d="M359 36v-5h8m144 0h5v6m0 35v5h-7m-145 0h-5v-6" fill="none" stroke="#77a9ad" strokeWidth="1.3" />
          {[39, 55, 71].map((y, i) => (
            <g key={y}>
              <rect x="370" y={y - 6} width="119" height="11" rx="3" fill={i === 1 ? "#34505e" : "#294c58"} />
              <path d={`M379 ${y}h${i === 1 ? 50 : 67}`} stroke="#759da7" strokeWidth="2.5" opacity=".6" />
              <rect x="499" y={y - 4} width="6" height="6" rx="1.5" fill="#8db9b1" opacity={i === 1 ? ".3" : ".58"} />
            </g>
          ))}
        </g>

        <g opacity=".83">
          <rect x="612" y="20" width="227" height="68" rx="10" fill="#193e49" stroke="#3d636d" />
          {[631, 699, 767].map((x, i) => (
            <g key={x}>
              <rect x={x} y="34" width="51" height="39" rx="5" fill={i === 1 ? "#304755" : "#254a53"} stroke={i === 1 ? "#5a687d" : "#4f777d"} />
              <path d={`M${x + 8} 46h26m-26 9h34m-34 9h19`} stroke="#7fa0a7" strokeWidth="2" opacity=".55" />
              {i === 1 ? <path d={`M${x + 40} 38v6m0 3v.1`} fill="none" stroke="#a4a8c6" strokeWidth="1.3" opacity=".6" /> : <path d={`m${x + 34} 41 3 3 6-7`} fill="none" stroke="#9ce2de" strokeWidth="1.3" opacity=".55" />}
            </g>
          ))}
        </g>

        {/* Individual record slips make the right-hand edge read as an orderly review queue. */}
        <g opacity=".8">
          <rect x="800" y="114" width="90" height="472" rx="13" fill="#143441" stroke="#2f5260" />
          <path d="M814 133h42m-42 7h27" fill="none" stroke="#618b94" strokeWidth="2.4" opacity=".55" />
          {[157, 253, 349, 445].map((y, i) => (
            <g key={y}>
              <rect x="810" y={y} width="68" height="78" rx="6" fill={i === 2 ? "#283d4c" : "#1f424e"} stroke={i === 2 ? "#4b5f73" : "#426774"} />
              <path d={`M810 ${y + 18}h68`} stroke="#547a85" opacity=".38" />
              <rect x="820" y={y + 7} width="24" height="4" rx="2" fill="#79a5a8" opacity=".48" />
              <path d={`M820 ${y + 33}h39m-39 12h29m-29 12h39m-39 11h22`} stroke="#7396a0" strokeWidth="2.2" opacity=".58" />
              {i === 2 ? <path d={`M862 ${y + 7}v5m0 3v.1`} fill="none" stroke="#a2a9c4" strokeWidth="1.3" opacity=".7" /> : <path d={`m857 ${y + 11} 3 3 6-7`} fill="none" stroke="#9ce2de" strokeWidth="1.3" opacity=".58" />}
            </g>
          ))}
          <path d="M814 553h60m-60 11h42" stroke="#537782" strokeWidth="2" opacity=".5" />
        </g>

        <g opacity=".48">
          <rect x="102" y="411" width="44" height="130" rx="4" fill="#1c3e4c" stroke="#385c68" />
          <rect x="112" y="398" width="44" height="130" rx="4" fill="#254752" stroke="#496e78" />
          {[423, 444, 465, 486].map(y => <g key={y}><rect x="118" y={y} width="6" height="6" rx="1" fill="#6c979d"/><path d={`M130 ${y + 3}h16`} stroke="#6b929e" strokeWidth="2"/></g>)}
          <path d="M580 603h259v16H580Z" fill="#254752" />
          <path d="M595 611h31m14 0h60m15 0h43m15 0h49" stroke="#7fa5a7" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

// Native, editable vector composition. All values are example field states, never performance claims.
export function FormCaptureScene() {
  return (
    <svg
      viewBox="0 0 720 500"
      width="720"
      height="500"
      style={responsive}
      aria-hidden="true"
      focusable="false"
      fontFamily="inherit"
    >
      <rect width="720" height="500" rx="20" fill="#edf5f5" />
      <path d="M0 390h720M0 434h720" stroke="#dfebed" />
      <text
        x="28"
        y="35"
        fontSize="11"
        fontWeight="750"
        letterSpacing="1.6"
        fill={C.teal}
      >
        FORM DATA WORKFLOW
      </text>
      <text x="692" y="35" textAnchor="end" fontSize="11" fill={C.muted}>
        SAMPLE
      </text>
      <g transform="translate(30 78)">
        <rect
          x="7"
          y="8"
          width="242"
          height="302"
          rx="12"
          fill="#dce8ef"
          stroke="#c4d6e2"
          transform="rotate(-5 128 160)"
        />
        <Sheet x={0} y={0} width={242} height={302}>
          <text x="20" y="48" fill={C.ink} fontSize="16" fontWeight="700">
            APPLICATION FORM
          </text>
          <text x="20" y="69" fill={C.muted} fontSize="11">
            Sample reference / 0042
          </text>
          <text x="20" y="105" fill={C.muted} fontSize="11">
            Printed reference
          </text>
          <rect
            x="20"
            y="115"
            width="202"
            height="35"
            rx="5"
            fill="#f2f6f9"
            stroke="#d9e4ea"
          />
          <text x="32" y="137" fill={C.ink} fontSize="14" fontWeight="650">
            FORM — 0042
          </text>
          <text x="20" y="179" fill={C.muted} fontSize="11">
            Handwritten response
          </text>
          <path
            d="M24 206q15-22 22-4 11 12 20-7 10-7 18 5 10 15 23-8 8-7 13 8 13 9 33-8"
            fill="none"
            stroke={C.blue}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="20"
            y="237"
            width="15"
            height="15"
            rx="3"
            fill="#e3f2ef"
            stroke="#a9cfc6"
          />
          <path
            d="m24 245 3 3 5-7"
            fill="none"
            stroke={C.teal}
            strokeWidth="1.8"
          />
          <text x="45" y="249" fill={C.ink} fontSize="12">
            Option selected
          </text>
          <rect
            x="20"
            y="265"
            width="15"
            height="15"
            rx="3"
            fill="#fff"
            stroke="#b8ccd7"
          />
          <text x="45" y="277" fill={C.muted} fontSize="12">
            Additional detail
          </text>
        </Sheet>
      </g>
      <Arrow x={286} y={224} width={24} />
      <g transform="translate(327 78)">
        <rect width="365" height="302" rx="14" fill="#fff" stroke={C.line} />
        <path d="M14 0h337q14 0 14 14v52H0V14Q0 0 14 0Z" fill="#dceeea" />
        <text x="21" y="28" fill={C.ink} fontSize="17" fontWeight="700">
          Field validation
        </text>
        <text x="21" y="48" fill={C.muted} fontSize="11.5">
          Source-linked review
        </text>
        {[
          ["Printed fields", "OCR capture", false],
          ["Handwritten fields", "Human review", true],
          ["Required values", "Field rule checks", false],
        ].map(([title, detail, review], index) => (
          <g key={title} transform={`translate(18 ${83 + index * 64})`}>
            <rect
              width="329"
              height="54"
              rx="8"
              fill={review ? "#faf4e9" : "#f3f8f8"}
              stroke={review ? "#e4d5b7" : "#e0eaee"}
            />
            <rect
              x="13"
              y="15"
              width="23"
              height="24"
              rx="4"
              fill={review ? "#f5ead4" : "#e1eeed"}
            />
            <path
              d="M19 22h11m-11 5h11m-11 5h7"
              stroke={review ? "#876234" : C.teal}
              strokeWidth="1.5"
            />
            <text x="49" y="24" fill={C.ink} fontSize="13.5" fontWeight="650">
              {title}
            </text>
            <text x="49" y="42" fill={C.muted} fontSize="11.5">
              {detail}
            </text>
            {review ? (
              <g
                transform="translate(302 27)"
                fill="none"
                stroke="#88652f"
                strokeWidth="1.6"
              >
                <path d="m0-8 8 15H-8Z" />
                <path d="M0-3v5m0 3h.01" />
              </g>
            ) : (
              <Check x={302} y={27} />
            )}
          </g>
        ))}
        <text x="20" y="285" fill={C.muted} fontSize="11">
          Uncertain values remain visible
        </text>
      </g>
      <g transform="translate(30 407)">
        <rect width="662" height="65" rx="12" fill="#102d3d" />
        <g
          transform="translate(23 18)"
          fill="none"
          stroke="#9ce2de"
          strokeWidth="1.6"
        >
          <ellipse cx="13" cy="5" rx="13" ry="5" />
          <path d="M0 5v19c0 7 26 7 26 0V5M0 14c0 7 26 7 26 0" />
        </g>
        <text x="65" y="27" fill="#fff" fontSize="15" fontWeight="650">
          Structured form records
        </text>
        <text x="65" y="47" fill="#c2d8e2" fontSize="11.5">
          Agreed schema and review status
        </text>
        <text x="640" y="27" textAnchor="end" fill="#c8e4e4" fontSize="11.5">
          Mapped fields · Checked records
        </text>
        <text x="640" y="47" textAnchor="end" fill="#c8e4e4" fontSize="11.5">
          Exception register
        </text>
      </g>
    </svg>
  );
}
export function HeroGraphic() {
  return (
    <figure
      className={s.formsHeroArt}
      aria-label="Illustration of paper and digital forms being captured, checked for missing or uncertain fields and transformed into structured records."
    >
      <FormCaptureScene />
      
    </figure>
  );
}
export function OverviewGraphic({ className = "" }) {
  return (
    <figure className={`${s.overviewArt} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 620 355"
        width="620"
        height="355"
        style={responsive}
        focusable="false"
        fontFamily="inherit"
      >
        <rect width="620" height="355" rx="16" fill="#edf6f6" />
        <text
          x="25"
          y="32"
          fontSize="11"
          letterSpacing="1.3"
          fontWeight="750"
          fill={C.teal}
        >
          FORM DATA CAPTURE
        </text>
        <Sheet x={24} y={68} width={165} height={208}>
          <text x="16" y="48" fontSize="15" fontWeight="700" fill={C.ink}>
            Source forms
          </text>
          {[78, 106, 134, 162].map((y, i) => (
            <g key={y}>
              <rect
                x="16"
                y={y - 10}
                width="12"
                height="12"
                rx="2"
                fill={i === 2 ? "#f3e6ce" : "#dcefeb"}
              />
              <path
                d={`M38 ${y - 3}h${i % 2 ? 95 : 108}`}
                stroke="#b2c8d3"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ))}
          <text x="16" y="192" fontSize="10.5" fill={C.muted}>
            Reference · form version
          </text>
        </Sheet>
        <Arrow x={201} y={172} width={24} />
        <g transform="translate(240 94)">
          <rect width="140" height="155" rx="12" fill="#fff" stroke={C.line} />
          <text
            x="70"
            y="33"
            textAnchor="middle"
            fill={C.ink}
            fontSize="15"
            fontWeight="700"
          >
            Capture &amp; review
          </text>
          {["OCR / ICR", "Map fields", "Check values"].map((text, i) => (
            <g transform={`translate(19 ${64 + i * 31})`} key={text}>
              <Check x={0} y={-4} size={7} />
              <text x="17" y="0" fill={C.muted} fontSize="11.5">
                {text}
              </text>
            </g>
          ))}
        </g>
        <Arrow x={392} y={172} width={24} />
        <g transform="translate(432 68)">
          <rect width="164" height="208" rx="12" fill="#fff" stroke={C.line} />
          <path d="M12 0h140q12 0 12 12v39H0V12Q0 0 12 0Z" fill="#dbeee9" />
          <text x="15" y="32" fill={C.ink} fontSize="15" fontWeight="700">
            Structured data
          </text>
          {[
            ["Record ID", "Source reference"],
            ["Mapped fields", "Agreed schema"],
            ["Unclear field", "Flag for review"],
          ].map(([label, detail], i) => (
            <g key={label} transform={`translate(15 ${77 + i * 52})`}>
              <text fill={C.ink} fontSize="12.5" fontWeight="650">
                {label}
              </text>
              <text y="19" fill={C.muted} fontSize="10.5">
                {detail}
              </text>
            </g>
          ))}
        </g>
        <path
          d="M107 287v25h408v-25"
          fill="none"
          stroke="#9ec8c9"
          strokeDasharray="5 5"
        />
        <text x="310" y="338" textAnchor="middle" fontSize="12" fill={C.muted}>
          Preserve source values · flag uncertain fields
        </text>
      </svg>
    </figure>
  );
}
export function CaseGraphic({ index = 0 }) {
  const color = index ? C.violet : C.blue;
  return (
    <svg
      className={s.caseArt}
      viewBox="0 0 640 210"
      width="640"
      height="210"
      style={responsive}
      aria-hidden="true"
      focusable="false"
      fontFamily="inherit"
    >
      <rect width="640" height="210" fill={index ? "#eeebf5" : "#e8f3f3"} />
      <Sheet x={42} y={28} width={158} height={150} tone={color}>
        <text x="18" y="50" fill={C.ink} fontSize="13.5" fontWeight="700">
          {index ? "Candidate source" : "Source invoice"}
        </text>
        {[75, 96, 117].map((y, i) => (
          <path
            key={y}
            d={`M18 ${y}h${i % 2 ? 89 : 120}`}
            stroke="#c1d2dc"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
      </Sheet>
      <path
        d="M220 104h61m-10-9 10 9-10 9"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(303 29)">
        <rect width="294" height="150" rx="12" fill="#fff" stroke="#d1dee5" />
        <path
          d="M12 0h270q12 0 12 12v28H0V12Q0 0 12 0Z"
          fill={index ? "#e0d9ee" : "#d6e9e6"}
        />
        <text x="19" y="26" fill={C.ink} fontSize="13.5" fontWeight="700">
          {index ? "Structured resume records" : "Invoice processing records"}
        </text>
        {[65, 95, 125].map((y, i) => (
          <g key={y}>
            <path
              d={`M20 ${y}h70m24 0h95`}
              stroke="#c3d4dc"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <Check x={265} y={y} />
          </g>
        ))}
      </g>
    </svg>
  );
}
export function RelatedGraphic({ index = 0 }) {
  const colors = [C.teal, C.blue, C.violet, C.blue, C.teal];
  return (
    <svg
      className={s.relatedArt}
      viewBox="0 0 360 150"
      width="360"
      height="150"
      style={responsive}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="360" height="150" fill={index % 2 ? "#edf2f8" : "#edf6f4"} />
      <g transform="translate(55 25)">
        <rect
          x="-8"
          y="9"
          width="104"
          height="103"
          rx="8"
          fill="#d6e3e8"
          transform="rotate(-6)"
        />
        <rect width="104" height="103" rx="8" fill="#fff" stroke="#c6d9e1" />
        <path d="M0 16h104" stroke={colors[index % 5]} strokeWidth="6" />
        <path
          d="M17 41h68M17 58h56M17 75h68"
          stroke="#c2d4dc"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <Arrow x={174} y={78} width={24} />
      <g transform="translate(216 35)">
        <rect width="99" height="86" rx="11" fill="#fff" stroke="#c5dce2" />
        <path d="M0 27h99M33 27v59M66 27v59M0 57h99" stroke="#d3e2e7" />
        <Check x={80} y={13} />
        <path
          d="M13 44h9m20 0h14m20 0h9M13 72h9m20 0h14m20 0h9"
          stroke={colors[index % 5]}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
