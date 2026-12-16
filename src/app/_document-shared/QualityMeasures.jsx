import s from './documents.module.css';

export default function QualityMeasures({ title, items }) {
  return (
    <div className={s.measures} id="measures">
      <h3>{title}</h3>
      <dl>
        {items.map(([name, definition]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
