import s from './service.module.css';

export function FieldLines({labels}) {
  return <div className={s.formFields}>{labels.map(label => <div key={label}>
    <span>{label}</span><i aria-hidden="true"/>
  </div>)}</div>;
}

export function RuledTable({columns}) {
  return <div className={s.ruledTable}>
    <div>{columns.map(label => <span key={label}>{label}</span>)}</div>
    {[0,1].map(row => <div key={row} aria-hidden="true">{columns.map(label => <i key={label}/>)}</div>)}
  </div>;
}

export function MapStatus({label, value}) {
  return <div className={s.mapStatus}><strong>{label}</strong><span>{value}</span></div>;
}

function marker(index) {
  return String.fromCharCode(65 + index);
}

export default function FieldMap({title, kind, caption, legend, groups}) {
  return <div className={s.mapLayout}>
    <figure className={s.sheetStage}>
      <div className={s.mapSheet}>
        <div className={s.sheetHeading}><strong>{title}</strong><span>{kind}</span></div>
        {groups.map(({name, sample}, i) => <div className={s.sheetRow} key={name}>
          <span className={s.sheetLetter} aria-hidden="true">{marker(i)}</span>{sample}
        </div>)}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
    <div className={s.mapLegend}>
      <div className={s.legendHeading}>{legend}</div>
      <ol>{groups.map(({name, description}, i) => <li key={name}>
        <span className={s.legendLetter} aria-hidden="true">{marker(i)}</span>
        <div><h3>{name}</h3><p>{description}</p></div>
      </li>)}</ol>
    </div>
  </div>;
}
