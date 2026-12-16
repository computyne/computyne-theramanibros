import React, {useId} from "react";
import c from "./content.json";

const paths = {
  research:"M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0Zm12 5 6 6M6 10h7m-5-3v6",
  entry:"M3 4h18v16H3zM3 9h18M9 9v11m3-7h6m-6 4h6",
  assistant:"M4 6h16v13H4zM8 3v6m8-6v6M4 11h16m-11 4h4",
  science:"M3 3v17h18M6 15l4-5 4 2 6-7m-4 0h4v4",
  prompt:"m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20",
  design:"m4 15 11-11 5 5L9 20l-6 1 1-6Zm9-9 5 5M4 15l5 5",
  team:"M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm8-3a3 3 0 1 1 1 6M1 21v-3a6 6 0 0 1 12 0v3m3-7c4 0 6 2 6 6",
  check:"m4 12 5 5 11-12",arrow:"M3 12h17m-6-6 6 6-6 6",external:"M5 19 19 5M6 5h13v13",
  clock:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0Zm9-5v6l4 2",
  brief:"M4 7h16v14H4zM8 7V3h8v4M4 12c5 3 11 3 16 0m-9 0v3h2v-3",
  review:"m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-4 10 3 3 5-6",
  invoice:"M5 2h10l4 4v16l-3-2-3 2-3-2-5 2V2Zm9 0v5h5M8 11h8m-8 4h6",
  list:"M3 5h3v3H3zM9 6h12M3 11h3v3H3zm6 1h12M3 17h3v3H3zm6 1h12",
  house:"m2 11 10-8 10 8m-17-1v11h14V10m-9 11v-7h4v7",
  truck:"M2 5h12v12H2zM14 9h4l4 5v3h-8M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z",
  health:"M4 3h16v18H4zM9 12h6m-3-3v6",spark:"m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
  lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3", handover:"M2 7h17m-4-4 4 4-4 4m7 6H5m4-4-4 4 4 4"
};
export function Icon({name, size=22}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name] || paths.brief}/></svg>;
}
function TaskIllustration({kind}){
  const id=useId().replace(/[^a-zA-Z0-9]/g,""), paint="url(#hr-paper-"+id+")";
  const stroke="#3b6269";
  return <svg className="hr-task-object" viewBox="0 0 100 66" aria-hidden="true" focusable="false">
    <defs><linearGradient id={"hr-paper-"+id} x2=".9" y2="1"><stop stopColor="#fffdfa"/><stop offset="1" stopColor="#dceae7"/></linearGradient></defs>
    <ellipse cx="50" cy="56" rx="39" ry="6" fill="#2c5b58" opacity=".15"/>
    <g transform="rotate(-7 48 36)"><rect x="17" y="13" width="59" height="42" rx="4" fill="#5f8a85"/><rect x="19" y="9" width="59" height="42" rx="4" fill={paint} stroke="#87a7a5"/><path d="M21 18h55" stroke="#b7ceca" strokeWidth="2"/><circle cx="25" cy="14" r="1.4" fill="#d48776"/><circle cx="30" cy="14" r="1.4" fill="#d6b56a"/>
    {kind==="science"?<><path d="M29 24v19h37" stroke={stroke} fill="none"/><path d="m30 39 8-8 9 3 9-11 8 2" stroke="#22977d" strokeWidth="3" fill="none"/></>:
    kind==="design"?<><rect x="27" y="22" width="39" height="23" rx="2" fill="#efd6a8"/><circle cx="55" cy="28" r="4" fill="#bd8462"/><path d="m27 43 13-14 8 9 7-7 11 12z" fill="#6d9a92"/></>:
    kind==="prompt"?<><path d="m34 25-6 6 6 6m10-12 6 6-6 6" stroke="#796896" strokeWidth="2.7" fill="none"/><path d="M54 26h10m-10 8h9" stroke="#8c9bad" strokeWidth="3"/></>:
    <><rect x="26" y="23" width="40" height="22" rx="2" fill={kind==="assistant"?"#ebe6fa":"#d8eee5"}/><path d="M26 30h40m-40 7h40m-28-14v22m14-22v22" stroke={kind==="assistant"?"#b8a6d5":"#8db7ab"} strokeWidth="1.5"/></>}</g>
    {kind==="research"?<g transform="rotate(-10 74 46)"><circle cx="71" cy="37" r="10" fill="#bde0ec" fillOpacity=".8" stroke="#315d72" strokeWidth="4"/><path d="m78 46 8 11" stroke="#315d72" strokeWidth="5" strokeLinecap="round"/></g>:
    kind==="design"?<path d="m65 49 14-23 5 3-14 24-7 4z" fill="#9a7aae" stroke="#756386"/>:<g><circle cx="74" cy="45" r="12" fill={kind==="prompt"?"#8e7aa9":"#35866c"} stroke="#e7fff2" strokeWidth="2"/><path d="m69 45 4 4 7-9" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"/></g>}
  </svg>
}

function ExampleFolder({sample}) {
  const [role,,title,...fields] = sample;
  return <div className="hr-portfolio"><div className="hr-folder-spine" aria-hidden="true"/><div className="hr-sample-sheet">
    <span className="hr-sheet-caption"><Icon name={sample[6]} size={18}/> What you receive</span>
    <strong>{title}</strong><ul>{fields.slice(0,3).map(f=><li key={role+f}><Icon name="check" size={14}/>{f}</li>)}</ul>
  </div></div>;
}
export function TeamArt(){
  return <figure className="hr-workbench" aria-label="Example specialist handovers"><div className="hr-workbenchbar"><span><Icon name="brief" size={20}/> Example handover</span><label hidden data-hr-picker="">Specialist role <select id="hr-example-role" aria-label="Choose a specialist example" defaultValue="0">{c.samples.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select></label></div>
    {c.samples.map((sample,i)=><div className={'hr-example hr-example-'+i} data-hr-example="" key={sample[0]} hidden={i>0}>
      <div className="hr-workorder"><TaskIllustration kind={sample[6]}/><span className="hr-smallcap">Your brief</span><strong>{sample[1]}</strong><span className="hr-ex-owner"><Icon name={sample[6]} size={16}/>{sample[0]}</span></div>
      <ExampleFolder sample={sample}/>
    </div>)}</figure>;
}
export function BriefArt(){
  return <figure className="hr-decision"><figcaption>{c.overviewArt.title}</figcaption><div className="hr-decision-example"><div className="hr-invoice-slip"><Icon name="invoice" size={24}/><strong>Supplier invoice</strong><span>PO reference</span><b>Missing</b></div><ol>{c.overviewArt.rows.map(([owner,step,detail,icon],i)=><li key={owner}>
  <span className={'hr-ownericon hr-tone-'+i}><Icon name={icon} size={22}/></span><div><small>{owner}</small><strong>{step}</strong><span>{detail}</span></div>
  </li>)}</ol></div></figure>;
}
function Sheet({x=0,y=0,invoice=false}){
  return <g transform={`translate(${x} ${y})`}><rect x="2" y="3" width="86" height="78" rx="6" fill="#274d5b" opacity=".13"/><rect width="86" height="78" rx="6" fill="#fffefa" stroke="#8faeaa"/>
    <path d="M12 14h24m-24 6h17" stroke="#476a69" strokeWidth="3" strokeLinecap="round"/>
    {invoice?<><path d="M12 35h60m-60 11h50m-50 11h60" stroke="#b6c8c1" strokeWidth="3"/><path d="M48 65h22" stroke="#547f78" strokeWidth="4"/></>:<><rect x="10" y="30" width="66" height="36" rx="2" fill="#e5f0ed"/><path d="M10 40h66m-66 12h66m-42-22v36m23-36v36" stroke="#9fbbb6"/></>}
  </g>;
}
export function RecordArt({type='entry'}){
  const stroke="#426b69";
  const check=<g><circle cx="130" cy="90" r="12" fill="#327b68" stroke="#ecfff3" strokeWidth="2"/><path d="m124 90 4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></g>;
  let art;
  if(type==="research") art=<><g transform="rotate(-10 75 58)"><Sheet x={26} y={15}/></g><circle cx="112" cy="56" r="24" fill="#d7f5ea" fillOpacity=".9" stroke={stroke} strokeWidth="5"/><path d="M129 74l18 17" stroke={stroke} strokeWidth="10" strokeLinecap="round"/><path d="M100 50h24m-24 8h16m-16 7h19" stroke="#90b8a8" strokeWidth="3"/></>;
  else if(type==="design") art=<><g transform="rotate(-9 75 55)"><rect x="23" y="20" width="98" height="70" rx="5" fill="#b98b83" stroke="#ab7e79"/><rect x="29" y="15" width="98" height="70" rx="5" fill="#fff9ec" stroke="#b8a594"/><rect x="38" y="24" width="80" height="52" rx="2" fill="#edd5b1"/><circle cx="95" cy="38" r="8" fill="#d58e61"/><path d="m38 72 24-27 18 16 12-12 26 23z" fill="#73a496"/></g><path d="m105 86 30-35 7 6-30 36-11 3z" fill="#735d93" stroke="#554a72"/><circle cx="36" cy="91" r="6" fill="#bf9bc7"/><circle cx="51" cy="91" r="6" fill="#74ac9a"/><circle cx="66" cy="91" r="6" fill="#dbad84"/></>;
  else if(type==="prompt") art=<><rect x="23" y="16" width="104" height="57" rx="9" fill="#7a72a0"/><path d="m36 69 2 13 15-13" fill="#7a72a0"/><path d="m42 31-7 6 7 6m11-12 7 6-7 6m-5-14-4 18" stroke="#eee8ff" fill="none" strokeWidth="2"/><path d="M69 31h38m-38 10h25" stroke="#d5cfe5" strokeWidth="3"/><rect x="75" y="57" width="75" height="38" rx="7" fill="#fcf9ff" stroke="#a795bd"/><path d="M88 71h38m-38 9h25" stroke="#afa3c3" strokeWidth="3"/>{check}</>;
  else if(type==="invoice") art=<><g transform="rotate(-8 75 55)"><rect x="32" y="23" width="80" height="72" rx="5" fill="#7e9fbc"/><Sheet x={46} y={11} invoice/></g>{check}</>;
  else art=<><rect x="22" y="30" width="90" height="64" rx="7" fill="#789fa8" transform="rotate(-8 70 60)"/><g transform="rotate(4 99 50)"><Sheet x={49} y={13}/></g>{check}</>;
  return <div className={'hr-recordart hr-art-'+type} aria-hidden="true"><svg className="hr-thumb" viewBox="0 0 175 110" fill="none">{art}</svg></div>;
}
