const property = false;
const C = {
  navy: "#102d3d",
  deep: "#0a2130",
  ink: "#173b50",
  muted: "#547486",
  teal: "#007d83",
  aqua: "#9ce2de",
  blue: "#417faf",
  violet: "#7864a8",
  line: "#c5dce3",
  pale: "#eef6f7",
  white: "#fff",
};
const responsive = {
  display: "block",
  width: "100%",
  height: "auto",
  maxWidth: "100%",
};
function Frame({ name, width, height, className, children }) {
  return (
    <div
      data-cp-art={name}
      className={className}
      aria-hidden="true"
      style={{ width: "100%" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        fontFamily="inherit"
        focusable="false"
        style={responsive}
      >
        {children}
      </svg>
    </div>
  );
}
function Check({ x, y, review = false, size = 14 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size / 2} fill={review ? "#eee9f7" : "#e0f1ee"} />
      {review ? (
        <path d="M0-3v4m0 2v1" stroke={C.violet} strokeWidth="1.7" />
      ) : (
        <path
          d="m-3 0 2 2 4-4"
          fill="none"
          stroke={C.teal}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}
function Arrow({ x, y, down = false, left = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${down ? 90 : left ? 180 : 0})`}>
      <path
        d="M0 0h31m-5-5 5 5-5 5"
        stroke="#8bb7c4"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
function Page({ x, y, w = 70, h = 90, teal = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="6" fill="#fff" stroke={C.line} />
      <rect
        x="10"
        y="13"
        width={w * 0.5}
        height="4"
        rx="2"
        fill={teal ? C.teal : "#5a97bd"}
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M11 ${31 + i * Math.min(13, (h - 42) / 3)}h${w - 22 - (i % 2) * 10}`}
          stroke="#b0cbd5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}
function Web({ x, y, w = 126, h = 100, dark = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx="7"
        fill={dark ? "#1d4352" : "#fff"}
        stroke={dark ? "#385c6a" : C.line}
      />
      <path d={`M0 21h${w}`} stroke={dark ? "#385c6a" : C.line} />
      <g fill={dark ? "#7195a0" : "#87b6c4"}>
        {[11, 19, 27].map((cx) => (
          <circle key={cx} cx={cx} cy="11" r="2" />
        ))}
      </g>
      <rect
        x="12"
        y="33"
        width={w * 0.25}
        height={h - 46}
        rx="3"
        fill={dark ? "#315967" : "#e6f2f1"}
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${w * 0.4} ${39 + i * Math.min(13, (h - 44) / 2)}h${w * 0.45}`}
          stroke={dark ? "#527580" : "#a5c4d0"}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}
function Grid({ x, y, w = 155, h = 100, dark = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx="7"
        fill={dark ? "#1c404f" : "#fff"}
        stroke={dark ? "#3b5f6b" : C.line}
      />
      <path d={`M0 26h${w}`} stroke={dark ? "#426471" : C.line} />
      <path
        d={`M12 13h${w * 0.36}`}
        stroke={dark ? "#648b98" : "#6398ae"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path
            d={`M0 ${26 + ((i + 1) * (h - 26)) / 3}h${w}`}
            stroke={dark ? "#365b68" : "#d8e7eb"}
          />
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              d={`M${12 + (j * (w - 10)) / 3} ${26 + ((i + 0.5) * (h - 26)) / 3}h${w * 0.17}`}
              stroke={
                dark ? "#527985" : i === 1 && j === 1 ? "#ab9bc5" : "#a4c5d0"
              }
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}
    </g>
  );
}
function Building({
  x,
  y,
  w = 60,
  h = 72,
  dark = false,
  house = false,
  tone = "teal",
}) {
  const fill = dark
      ? "#285362"
      : tone === "blue"
        ? "#dcebf5"
        : tone === "violet"
          ? "#e8e1f3"
          : "#d8eeea",
    line = dark ? "#547a87" : "#97bbc9";
  return (
    <g transform={`translate(${x} ${y})`}>
      {house ? (
        <>
          <path
            d={`M-6 26 ${w / 2} 0 ${w + 6} 26`}
            fill={dark ? "#436d78" : tone === "blue" ? "#78a9c9" : "#72b5ad"}
            stroke={line}
          />
          <rect
            y="26"
            width={w}
            height={h - 26}
            rx="2"
            fill={fill}
            stroke={line}
          />
        </>
      ) : (
        <rect width={w} height={h} rx="3" fill={fill} stroke={line} />
      )}
      <g fill={dark ? "#6d949d" : "#fff"}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {[0, 1].map((j) => (
              <rect
                key={j}
                x={10 + (j * (w - 20)) / 2}
                y={(house ? 37 : 12) + (i * (h - (house ? 46 : 23))) / 3}
                width={Math.max(8, w * 0.18)}
                height="7"
                rx="1"
              />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
}
function Map({ x, y, w = 264, h = 192, dark = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx="8"
        fill={dark ? "#173c4c" : "#e9f4f1"}
        stroke={dark ? "#3b5f6c" : "#d1e2df"}
      />
      <path
        d={`M${w * 0.48} 0v${h}M0 ${h * 0.58}h${w}`}
        stroke={dark ? "#355d6a" : "#ccdfe0"}
        strokeWidth="19"
      />
      <path
        d={`M${w * 0.48} 0v${h}M0 ${h * 0.58}h${w}`}
        stroke={dark ? "#527d88" : "#fff"}
        strokeWidth="1.3"
        strokeDasharray="6 7"
      />
      <Building x={22} y={12} w={43} h={70} dark={dark} house />
      <Building x={w * 0.61} y={15} w={55} h={67} dark={dark} tone="blue" />
      <Building x={26} y={h * 0.7} w={48} h={44} dark={dark} tone="violet" />
      {!dark && (
        <>
          <path
            d={`M${w * 0.74} ${h * 0.72}c-19-27-24-30-24-44a24 24 0 0 1 48 0c0 14-5 17-24 44Z`}
            fill={C.teal}
            stroke="#fff"
            strokeWidth="3"
          />
          <circle cx={w * 0.74} cy={h * 0.72 - 44} r="7" fill="#b5e5de" />
        </>
      )}
    </g>
  );
}
export function HeroBackdrop({ className }) {
  return (
    <svg
      className={className}
      data-cp-hero-background
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 650"
      width="900"
      height="650"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", pointerEvents: "none", maxWidth: "none" }}
    >
      <g opacity=".73">
        {property ? (
          <>
            <Map x={150} y={11} w={198} h={75} dark />
            <g transform="translate(397 20)">
              <rect
                width="180"
                height="67"
                rx="9"
                fill="#204655"
                stroke="#3d6572"
              />
              <Building x={16} y={12} w={35} h={40} dark house />
              <path
                d="M69 19h93M69 35h77M69 51h84"
                stroke="#5b828e"
                strokeWidth="3"
              />
              <path
                d="m157 46 4 4 7-8"
                stroke="#7fafb5"
                fill="none"
                strokeWidth="2"
              />
            </g>
            <Grid x={627} y={17} w={213} h={69} dark />
          </>
        ) : (
          <>
            <Web x={153} y={10} w={164} h={78} dark />
            <g transform="translate(373 20)">
              <rect
                width="193"
                height="66"
                rx="8"
                fill="#204655"
                stroke="#3d6572"
              />
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <path
                    d={`M16 ${17 + i * 16}h50`}
                    stroke="#5a7f8c"
                    strokeWidth="3"
                  />
                  <rect
                    x="83"
                    y={11 + i * 16}
                    width="64"
                    height="9"
                    rx="2"
                    fill="#355a69"
                  />
                  <path
                    d={`m161 ${17 + i * 16} 4 3 7-6`}
                    fill="none"
                    stroke="#719ba5"
                    strokeWidth="1.2"
                  />
                </g>
              ))}
            </g>
            <Grid x={625} y={15} w={215} h={72} dark />
          </>
        )}
        <path
          d="M325 51h38m-6-4 6 4-6 4M580 51h31m-6-4 6 4-6 4"
          fill="none"
          stroke="#496f7b"
          strokeWidth="1.4"
        />
        <path
          d="M841 54h12a12 12 0 0 1 12 12v52"
          fill="none"
          stroke="#3f6674"
          strokeWidth="1.5"
        />
        <rect
          x="800"
          y="115"
          width="89"
          height="472"
          rx="14"
          fill="#143746"
          stroke="#2d5363"
        />
        <path d="M815 133h49M815 141h34" stroke="#466d7b" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(809 ${158 + i * 94})`}>
            <rect
              width="68"
              height="77"
              rx="6"
              fill={i === 2 ? "#263b53" : "#1d4555"}
              stroke="#3f6473"
            />
            {property ? (
              <>
                <Building
                  x={10}
                  y={10}
                  w={28}
                  h={35}
                  dark
                  house={i % 2 === 0}
                />
                <path d="M10 57h47M10 65h33" stroke="#577e8a" strokeWidth="2" />
              </>
            ) : (
              <>
                <path
                  d="M10 12h44M10 27h27M10 39h43M10 51h37M10 62h41"
                  stroke="#577e8a"
                  strokeWidth="2"
                />
                <path
                  d={i === 2 ? "M54 55v7m0 4v2" : "m51 62 3 3 5-6"}
                  stroke={i === 2 ? "#958ab4" : "#80b6b8"}
                  strokeWidth="1.4"
                  fill="none"
                />
              </>
            )}
          </g>
        ))}
        <path d="M815 553h49M815 564h36" stroke="#365b6a" strokeWidth="1.5" />
        <g opacity=".75">
          <rect
            x="102"
            y="412"
            width="112"
            height="130"
            rx="5"
            fill="#173b49"
            stroke="#345967"
          />
          <rect
            x="113"
            y="400"
            width="112"
            height="130"
            rx="5"
            fill="#204554"
            stroke="#3d6472"
          />
          <path
            d="M126 420h75M126 441h59M126 459h72M126 477h55M126 495h68"
            stroke="#4b7581"
            strokeWidth="2.5"
          />
        </g>
        <path d="M147 602h732v17H147Z" fill="#1c4352" />
        <path d="M160 605h706M183 621h660" stroke="#315967" strokeWidth="1.5" />
        <path
          d="M594 611h33m12 0h61m13 0h44m14 0h47"
          stroke="#547d89"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
export function HeroGraphic({ className }) {
  return (
    <Frame name="hero" width={650} height={500} className={className}>
      <rect
        x=".7"
        y=".7"
        width="648.6"
        height="498.6"
        rx="18"
        fill={C.pale}
        stroke={C.line}
      />
      <path d="M24 61h602" stroke="#d0e3e8" />
      <g fill={C.ink} fontWeight="700">
        <text x="28" y="37" fontSize="12" letterSpacing=".75">
          {property
            ? "PROPERTY INTELLIGENCE / SOURCE-LINKED DATA"
            : "DATA COLLECTION / REVIEW WORKSPACE"}
        </text>
      </g>
      {property ? (
        <>
          <text
            x="26"
            y="90"
            fontSize="10"
            fill={C.muted}
            fontWeight="700"
            letterSpacing=".8"
          >
            PARCEL &amp; ASSET MATCHING
          </text>
          <Map x={24} y={105} w={312} h={264} />
          <rect
            x="357"
            y="83"
            width="269"
            height="286"
            rx="12"
            fill="#fff"
            stroke={C.line}
          />
          <text
            x="376"
            y="111"
            fontSize="11"
            fill={C.teal}
            fontWeight="700"
            letterSpacing=".5"
          >
            APPROVED SOURCES
          </text>
          {["MLS / listing feed", "Registry records", "GIS layers"].map(
            (t, i) => (
              <g key={t}>
                <rect
                  x="375"
                  y={127 + i * 41}
                  width="232"
                  height="32"
                  rx="6"
                  fill={i === 1 ? "#f1edf8" : "#edf5f7"}
                />
                <path
                  d={`M387 ${138 + i * 41}h11m-11 5h11`}
                  stroke={i === 1 ? C.violet : C.blue}
                  strokeWidth="2"
                />
                <text
                  x="410"
                  y={148 + i * 41}
                  fontSize="12"
                  fill={C.ink}
                  fontWeight="600"
                >
                  {t}
                </text>
              </g>
            ),
          )}
          <path d="M376 260h230" stroke={C.line} />
          <Check x={386} y={284} size={20} />
          <text x="405" y="288" fontSize="15" fill={C.ink} fontWeight="700">
            Matched asset
          </text>
          <text x="376" y="316" fontSize="12" fill={C.muted}>
            Parcel ID · source linked
          </text>
          <text x="376" y="341" fontSize="11" fill={C.teal} fontWeight="600">
            ✓ Evidence recorded
          </text>
          <rect x="24" y="399" width="602" height="77" rx="12" fill={C.navy} />
          <text x="43" y="429" fontSize="16" fill="#fff" fontWeight="700">
            Structured property data
          </text>
          <text x="43" y="452" fontSize="11" fill="#bcd4de">
            CSV · JSON · GIS-ready fields
          </text>
          <path d="M346 416v42" stroke="#3d6572" />
          <Check x={371} y={428} review size={18} />
          <text x="387" y="432" fontSize="12" fill="#e8ddfb" fontWeight="650">
            Review required
          </text>
          <text x="363" y="453" fontSize="11" fill="#c8d9e3">
            Conflicting area definitions
          </text>
        </>
      ) : (
        <>
          <rect
            x="24"
            y="83"
            width="212"
            height="287"
            rx="12"
            fill="#fff"
            stroke={C.line}
          />
          <text
            x="41"
            y="109"
            fontSize="10.5"
            fill={C.teal}
            fontWeight="700"
            letterSpacing=".6"
          >
            AUTHORISED SOURCES
          </text>
          <text x="41" y="133" fontSize="13" fill={C.ink} fontWeight="700">
            Web · API · Documents
          </text>
          <Web x={41} y={153} w={177} h={93} />
          <rect x="41" y="260" width="177" height="40" rx="7" fill="#edf5f7" />
          <text x="54" y="285" fontSize="13" fontWeight="650" fill={C.blue}>
            API
          </text>
          <path d="M94 276h106m-106 10h76" stroke="#a7c5d1" strokeWidth="2.5" />
          <rect x="41" y="311" width="177" height="40" rx="7" fill="#f1eef7" />
          <path
            d="M55 320h17v22H55Zm4 6h9m-9 5h9"
            fill="none"
            stroke={C.violet}
            strokeWidth="1.5"
          />
          <text x="85" y="337" fontSize="12" fontWeight="600" fill={C.ink}>
            PDF / document data
          </text>
          <Arrow x={248} y={232} />
          <rect
            x="292"
            y="83"
            width="334"
            height="287"
            rx="12"
            fill="#fff"
            stroke={C.line}
          />
          <text
            x="312"
            y="110"
            fontSize="10.5"
            fill={C.teal}
            fontWeight="700"
            letterSpacing=".6"
          >
            STRUCTURED DATA
          </text>
          <text x="312" y="137" fontSize="18" fill={C.ink} fontWeight="700">
            Review-ready dataset
          </text>
          <rect x="311" y="158" width="296" height="37" rx="5" fill="#eaf3f5" />
          <text x="326" y="182" fontSize="12" fill={C.muted} fontWeight="650">
            Field
          </text>
          <text x="500" y="182" fontSize="12" fill={C.muted} fontWeight="650">
            Review
          </text>
          {[
            ["Record ID", "Mapped"],
            ["Source URL", "Linked"],
            ["Missing value", "Flag"],
          ].map(([field, state], i) => (
            <g key={field}>
              <path d={`M312 ${238 + i * 46}h294`} stroke="#dce8ec" />
              <text
                x="326"
                y={222 + i * 46}
                fontSize="13"
                fill={C.ink}
                fontWeight="600"
              >
                {field}
              </text>
              <Check x={504} y={218 + i * 46} review={i === 2} />
              <text
                x="520"
                y={222 + i * 46}
                fontSize="11"
                fill={i === 2 ? C.violet : C.teal}
              >
                {state}
              </text>
            </g>
          ))}
          <rect x="24" y="400" width="602" height="76" rx="12" fill={C.navy} />
          <text x="44" y="431" fill="#fff" fontSize="16" fontWeight="700">
            Validated data delivery
          </text>
          <text x="44" y="454" fill="#bfd6e0" fontSize="12">
            CSV · JSON · Excel · API · XML
          </text>
          <g transform="translate(429 417)">
            <rect width="175" height="38" rx="7" fill="#214c5b" />
            <path
              d="M15 11h31m-31 8h40m-40 8h25"
              stroke="#93c4ce"
              strokeWidth="2"
            />
            <text x="72" y="24" fontSize="11" fill="#cde8ed" fontWeight="600">
              Agreed schema
            </text>
          </g>
        </>
      )}
      <path
        d="M325 378v13m-5-5 5 5 5-5"
        fill="none"
        stroke="#80b2c1"
        strokeWidth="1.6"
      />
    </Frame>
  );
}
export function OverviewGraphic({ className }) {
  const labels = property
    ? [
        "Source evidence",
        "Asset matching",
        "Quality review",
        "Property dataset",
      ]
    : [
        "Source assessment",
        "Field mapping",
        "Quality review",
        "Structured delivery",
      ];
  return (
    <Frame name="overview" width={620} height={410} className={className}>
      <rect width="620" height="410" rx="15" fill="#edf6f7" />
      <text
        x="24"
        y="34"
        fontSize="12"
        fill={C.ink}
        fontWeight="700"
        letterSpacing=".6"
      >
        {property
          ? "FROM SOURCE EVIDENCE TO REVIEWED ASSETS"
          : "FROM AUTHORISED SOURCES TO USABLE DATA"}
      </text>
      <path d="M24 54h572" stroke="#d1e4e8" />
      {[
        [24, 77],
        [342, 77],
        [342, 247],
        [24, 247],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect
            width="254"
            height="132"
            rx="10"
            fill={i === 1 ? "#e5f3f0" : "#fff"}
            stroke={i === 1 ? "#c5e3dc" : C.line}
          />
          <rect
            x="15"
            y="15"
            width="24"
            height="24"
            rx="6"
            fill={i === 2 ? "#efebf7" : "#e8f2f7"}
          />
          <text
            x="20"
            y="31"
            fontSize="9"
            fill={i === 2 ? C.violet : C.blue}
            fontWeight="700"
          >
            0{i + 1}
          </text>
          <text x="49" y="32" fontSize="16" fill={C.ink} fontWeight="700">
            {labels[i]}
          </text>
          {i === 0 ? (
            <>
              {property ? (
                <>
                  <Building x={19} y={56} w={39} h={52} house />
                  <Page x={75} y={52} w={39} h={61} />
                  <Grid x={131} y={55} w={100} h={57} />
                </>
              ) : (
                <>
                  <Web x={17} y={52} w={105} h={63} />
                  <Page x={144} y={52} w={43} h={61} />
                  <Page x={197} y={52} w={39} h={61} teal />
                </>
              )}
            </>
          ) : i === 1 ? (
            <>
              <path
                d="M19 59h53m-53 18h43m-43 18h50"
                stroke="#6c9da6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {[0, 1, 2].map((j) => (
                <rect
                  key={j}
                  x="87"
                  y={53 + j * 18}
                  width="55"
                  height="12"
                  rx="3"
                  fill="#fff"
                  stroke="#badbd4"
                />
              ))}
              <path d="M153 78h22m-5-4 5 4-5 4" fill="none" stroke="#86b1b8" />
              <Grid x={183} y={52} w={52} h={59} />
            </>
          ) : i === 2 ? (
            <>
              {(property
                ? [
                    "Source references",
                    "Asset identifiers",
                    "Conflicts flagged",
                  ]
                : [
                    "Source verification",
                    "Duplicate checks",
                    "Missing values flagged",
                  ]
              ).map((t, j) => (
                <g key={t}>
                  <Check x={24} y={57 + j * 24} review={j === 2} />
                  <text
                    x="43"
                    y={61 + j * 24}
                    fill={j === 2 ? C.violet : C.muted}
                    fontSize="11"
                    fontWeight={j === 2 ? "600" : "400"}
                  >
                    {t}
                  </text>
                </g>
              ))}
            </>
          ) : (
            <>
              <Grid x={18} y={50} w={154} h={65} />
              <Check x={212} y={80} size={33} />
            </>
          )}
        </g>
      ))}
      <Arrow x={289} y={143} />
      <Arrow x={469} y={218} down />
      <Arrow x={330} y={313} left />
    </Frame>
  );
}
export function CaseGraphic({ index = 0, className }) {
  return (
    <Frame
      name={`case-${index}`}
      width={620}
      height={230}
      className={className}
    >
      <rect width="620" height="230" fill={index ? "#edf2f8" : "#ebf5f4"} />
      <text x="28" y="30" fontSize="12" fill={C.muted} fontWeight="650">
        {index
          ? property
            ? "Municipal and provincial sources"
            : "Business directories"
          : "Property source records"}
      </text>
      <text x="337" y="30" fontSize="12" fill={C.muted} fontWeight="650">
        {index
          ? property
            ? "Reconciled CRE data"
            : "Verified listing dataset"
          : "Structured market data"}
      </text>
      {index ? (
        <>
          <Web x={33} y={56} w={145} h={127} />
          <Page x={131} y={88} w={66} h={104} />
        </>
      ) : (
        <Map x={28} y={51} w={216} h={158} />
      )}
      <Arrow x={266} y={133} />
      <Grid x={337} y={53} w={251} h={151} />
      <Check x={565} y={182} size={24} />
    </Frame>
  );
}
export function RelatedGraphic({ index = 0, className }) {
  return (
    <Frame
      name={`related-${index}`}
      width={360}
      height={164}
      className={className}
    >
      <rect
        width="360"
        height="164"
        fill={index === 2 ? "#f0edf7" : "#edf5f6"}
      />
      {index === 1 ? (
        <Building x={46} y={28} w={70} h={107} house />
      ) : index === 3 ? (
        <Web x={26} y={27} w={105} h={110} />
      ) : (
        <Page x={42} y={25} w={94} h={112} teal={index === 4} />
      )}
      <Arrow x={160} y={81} />
      {index === 1 ? (
        <Web x={216} y={27} w={111} h={110} />
      ) : index === 4 ? (
        <>
          <rect
            x="216"
            y="28"
            width="111"
            height="109"
            rx="9"
            fill="#fff"
            stroke={C.line}
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path
                d={`M230 ${53 + i * 28}h50`}
                stroke="#9fc2cf"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <Check x={308} y={53 + i * 28} review={i === 1} />
            </g>
          ))}
        </>
      ) : (
        <Grid x={216} y={28} w={112} h={109} />
      )}
    </Frame>
  );
}
