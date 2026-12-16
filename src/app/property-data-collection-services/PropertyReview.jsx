import Icon from "../_data-services-shared/HireIcon";
import s from "./review.module.css";

function ApartmentBlock() {
  return (
    <svg viewBox="0 0 620 296" className={s.building} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="alder-glass" width="16" height="23" patternUnits="userSpaceOnUse">
          <rect width="12" height="18" fill="#589499" />
        </pattern>
        <linearGradient id="alder-facade" x2=".82" y2="1">
          <stop stopColor="#fffdf2" />
          <stop offset="1" stopColor="#c2e0d8" />
        </linearGradient>
      </defs>
      <circle cx="501" cy="122" r="84" fill="#fff2c5" />
      <path d="M0 183h26V91h60v35h43V62h66v140h256v-93h44v44h40V82h51v85h34v119H0Z" fill="#abd7d2"/>
      <path d="M0 190h55v-46h43v51h38v-88h42v142H0ZM437 262V141h47v51h30v-67h45v44h36v-31h25v124Z" fill="#71b2b2"/>
      <path d="M63 151h29v60H63ZM143 118h29v84h-29ZM518 136h34v71h-34ZM597 148h23v67h-23Z" fill="url(#alder-glass)"/>
      <path d="M0 243q90-76 211 0h209q120-89 200-11v40H0" fill="#33877e"/>
      <path d="M0 266h620v30H0Z" fill="#25616c"/>
      <path d="M0 285h620" stroke="#b2dcd4" strokeWidth="3" strokeDasharray="34 18"/>
      <path d="M142 265V59h335v206Z" fill="url(#alder-facade)"/>
      <path d="M477 59l25 16v190h-25ZM135 54h349v12H135Z" fill="#124456"/>
      <path d="M258 53V38h101v15M153 53V43h46v10" fill="#54878a"/>
      <path d="M275 55h70v210h-70z" fill="#296272"/>
      <path d="M287 74h45v45h-45zm0 61h45v43h-45zm-5 69h56v61h-56z" fill="#10394f"/>
      <path d="M292 79h13v35h-13zm20 0h15v35h-15zm-20 61h13v33h-13zm20 0h15v33h-15zm-23 71h17v54h-17zm25 0h17v54h-17z" fill="#70b2b4"/>
      <path d="M267 192h86v12h-86z" fill="#ecaa6b"/>
      {[157, 356].map((x, side) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {[73, 136, 200].map((y, floor) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <rect width="107" height="49" fill="#10394f"/>
              {[5, 38, 71].map(left => (
                <rect key={left} x={left} y="5" width="30" height="39"
                  fill={floor === 0 ? (side ? "#ffbb76" : "#5ce0c5") : "#69a5ac"}/>
              ))}
              <path d="M5 32 24 5h9L9 42H5ZM38 32 58 5h5L38 42Z" fill="#fff" opacity=".23"/>
              <path d="M-2 49V31h111v18M8 31v18m12-18v18m12-18v18m12-18v18m12-18v18m12-18v18m12-18v18m12-18v18m10-18v18" stroke="#133d4f" strokeWidth="2" fill="none"/>
              <path d="M-9 47h126v8H-9z" fill="#275762"/>
            </g>
          ))}
          <path d="M53 0v87" stroke="#fff" strokeWidth="7"/>
          <path d="M53 0v87" stroke="#194354" strokeWidth="3"/>
          <circle cx="53" cy="89" r="9" stroke="white" strokeWidth="4" fill={side ? "#db6021" : "#007668"}/>
        </g>
      ))}
      {[48, 118, 512, 573].map((x,i) => (
        <g key={x} transform={`translate(${x} 266) scale(${i%2 ? 0.88 : 1.16})`}>
          <ellipse cy="-67" rx="29" ry="49" fill={i%2 ? "#11756b" : "#105563"}/>
          <path d="M0 0v-96M0-61l-15-16M0-45l16-20" stroke="#97cfaf" strokeWidth="3.5" fill="none"/>
        </g>
      ))}
      <path d="M146 266q5-39 38-22 23-24 45 6 26-15 39 16Zm209 0q12-28 36-16 23-38 54-7 27-14 42 23Z" fill="#0b625d"/>
      <path d="M0 267h620" stroke="#c4e4d8" strokeWidth="6"/>
    </svg>
  );
}

export default function PropertyReview({ review, checks }) {
  return (
    <section id="hitl" aria-labelledby="hitl-heading" className={s.review}>
      <div className={s.copy}>
        <span className={s.eyebrow}>Property record matching</span>
        <h2 id="hitl-heading">{review.title}</h2>
        <p>{review.intro}</p>
        <ul>
          {checks.map(([title, description]) => (
            <li key={title}>
              <Icon name="check" size={20} />
              <div><strong>{title}.</strong> {description}</div>
            </li>
          ))}
        </ul>
        <a href="/samples/property-match-review.csv" download>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6" />
          </svg>
          Download sample review log (CSV)
        </a>
      </div>
      <figure className={s.example}>
        <div className={s.address}><Icon name="house" size={23}/>{review.example}<small>Example</small></div>
        <div className={s.labels}>
          <div>Sale record<strong>Unit {review.saleUnit}</strong></div>
          <div>MLS listing<strong>Unit {review.listingUnit}</strong></div>
        </div>
        <ApartmentBlock />
        <figcaption>
          <Icon name="review" size={28}/>
          <div><strong>{review.verdict}</strong>{review.reason}</div>
        </figcaption>
      </figure>
    </section>
  );
}
