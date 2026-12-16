import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './EnergyIcon';
import s from './energy.module.css';

const records = [
  ["Meter reads","Billing inputs"],
  ["Service requests","Customer queue"],
  ["Evidence files","Reporting pack"],
  ["Field records","Asset register"],
];
const icons = ['meter','user','report','map'];

export default function EnergySolutions({items}) {
  return <SolutionExplorer prefix="energy" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
