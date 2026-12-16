import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './LogisticsIcon';
import s from './logistics.module.css';

const records = [
  ["Booking details","Shipment file"],
  ["Trade documents","Import / export pack"],
  ["Entry documents","Customs review"],
  ["Shipment events","Operations report"],
  ["Freight documents","Indexed records"],
];
const icons = ['truck','globe','verify','chart','invoice'];

export default function LogisticsSolutions({items}) {
  return <SolutionExplorer prefix="logistics" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
