import Icon from "./InvoiceIcon";
import m from "./invoiceSections.module.css";

function Badge({ name }) {
  return <span className={m.badge}><Icon name={name} size={22} /></span>;
}

export function ServiceDetails({ item, children }) {
  return (
    <div className={m.service}>
      <div className={m.tools}>
        <h4>Tools &amp; technologies</h4>
        <ul>{item.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <p>{item.setup}</p>
      </div>
      <dl className={m.example}>
        {item.example.map((value, i) => (
          <div key={value}>
            <dt>
              <Badge name={["invoice", "entry", "verify"][i]} />
              {["Example input", "Deliverable", "Review"][i]}
            </dt>
            <dd>
              {value}
              {i < 2 && <span className={m.next} aria-hidden="true"><Icon name="arrow" size={15} /></span>}
            </dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

export function Benefits({ benefits }) {
  return (
    <div id="why" className={m.benefits}>
      <p className={m.lede}>{benefits.intro}</p>
      <div className={m.cards}>
        {benefits.cards.map((item) => (
          <article key={item.title} className={m.card}>
            <div className={m.cardHead}><Badge name={item.icon} /><h3>{item.title}</h3></div>
            <div>
              <span className={m.kicker}>Your challenge</span>
              <p>{item.challenge}</p>
            </div>
            <div>
              <span className={m.kicker}>How Computyne solves it</span>
              <h4>{item.method}</h4>
              <p>{item.action}</p>
            </div>
            <div className={m.effects}>
              <span className={m.kicker}><Icon name="chart" size={16} />The impact</span>
              <ul>
                {item.effects.map(([title, text]) => (
                  <li key={title}>
                    <Icon name="check" size={19} />
                    <div><strong>{title}</strong><p>{text}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Controls({ controls }) {
  return (
    <>
      <div className={m.controls} id="security">
        {controls.panels.map((panel, i) => (
          <article key={panel.title} className={m.control}>
            <div className={m.controlHead}>
              <Badge name={panel.icon} />
              <div><span className={m.kicker}>{panel.label}</span><h3>{panel.title}</h3></div>
            </div>
            <ul>
              {panel.rows.map(([icon, title, text], j) => (
                <li key={title}>
                  <Badge name={icon} />
                  <div><h4>{title}</h4><p>{text}</p></div>
                  {i === 0 && <span className={m.index} aria-hidden="true">0{j + 1}</span>}
                </li>
              ))}
            </ul>
            <div className={m.outcome}><Icon name={i ? "verify" : "check"} size={18} />{panel.outcome}</div>
          </article>
        ))}
        <div className={m.owners}>
          {controls.ownership.map(([owner, text], i) => (
            <div key={owner}><Badge name={i ? "po" : "user"} /><div><span className={m.kicker}>{owner}</span>{text}</div></div>
          ))}
        </div>
      </div>
    </>
  );
}
