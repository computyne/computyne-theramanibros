import React from "react";
import Icon from "./HireIcon";
import s from "./hire.module.css";

// Route-local, decorative artwork. No downloads, image dependencies or SVG IDs.
const tones = ["teal", "blue", "violet", "teal", "green", "blue"];
const palette = {
  ink: "#102b46",
  muted: "#527080",
  teal: "#007b80",
  line: "#d4e4e9",
  blue: "#387eb8",
  violet: "#7669ad",
};
const svgStyle = {
  display: "block",
  width: "100%",
  height: "auto",
  overflow: "visible",
};
export const serviceVisuals = [
  [
    "database",
    "CRM record maintenance",
    "Contact sources",
    "Field mapping",
    "Current records",
  ],
  [
    "invoice",
    "Accounts payable queue",
    "Supplier invoices",
    "PO / receipt check",
    "AP entry",
  ],
  [
    "store",
    "Catalogue management",
    "Product attributes",
    "SKU mapping",
    "Channel-ready records",
  ],
  [
    "verify",
    "Healthcare administration",
    "Authorised forms",
    "Field checks",
    "Approved EHR records",
  ],
  [
    "entry",
    "Document digitisation",
    "Source scans",
    "OCR verification",
    "Structured export",
  ],
  [
    "building",
    "Specialist record processing",
    "Property / contracts",
    "Data capture",
    "Validated records",
  ],
];

