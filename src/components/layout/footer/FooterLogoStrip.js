'use client';

import { useState } from 'react';
import { footerLogos } from './footerLogos';
import s from './siteFooter.module.css';

export default function FooterLogoStrip({logos = footerLogos, title = 'Industry platforms & standards'} = {}) {
  const [failed, setFailed] = useState({});
  const [loaded, setLoaded] = useState({});
  function markLoaded(key) {
    setLoaded(prev => prev[key] ? prev : {...prev, [key]: true});
  }
  const visible = logos.filter(item => item?.id && item?.name && item.enabled !== false);
  if (!visible.length) return null;
  return <section className={s.platforms} aria-label={title}>
    <div className={s.platformHeading}><h2>{title}</h2><span aria-hidden="true"/></div>
    <ul className={s.platformGrid} style={{'--logo-count':Math.min(visible.length,8)}}>
      {visible.map(item => {
        const key = `${item.id}:${item.src}`;
        const showImage = Boolean(item.src && !failed[key]);
        const pending = item.remote && !loaded[key];
        const showName = pending || !showImage || (item.kind === 'symbol' && !item.hideName);
        const content = <>
          {showImage && <img src={item.src}
            style={pending ? {position: 'absolute', opacity: 0, pointerEvents: 'none'} : undefined}
            ref={item.remote && pending ? node => { if (node?.complete && node.naturalWidth) markLoaded(key); } : undefined}
            onLoad={item.remote ? () => markLoaded(key) : undefined} alt={showName ? '' : item.name} width="148" height="46" loading="lazy" decoding="async" referrerPolicy={item.remote ? 'no-referrer' : undefined} className={`${s.logoImage} ${item.kind === 'symbol' ? s.logoSymbol : s.logoWordmark} ${item.mono ? s.mono : ''} ${item.hideName ? s.logoStandalone : ''}`} onError={() => setFailed(old => ({...old,[key]:true}))}/>}
          {showName && <span className={s.logoName}>{item.name}</span>}
        </>;
        return <li key={item.id} className={s.platformItem} data-logo={item.id}>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name} className={s.platformTile}>{content}</a> : <div className={s.platformTile}>{content}</div>}</li>;
      })}
    </ul>
  </section>;
}
