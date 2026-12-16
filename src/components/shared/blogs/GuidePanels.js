import Icon from "@/app/_data-services-shared/HireIcon";
import s from "./GuidePanels.module.css";

function PanelIcon({name}) {
  return <span className={s.symbol}><Icon name={name} size={21}/></span>;
}

function InvoiceSop({rows, id}) {
  return <section id={id} className={s.sheet} aria-label="Sample invoice SOP">
    <div className={s.sheetHead}>
      <div><span>Sample SOP &nbsp; / &nbsp; Accounts payable</span><strong>Supplier invoice processing</strong></div>
      <a download="sop-template.txt" href="/templates/sop-template.txt">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>
        </svg>
        Blank template (.txt)
      </a>
    </div>
    <div className={s.owner}>
      <span>Owner <b>Finance controller</b></span><span>Version <b>1.0</b></span><span>Review <b>15 Mar 2027</b></span>
    </div>
    <ol className={s.fields}>
      {rows.map(({icon, values:[field, prompt, example]}, index) =>
        <li key={field}>
          <PanelIcon name={icon}/>
          <div className={s.field}>
            <strong><span>{String(index+1).padStart(2,"0")}</span> {field}</strong>
            <span>{prompt}</span>
          </div>
          <div>{example}</div>
        </li>
      )}
    </ol>
  </section>;
}

function Workflows({rows}) {
  return <div className={s.workflows}>
    {rows.map(({icon, values:[task,draft,review]})=>
      <section key={task} aria-label={task}>
        <div className={s.task}><PanelIcon name={icon}/><strong>{task}</strong></div>
        <div className={s.handoff}>
          <div><b><Icon name="spark" size={16}/>AI tools</b>{draft}</div>
          <div className={s.arrow}><Icon name="arrow" size={17}/></div>
          <div><b><Icon name="team" size={17}/>Virtual assistant</b>{review}</div>
        </div>
      </section>
    )}
  </div>;
}

function Roles({rows}) {
  return <div className={s.roles}>
    {rows.map(({icon, values:[label,action,example]})=>
      <div key={label}>
        <div className={s.role}><PanelIcon name={icon}/>{label}</div>
        <strong>{action}</strong>
        <div>{example}</div>
      </div>
    )}
  </div>;
}

export default function GuidePanels({node}) {
  const kind = node.attrs["data-guide-panel"];
  const rows = node.children.map(row=>({
    icon: row.attrs["data-icon"],
    values: row.children.map(cell=>cell.children.join("")),
  }));
  if (kind === "questions") return <InvoiceSop rows={rows} id={node.attrs.id}/>;
  if (kind === "flows") return <Workflows rows={rows}/>;
  if (kind === "groups" || kind === "layers") return <Roles rows={rows}/>;
  return <dl className={s.directory} data-kind={kind}>
    {rows.map(({icon, values:[label,text,detail]})=>
      <div key={label}>
        <dt><PanelIcon name={icon}/>{label}</dt>
        <dd>{detail ? <><strong>{text}</strong> {detail}</> : text}</dd>
      </div>
    )}
  </dl>;
}