export function Tile({ name, index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
function Tick({ x, y, r = 9, fill = "#d9efea", stroke = "#007b80" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={fill} />
      <path
        d={`M${-r * 0.43} 0l${r * 0.3} ${r * 0.31} ${r * 0.6}-${r * 0.66}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
function DocumentGlyph({ x, y, color = "#387eb8", size = 24 }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 2h8l5 5v15H4V5a3 3 0 0 1 3-3Z" />
      <path d="M15 2v6h5M8 12h8M8 16h8M8 19h5" />
    </g>
  );
}
function ArrowLine({ x1, y1, x2, y2, color = "#86b3bd" }) {
  return (
    <g
      fill="none"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M${x1} ${y1}H${x2}`} />
      <path d={`m${x2 - 5} ${y2 - 4} 5 4-5 4`} />
    </g>
  );
}

export function HeroGraphic() {
  const queues = [
    ["CRM records", "#387eb8"],
    ["Invoices", "#007b80"],
    ["Catalogue", "#7669ad"],
    ["Documents", "#5e8c77"],
  ];
  const rows = [
    ["CRM-108", "Contact form", "Checked"],
    ["INV-024", "Invoice PDF", "Needs review"],
    ["SKU-042", "Product sheet", "Checked"],
    ["DOC-019", "Source scan", "Checked"],
  ];
  return (
    <figure className={s.hireArt} aria-hidden="true">
      <div className={s.hireArtTop}>
        <span>
          <i /> MANAGED DATA ENTRY WORKSPACE
        </span>
      </div>
      <svg
        viewBox="0 0 640 446"
        width="640"
        height="446"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <circle cx="350" cy="213" r="193" fill="#d9efeb" opacity=".28" />
        <circle
          cx="350"
          cy="213"
          r="211"
          fill="none"
          stroke="#a8cfce"
          strokeWidth="1"
          strokeDasharray="3 9"
          opacity=".55"
        />
        <g transform="translate(316 9)">
          <rect
            width="239"
            height="40"
            rx="20"
            fill="#e5f4f1"
            stroke="#bbdbd8"
          />
          <circle cx="23" cy="20" r="12" fill="#c6e9e3" />
          <circle cx="23" cy="17" r="4" fill="#007b80" />
          <path d="M16 27q7-11 14 0" fill="#007b80" />
          <text
            x="44"
            y="18"
            fill={palette.ink}
            fontSize="12.5"
            fontWeight="700"
          >
            Dedicated specialist
          </text>
          <text x="44" y="31" fill={palette.muted} fontSize="10.5">
            Agreed workflow
          </text>
        </g>
        <rect
          x="34"
          y="71"
          width="584"
          height="300"
          rx="18"
          fill="#0e4655"
          opacity=".07"
        />
        <rect
          x="28"
          y="64"
          width="584"
          height="300"
          rx="18"
          fill="#fff"
          stroke="#c8dfe4"
          strokeWidth="1.5"
        />
        <path d="M46 64h548q18 0 18 18v33H28V82q0-18 18-18Z" fill="#102b46" />
        <circle cx="49" cy="89" r="4" fill="#69cbbb" />
        <circle cx="62" cy="89" r="4" fill="#5287ad" />
        <circle cx="75" cy="89" r="4" fill="#7582a7" />
        <text
          x="95"
          y="94"
          fill="#f3fafb"
          fontSize="13"
          fontWeight="700"
          letterSpacing=".2"
        >
          RECORD REVIEW / BATCH 024
        </text>
        <rect x="530" y="78" width="62" height="23" rx="11.5" fill="#284b61" />
        <text
          x="561"
          y="93.5"
          textAnchor="middle"
          fill="#c4e6e9"
          fontSize="10"
          fontWeight="700"
        >
          SAMPLE
        </text>
        <path d="M28 115h146v249H46q-18 0-18-18Z" fill="#f0f6f8" />
        {queues.map(([label, color], i) => (
          <g key={label} transform={`translate(41 ${134 + i * 47})`}>
            <rect
              width="121"
              height="36"
              rx="8"
              fill={i === 0 ? "#dcebf3" : "#fff"}
              stroke={i === 0 ? "#c2dcea" : "#e1ebef"}
            />
            <rect x="10" y="11" width="4" height="14" rx="2" fill={color} />
            <text
              x="24"
              y="22.5"
              fontSize="11.5"
              fontWeight="600"
              fill={palette.ink}
            >
              {label}
            </text>
          </g>
        ))}
        <text x="192" y="143" fontSize="16" fontWeight="700" fill={palette.ink}>
          Mapped data queue
        </text>
        <rect
          x="192"
          y="158"
          width="401"
          height="147"
          rx="8"
          fill="#fff"
          stroke="#dce7eb"
        />
        <path d="M200 158h385q8 0 8 8v23H192v-23q0-8 8-8Z" fill="#edf4f6" />
        <g fontSize="10.5" fontWeight="700" fill="#527080">
          <text x="204" y="178">
            Record
          </text>
          <text x="290" y="178">
            Source
          </text>
          <text x="454" y="178">
            Review status
          </text>
        </g>
        {rows.map(([id, source, status], i) => (
          <g key={id} transform={`translate(192 ${189 + i * 29})`}>
            {i % 2 === 1 && (
              <rect x="1" y="0" width="399" height="28" fill="#f7fafb" />
            )}
            <text
              x="12"
              y="19"
              fontSize="11.5"
              fontWeight="600"
              fill={palette.ink}
            >
              {id}
            </text>
            <text x="98" y="19" fontSize="11.5" fill="#527080">
              {source}
            </text>
            <rect
              x="250"
              y="5"
              width="139"
              height="21"
              rx="10.5"
              fill={i === 1 ? "#eae8f5" : "#e1f2ec"}
            />
            <circle
              cx="261"
              cy="15.5"
              r="2.5"
              fill={i === 1 ? "#7669ad" : "#007b80"}
            />
            <text
              x="273"
              y="19"
              fontSize="10.5"
              fontWeight="600"
              fill={i === 1 ? "#655697" : "#00716e"}
            >
              {status}
            </text>
          </g>
        ))}
        <Tick x={203} y={332} r={8} />
        <text x="218" y="336" fontSize="11.5" fill="#3b6875">
          Approved fields only · exceptions routed
        </text>
        <path
          d="M105 360v28h256"
          fill="none"
          stroke="#90babc"
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />
        <g transform="translate(1 338)">
          <rect
            x="4"
            y="6"
            width="174"
            height="96"
            rx="12"
            fill="#123f53"
            opacity=".07"
          />
          <rect
            width="174"
            height="96"
            rx="12"
            fill="#f9fcfd"
            stroke="#c5dce5"
          />
          {[
            ["CRM FORM", "#387eb8"],
            ["INVOICE", "#007b80"],
            ["PRODUCT DATA", "#7669ad"],
          ].map(([label, color], i) => (
            <g key={label} transform={`translate(13 ${12 + i * 26})`}>
              <DocumentGlyph x={0} y={0} size={17} color={color} />
              <text
                x="27"
                y="13"
                fontSize="10.5"
                fontWeight="600"
                fill={palette.ink}
              >
                {label}
              </text>
              <path
                d="M129 7h18"
                stroke="#c5d8df"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        <g transform="translate(376 347)">
          <rect
            x="4"
            y="6"
            width="256"
            height="91"
            rx="13"
            fill="#123f53"
            opacity=".07"
          />
          <rect width="256" height="91" rx="13" fill="#fff" stroke="#a9cfc9" />
          <Tick x={20} y={22} r={10} />
          <text x="38" y="26" fontSize="12" fontWeight="700" fill={palette.ink}>
            REVIEWED OUTPUT
          </text>
          <rect x="13" y="40" width="230" height="19" rx="5" fill="#e7f4ef" />
          <text x="24" y="53" fontSize="10.5" fontWeight="600" fill="#1c746a">
            Approved record
          </text>
          <rect x="13" y="65" width="230" height="17" rx="5" fill="#eeeaf7" />
          <text x="24" y="77" fontSize="10.5" fontWeight="600" fill="#685b92">
            Exception → supervisor
          </text>
        </g>
      </svg>
      <div className={s.hireArtBottom}>
        <span>
          <i /> Authorised inputs
        </span>
        <span>
          <i /> Supervisor review
        </span>
        <span>
          <i /> Structured records
        </span>
      </div>
    </figure>
  );
}

export function OverviewGraphic() {
  return (
    <figure className={s.hireOverview} aria-hidden="true">
      <svg
        viewBox="0 0 620 402"
        width="620"
        height="402"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <rect
          x="1"
          y="1"
          width="618"
          height="400"
          rx="20"
          fill="#f0f7f8"
          stroke="#d8e8eb"
        />
        <circle cx="44" cy="45" r="20" fill="#d6e9f3" />
        <circle cx="44" cy="40" r="6" fill="#387eb8" />
        <path d="M33 56q11-16 22 0" fill="#387eb8" />
        <text x="76" y="42" fontSize="20" fontWeight="700" fill={palette.ink}>
          Dedicated data entry team
        </text>
        <text x="76" y="64" fontSize="13" fill={palette.muted}>
          Managed record-processing workflow
        </text>
        <path d="M24 87h572" stroke="#d3e4e9" />
        <g transform="translate(24 120)">
          <rect width="156" height="170" rx="12" fill="#fff" stroke="#c8dce5" />
          <rect x="1" y="1" width="154" height="31" rx="11" fill="#e3eef6" />
          <text x="15" y="21" fontSize="11" fontWeight="700" fill="#376f99">
            SOURCE RECORDS
          </text>
          <DocumentGlyph x={17} y={49} size={32} />
          <text
            x="15"
            y="108"
            fontSize="13.5"
            fontWeight="700"
            fill={palette.ink}
          >
            Authorised inputs
          </text>
          <text x="15" y="129" fontSize="11.5" fill={palette.muted}>
            Agreed fields &amp; rules
          </text>
          <path
            d="M16 149h105"
            stroke="#cbdce5"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <ArrowLine x1={186} y1={205} x2={211} y2={205} />
        {[
          ["Capture fields", "#387eb8", "#e3eff7"],
          ["Validate records", "#007b80", "#dff1eb"],
          ["Human review", "#7669ad", "#ece8f5"],
        ].map(([label, colour, fill], i) => (
          <g key={label} transform={`translate(222 ${121 + i * 62})`}>
            <rect
              width="176"
              height="47"
              rx="10"
              fill="#fff"
              stroke="#d5e4e8"
            />
            <circle cx="25" cy="24" r="13" fill={fill} />
            {i === 0 ? (
              <DocumentGlyph x={17} y={15} size={16} color={colour} />
            ) : i === 1 ? (
              <path
                d="m19 24 4 4 8-9"
                fill="none"
                stroke={colour}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <g fill={colour}>
                <circle cx="25" cy="20" r="4" />
                <path d="M18 31q7-11 14 0" />
              </g>
            )}
            <text
              x="47"
              y="29"
              fontSize="13"
              fontWeight="650"
              fill={palette.ink}
            >
              {label}
            </text>
          </g>
        ))}
        <ArrowLine x1={408} y1={205} x2={431} y2={205} />
        <g transform="translate(442 120)">
          <rect width="154" height="170" rx="12" fill="#fff" stroke="#b9dcd6" />
          <path d="M12 0h130q12 0 12 12v28H0V12Q0 0 12 0Z" fill="#e3f2ee" />
          <text x="13" y="25" fontSize="13" fontWeight="700" fill="#116e66">
            Structured output
          </text>
          {["Mapped fields", "Reviewed records", "Import / handover"].map(
            (label, i) => (
              <g key={label} transform={`translate(14 ${62 + i * 39})`}>
                <Tick x={8} y={5} r={7} />
                <text
                  x="22"
                  y="9"
                  fontSize="11"
                  fontWeight="600"
                  fill={palette.ink}
                >
                  {label}
                </text>
                {i < 2 && <path d="M0 22h125" stroke="#e3edef" />}
              </g>
            ),
          )}
        </g>
        <rect x="24" y="316" width="572" height="41" rx="9" fill="#e9e8f2" />
        <circle cx="45" cy="336" r="9" fill="#d5d0e9" />
        <path
          d="M45 331v6m0 4v.1"
          stroke="#7669ad"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text x="63" y="341" fontSize="12.5" fill="#605685" fontWeight="600">
          Route missing or conflicting data for review
        </text>
        <path
          d="M168 376v-3a5 5 0 0 1 10 0v3m-12 0h14v11h-14Z"
          fill="none"
          stroke="#60818e"
          strokeWidth="1.5"
        />
        <text x="190" y="385" fontSize="12" fill={palette.muted}>
          Work within approved system permissions
        </text>
      </svg>
    </figure>
  );
}

const serviceFields = [
  ["Contact fields", "Duplicate check", "CRM mapping"],
  ["Invoice fields", "PO reference", "Exception status"],
  ["SKU", "Attributes", "Category mapping"],
  ["Patient reference", "Approved fields", "Review status"],
  ["OCR fields", "Document index", "Export schema"],
  ["Property / legal fields", "Reference checks", "Review status"],
];
export function ServiceGraphic({ index }) {
  const [icon, caption, from, step, to] = serviceVisuals[index];
  return (
    <figure className={s.hireServiceArt} aria-hidden="true" data-visual={index}>
      <div className={s.hireServiceTop}>
        <span>{caption}</span>
        <span className={s.visualStatus}>
          <Icon name="verify" size={14} /> Review gate
        </span>
      </div>
      <div className={s.hireServiceFlow}>
        <div className={s.researchPaper}>
          <span>INPUT</span>
          <b>{from}</b>
          <div className={s.paperLines}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <Icon name="arrow" size={20} />
        <div className={s.hireServiceHub}>
          <Tile name={icon} index={index} size={23} />
          <strong>{step}</strong>
          <small>Specialist review</small>
        </div>
        <Icon name="arrow" size={20} />
        <div className={s.resultRecord}>
          <strong>{to}</strong>
          {serviceFields[index].map((x) => (
            <div key={x}>
              <span>{x}</span>
              <Icon name="check" size={13} />
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
export function MiniFlow({ labels, index = 0 }) {
  return (
    <div className={s.miniFlow} aria-hidden="true">
      {labels.map((label, j) => (
        <div key={label}>
          <Tile
            name={["entry", "settings", "verify"][j]}
            index={index + j}
            size={17}
          />
          <b>{label}</b>
          {j < labels.length - 1 && (
            <span className={s.miniArrow}>
              <Icon name="arrow" size={15} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
const relatedVisuals = [
  ["user", "Specialist", "Role agreed", "Team brief"],
  ["entry", "Source forms", "Mapped fields", "Data record"],
  ["verify", "Field rules", "Reviewed", "Validation"],
  ["database", "Raw records", "Deduplicated", "Clean dataset"],
  ["search", "Web sources", "Source linked", "Research record"],
];
export function RelatedGraphic({ index = 0 }) {
  const [, doc, status, label] = relatedVisuals[index % relatedVisuals.length];
  const accent = ["#007b80", "#387eb8", "#7669ad", "#5e8c77", "#387eb8"][
    index % 5
  ];
  return (
    <figure
      className={`${s.relatedArt} ${s[tones[index % tones.length]]}`}
      aria-hidden="true"
      data-visual={index}
    >
      <svg
        viewBox="0 0 360 162"
        width="360"
        height="162"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <rect
          x="27"
          y="15"
          width="119"
          height="132"
          rx="10"
          fill="#fff"
          stroke="#cadfe6"
        />
        <rect x="27" y="15" width="119" height="5" rx="2.5" fill={accent} />
        <DocumentGlyph x={41} y={31} color={accent} size={24} />
        <text x="41" y="78" fontSize="12" fontWeight="650" fill={palette.ink}>
          {doc}
        </text>
        <path
          d="M42 94h85M42 106h72M42 118h80"
          stroke="#d0e0e6"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ArrowLine x1={158} y1={85} x2={182} y2={85} color={accent} />
        <rect
          x="194"
          y="42"
          width="141"
          height="94"
          rx="10"
          fill="#fff"
          stroke="#c7e0dc"
        />
        <text x="208" y="65" fontSize="12" fontWeight="650" fill={palette.ink}>
          {label}
        </text>
        <path
          d="M208 79h111M208 88h73"
          stroke="#d0e0e6"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="205" y="102" width="119" height="23" rx="6" fill="#e7f3ef" />
        <Tick x={218} y={114} r={7} />
        <text x="230" y="117.5" fontSize="10.5" fontWeight="600" fill="#1b7469">
          {status}
        </text>
      </svg>
    </figure>
  );
}
export function CaseGraphic({ index = 0 }) {
  const labels =
    index === 0
      ? ["Property attributes", "Auction references", "Source validation"]
      : ["Invoice fields", "PO matching", "Exception review"];
  return (
    <figure
      className={`${s.caseArt} ${s[tones[index === 0 ? 1 : 3]]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 560 222"
        width="560"
        height="222"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <circle
          cx="274"
          cy="112"
          r="96"
          fill={index === 0 ? "#e8f1f8" : "#e7f3ef"}
        />
        <rect
          x="27"
          y="27"
          width="192"
          height="165"
          rx="12"
          fill="#fff"
          stroke="#c9dde6"
        />
        <rect x="28" y="28" width="190" height="32" rx="11" fill="#e6eef5" />
        <text x="42" y="49" fontSize="11" fontWeight="700" fill="#386d93">
          {index === 0 ? "PROPERTY RECORDS" : "SUPPLIER INVOICES"}
        </text>
        <DocumentGlyph
          x={42}
          y={79}
          size={32}
          color={index === 0 ? "#387eb8" : "#007b80"}
        />
        <text x="42" y="135" fontSize="14" fontWeight="650" fill={palette.ink}>
          {index === 0 ? "Property evidence" : "Invoice fields"}
        </text>
        <path
          d="M43 153h147M43 166h104"
          stroke="#cedee6"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ArrowLine x1={234} y1={111} x2={284} y2={111} />
        <Tick x={260} y={81} r={14} />
        <rect
          x="299"
          y="27"
          width="233"
          height="165"
          rx="12"
          fill="#fff"
          stroke="#badbd4"
        />
        <text x="316" y="53" fontSize="15" fontWeight="700" fill={palette.ink}>
          {index === 0 ? "Property dataset" : "AP processing record"}
        </text>
        {labels.map((text, i) => (
          <g key={text}>
            <path d={`M315 ${71 + i * 29}h201`} stroke="#e2ecee" />
            <Tick x={323} y={86 + i * 29} r={7} />
            <text x="340" y={90 + i * 29} fontSize="12.5" fill={palette.muted}>
              {text}
            </text>
          </g>
        ))}
        <rect x="310" y="165" width="211" height="18" rx="5" fill="#e6f3ee" />
        <text
          x="415"
          y="178"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#21756a"
        >
          Evidence-linked output
        </text>
      </svg>
    </figure>
  );
}
export function FaqGraphic() {
  return (
    <figure className={s.hireFaqArt} aria-hidden="true">
      <MiniFlow
        labels={["Record scope", "Access controls", "Pilot setup"]}
        index={1}
      />
    </figure>
  );
}
