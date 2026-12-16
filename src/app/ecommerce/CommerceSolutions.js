import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './CommerceIcon';
import s from './commerce.module.css';

const records = [
  ["Supplier feed","Product catalogue"],
  ["Order records","Fulfilment queue"],
  ["Stock feed","Price updates"],
  ["Customer queries","Support queue"],
  ["Seller portal","Account updates"],
  ["Product images","Listing assets"],
];
const icons = ['store','box','chart','help','verify','image'];

export default function CommerceSolutions({items}) {
  return <SolutionExplorer prefix="commerce" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
