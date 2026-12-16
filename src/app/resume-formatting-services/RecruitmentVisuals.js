import v from './recruitmentVisuals.module.css';

function Mark({name = 'check', className = ''}) {
  const paths = {
    check: 'M5 12l4 4L19 6',
    document: 'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',
    shield: 'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',
    person: 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21v-3a8 8 0 0 1 16 0v3',
    layout: 'M3 4h18v16H3z M3 9h18 M9 9v11 M12 13h6 M12 16h4',
    lock: 'M6 10h12v11H6z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v6l4 2',
    pen: 'M4 20l4-1 12-12-3-3L5 16l-1 4z M14 7l3 3 M3 22h18',
    field: 'M3 5h18v14H3z M3 10h18 M9 5v14',
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.check}/></svg>;
}

function Lines({count = 3, className = ''}) {
  return <div className={`${v.lines} ${className}`}>{Array.from({length:count},(_,i)=><i key={i}/>)}</div>;
}

function CvPage({className = '', edited = false, compact = false}) {
  return <div className={`${v.cvPage} ${compact ? v.cvCompact : ''} ${className}`}>
    <div className={v.cvBrand}><span className={v.brandMark}>A</span><span>YOUR AGENCY<small>CANDIDATE PRESENTATION</small></span></div>
    <div className={v.cvIdentity}><span className={v.profileIcon}><Mark name="person"/></span><div><span className={v.profileTitle}>CANDIDATE PROFILE</span><Lines count={2}/></div></div>
    <div className={v.cvRule}/>
    <div className={v.cvBlock}><span className={v.cvLabel}>EXPERIENCE</span><Lines count={3}/>{edited && <div className={v.editorHighlight}/>}</div>
    <div className={v.cvBlock}><span className={v.cvLabel}>EDUCATION</span><Lines count={2}/></div>
    <div className={v.cvBlock}><span className={v.cvLabel}>SKILLS</span><div className={v.skillBars}><i/><i/><i/></div></div>
    <div className={v.cvFooter}><span>AGENCY TEMPLATE</span><span>CV</span></div>
  </div>;
}

export function AgencyStudio() {
  return <div className={`${v.visual} ${v.studio}`} aria-hidden="true">
    <div className={v.studioMesh}/>
    <span className={`${v.caption} ${v.studioCaption}`}>YOUR BRAND. EVERY PROFILE.</span>
    <div className={v.studioBackPage}/>
    <CvPage className={v.studioPage}/>
    <div className={v.templatePanel}>
      <div className={v.panelHeading}><span className={v.tinyIcon}><Mark name="layout"/></span><span>Agency template</span></div>
      <span className={v.settingLabel}>BRAND PALETTE</span>
      <div className={v.palette}><i/><i/><i/><i/></div>
      <div className={v.templateSetting}><span>Logo &amp; identity</span><Mark/></div>
      <div className={v.templateSetting}><span>Heading hierarchy</span><Mark/></div>
      <div className={v.templateSetting}><span>Consistent spacing</span><Mark/></div>
      <div className={v.templateSetting}><span>Client-ready layout</span><Mark/></div>
    </div>
    <div className={v.deliveryChip}><span><Mark name="document"/></span><div>White-label output<small>Your agency identity</small></div></div>
    <span className={v.studioFoot}>ONE TEMPLATE. A CONSISTENT CANDIDATE EXPERIENCE.</span>
  </div>;
}

export function AtsMapping() {
  return <div className={`${v.visual} ${v.mapping}`} aria-hidden="true">
    <span className={`${v.caption} ${v.mapCaption}`}>CLEAR STRUCTURE → USABLE FIELDS</span>
    <div data-cp-grid className={v.mapGrid}/>
    <svg className={v.mapConnectors} viewBox="0 0 600 410" fill="none" preserveAspectRatio="none">
      <path d="M255 166H300Q314 166 314 150V135Q314 121 330 121H370"/>
      <path d="M255 215H370"/>
      <path d="M255 266H300Q314 266 314 285V295Q314 309 330 309H370"/>
      <circle cx="255" cy="166" r="4"/><circle cx="255" cy="215" r="4"/><circle cx="255" cy="266" r="4"/>
    </svg>
    <CvPage className={v.mapDocument} compact/>
    <div className={v.mappedFields}>
      <div className={v.fieldHeader}><Mark name="field"/><span>CANDIDATE RECORD</span></div>
      <div className={v.mappedField}><span className={v.fieldIndex}>Aa</span><div><strong>Experience</strong><span>Roles · Employers · Dates</span></div></div>
      <div className={v.mappedField}><span className={v.fieldIndex}>Aa</span><div><strong>Education</strong><span>Qualifications · Institutions</span></div></div>
      <div className={v.mappedField}><span className={v.fieldIndex}>Aa</span><div><strong>Skills</strong><span>Documented capabilities</span></div></div>
    </div>
    <div className={v.mapFoot}><span>Readable headings</span><i/><span>Logical document flow</span></div>
  </div>;
}

