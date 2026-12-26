// Read both graphics from the same cells that are printed in the accessible table.
const amount = text => Number(text.replace(/[$,]/g, ""));
const readRow = row => row.children.map(cell => cell.children.join(""));

function BudgetBars({headings, rows}) {
  const totals = rows.at(-2).slice(1);
  const savings = rows.at(-1);
  const max = Math.max(...totals.map(amount));
  return <>
    <div className="review-bars">
      {totals.map((value, index) =>
        <div key={headings[index + 1]}>
          <span>{headings[index + 1]}</span><b>{value}</b>
          <i style={{"--share": `${100 * amount(value) / max}%`}}/>
        </div>
      )}
    </div>
    <div className="review-saving">
      <span>{savings[0]}</span>
      <b>{savings.at(-1)}</b>
    </div>
  </>;
}

function FreightSplit({headings, rows}) {
  const total = rows.at(-1).at(-1);
  const groups = new Map();
  for (const row of rows.slice(0, -1)) {
    const type = row[1];
    groups.set(type, (groups.get(type) || 0) + amount(row.at(-1)));
  }
  const [first] = groups.values();
  return <>
    <div className="review-ring" style={{"--share": `${100 * first / amount(total)}%`}}>
      <div><span>{headings.at(-1)}</span><b>{total}</b></div>
    </div>
    <div className="review-legend">
      {Array.from(groups, ([type, value]) =>
        <div key={type}><i/>{type}<b>{value.toLocaleString("en-US")}</b></div>
      )}
    </div>
  </>;
}

export default function GuideComparison({table}) {
  const [head, body] = table.children;
  const Chart = table.attrs["data-comparison"] === "budget" ? BudgetBars : FreightSplit;
  return <div className="review-chart" aria-hidden="true">
    <Chart headings={readRow(head.children[0])} rows={body.children.map(readRow)}/>
  </div>;
}
