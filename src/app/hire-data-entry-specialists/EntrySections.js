import React from "react";
import Icon from "./HireIcon";
import s from "./hire.module.css";

// Decorative native SVGs share the route palette and inherit the site's typeface.
const svgStyle = { display: "block", width: "100%", height: "auto" };
function Check({ x, y, r = 8 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#dbf0e9" />
      <path
        d="m-3.5 0 2.4 2.6 4.8-5.3"
        fill="none"
        stroke="#007b80"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function DeliveryGraphic() {
  return (
    <figure className={s.researchDeliveryArt} aria-hidden="true">
      <svg
        viewBox="0 0 380 290"
        width="380"
        height="290"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <circle cx="192" cy="140" r="121" fill="#e4f2ee" />
        <g transform="translate(12 25)">
          <rect
            x="4"
            y="5"
            width="133"
            height="150"
            rx="12"
            fill="#123e54"
            opacity=".05"
          />
          <rect width="133" height="150" rx="12" fill="#fff" stroke="#c6dce6" />
          <path d="M12 0h109q12 0 12 12v25H0V12Q0 0 12 0Z" fill="#e3eef6" />
          <text x="16" y="24" fontSize="13" fontWeight="700" fill="#386e94">
            SOURCE
          </text>
          <path
            d="M19 57h18l9 9v30H18V58Zm19 0v10h8M25 76h15M25 84h15"
            fill="none"
            stroke="#387eb8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 111h94M19 124h75M19 137h87"
            stroke="#d0e0e6"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M145 101h32q14 0 14 14v28h19"
          fill="none"
          stroke="#8eb7bf"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
        <path
          d="m205 138 6 5-6 5"
          fill="none"
          stroke="#8eb7bf"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g transform="translate(185 70)">
          <rect
            x="4"
            y="5"
            width="182"
            height="191"
            rx="13"
            fill="#123e54"
            opacity=".05"
          />
          <rect width="182" height="191" rx="13" fill="#fff" stroke="#b8d9d3" />
          <path d="M13 0h156q13 0 13 13v27H0V13Q0 0 13 0Z" fill="#102b46" />
          <circle cx="16" cy="20" r="3" fill="#71cebc" />
          <text x="29" y="24" fontSize="10.5" fontWeight="700" fill="#eff9fa">
            DATA ENTRY RECORD
          </text>
          {["Record ID", "Mapped fields", "Review"].map((text, i) => (
            <g key={text}>
              <Check x={20} y={65 + i * 35} r={8} />
              <text
                x="36"
                y={69 + i * 35}
                fontSize="12.5"
                fontWeight="600"
                fill="#284d62"
              >
                {text}
              </text>
              <path d={`M15 ${82 + i * 35}h151`} stroke="#e2ecee" />
            </g>
          ))}
          <rect x="12" y="160" width="158" height="21" rx="6" fill="#e0f0eb" />
          <text
            x="91"
            y="174"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#007b80"
          >
            OUTPUT
          </text>
        </g>
        <g transform="translate(20 203)">
          <rect width="116" height="58" rx="10" fill="#e7edf7" />
          <path
            d="M14 15h88M14 29h88M14 43h88M41 9v40M73 9v40"
            stroke="#b2c8dd"
            strokeWidth="1.4"
          />
          <Check x={103} y={48} r={11} />
        </g>
      </svg>
      <figcaption>
        <Icon name="link" size={17} /> Source-linked, structured output
      </figcaption>
    </figure>
  );
}

export function QualityGraphic() {
  return (
    <figure className={s.researchQualityVisual} aria-hidden="true">
      <svg
        viewBox="0 0 520 336"
        width="520"
        height="336"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <circle cx="292" cy="167" r="142" fill="#e2f2ed" />
        <circle
          cx="292"
          cy="167"
          r="157"
          fill="none"
          stroke="#b5d7d2"
          strokeDasharray="3 8"
        />
        <rect
          x="29"
          y="36"
          width="283"
          height="257"
          rx="16"
          fill="#173f52"
          opacity=".06"
        />
        <rect
          x="23"
          y="30"
          width="283"
          height="257"
          rx="16"
          fill="#fff"
          stroke="#c8dde5"
        />
        <path d="M39 30h251q16 0 16 16v45H23V46q0-16 16-16Z" fill="#102b46" />
        <rect x="41" y="49" width="27" height="27" rx="7" fill="#2a5768" />
        <path
          d="m48 62 4 4 8-10"
          fill="none"
          stroke="#a3e2d3"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="81" y="67" fill="#f3fafb" fontSize="15" fontWeight="700">
          SOURCE CHECKS
        </text>
        {[
          "Required fields",
          "Field mapping",
          "Duplicate check",
          "Review status",
        ].map((label, i) => (
          <g key={label} transform={`translate(44 ${116 + i * 41})`}>
            <Check x={11} y={5} r={11} />
            <text x="32" y="10" fontSize="14" fontWeight="600" fill="#294d61">
              {label}
            </text>
            <path
              d="M188 4h31"
              stroke="#d0e0e6"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {i < 3 && <path d="M0 26h240" stroke="#e4edf0" />}
          </g>
        ))}
        <path
          d="M310 157h25"
          stroke="#80b7b2"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
        <g transform="translate(336 78)">
          <path
            d="M70 0Q98 17 134 22v64q0 45-64 77Q6 131 6 86V22Q42 17 70 0Z"
            fill="#d6ece5"
            stroke="#a8d5c9"
            strokeWidth="1.5"
          />
          <path
            d="M70 16Q95 31 120 34v49q0 35-50 63Q20 118 20 83V34Q46 31 70 16Z"
            fill="#007b80"
          />
          <path
            d="m45 79 17 18 36-40"
            fill="none"
            stroke="#fff"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(302 258)">
          <rect width="199" height="43" rx="10" fill="#fff" stroke="#b6d9cf" />
          <Check x={22} y={21} r={11} />
          <text x="41" y="26" fontSize="13" fontWeight="700" fill="#235b60">
            Record acceptance
          </text>
        </g>
      </svg>
      <figcaption>
        Source evidence · Quality review · Controlled handover
      </figcaption>
    </figure>
  );
}

const comparisonScenes = [
  { name: "Record validation", caption: "Capture / Verify / Handover" },
  {
    name: "Flexible processing capacity",
    caption: "Scope / Schedule / Allocate",
  },
  { name: "Controlled data access", caption: "Access / Protect / Review" },
  { name: "Structured delivery", caption: "Map / Format / Deliver" },
  { name: "Quality review cycle", caption: "Review / Report / Improve" },
];
export function ComparisonArt({ index = 0 }) {
  const scene = comparisonScenes[index % comparisonScenes.length];
  return (
    <figure
      className={`${s.researchComparisonGraphic} ${s[`comparisonScene${index}`]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 132"
        width="300"
        height="132"
        style={svgStyle}
        focusable="false"
        fontFamily="inherit"
      >
        <rect
          x="28"
          y="20"
          width="111"
          height="92"
          rx="10"
          fill="#fff"
          stroke="#c7dfe5"
        />
        <rect x="40" y="33" width="31" height="24" rx="5" fill="#dbeef5" />
        <path
          d="M47 40h17M47 47h13"
          stroke="#4a83ab"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 72h81M42 84h68M42 96h74"
          stroke="#d1e1e7"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M149 65h33m-6-5 6 5-6 5"
          stroke="#8bb8bb"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="194"
          y="32"
          width="78"
          height="67"
          rx="10"
          fill="#fff"
          stroke="#bfddd4"
        />
        <Check x={233} y={57} r={14} />
        <path
          d="M210 82h46"
          stroke="#c9ded8"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <figcaption>{scene.caption}</figcaption>
    </figure>
  );
}
