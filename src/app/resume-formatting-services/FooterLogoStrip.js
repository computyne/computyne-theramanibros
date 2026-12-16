'use client';

import {useState} from 'react';
import s from './serviceFooter.module.css';
import {footerLogos} from './footerLogos';

// A neutral, configurable logo strip. An image is replaced by its name if it fails to load.
// Pass logos=[] to hide the strip, or use authorized local files for every src.
export default function FooterLogoStrip({logos=footerLogos}={}) {
  const [failed,setFailed]=useState({});
  const visible=logos.filter(item=>item?.id && item?.name && item.enabled!==false);
  if(!visible.length)return null;
  return <section className={s.logoSection} aria-label="Industry platforms and standards">
    <div className={s.logoSectionHead}><h2>Industry platforms &amp; standards</h2></div>
    <ul className={s.logoStrip}>
      {visible.map(item=>{
        const imageKey=`${item.id}:${item.src}`;
        const showImage=Boolean(item.src && !failed[imageKey]);
        const showName=!showImage || (item.kind==='symbol' && !item.hideName);
        const logo=<>
          {showImage && <img src={item.src} alt={showName?'':item.name} width="120" height="42" className={`${s.platformLogo} ${item.kind==='symbol'?s.symbolLogo:s.wordmarkLogo} ${item.mono?s.monochrome:''} ${item.hideName?s.standaloneLogo:''}`} loading="lazy" decoding="async" referrerPolicy={item.remote?'no-referrer':undefined} onError={()=>setFailed(old=>({...old,[imageKey]:true}))}/>}
          {showName && <span className={s.platformName}>{item.name}</span>}
        </>;
        return <li className={s.platformItem} key={item.id}>{item.href?<a className={s.platformBadge} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name}>{logo}</a>:<div className={s.platformBadge}>{logo}</div>}</li>;
      })}
    </ul>
    <p className={s.logoDisclaimer}>Third-party marks are shown for identification; no rating, accreditation or endorsement is implied.</p>
  </section>;
}
