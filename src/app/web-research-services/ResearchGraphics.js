import Icon from "./ResearchIcon";
import s from "./design.module.css";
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
export const serviceVisuals = [
  [
    "chart",
    "Comparable market evidence",
    "Market sources",
    "Compare signals",
    "Market brief",
  ],
  [
    "building",
    "Business and sector intelligence",
    "Company records",
    "Assess landscape",
    "Industry findings",
  ],
  [
    "mail",
    "Verified business contact fields",
    "Contact records",
    "Check evidence",
    "Reviewed contacts",
  ],
  [
    "user",
    "Qualified prospect research",
    "Audience brief",
    "Research and qualify",
    "Structured prospects",
  ],
  [
    "database",
    "Source-linked research repository",
    "Online sources",
    "Evaluate and map",
    "Research repository",
  ],
  [
    "entry",
    "Documented education research",
    "Licensed references",
    "Organise evidence",
    "Reference register",
  ],
  [
    "globe",
    "Responsible social research",
    "Approved public sources",
    "Review signals",
    "Audience insights",
  ],
  [
    "layers",
    "Structured web collection",
    "Permitted datasets",
    "Collect and organise",
    "Analysis-ready data",
  ],
  [
    "verify",
    "Evidence-backed data quality",
    "Existing records",
    "Check and resolve",
    "Reviewed dataset",
  ],
];
export function Tile({ name, index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
const web = true;
function Lines({ x, y, width = 100, count = 3, gap = 13, color = "#b5cbd0" }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          x={x}
          y={y + i * gap}
          width={width * (i === count - 1 ? 0.72 : 1)}
          height="5"
          rx="2.5"
          fill={color}
        />
      ))}
    </g>
  );
}
function Check({ x, y, soft = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="9" fill={soft ? "#dcecea" : "#d7eee5"} />
      <path
        d="m-4 0 3 3 5-6"
        stroke="#3e7b6c"
        strokeWidth="1.7"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
function Window({ x, y, width, height, children, dark = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="3"
        y="7"
        width={width}
        height={height}
        rx="12"
        fill={dark ? "#0a202b" : "#b8d1d3"}
        opacity=".24"
      />
      <rect
        width={width}
        height={height}
        rx="12"
        fill={dark ? "#153b49" : "#fff"}
        stroke={dark ? "#426672" : "#c8dce0"}
      />
      <path d={`M0 30h${width}`} stroke={dark ? "#426672" : "#dbe7e9"} />
      <g fill={dark ? "#779caa" : "#b7d0d4"}>
        <circle cx="14" cy="15" r="3" />
        <circle cx="24" cy="15" r="3" />
        <circle cx="34" cy="15" r="3" />
      </g>
      {children}
    </g>
  );
}
export function HeroBackdrop({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 640"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g opacity=".75">
        <path
          d="M74 87h177v102h119M759 88v115h-63M60 513h205v-69M829 532H687v-91"
          stroke="#467382"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />
        <rect
          x="35"
          y="56"
          width="180"
          height="120"
          rx="13"
          fill="#1b4351"
          stroke="#3f6877"
        />
        <path d="M35 82h180" stroke="#3f6877" />
        <circle cx="51" cy="69" r="3" fill="#79aaa9" />
        <circle cx="63" cy="69" r="3" fill="#4e7e8e" />
        <rect x="51" y="99" width="145" height="19" rx="5" fill="#244d5a" />
        <circle cx="65" cy="108" r="5" stroke="#86b6b4" />
        <path d="m69 112 5 5" stroke="#86b6b4" />
        <Lines x={52} y={133} width={124} count={2} gap={15} color="#446d7b" />
        <rect
          x="718"
          y="68"
          width="148"
          height="173"
          rx="12"
          fill="#1c4050"
          stroke="#436c79"
        />
        <rect x="735" y="88" width="63" height="7" rx="3.5" fill="#749ca9" />
        <g fill="#315c6c">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="735" y={112 + i * 35} width="23" height="22" rx="5" />
              <rect x="767" y={116 + i * 35} width="72" height="5" rx="2" />
              <rect x="767" y={128 + i * 35} width="51" height="4" rx="2" />
            </g>
          ))}
        </g>
        <rect
          x="34"
          y="456"
          width="186"
          height="133"
          rx="12"
          fill="#193e4c"
          stroke="#416977"
        />
        <path
          d="M53 479h146M53 502h146M53 525h146M53 548h146M108 479v69M155 479v69"
          stroke="#4f7785"
        />
        <rect
          x="685"
          y="479"
          width="176"
          height="111"
          rx="12"
          fill="#1c4351"
          stroke="#436f7c"
        />
        <g fill="#507c89">
          <rect x="703" y="498" width="69" height="6" rx="3" />
          <rect x="703" y="520" width="23" height="42" rx="5" />
          <rect x="734" y="537" width="23" height="25" rx="5" />
          <rect x="765" y="513" width="23" height="49" rx="5" />
          <rect x="796" y="529" width="23" height="33" rx="5" />
        </g>
        <g fill="#89b5b1">
          <circle cx="251" cy="87" r="5" />
          <circle cx="759" cy="241" r="5" />
          <circle cx="265" cy="513" r="5" />
          <circle cx="687" cy="479" r="5" />
        </g>
      </g>
    </svg>
  );
}
export function HeroCanvas() {
  return (
    <svg
      viewBox="0 0 640 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      fontFamily="inherit"
    >
      <rect width="640" height="450" fill="#edf5f4" />
      <path d="M0 54h640M34 0v450M606 0v450" stroke="#d9e7e7" />
      <circle cx="28" cy="27" r="6" fill="#75afa9" />
      <text
        x="45"
        y="32"
        fill="#335664"
        fontSize="12"
        fontWeight="650"
        letterSpacing=".6"
      >
        {web ? "RESEARCH WORKSPACE" : "PROSPECT RESEARCH WORKSPACE"}
      </text>
      <rect x="497" y="17" width="117" height="22" rx="11" fill="#d7eae5" />
      <text x="509" y="32" fill="#476c65" fontSize="9" fontWeight="650">
        {web ? "SOURCE-LINKED" : "REVIEWABLE RECORDS"}
      </text>
      {web ? (
        <>
          <Window x={27} y={79} width={214} height={284}>
            <text x="17" y="55" fill="#173e4d" fontSize="14" fontWeight="700">
              Research brief
            </text>
            <rect
              x="17"
              y="70"
              width="180"
              height="37"
              rx="7"
              fill="#f0f5f5"
              stroke="#d6e4e5"
            />
            <circle cx="32" cy="88" r="6" stroke="#5f8f98" strokeWidth="1.7" />
            <path d="m36 92 5 5" stroke="#5f8f98" strokeWidth="1.7" />
            <text x="50" y="86" fontSize="9" fill="#466673">
              Question · market · company
            </text>
            <text x="50" y="98" fontSize="8" fill="#6d8793">
              Agreed source scope
            </text>
            <text
              x="17"
              y="133"
              fill="#5b7782"
              fontSize="9"
              fontWeight="650"
              letterSpacing=".6"
            >
              SOURCE EVIDENCE
            </text>
            {[
              "Official publications",
              "Company sources",
              "Approved references",
            ].map((label, i) => (
              <g key={label}>
                <rect
                  x="17"
                  y={146 + i * 38}
                  width="180"
                  height="30"
                  rx="6"
                  fill={i === 1 ? "#edf0f9" : "#eff6f4"}
                />
                <rect
                  x="27"
                  y={154 + i * 38}
                  width="13"
                  height="15"
                  rx="2"
                  fill={i === 1 ? "#c8d4e9" : "#bddbd3"}
                />
                <text x="48" y={165 + i * 38} fontSize="9" fill="#476977">
                  {label}
                </text>
                <path
                  d={`M180 ${158 + i * 38}h7m-3-3 3 3-3 3`}
                  stroke="#6f929b"
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </Window>
          <path d="M247 221h29" stroke="#67a69e" strokeWidth="2" />
          <path d="m270 215 6 6-6 6" stroke="#67a69e" strokeWidth="2" />
          <Window x={284} y={79} width={329} height={284}>
            <text x="18" y="55" fill="#173e4d" fontSize="14" fontWeight="700">
              Evidence register
            </text>
            <rect x="18" y="72" width="293" height="28" rx="5" fill="#e5efee" />
            <text x="29" y="90" fontSize="8" fill="#5c7680" fontWeight="700">
              FINDING
            </text>
            <text x="172" y="90" fontSize="8" fill="#5c7680" fontWeight="700">
              SOURCE
            </text>
            <text x="250" y="90" fontSize="8" fill="#5c7680" fontWeight="700">
              STATUS
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect
                  x="18"
                  y={108 + i * 40}
                  width="293"
                  height="33"
                  rx="4"
                  fill={i === 2 ? "#faf3e8" : "#f5f8f8"}
                />
                <Lines
                  x={29}
                  y={118 + i * 40}
                  width={112 - i * 13}
                  count={2}
                  gap={10}
                />
                <path
                  d={`M175 ${120 + i * 40}h43`}
                  stroke="#9ab8c2"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {i === 2 ? (
                  <>
                    <circle cx="267" cy={125 + i * 40} r="9" fill="#f2e0c3" />
                    <path
                      d={`M267 ${120 + i * 40}v5m0 3v1`}
                      stroke="#a8793a"
                      strokeWidth="1.5"
                    />
                  </>
                ) : (
                  <Check x={267} y={125 + i * 40} />
                )}
              </g>
            ))}
            <path d="M18 238h293" stroke="#e0e9ea" />
            <circle cx="28" cy="259" r="8" fill="#d9ebe5" />
            <path d="m24 259 3 3 5-6" stroke="#4c7f70" strokeWidth="1.6" />
            <text x="45" y="263" fontSize="9" fill="#4b6c78">
              Sources · dates · review notes
            </text>
          </Window>
        </>
      ) : (
        <>
          <Window x={25} y={79} width={205} height={284}>
            <text x="17" y="56" fill="#173e4d" fontSize="14" fontWeight="700">
              Target criteria
            </text>
            {[
              ["Company", "Agreed account profile"],
              ["Sector", "Defined ICP filters"],
              ["Roles", "Approved functions"],
            ].map(([label, value], i) => (
              <g key={label}>
                <rect
                  x="17"
                  y={75 + i * 55}
                  width="171"
                  height="45"
                  rx="7"
                  fill={i === 1 ? "#eef0f8" : "#eff6f4"}
                />
                <text
                  x="28"
                  y={91 + i * 55}
                  fontSize="8"
                  fontWeight="700"
                  fill="#6e8993"
                >
                  {label.toUpperCase()}
                </text>
                <text x="28" y={108 + i * 55} fontSize="10" fill="#365866">
                  {value}
                </text>
              </g>
            ))}
            <rect
              x="17"
              y="248"
              width="171"
              height="21"
              rx="6"
              fill="#e2eeeb"
            />
            <text x="29" y="262" fontSize="8" fill="#52766f">
              Exclusions and source rules
            </text>
          </Window>
          <path d="M237 220h28" stroke="#67a69e" strokeWidth="2" />
          <path d="m259 214 6 6-6 6" stroke="#67a69e" strokeWidth="2" />
          <Window x={273} y={79} width={342} height={284}>
            <text x="18" y="56" fill="#173e4d" fontSize="14" fontWeight="700">
              Reviewed prospect records
            </text>
            <rect x="18" y="73" width="306" height="29" rx="5" fill="#e4efed" />
            <text x="29" y="91" fontSize="8" fontWeight="700" fill="#5c7781">
              ACCOUNT
            </text>
            <text x="139" y="91" fontSize="8" fontWeight="700" fill="#5c7781">
              ROLE / FIELD
            </text>
            <text x="266" y="91" fontSize="8" fontWeight="700" fill="#5c7781">
              STATUS
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect
                  x="18"
                  y={111 + i * 42}
                  width="306"
                  height="34"
                  rx="4"
                  fill={i === 1 ? "#fbf3e6" : "#f5f8f7"}
                />
                <rect
                  x="29"
                  y={123 + i * 42}
                  width={72 - i * 9}
                  height="5"
                  rx="2.5"
                  fill="#acc6cd"
                />
                <rect
                  x="139"
                  y={123 + i * 42}
                  width={83 - i * 11}
                  height="5"
                  rx="2.5"
                  fill="#c4d3e0"
                />
                {i === 1 ? (
                  <>
                    <circle cx="285" cy={127 + i * 42} r="9" fill="#f1dfbe" />
                    <path
                      d={`M285 ${122 + i * 42}v5m0 3v1`}
                      stroke="#a8793a"
                      strokeWidth="1.5"
                    />
                  </>
                ) : (
                  <Check x={285} y={127 + i * 42} />
                )}
              </g>
            ))}
            <path d="M18 243h306" stroke="#e0e9ea" />
            <text x="18" y="264" fontSize="9" fill="#4f717a">
              Mapped fields
            </text>
            <text x="138" y="264" fontSize="9" fill="#4f717a">
              Excel / CSV
            </text>
            <text x="246" y="264" fontSize="9" fill="#4f717a">
              CRM handoff
            </text>
          </Window>
        </>
      )}
      <rect
        x="28"
        y="388"
        width="584"
        height="36"
        rx="9"
        fill="#dceee7"
        stroke="#c4dfd5"
      />
      <Check x={47} y={406} />
      <text x="65" y="410" fill="#426b60" fontSize="10" fontWeight="600">
        {web
          ? "Researcher judgement · documented sources · reviewable exceptions"
          : "Human-led verification · unknown fields require review"}
      </text>
    </svg>
  );
}
export function HeroGraphic() {
  return (
    <figure className={s.heroArtwork}>
      <HeroCanvas />
      <figcaption>
        Illustrative research workflow · No live customer data
      </figcaption>
    </figure>
  );
}
export function OverviewArt() {
  return (
    <svg
      viewBox="0 0 640 430"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      fontFamily="inherit"
    >
      <rect width="640" height="430" fill="#edf5f3" />
      <rect
        x="28"
        y="28"
        width="584"
        height="374"
        rx="16"
        fill="#fff"
        stroke="#d5e3e3"
      />
      <text
        x="52"
        y="65"
        fontSize="12"
        fontWeight="700"
        fill="#254b5b"
        letterSpacing=".8"
      >
        {web ? "QUESTION TO EVIDENCE" : "CRITERIA TO REVIEWED RECORDS"}
      </text>
      <path d="M52 84h536" stroke="#e0e9e9" />
      <g transform="translate(51 112)">
        <rect width="158" height="220" rx="12" fill="#edf4f6" />
        <rect x="20" y="20" width="44" height="45" rx="8" fill="#cce0e5" />
        <path
          d="M34 30h17M34 39h17M34 48h11"
          stroke="#5a8294"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text x="20" y="89" fontSize="14" fontWeight="700" fill="#214959">
          {web ? "Research brief" : "Account brief"}
        </text>
        <Lines x={20} y={108} width={114} count={4} gap={18} />
        <rect x="20" y="188" width="91" height="12" rx="6" fill="#c5ddd8" />
      </g>
      <path
        d="M222 220h32m-6-6 6 6-6 6"
        stroke="#6a9f99"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(267 133)">
        <circle cx="53" cy="54" r="52" fill="#e1eeea" stroke="#c6dfd5" />
        <circle
          cx="47"
          cy="47"
          r="20"
          fill="#fff"
          stroke="#739f99"
          strokeWidth="3"
        />
        <path
          d="m62 63 15 15"
          stroke="#739f99"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text
          x="53"
          y="132"
          textAnchor="middle"
          fontSize="12"
          fontWeight="650"
          fill="#3b6570"
        >
          {web ? "Cross-check" : "Validate"}
        </text>
        <text x="53" y="152" textAnchor="middle" fontSize="9" fill="#65828b">
          Human review
        </text>
      </g>
      <path
        d="M386 220h32m-6-6 6 6-6 6"
        stroke="#6a9f99"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(432 112)">
        <rect width="158" height="220" rx="12" fill="#edf5f1" />
        <text x="18" y="33" fontSize="13" fontWeight="700" fill="#285447">
          {web ? "Evidence register" : "Reviewed list"}
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x="18"
              y={52 + i * 35}
              width="122"
              height="27"
              rx="5"
              fill="#fff"
            />
            <rect
              x="28"
              y={63 + i * 35}
              width={69 - i * 5}
              height="4"
              rx="2"
              fill="#c1d6cf"
            />
            <Check x={125} y={65 + i * 35} />
          </g>
        ))}
        <text x="18" y="206" fontSize="9" fill="#68857c">
          {web ? "Sources and dates" : "Agreed field mapping"}
        </text>
      </g>
      <path d="M52 363h536" stroke="#e0e9e9" />
      <circle cx="61" cy="382" r="4" fill="#8ab5a6" />
      <text x="73" y="386" fontSize="9" fill="#5b7b80">
        {web
          ? "Reviewable findings and documented uncertainty"
          : "Defined criteria, source evidence and review status"}
      </text>
    </svg>
  );
}
export function CaseArt({ index = 0 }) {
  return (
    <svg
      viewBox="0 0 640 210"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="640" height="210" fill={index ? "#eaf0f7" : "#e8f1ee"} />
      <path
        d="M0 172h640M40 0v210M600 0v210"
        stroke={index ? "#dae3f0" : "#d7e6df"}
      />
      {web && index === 0 ? (
        <g fill="#c2d8d0" stroke="#8baea5">
          <path d="M73 172V73l48-29 48 29v99Z" />
          <path d="M182 172V47h83v125Z" />
          <path d="M278 172V98l40-26 41 26v74Z" />
          <g fill="#edf5f1" stroke="none">
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={88 + i * 23} y="94" width="13" height="18" rx="2" />
                <rect x={88 + i * 23} y="123" width="13" height="18" rx="2" />
              </g>
            ))}
            {[0, 1].map((i) => (
              <g key={i}>
                <rect x={199 + i * 27} y="69" width="15" height="18" rx="2" />
                <rect x={199 + i * 27} y="101" width="15" height="18" rx="2" />
                <rect x={199 + i * 27} y="133" width="15" height="18" rx="2" />
              </g>
            ))}
          </g>
        </g>
      ) : !web && index === 0 ? (
        <g>
          <rect
            x="81"
            y="54"
            width="219"
            height="118"
            rx="10"
            fill="#c6ded5"
            stroke="#8dafaa"
          />
          <rect x="165" y="39" width="51" height="52" rx="8" fill="#edf5f1" />
          <path d="M190 49v31M175 65h31" stroke="#80ab9b" strokeWidth="8" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={102 + i * 46}
              y="111"
              width="24"
              height="32"
              rx="3"
              fill="#ecf5ef"
            />
          ))}
        </g>
      ) : (
        <g>
          <rect
            x="70"
            y="41"
            width="262"
            height="132"
            rx="12"
            fill="#fff"
            stroke="#bed0de"
          />
          <path d="M70 69h262" stroke="#cfdae7" />
          <circle cx="85" cy="55" r="3" fill="#b4c6d9" />
          <circle cx="96" cy="55" r="3" fill="#b4c6d9" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x="87"
                y={83 + i * 25}
                width="227"
                height="19"
                rx="4"
                fill="#eff4f8"
              />
              <rect
                x="98"
                y={90 + i * 25}
                width={82 + i * 8}
                height="4"
                rx="2"
                fill="#bfd0e0"
              />
              <rect
                x="207"
                y={90 + i * 25}
                width="62"
                height="4"
                rx="2"
                fill="#cad7e2"
              />
            </g>
          ))}
        </g>
      )}
      <path
        d="M351 111h42m-7-7 7 7-7 7"
        stroke="#85a9ad"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(414 39)">
        <rect width="164" height="134" rx="12" fill="#fff" stroke="#bfdbd2" />
        <rect x="17" y="20" width="67" height="6" rx="3" fill="#b3ceca" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x="17"
              y={43 + i * 27}
              width="130"
              height="20"
              rx="5"
              fill="#edf5f1"
            />
            <rect
              x="26"
              y={51 + i * 27}
              width={67 - i * 5}
              height="4"
              rx="2"
              fill="#bdd4cd"
            />
            <Check x={133} y={53 + i * 27} />
          </g>
        ))}
      </g>
    </svg>
  );
}
