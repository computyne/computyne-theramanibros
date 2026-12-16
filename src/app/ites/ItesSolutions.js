import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './ItesIcon';
import s from './ites.module.css';

const records = [
  ["Source records","Validated dataset"],
  ["Source files","Indexed documents"],
  ["Sample records","Exception log"],
  ["Reporting inputs","Management report"],
  ["Task rules","Reviewed output"],
];
const icons = ['database','report','verify','chart','ai'];

export default function ItesSolutions({items}) {
  return <SolutionExplorer prefix="ites" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
