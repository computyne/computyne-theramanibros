import s from './service.module.css';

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
