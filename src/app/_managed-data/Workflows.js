import Icon from "./Icon";
import s from "./workflows.module.css";

function SourcePaths({ vertical = false }) {
  return (
    <svg
      className={vertical ? s.downPaths : s.paths}
      viewBox={vertical ? "0 0 300 48" : "0 0 120 186"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={vertical
          ? "M48 0C48 26 150 17 150 48M150 0V48M252 0C252 26 150 17 150 48"
          : "M0 24C62 24 58 93 120 93M0 93H120M0 162C62 162 58 93 120 93"}
        fill="none" stroke="#4baaa9" strokeWidth="1.7" vectorEffect="non-scaling-stroke"
      />
      <path
        d={vertical ? "M99 22h.1M150 14h.1M201 22h.1" : "M59 57h.1M34 93h.1M59 129h.1"}
        stroke="#ffaf72" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MarketResearch({ example }) {
  const { name, sources, review, output } = example;
  return (
    <figure className={s.market}>
      <figcaption>{name} example</figcaption>
      <div className={s.network}>
        <ul className={s.inputs}>
          {sources.map((source, i) => (
            <li key={source}><Icon name={["globe", "box", "entry"][i]} size={22}/>{source}</li>
          ))}
        </ul>
        <SourcePaths />
        <SourcePaths vertical />
        <div className={s.coverage}>
          <div className={s.radar} aria-hidden="true">
            <svg viewBox="0 0 112 112" fill="none">
              <circle cx="56" cy="56" r="52" stroke="#60d8c0" strokeDasharray="1.5 5" strokeWidth="4"/>
              <circle cx="56" cy="56" r="41" fill="#0c5762" stroke="#87dbd0" strokeWidth="2"/>
              <circle cx="51" cy="51" r="18" fill="#0d3f4f" stroke="white" strokeWidth="4"/>
              <path d="m65 65 12 12" stroke="white" strokeWidth="6" strokeLinecap="round"/>
              <path d="m43 51 6 6 11-12" stroke="#ffbc7f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <strong>{review}</strong>
          <span>Researchers match companies and flag gaps in the source list.</span>
        </div>
        <div className={s.connector}><Icon name="arrow"/></div>
        <div className={s.dataset}>
          <strong><Icon name="database" size={21}/>{output}</strong>
          <dl>
            <div><dt>Company ID</dt><dd>NM-014</dd></div>
            <div><dt>Source URL</dt><dd>northmill.example</dd></div>
            <div><dt>Date checked</dt><dd>4 Feb 2026</dd></div>
          </dl>
        </div>
      </div>
    </figure>
  );
}

function Reconciliation({ c }) {
  const [,id,,items,total] = c.intro.table;
  return (
    <figure className={s.invoice}>
      <figcaption><Icon name="receipt" size={22}/>Invoice {id[2]} <small>Review example</small></figcaption>
      <fieldset>
        <legend>Which invoice fields should we check?</legend>
        <div className={s.choice}>
          <label><input type="radio" name="reconcile" value="amount" defaultChecked/>Invoice total</label>
          <label><input type="radio" name="reconcile" value="line"/>Line item</label>
        </div>
        <div className={s.math} aria-live="polite">
          <div className={s.amount}>
            <div className={s.equation}>
              <div><small>Total due</small>{total[1]}</div>
              <span>−</span>
              <div><small>Item total</small>${items[2]}</div>
              <span>=</span>
              <div><small>Difference</small>$5.00</div>
            </div>
            <strong><Icon name="alert" size={20}/>Hold for review</strong>
            <p>Check the PDF for tax, a fee or a missing line. Keep the invoice on hold until the $5 difference is explained.</p>
          </div>
          <div className={s.line}>
            <div className={s.equation}>
              <div><small>Quantity</small>3</div>
              <span>×</span>
              <div><small>Unit price</small>$40.00</div>
              <span>=</span>
              <div><small>Item total</small>${items[2]}</div>
            </div>
            <strong><Icon name="check" size={21}/>Line item matches</strong>
            <p>The quantity and unit price agree with the extracted line total. The invoice still needs a separate balance check.</p>
          </div>
        </div>
      </fieldset>
      <div className={s.export}><Icon name="entry" size={19}/>Structured line items include the invoice ID, quantity and exception status.</div>
    </figure>
  );
}

function MergeReview({ c }) {
  const name = c.intro.table[1][1];
  return (
    <figure className={s.match}>
      <figcaption>CRM duplicate review <small>Example</small></figcaption>
      <div className={s.accounts}>
        {[name, "Birch Lane Logistics Ltd"].map((company, i) => (
          <div key={company}>
            <span><Icon name={i === 0 ? "factory" : "truck"} size={21}/>CRM {i === 0 ? "014" : "023"}</span>
            <strong>{company}</strong>
            <small>8 Mill Road</small>
          </div>
        ))}
      </div>
      <div className={s.junction} aria-hidden="true"><Icon name="link" size={19}/></div>
      <div className={s.decision}>
        <small>Human review</small>
        <strong>Same address, different legal names</strong>
        <p>Keep the accounts separate until a company website or an approved directory confirms the relationship.</p>
      </div>
      <details>
        <summary>What goes in the CRM review file?</summary>
        <p>Both record IDs, the proposed change and the evidence for the decision. The account owner approves any merge.</p>
      </details>
    </figure>
  );
}

export default function Workflow({ c }) {
  if (c.kind === "collection") return <MarketResearch example={c.delivery.example}/>;
  if (c.kind === "extraction") return <Reconciliation c={c}/>;
  return <MergeReview c={c}/>;
}
