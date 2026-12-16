import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './HealthcareIcon';
import s from './healthcare.module.css';

const records = [
  ["Charge records","Claim preparation"],
  ["Source records","Indexed files"],
  ["Claim records","Payer queue"],
  ["Provider documents","Credential file"],
  ["Service requests","Admin queue"],
  ["Quality measures","Reporting pack"],
];
const icons = ['invoice','report','verify','user','clock','chart'];

export default function HealthcareSolutions({items}) {
  return <SolutionExplorer prefix="healthcare" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