export function ReviewDesk() {
  return <div className={`${v.visual} ${v.review}`} aria-hidden="true">
    <div data-cp-grid className={v.reviewGrid}/>
    <span className={`${v.caption} ${v.reviewCaption}`}>CANDIDATE INFORMATION, CAREFULLY HANDLED</span>
    <div className={v.sourceSheet}><div className={v.sourceTag}>SOURCE DOCUMENT</div><Lines count={3}/><div className={v.sourceRule}/><Lines count={4}/><div className={v.sourceRule}/><Lines count={3}/></div>
    <CvPage className={v.reviewPage} compact/>
    <div className={v.reviewOrbit}/>
    <div className={v.glassShield}><svg viewBox="0 0 150 170" fill="none"><path className={v.shieldSurface} d="M75 9 139 32v48c0 40-64 77-64 77S11 120 11 80V32L75 9Z"/><path className={v.shieldInset} d="M75 23 126 42v37c0 29-51 62-51 62S24 108 24 79V42l51-19Z"/><path className={v.shieldCheck} d="m49 80 17 17 36-40"/></svg></div>
    <div className={v.reviewChip}><span><Mark name="lock"/></span><div>Controlled access<small>Agreed handling instructions</small></div></div>
    <div className={v.reviewFoot}><span>Source fidelity</span><i/><span>Human review</span><i/><span>Confidentiality</span></div>
  </div>;
}

export function DeliverablePreview({type = 'formatting'}) {
  if(type === 'parsing') return <div className={`${v.visual} ${v.preview} ${v.parsingPreview}`} aria-hidden="true">
    <div data-cp-grid className={v.previewGrid}/>
    <div className={v.parseSheet}><Mark name="document"/><Lines count={4}/></div>
    <svg className={v.parseConnector} viewBox="0 0 160 60" fill="none"><path d="M1 30h60q15 0 15-15V9h70 M76 30h70 M76 30v21h70"/><circle cx="146" cy="9" r="3"/><circle cx="146" cy="30" r="3"/><circle cx="146" cy="51" r="3"/></svg>
    <div className={v.parseData}><div><span>FIELD</span><span>VALUE</span></div><div><strong>Experience</strong><i/></div><div><strong>Education</strong><i/></div><div><strong>Skills</strong><i/></div></div>
    <span className={v.previewCaption}>STRUCTURED CANDIDATE DATA</span>
  </div>;
  return <div className={`${v.visual} ${v.preview} ${type==='writing' ? v.writingPreview : v.formattingPreview}`} aria-hidden="true">
    <div data-cp-grid className={v.previewGrid}/><div className={v.previewBackPage}/><CvPage className={v.previewPage} edited={type==='writing'} compact/>
    {type==='writing' ? <><div className={v.editorNote}><span><Mark name="pen"/></span><div>Editorial scope<small>Verified experience</small></div></div><div className={v.editorPencil}/></> : <><div className={v.layoutGuide}/><div className={v.previewStamp}><Mark name="layout"/><span>AGENCY TEMPLATE</span></div></>}
    <span className={v.previewCaption}>{type==='writing' ? 'REVISED, APPROVED WORDING' : 'BRANDED CANDIDATE PRESENTATION'}</span>
  </div>;
}

export function BenefitsGlyph({type = 'capacity'}) {
  return <div className={`${v.benefitGlyph} ${type==='presentation' ? v.benefitPresentation : type==='confidence' ? v.benefitConfidence : v.benefitCapacity}`} aria-hidden="true">
    {type==='capacity' ? <svg viewBox="0 0 260 130" fill="none"><path className={v.glyphLine} d="M17 96h49q16 0 16-16V53q0-16 16-16h40 M119 98h41q16 0 16-16V53q0-16 16-16h48"/><rect className={v.glyphPaper} x="25" y="26" width="47" height="60" rx="7"/><path className={v.glyphStroke} d="M36 41h23 M36 51h23 M36 61h15"/><rect className={v.glyphPaper} x="99" y="43" width="47" height="60" rx="7"/><path className={v.glyphStroke} d="M110 58h23 M110 68h23 M110 78h15"/><circle className={v.glyphAccent} cx="203" cy="67" r="31"/><path className={v.glyphClock} d="M203 47v21l13 8"/></svg> : type==='presentation' ? <svg viewBox="0 0 260 130" fill="none"><rect className={v.glyphBackPaper} x="55" y="22" width="70" height="89" rx="7" transform="rotate(-9 55 22)"/><rect className={v.glyphPaper} x="90" y="12" width="76" height="101" rx="7"/><path className={v.glyphStroke} d="M106 32h44 M106 45h44 M106 63h44 M106 73h44 M106 83h27"/><rect className={v.glyphAccent} x="173" y="36" width="47" height="47" rx="12"/><path className={v.glyphClock} d="M184 69l12-23 12 23 M188 62h16"/><path className={v.glyphLine} d="M166 60h9 M220 60h18"/></svg> : <svg viewBox="0 0 260 130" fill="none"><rect className={v.glyphPaper} x="49" y="21" width="66" height="88" rx="7"/><path className={v.glyphStroke} d="M64 38h36 M64 50h36 M64 68h36 M64 80h25"/><path className={v.glyphAccent} d="m173 18 42 15v32c0 27-42 51-42 51s-42-24-42-51V33l42-15Z"/><path className={v.glyphClock} d="m154 65 13 13 26-30"/><path className={v.glyphLine} d="M115 63h16 M215 63h23"/></svg>}
  </div>;
}
