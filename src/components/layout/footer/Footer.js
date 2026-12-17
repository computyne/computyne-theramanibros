import FooterGroup from './FooterGroup';
import {indiaOffice} from '@/data/offices';
import Link from 'next/link';
import NavigationLink from '../NavigationLink';
import { footerConfig } from './footerConfig';
import s from './siteFooter.module.css';

function Arrow() {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>;
}
function SocialIcon({name}) {
  const key = name.toLowerCase();
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    {key === 'facebook' ? <path d="M14 22v-9h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5H18V3.2a22 22 0 0 0-2.8-.2C12.4 3 10.5 4.7 10.5 8v2H8v3h2.5v9Z"/> : key === 'youtube' ? <><path d="M21.6 7a2.7 2.7 0 0 0-1.9-1.9C18 4.6 12 4.6 12 4.6s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7C2 8.7 2 12 2 12s0 3.3.4 5a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-5 .4-5s0-3.3-.4-5Z"/><path d="m10 8.5 6 3.5-6 3.5Z" fill="#0c2532"/></> : key === 'linkedin' ? <path d="M5 8.5H2V22h3V8.5ZM3.5 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.7c0-3.5-1.7-5.5-4.6-5.5-2 0-3.1 1.1-3.7 2V8.5H10V22h3.7v-7.5c0-1.8.9-2.9 2.4-2.9s2.2 1.1 2.2 2.9V22H22Z"/> : key === 'x' ? <path d="M17.3 3H21l-8 9.2L22 21h-6.3l-4.9-6.4L5.2 21H1.5l7.6-8.7L1 3h6.5l4.5 5.8L17.3 3Zm-1.2 16h1.8L6.4 4.9H4.5L16.1 19Z"/> : <path d="M5 5h14v14H5zM9 15l6-6M9 9h6v6" fill="none" stroke="currentColor" strokeWidth="1.5"/>}
  </svg>;
}

function GroupIcon({title}) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {title === 'Services' ? (
        <path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>
      ) : title === 'Industries' ? (
        <>
          <circle cx="12" cy="12" r="9.75"/>
          <path d="M2.25 12h19.5M12 2.25c5.6 4.8 5.6 14.7 0 19.5-5.6-4.8-5.6-14.7 0-19.5Z"/>
        </>
      ) : (
        <path d="M3 21h18M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17m0-13h4a1 1 0 0 1 1 1v12M8.5 7h3m-3 4h3m-3 4h3M10 21v-2"/>
      )}
    </svg>
  );
}

function FooterLogos() {
  return (
    <div className={s.logoBand}>
      <ul className={s.marks} aria-label="Organization logos">
        <li className={s.goodfirms}>
          <img src="/images/footer/goodfirm.svg" alt="GoodFirms" width="188" height="28" loading="lazy"/>
        </li>
        <li className={s.clutch}>
          <img src="/images/footer/clutch.svg" alt="Clutch" width="100" height="28" loading="lazy"/>
        </li>
        <li className={s.iso}>
          <img src="/images/footer/iso.png" alt="ISO" width="142" height="130" loading="lazy"/>
        </li>
        <li className={s.bbb}>
          <svg viewBox="0 0 32 50" width="32" height="50" fill="currentColor" aria-hidden="true">
            <path d="M13.5.3 8.6 7.1c-3.1 4.3-2.1 9.7 2.2 12.7l9.2 6.5c1.9 1.3 2.1 3.3 1.1 5.2l.9.7 5.1-7.2c3.3-4.6 2-10.1-2.1-13L15.7 5.4c-1.8-1.3-2.2-3.2-1.4-4.6Z"/>
            <path d="m7.5 20.1-3.4 4.8c-2.3 3.2-1.7 7 1.4 9.1l6.8 4.8c1.1.8 1.4 2.1.7 3.2l.8.6 3.8-5.2c2.1-3.1 1.5-6.9-1.5-9l-6.9-4.8c-1-.7-1.6-1.8-1-3Z"/>
            <path d="M1.5 44.4h29l1.1 2.1H22L20.8 50h-9.6L10 46.5H.4Z"/>
          </svg>
          BBB
        </li>
        <li className={s.trustpilot}>
          <svg viewBox="0 0 100 96" width="44" height="42" aria-hidden="true">
            <path fill="#00b67a" d="M50 0 61.8 36.4H100L69.1 58.9l11.8 36.4L50 72.8 19.1 95.3l11.8-36.4L0 36.4h38.2Z"/>
            <path fill="#005128" d="m50 72.8 19.1-13.9 2.7 8.2Z"/>
          </svg>
          Trustpilot
        </li>
        <li className={s.accelerator}>
          <img src="/images/footer/outsource-accelerator.svg" width="50" height="50" loading="lazy" alt=""/>
          <span>Outsource<br/>Accelerator</span>
        </li>
      </ul>
    </div>
  );
}

export default function Footer({currentPath = '', ...overrides} = {}) {
  const cfg = {...footerConfig, ...overrides};
  const groups = cfg.groups.filter(group => group.links?.length);

  return (
    <footer className={s.footer} aria-label={`${cfg.brand} site footer`}>
      <FooterLogos/>
      <div className={s.wrap}>
        <div className={s.directory}>
          <div className={s.identity}>
            <Link href="/" aria-label={`${cfg.brand} home`} className={s.logoLink}>
              <img src={cfg.logo} alt={cfg.brand} width="200" height="41" loading="lazy"/>
            </Link>
            <p>{cfg.description}</p>
            <address>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                strokeWidth="1.7" aria-hidden="true">
                <path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z"/>
                <circle cx="12" cy="10" r="2.8"/>
              </svg>
              <div>
                <strong>{indiaOffice.country} office</strong>
                {indiaOffice.street}<br/>{indiaOffice.locality}
              </div>
            </address>
            <div className={s.social}>
              {cfg.socialLinks.map(([name, , url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                  <SocialIcon name={name}/>
                </a>
              ))}
            </div>
          </div>
          {groups.map(({title, links}) => (
            <FooterGroup key={title} title={title} icon={<GroupIcon title={title}/>}>
              {links.map(({name, path}) => (
                <li key={path}><NavigationLink href={path} currentPath={currentPath}>{name}</NavigationLink></li>
              ))}
            </FooterGroup>
          ))}
        </div>
        <div className={s.bottom}>
          <p>© {new Date().getUTCFullYear()} {cfg.brand}. All rights reserved.</p>
          {cfg.legalLinks.map(({name, path}) => (
            <NavigationLink key={path} href={path} currentPath={currentPath}>{name}</NavigationLink>
          ))}
          <a className={s.profile} href="https://clutch.co/profile/computyne" target="_blank" rel="noopener noreferrer">
            Clutch profile <Arrow/>
          </a>
        </div>
      </div>
    </footer>
  );
}
