import Icon from "./Icon";
import s from "./examples.module.css";

// A schematic illustration of a supplier site. All record values come
// from the same example data as the downloadable CSV.
function Mill() {
  return (
    <svg className={s.mill} viewBox="0 0 480 218" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mill-roof" x2="0" y2="1">
          <stop stopColor="#e8fffc"/><stop offset="1" stopColor="#79c3bf"/>
        </linearGradient>
        <pattern id="mill-windows" width="13" height="18" patternUnits="userSpaceOnUse">
          <path d="M2 2h8v12H2z" fill="#155c6c"/><path d="M3 3h6v3H3z" fill="#278191"/>
        </pattern>
      </defs>
      <circle cx="335" cy="140" r="126" fill="#fff5cd" opacity=".72"/>
      <g fill="#fff" opacity=".78">
        <path d="M140 71h83a11 11 0 0 0-14-9 19 19 0 0 0-36-2Q152 54 140 71M375 35h69q-6-9-21-7a14 14 0 0 0-26-1q-11-2-22 8"/>
      </g>
      <path d="M0 186Q115 99 225 130T480 88V218H0" fill="#94cfbd"/>
      <path d="M0 200Q157 83 288 161T480 124V218H0" fill="#4faba0"/>
      <g fill="#247584">
        <path d="M90 209v-62h15v-23h9v23h24v-11h42v73M381 184v-75h41v27h11V83h24v43h23v58Z" opacity=".7"/>
        <path d="M200 157V69h18v88m16 0V89h14v68"/>
      </g>
      <path d="M197 68h24v9h-24zm34 18h20v8h-20z" fill="#ff9957"/>
      <path d="M154 203v-69l72-31 42 31 51-27 38 27 40-22 35 27v64Z" fill="url(#mill-roof)"/>
      <path d="M154 203v-69l72-31v99m42 1v-69l51-27v96m38 0v-69l40-22v91" fill="#419394"/>
      <path d="M155 148h277v55H155Z" fill="#e1f6ea"/>
      <path d="M164 153h98v37h-98zm170 0h91v37h-91z" fill="url(#mill-windows)"/>
      <path d="M269 147h59v56h-59z" fill="#0b4556"/>
      <path d="M273 152h51v8h-51zm0 10h51v8h-51zm0 10h51v8h-51z" fill="#639e9e"/>
      <path d="M147 145h291v7H147Z" fill="#153f53"/>
      <path d="M0 198h480v20H0Z" fill="#155c67"/>
      <path d="M0 210h480" stroke="#8adfcb" strokeWidth="2" strokeDasharray="19 8"/>
      {[48,89,127,448,479].map((x,i)=>(
        <g key={x} transform={`translate(${x},${i%2 ? 36 : 22})`}>
          <path d="M0 177v-55" stroke="#0c4557" strokeWidth="6"/>
          <ellipse cy="126" rx={i%2 ? 16 : 20} ry={i%2 ? 26 : 37} fill={i%2 ? "#0d5060" : "#0c736c"}/>
          <path d="M0 156v-38m0 20-10-10m10 0 8-8" fill="none" stroke="#67bfa8" strokeWidth="2"/>
        </g>
      ))}
      <path d="M348 144h51v41h20l11 9v6h-82Z" fill="#f8a05d"/>
      <path d="M349 159h49v34h-49Z" fill="#fff5dd"/>
      <path d="M404 167h12l10 13v15h-22Z" fill="#ff8344"/>
      <path d="M408 171h7l6 9h-13Z" fill="#205265"/>
      {[360,390,416].map(x=><circle key={x} cx={x} cy="198" r="6" fill="#123a49" stroke="#9dd7cb" strokeWidth="2"/>)}
      <g transform="translate(311 53)">
        <ellipse cy="52" rx="20" ry="5" fill="#134659" opacity=".25"/>
        <path d="M0 52C-4 44-30 17-30 0a30 30 0 0 1 60 0C30 17 4 44 0 52Z" fill="#ff8540" stroke="#fff" strokeWidth="4"/>
        <circle r="11" fill="white"/>
      </g>
    </svg>
  );
}

function Supplier({ table }) {
  const [, company, location, team, sales] = table;
  return (
    <>
      <div className={s.landscape}>
        <Mill/>
        <div>
          <small>Supplier research example</small>
          <strong>{company[1]}</strong>
          <span><Icon name="pin" size={17}/>{location[1]}</span>
        </div>
      </div>
      <div className={s.profile}>
        <div className={s.profileTitle}><Icon name="factory" size={20}/>Supplier record</div>
        <dl>
          {[location,team,sales].map(([field, source, value])=>(
            <div key={field}>
              <dt>{field}</dt>
              <dd>{source}<Icon name="arrow" size={16}/><strong>{value}</strong></dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

function Invoice({ table }) {
  const [labels, id, date, items, total] = table;
  return (
    <div className={s.desk}>
      <div className={s.deskTitle}><Icon name="receipt" size={20}/>Invoice reconciliation <small>Example</small></div>
      <div className={s.papers}>
        <div className={s.paper}>
          <small>{labels[1]}</small>
          <strong>{id[1]}</strong>
          <span>{date[1]}</span>
          <div className={s.barcode} />
          <div className={s.item}>{items[0]}<b>{items[1]}</b></div>
          <div className={s.total}>{total[0]}<b>{total[1]}</b></div>
        </div>
        <div className={s.transit}><Icon name="arrow" size={18}/></div>
        <div className={s.import}>
          <strong><Icon name="entry" size={18}/>{labels[2]}</strong>
          <dl>
            {[id,date,items].map(([field,,value])=>(
              <div key={field}><dt>{field}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className={s.exception}><Icon name="alert" size={17}/>{total[2]}</div>
        </div>
      </div>
    </div>
  );
}

function Contact({ table }) {
  const [, company, website, country, title] = table;
  const results = [
    [company, "Confirmed", "check"], [website, "Confirmed", "check"],
    [country, "Formatted", "arrow"], [title, "On hold", "alert"],
  ];
  return (
    <div className={s.contact}>
      <div className={s.reviewTitle}>
        <div><small>CRM review example</small><strong>{company[1]}</strong></div>
        <Icon name="verify" size={34}/>
      </div>
      <div className={s.results}>
        <div className={s.stats}>
          <div className={s.ring} aria-hidden="true"><div><strong>{results.length}</strong>fields</div></div>
          <div className={s.legend}>
            {["Confirmed","Formatted","On hold"].map(state=>(
              <div key={state}><b>{results.filter(([,label])=>label===state).length}</b>{state}</div>
            ))}
          </div>
        </div>
        <dl className={s.audit}>
          {results.map(([[field, original, review], , icon]) => (
            <div key={field}>
              <dt>{field}</dt>
              <dd><span>{original}</span><strong><Icon name={icon} size={15}/>{review}</strong></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const examples = { collection: Supplier, extraction: Invoice, validation: Contact };

export default function Example({ c }) {
  const Scene = examples[c.kind];
  const { example, table, note } = c.intro;
  const file = c.kind + "-example.csv";
  return (
    <figure className={s.frame} aria-label={example + " example"}>
      <Scene table={table} />
      <figcaption className={s.caption}>
        <p><strong>{note[0]}</strong> {note[1]}</p>
        <a data-service-sample={c.kind} href={"/samples/" + file} download={file}>
          <Icon name="download" size={17}/>Download sample CSV
        </a>
      </figcaption>
    </figure>
  );
}
