import Icon from "./InvoiceIcon";
import s from "./workflows.module.css";

function Invoice({ freight = false }) {
  return (
    <div className={s.paper}>
      <div className={s.paperTitle}>
        <Icon name="invoice" />
        {freight ? "Freight invoice" : "Supplier invoice"}
      </div>
      <div className={s.address} />
      <div className={s.lineItem}>
        {freight ? "Detention charge" : "2 cases × 6 bottles"}
      </div>
      <div className={s.lineNote}>
        {freight ? "Supporting event missing" : "1 litre per bottle"}
      </div>
      <div className={s.result}>
        <Icon name={freight ? "clock" : "check"} />
        {freight ? "Review required" : "12 litres"}
      </div>
      <div className={s.barcode} />
    </div>
  );
}

function FinanceDesk() {
  return (
    <>
      <div className={s.tablet}>
        <div className={s.screen}>
          <div className={s.screenTitle}><Icon name="receipt" /> Expense review</div>
          {[["Reference", "R-802"], ["Date", "12 Dec"], ["Tax", "£13.50"], ["Total", "£81.00"]].map(([label, value]) => (
            <div key={label} className={s.field}>
              {label} <span className={s.value}>{value}</span><Icon name="check" />
            </div>
          ))}
          <div className={s.matched}><Icon name="link" /> Transaction matched</div>
        </div>
      </div>
      <div className={s.slip}>
        <div>Receipt</div><div className={s.amount}>£81.00</div>
        <div className={s.printLines} />
        <div className={s.barcode} />
      </div>
      <div className={s.bankCard}>
        <div className={s.chip} />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <path d="M4 9q2 3 0 6m4-9q4 6 0 12m4-15q6 9 0 18M17 1q7 11 0 22"/>
        </svg>
        <div className={s.accountDots}>••••  ••••  ••••  ••••</div>
        <i />
      </div>
    </>
  );
}

export default function WorkflowArt({ kind }) {
  return (
    <div className={`${s.scene} ${s[kind]}`} aria-hidden="true">
      {kind === "platforms" ? <FinanceDesk /> : (
        <>
          <Invoice freight={kind === "freight"} />
          {kind === "food" ? <BottleCase /> : <FreightTruck />}
        </>
      )}
    </div>
  );
}

