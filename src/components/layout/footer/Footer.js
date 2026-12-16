import FooterGroup from './FooterGroup';
import {indiaOffice} from '@/data/offices';
import Link from 'next/link';
import NavigationLink from '../NavigationLink';
import { footerConfig } from './footerConfig';
import FooterLogoStrip from './FooterLogoStrip';
import {FooterArtwork} from '../ChromeArtwork';
import s from './siteFooter.module.css';

function Arrow({diagonal = false}) {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{diagonal ? <path d="M7 17 17 7M7 7h10v10"/> : <path d="M4 12h15m-6-6 6 6-6 6"/>}</svg>;
}
function ContactIcon({type}) {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{type === 'phone' ? <path d="M6.6 3H3.8C2.8 3 2 3.8 2.1 4.8c.8 9.1 8 16.3 17.1 17.1 1 .1 1.8-.7 1.8-1.7v-2.8l-4.4-1.9-1.8 2a15.2 15.2 0 0 1-8.3-8.3l2-1.8L6.6 3Z"/> : <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></>}</svg>;
}
function SocialIcon({name}) {
  const key = name.toLowerCase();
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    {key === 'facebook' ? <path d="M14 22v-9h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V3.2a22 22 0 0 0-2.8-.2C12.4 3 10.5 4.7 10.5 8v2H8v3h2.5v9Z"/> : key === 'youtube' ? <><path d="M21.6 7a2.7 2.7 0 0 0-1.9-1.9C18 4.6 12 4.6 12 4.6s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7C2 8.7 2 12 2 12s0 3.3.4 5a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-5 .4-5s0-3.3-.4-5Z"/><path d="m10 8.5 6 3.5-6 3.5Z" fill="#0c2532"/></> : key === 'linkedin' ? <path d="M5 8.5H2V22h3V8.5ZM3.5 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.7c0-3.5-1.7-5.5-4.6-5.5-2 0-3.1 1.1-3.7 2V8.5H10V22h3.7v-7.5c0-1.8.9-2.9 2.4-2.9s2.2 1.1 2.2 2.9V22H22Z"/> : key === 'x' ? <path d="M17.3 3H21l-8 9.2L22 21h-6.3l-4.9-6.4L5.2 21H1.5l7.6-8.7L1 3h6.5l4.5 5.8L17.3 3Zm-1.2 16h1.8L6.4 4.9H4.5L16.1 19Z"/> : <path d="M5 5h14v14H5zM9 15l6-6M9 9h6v6" fill="none" stroke="currentColor" strokeWidth="1.5"/>}
  </svg>;
}

// Global footer: existing Footer imports and the legacy ServiceFooter alias all use this.
// No client-side routing hook or root layout changes are required.
export default function Footer({currentPath = '', logos, ...overrides} = {}) {
  const cfg = {...footerConfig, ...overrides};
  const groups = cfg.groups.filter(group => group.links?.some(item => item.path && item.path !== '#'));
  const contacts = cfg.contactItems.filter(([, icon, , href]) => ['phone', 'envelop'].includes(icon) && href);
  return <footer className={s.footer} aria-label={`${cfg.brand} site footer`}>
    <div className={s.wrap}>
      <div className={s.masthead}>
        <FooterArtwork/>
        <div className={s.identity}>
          <Link href="/" className={s.logoLink} aria-label={`${cfg.brand} home`}><img src={cfg.logo} alt={cfg.brand} width="208" height="54" className={s.brandLogo}/></Link>
          <p>{cfg.description}</p>
        </div>

        {cfg.socialLinks.length > 0 && <div className={s.social}><span>Follow us</span>{cfg.socialLinks.filter(([, , url]) => url).map(([name, , url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><SocialIcon name={name}/></a>)}</div>}
      </div>
      <div className={s.directory} style={{'--directory-columns':[...groups.map(()=>'minmax(0,1fr)'), ...(contacts.length ? ['minmax(215px,1.18fr)'] : []), 'minmax(178px,1.05fr)'].join(' ') || '1fr'}}>
        {groups.map(({title,links}) => <FooterGroup key={title} title={title}>{links.filter(item => item.path && item.path !== '#').map(({name,path}) => <li key={path}><NavigationLink href={path} currentPath={currentPath}>{name}<span className={s.linkArrow}><Arrow diagonal/></span></NavigationLink></li>)}</FooterGroup>)}
        {contacts.length > 0 && <div className={s.contactCard}><h2>Get in touch</h2>{contacts.map(([label, icon, value, href]) => <a key={href} className={s.contactLink} href={href}><span className={s.contactIcon}><ContactIcon type={icon}/></span><span className={s.contactText}><small>{label}</small><strong>{value}</strong></span><span className={s.contactArrow}><Arrow diagonal/></span></a>)}{cfg.cta?.href && <Link href={cfg.cta.href} className={s.cta} data-scroll-target="get-a-quote" data-quote-intent="quote">{cfg.cta.label}<Arrow/></Link>}</div>}
        <div className={s.offices}>
          <h2>Our location</h2>
          <address>
            <strong>{indiaOffice.country}</strong>
            <span>{indiaOffice.address}</span>
          </address>
        </div>
      </div>
      <FooterLogoStrip logos={logos} title={cfg.logoTitle}/>
      <div className={s.bottom}>
        <p>© {new Date().getUTCFullYear()} {cfg.brand}. All rights reserved.</p>
        {cfg.legalLinks.length > 0 && <nav className={s.legal} aria-label="Legal">{cfg.legalLinks.map(({name,path}) => <NavigationLink key={path} href={path} currentPath={currentPath}>{name}</NavigationLink>)}</nav>}
      </div>
    </div>
  </footer>;
}
