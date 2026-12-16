import Link from 'next/link';
import SolutionExplorer from '../_computyne-standard/SolutionExplorer';
import { CompactFlow as Flow } from '../_computyne-standard/UXSections';
import Icon from './FinanceIcon';
import s from './finance.module.css';

const records = [
  ["Invoices","AP posting file"],
  ["Remittances","Receivables ledger"],
  ["Transactions","General ledger"],
  ["Trial balance","Reporting pack"],
  ["Payroll inputs","Review file"],
  ["Receipts","Expense records"],
];
const icons = ['invoice','card','entry','chart','user','receipt'];

export default function FinanceSolutions({items}) {
  return <SolutionExplorer prefix="finance" items={items.map(item => item.title)}>
    {items.map((item, i) => <article key={item.url}>
      <h3>{item.title}</h3><p>{item.text}</p>
      <ul>{item.bullets.map(text => <li key={text}><Icon name="check" size={16}/>{text}</li>)}</ul>
      <Flow steps={records[i]} Icon={Icon} icons={[icons[i], "verify"]}/>
      <Link data-cp-button="secondary" className={s.solutionCta} href={item.url}>{item.label}<Icon name="arrow" size={18}/></Link>
    </article>)}
  </SolutionExplorer>;
}
