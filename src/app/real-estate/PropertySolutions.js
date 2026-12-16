import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './PropertyIcon';
import s from './property.module.css';

const records = [
  ["Asset files","Property register"],
  ["Property forms","Validated records"],
  ["Lease documents","Indexed leases"],
  ["Approved listings","Property dataset"],
  ["Appraisal reports","Valuation data"],
  ["Property details","Listing package"],
];
const icons = ['database','entry','invoice','globe','search','store'];

export default function PropertySolutions({items}) {
  return <SolutionExplorer prefix="property" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