function BottleCase() {
  return (
    <svg className={s.bottles} viewBox="0 0 386 366" focusable="false">
      <defs>
        <linearGradient id="oil-glass">
          <stop stopColor="#212b0d" /><stop offset=".08" stopColor="#50621a" />
          <stop offset=".19" stopColor="#8f9c36" /><stop offset=".32" stopColor="#607323" />
          <stop offset=".58" stopColor="#334516" /><stop offset=".86" stopColor="#15230e" />
          <stop offset=".96" stopColor="#41530d" /><stop offset="1" stopColor="#1f2c15" />
        </linearGradient>
        <linearGradient id="oil-cap">
          <stop stopColor="#8a5318"/><stop offset=".12" stopColor="#e9b654"/>
          <stop offset=".29" stopColor="#ffea96"/><stop offset=".55" stopColor="#d2902a"/>
          <stop offset=".87" stopColor="#995b17"/><stop offset="1" stopColor="#e2ac54"/>
        </linearGradient>
        <linearGradient id="oil-label">
          <stop stopColor="#b8ae80"/><stop offset=".22" stopColor="#fffbe2"/>
          <stop offset=".63" stopColor="#f3eac4"/><stop offset="1" stopColor="#998d65"/>
        </linearGradient>
        <linearGradient id="box-front" x2=".9" y2=".8">
          <stop stopColor="#f4d398"/><stop offset=".48" stopColor="#dfb476"/><stop offset="1" stopColor="#c18a4e"/>
        </linearGradient>
        <linearGradient id="box-side" x2="1" y2=".3">
          <stop stopColor="#9e6438"/><stop offset="1" stopColor="#c18e54"/>
        </linearGradient>
        <pattern id="cap-ribs" width="2" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0V3" stroke="#714211" strokeWidth=".75" />
        </pattern>
        <g id="litre-bottle">
          <path d="M-12 19H12V68C12 92 29 84 29 117V234Q29 243 0 243T-29 234V117C-29 84-12 92-12 68Z"
            fill="url(#oil-glass)" stroke="#253613" />
          <path d="M-22 168V112Q-22 99-13 91Q-5 85-6 68V24" stroke="#f1ffe2" strokeWidth="4" fill="none" opacity=".48"/>
          <path d="M13 94Q23 101 23 118" stroke="#fbffcf" strokeWidth="2.6" fill="none" opacity=".38" />
          <rect x="-14" y="3" width="28" height="24" rx="3" fill="url(#oil-cap)"/>
          <rect x="-14" y="6" width="28" height="13" fill="url(#cap-ribs)"/>
          <ellipse cy="3" rx="14" ry="3" fill="#f8d67d"/>
          <path d="M-14 20H14" stroke="#91531d" strokeWidth="1.6"/>
          <path d="M-28 126Q0 132 28 126V202Q0 207-28 202Z" fill="url(#oil-label)" />
          <g fill="#506b34">
            <path d="M-10 165 11 140" stroke="#637641" strokeWidth="1.5"/>
            <path d="M-4 157Q-14 153-11 139Q-1 147-4 157M2 151Q-2 141 3 135Q8 143 2 151M4 148Q13 141 19 144Q13 151 4 148"/>
            <ellipse cx="6" cy="157" rx="6" ry="4" transform="rotate(-34 6 157)" />
          </g>
          <text y="182" textAnchor="middle" fill="#5c6436" fontSize="14" fontWeight="750">1 L</text>
        </g>
      </defs>
      <ellipse cx="190" cy="312" rx="163" ry="24" fill="#1b3842" opacity=".19"/>
      <path d="M26 178 103 133 336 153 255 206Z" fill="#835130"/>
      <path d="M26 178 6 143 84 105 103 133Z" fill="#dca66d"/>
      <path d="M103 133 120 106 352 126 336 153Z" fill="#efc78f" />
      {[0, 1, 2].map(i => <use key={i} href="#litre-bottle" x={124 + i * 71} y={17 + 6 * i} />)}
      <path d="M54 156 293 176 292 232 55 217Z" fill="#aa753f"/>
      {[0, 1, 2].map(i => <use key={i} href="#litre-bottle" x={70 + i * 70} y={44 + 6 * i} />)}
      <path d="M26 178 255 201V336L26 306Z" fill="url(#box-front)"/>
      <path d="M255 201 336 153V281L255 336Z" fill="url(#box-side)"/>
      <path d="M255 201 336 153 374 181 287 233Z" fill="#d7a166"/>
      <path d="M26 178 255 201 229 243 11 216Z" fill="#593716" opacity=".25"/>
      <path d="M26 178 255 201 239 230 10 205Z" fill="url(#box-front)" stroke="#b18050"/>
      <path d="M26 178 255 201 336 153" stroke="#f8d9a8" fill="none" strokeWidth="3"/>
      <g transform="matrix(1 .117 0 1 47 233)">
        <rect width="111" height="50" rx="3" fill="#fff8e5" opacity=".96"/>
        <text x="55" y="33" textAnchor="middle" fontSize="23" fill="#193e43" fontWeight="750">6 × 1 L</text>
        <path d="M144 42h35m-27-6V12l-6 6m6-6 6 6m13 18V12l-6 6m6-6 6 6" stroke="#704920" strokeWidth="3" fill="none"/>
      </g>
      <path d="M279 251 313 230" stroke="#57351f" strokeWidth="11" strokeLinecap="round"/>
    </svg>
  );
}

