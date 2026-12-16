import React from 'react';

function Icon({kind='record'}){const paths={record:'M6 3h8l4 4v14H6z M14 3v5h5 M9 12h6 M9 16h6',shield:'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z M8.5 12l2.5 2.5 4.5-5',monitor:'M3 4h18v13H3z M8 21h8 M12 17v4',layers:'M12 3l9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2'};return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind]||paths.record}/></svg>}
const symbols=['monitor','layers','shield','record','clock'];
// Lists and definition lists preserve the exact supplied column labels and row values.
export function DetailCards({headers=[],rows=[],variant='platform'}){
 if(!Array.isArray(rows)||!rows.length)return null;
 return <div data-cp-detail-grid={variant}>{rows.map((row,i)=><article key={i} data-cp-ux-card><div data-cp-card-head><span data-cp-icon><Icon kind={symbols[i%symbols.length]}/></span><h3>{row[0]}</h3></div><dl data-cp-facts>{row.slice(1).map((value,j)=><div key={j} data-cp-fact={variant==='comparison'&&j===row.length-2?'managed':undefined}><dt>{headers[j+1]||'Details'}</dt><dd>{value}</dd></div>)}</dl></article>)}</div>
}
export function DeliveryCards({headers=[],rows=[]}){return <div data-cp-delivery-grid>{rows.map((row,i)=><article key={i} data-cp-ux-card><div data-cp-card-head><span data-cp-icon><Icon kind={symbols[i%symbols.length]}/></span><h3>{row[0]}</h3></div><dl data-cp-facts>{row.slice(1).map((value,j)=><div key={j} data-cp-fact={j===row.length-2?'managed':undefined}><dt>{headers[j+1]||'Details'}</dt><dd>{value}</dd></div>)}</dl></article>)}</div>}
export function CompactFlow({steps=[]}){return <div data-cp-solution-flow aria-label="Service workflow">{steps.map((label,i)=><div key={i}><span data-cp-icon><Icon kind={i===0?'record':'shield'}/></span><span>{label}</span>{i<steps.length-1&&<span aria-hidden="true">→</span>}</div>)}</div>}
