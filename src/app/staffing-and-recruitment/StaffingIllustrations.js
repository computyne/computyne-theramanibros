import Icon from './StaffingIcon';
import a from './illustrations.module.css';

function TextLines() {
  return <div className={a.lines}><i/><i/><i/></div>;
}

export function HeroGraphic() {
  return (
    <div className={a.desk} role="img" aria-label="A recruitment desk with a candidate CV in a teal agency folder, a clipped weekly timesheet with checked hours, and a reviewer’s pen.">
      <div className={a.objects} aria-hidden="true">
        <div className={a.deskPad}/>
        <div className={a.folder}/>
        <div className={a.resume}>
          <i className={a.paperclip}/>
          <div className={a.docCode}>RECRUITMENT FILE</div>
          <strong>Candidate CV</strong>
          <div className={a.resumeId}><Icon name="user"/><TextLines/></div>
          <b>Experience</b><TextLines/>
          <b>Skills</b><TextLines/>
        </div>
        <div className={a.pocket}><span>Candidate records</span></div>
        <div className={a.clipboard}>
          <div className={a.clip}/>
          <div className={a.sheet}>
            <div className={a.docCode}>PAYROLL INPUT</div>
            <strong>Weekly timesheet</strong>
            <div className={a.timeRow}><b>Day</b><b>Hours</b></div>
            {['Mon','Tue','Wed','Thu','Fri'].map(day => <div className={a.timeRow} key={day}><span>{day}</span><span>8.0</span></div>)}
            <div className={a.timeTotal}><b>Total</b><b>40.0 h</b></div>
            <span className={a.stamp}>Hours checked</span>
          </div>
        </div>
        <i className={a.pen}/>
      </div>
    </div>
  );
}

function Plate({label, title, description, children, className = ''}) {
  return <figure className={`${a.plate} ${className}`} role="img" aria-label={description}>
    <div aria-hidden="true">
      <div className={a.kicker}>{label}</div><strong className={a.title}>{title}</strong>
      {children}
    </div>
  </figure>;
}

export function DeliveryGraphic() {
  return <Plate label="Document preparation" title="From source CV to agency template" description="Source experience and skills are preserved in a branded CV, with a separate record of formatting checks.">
    <div className={a.papers}>
      <div className={a.raw}><span>Source CV</span><b>Experience</b><TextLines/><b>Skills</b><TextLines/></div>
      <Icon name="arrow" size={22}/>
      <div className={a.branded}><span>Agency CV</span><b>Experience</b><TextLines/><b>Skills</b><TextLines/></div>
    </div>
    <div className={a.caption}><Icon name="verify" size={18}/> Editable document + formatting checks</div>
  </Plate>;
}

export function QualityGraphic() {
  return <Plate label="Illustrative timesheet check" title="Reconcile before release" description="In this sample, the assignment and timesheet agree on 40 hours. The timesheet has no manager sign-off, so the reviewer holds the record.">
    <div className={a.audit}>
      <div><b>Field</b><b>Expected</b><b>Submitted</b></div>
      <div><strong>Hours</strong><span>40.0 h</span><span>40.0 h</span></div>
      <div className={a.exception}><strong>Sign-off</strong><span>Manager</span><b>Missing</b></div>
    </div>
    <div className={a.hold}><Icon name="alert" size={18}/> Hold for manager approval</div>
  </Plate>;
}

export function SecurityGraphic() {
  return <Plate className={a.securePlate} label="Access &amp; ownership" title="Payroll record permissions" description="A locked payroll record masks bank details. Operations checks approved hours, an independent reviewer verifies bank changes, and the client payroll owner releases payment.">
    <div className={a.vault}>
      <div className={a.record}><Icon name="invoice" size={24}/><b>Bank details</b><span>•••• &nbsp; •••• &nbsp; ••••</span><i/></div>
      <div className={a.padlock}><i className={a.shackle}/><div className={a.lockFace}><i/></div></div>
    </div>
    <div className={a.roles}>
      {[['clock','Operations team','Prepare hours'],['verify','Independent reviewer','Verify bank changes'],['lock','Client payroll owner','Release payment']].map(([icon,role,task]) => <div key={role}><Icon name={icon} size={17}/><strong>{role}</strong><span>{task}</span></div>)}
    </div>
  </Plate>;
}

export function PlatformGraphic() {
  return <Plate className={a.platformPlate} label="Example field mapping" title="Preparing a payroll import" description="Three connections map a recruitment export to a payroll file. Worker ID becomes employee reference, assignment becomes job code, and signed hours become payable hours.">
    <div className={a.patchBay}>
      <div className={a.terminal}><Icon name="database"/><b>ATS / VMS export</b></div>
      <div className={a.terminal}><Icon name="invoice"/><b>Payroll import</b></div>
      {[['Worker ID','Employee ref.'],['Assignment','Job code'],['Signed hours','Payable hours']].map(([from,to]) => <div className={a.connection} key={from}><span>{from}</span><i/><span>{to}</span></div>)}
    </div>
    <div className={a.caption}><Icon name="sliders" size={18}/> Field names and permissions agreed at scoping</div>
  </Plate>;
}