function FreightTruck() {
  return (
    <svg className={s.truck} viewBox="0 0 440 305" focusable="false">
      <defs>
        <linearGradient id="truck-cab" x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#50c1c6"/><stop offset=".35" stopColor="#008895"/>
          <stop offset=".72" stopColor="#006d81"/><stop offset="1" stopColor="#073e52"/>
        </linearGradient>
        <linearGradient id="truck-side">
          <stop stopColor="#0b687b"/><stop offset=".4" stopColor="#024657"/><stop offset="1" stopColor="#003345"/>
        </linearGradient>
        <linearGradient id="truck-glass" x2=".5" y2="1">
          <stop stopColor="#8db8ca"/><stop offset=".5" stopColor="#31596e"/><stop offset="1" stopColor="#091e2e"/>
        </linearGradient>
        <linearGradient id="truck-steel" x2=".3" y2="1">
          <stop stopColor="#fff"/><stop offset=".5" stopColor="#c0d3dc"/><stop offset="1" stopColor="#698497"/>
        </linearGradient>
        <linearGradient id="trailer-wall" x2=".8" y2=".8">
          <stop stopColor="#d2dfdf"/><stop offset=".4" stopColor="#f9fbf7"/><stop offset=".78" stopColor="#c3d2d1"/><stop offset="1" stopColor="#90aab3"/>
        </linearGradient>
        <pattern id="trailer-ribs" width="10" height="12" patternUnits="userSpaceOnUse">
          <rect width="2" height="12" fill="#284a61" opacity=".17"/>
          <rect x="2" width="1.5" height="12" fill="white" opacity=".6"/>
        </pattern>
        <g id="freight-wheel">
          <ellipse cx="-7" ry="29" rx="20" fill="#0b1925"/>
          <ellipse ry="29" rx="20" fill="#1e2e3a" stroke="#101c27" strokeWidth="2"/>
          <ellipse ry="20" rx="13" fill="url(#truck-steel)" stroke="#0e1720" strokeWidth="2"/>
          <ellipse ry="15" rx="9.5" fill="#5a7888" stroke="#c1d4dc"/>
          <ellipse cx="2" ry="8" rx="6" fill="url(#truck-steel)" />
          <path d="M0-11h.1M0 11h.1M6-7h.1M6 7h.1M-6-7h.1M-6 7h.1" stroke="#142733" strokeWidth="2.8" strokeLinecap="round"/>
        </g>
      </defs>
      <path d="M6 257 276 170 409 202 128 299Z" fill="#1b3b47" opacity=".21"/>
      <path d="M45 204 123 165 376 133V188L132 263 45 245Z" fill="#101f2b"/>
      <use href="#freight-wheel" x="60" y="231"/>
      <use href="#freight-wheel" transform="translate(335 193) scale(.76)"/>
      <use href="#freight-wheel" transform="translate(369 184) scale(.74)"/>
      <use href="#freight-wheel" transform="translate(229 223) scale(.88)"/>
      <path d="M184 67 378 34 378 156 184 207Z" fill="#93a7ab"/>
      <path d="M80 51 275 24 378 34 184 68Z" fill="#eff7f8"/>
      <path d="M80 51 184 68 184 207 80 180Z" fill="#8d9c9f" stroke="#6a878c" />
      <path d="M184 68 378 34V155L184 207Z" fill="url(#trailer-wall)" stroke="#8da8b0"/>
      <path d="M184 68 378 34V155L184 207Z" fill="url(#trailer-ribs)"/>
      <path d="M184 171 378 123V137L184 186Z" fill="#ed7933"/>
      <path d="M184 187 378 138V145L184 196Z" fill="#066879"/>
      <path d="M186 68V204L378 154V34Z" stroke="url(#truck-steel)" strokeWidth="5" fill="none"/>
      <path d="M207 200 376 156" stroke="#314757" strokeWidth="4" />
      <path d="M207 200 376 156" stroke="#ffbd6f" strokeDasharray="12 18" strokeWidth="3" />
      <path d="M250 195 299 182V203L250 217Z" fill="url(#truck-steel)" stroke="#3b5363"/>
      <path d="M257 200 292 191M257 206 292 197" stroke="#526c7c" strokeWidth="2.5"/>
      <use href="#freight-wheel" x="161" y="243"/>
      <path d="M31 114Q37 68 67 64L157 72 174 85 182 202 136 256 23 236Z" fill="url(#truck-cab)"/>
      <path d="M135 113 164 75Q183 79 191 104L196 214 182 224Q173 198 155 218L140 254 130 258Z" fill="url(#truck-side)"/>
      <path d="M34 105Q44 60 64 59L147 67 166 77 136 113Z" fill="url(#truck-cab)" stroke="#41b2ba" strokeWidth="2"/>
      <path d="M34 105 137 114 166 77 170 88 141 124 27 115Z" fill="#0e495a"/>
      <path d="M32 116 132 125 127 181 21 166Z" fill="url(#truck-glass)" stroke="#152e3a" strokeWidth="4"/>
      <path d="M39 119 96 125 45 168 24 165Z" fill="#d6f3ff" opacity=".19"/>
      <path d="M141 126 166 99 170 156 141 177Z" fill="url(#truck-glass)" stroke="#091f2f" strokeWidth="4"/>
      <path d="M24 166 127 180 133 204 128 258 14 240 15 191Z" fill="url(#truck-cab)" />
      <path d="M14 221 129 237 128 258 12 241Z" fill="#0e4054" />
      <path d="M32 184 114 196 105 235 38 226Z" fill="#0c2130" stroke="#406479" strokeWidth="2"/>
      {[0,1,2,3].map(i => <path key={i} d={`M${37+i} ${190+i*9}l${72-i*2} 10`} stroke="url(#truck-steel)" strokeWidth="3"/>)}
      <path d="M18 205 32 208 34 219 15 216ZM112 218 129 221 127 232 109 229Z" fill="#fff5c8" stroke="#a8cdd6" strokeWidth="2"/>
      <path d="M13 234 127 251 138 242" fill="none" stroke="url(#truck-steel)" strokeWidth="5"/>
      <path d="M22 146H10V127M134 151 147 148V130" stroke="#102332" strokeWidth="4" fill="none"/>
      <rect x="6" y="125" width="11" height="25" rx="4" fill="#193343"/>
      <rect x="142" y="127" width="13" height="29" rx="4" fill="#152f40" stroke="#57747e"/>
      <path d="M28 162 69 159M75 168 114 166" stroke="#172c38" strokeWidth="2.5"/>
      <path d="M139 187 172 165 175 201 141 222ZM181 104 186 192" fill="none" stroke="#183447" strokeWidth="2"/>
      <path d="M161 184 169 180" stroke="#bbdbe5" strokeLinecap="round" strokeWidth="3"/>
      <path d="M14 226 30 228M111 239 126 241" stroke="#ff974f" strokeWidth="3"/>
    </svg>
  );
}
