'use client';
import Link from 'next/link';
import DirectoryMenu, {DirectoryLinks} from './DirectoryMenu';
import directoryStyles from './DirectoryMenu.module.css';
import NavigationLink from '../NavigationLink';
import {PilotArtwork} from '../ChromeArtwork';
import {usePathname} from 'next/navigation';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {navigation,contact,social,CONTACT_PATH} from '../siteNavigation';
import s from '../siteChrome.module.css';
import {createPortal} from 'react-dom';
const descriptions={
'Hire Web Researchers':'Verified research and market intelligence.','Hire Virtual Assistants':'Flexible day-to-day operational support.','Hire Data Science Specialists':'Analytics and data science expertise.','Hire Prompt Engineers':'Reliable prompts and AI workflows.','Hire Graphic Designers':'Creative production and visual design.','AI Agents & Workflow Automation':'Automate repetitive business workflows.','Real Estate':'Property research and listing operations.','Logistics & Transportation':'Freight, shipment and document workflows.','Ecommerce':'Catalog, inventory and marketplace support.','ITES':'Scalable technology-enabled operations.','Finance & Accounting':'Invoice and financial data processing.','Energy & Utilities':'Asset and operational data support.','Healthcare':'Structured healthcare data workflows.','Blog':'Practical guides on data, AI and outsourcing.','Case Studies':'Explore real client projects and outcomes.'};
const icons=['fa-database','fa-layer-group','fa-file-lines','fa-chart-line','fa-tags','fa-users','fa-gears'];
const projectCards = {
  Services: ['Plan a pilot', 'Choose a sample and define what a successful result looks like.', 'Discuss your pilot'],
};

function ProjectCard({menu}) {
  const [heading, description, action] = projectCards[menu] || projectCards.Services;
  return (
    <aside className={s.pilot}>
      <PilotArtwork/>
      <div className={s.projectCopy}>
        <h3>{heading}</h3>
        <p>{description}</p>
        <Link href={CONTACT_PATH} data-scroll-target="get-a-quote" data-quote-intent="pilot">{action}<span aria-hidden="true">↗</span></Link>
      </div>
    </aside>
  );
}

function MegaContent({item}){const [active,setActive]=useState(0);const grouped=item.submenu.some(x=>x.items?.length);const insight=item.name==='Insight';const cards=items=><DirectoryLinks items={items} descriptions={descriptions} fallbackIcons={icons}/>;return <div className={`${s.premiumMega} ${grouped?s.grouped:insight?s.insight:s.flat}`} >{grouped&&<aside className={s.categoryRail}><small>OUR CAPABILITIES</small>{item.submenu.map((g,i)=><button key={g.path} type="button" aria-pressed={active===i} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}>{g.name}<span aria-hidden="true">›</span></button>)}<div className={s.railNote}>Data privacy · Quality assurance</div></aside>}<div className={s.servicePanel}>{grouped?item.submenu.map((g,i)=><section key={g.path} hidden={active!==i}><NavigationLink className={s.panelTitle} href={g.path}>{g.name} ↗</NavigationLink><div className={directoryStyles.entries}>{cards(g.items||[])}</div></section>):<>{!insight&&<div className={s.panelTitle}>{item.name}</div>}<div className={insight ? directoryStyles.compactEntries : directoryStyles.entries}>{cards(item.submenu)}</div>{item.path&&<NavigationLink className={s.explore} href={item.path}>Explore all {item.name.toLowerCase()} ↗</NavigationLink>}</>}</div>{!insight && <ProjectCard menu={item.name}/>}</div>}
function Items({items}){return items.map(x=><div key={x.name} className={s.group}><NavigationLink href={x.path}>{x.name}</NavigationLink>{x.items?.length>0&&<ul>{x.items.map(y=><li key={y.path}><NavigationLink href={y.path}>{y.name}</NavigationLink></li>)}</ul>}</div>)}
// The header is portaled to body, outside each route's responsive container.
function useHeaderLayout(headerRef, spacerRef, mounted, pathname) {
  useLayoutEffect(() => {
    const header = headerRef.current;
    const spacer = spacerRef.current;
    if (!mounted || !header) return;
    // Full-bleed heroes already reserve room for the fixed navigation.
    if (!spacer) {
      updateScroll();
      window.addEventListener('scroll', updateScroll, {passive: true});
      return () => window.removeEventListener('scroll', updateScroll);
    }

    const main = document.querySelector('main');
    const title = main?.querySelector('h1');
    const hero = title?.closest('section') || main;
    const inner = title?.closest('[data-cp-wrap], .bl-container, .cs-container, .container')
      || Array.from(hero?.children || []).find(child => child !== title && child.contains(title));
    const firstContent = hero?.querySelector('nav[aria-label*="readcrumb"], .cs-crumb, .bl-breadcrumb') || title;
    let previousClearance = 0;

    function updateScroll() {
      header.toggleAttribute('data-scrolled', window.scrollY > 8);
    }

    function updateLayout() {
      // Pages with a separate header spacer need the same clearance inside the hero.
      if (inner && firstContent && inner.contains(firstContent)) {
        const spacerHeight = spacer.offsetHeight;
        spacer.style.setProperty('--header-overlap', -spacerHeight + 'px');
        const contentTop = firstContent.getBoundingClientRect().top + window.scrollY - previousClearance;
        previousClearance = Math.max(spacerHeight, Math.ceil(header.offsetHeight + 12 - contentTop), 0);
        inner.classList.toggle(s.heroClearance, previousClearance > 0);
        inner.style.setProperty('--header-clearance', previousClearance + 'px');
      }
    }

    // A navy backdrop keeps the same white navigation legible over light pages.
    const colour = title && getComputedStyle(title).color.match(/[\d.]+/g);
    header.toggleAttribute('data-light-hero', !colour ||
      (0.2126 * colour[0] + 0.7152 * colour[1] + 0.0722 * colour[2]) < 145);
    updateLayout();
    updateScroll();
    const observer = new ResizeObserver(updateLayout);
    if (inner) observer.observe(inner);
    observer.observe(header);
    window.addEventListener('resize', updateLayout);
    window.addEventListener('scroll', updateScroll, {passive: true});
    window.addEventListener('pageshow', updateScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pageshow', updateScroll);
      spacer.style.removeProperty('--header-overlap');
      inner?.classList.remove(s.heroClearance);
      inner?.style.removeProperty('--header-clearance');
    };
  }, [headerRef, spacerRef, mounted, pathname]);
}

export default function Header({isStickyHeader = false, overlay = false}) {
  const [open, setOpen] = useState(null);
  const [mounted, setMounted] = useState(false);
  const path = usePathname();
  const hoverOpened = useRef(null);
  const root = useRef(null);
  const spacer = useRef(null);
  const dialog = useRef(null);
  const trigger = useRef(null);

  useEffect(() => { if (!overlay && !isStickyHeader) setMounted(true); }, [overlay, isStickyHeader]);
  useHeaderLayout(root, spacer, overlay || mounted, path);

  useEffect(()=>{setOpen(null);dialog.current?.close()},[path]);useEffect(()=>{const outside=e=>{if(!root.current?.contains(e.target))setOpen(null)};const key=e=>{
    if(e.key==='Escape'){
      root.current?.querySelector('button[aria-expanded="true"]')?.focus();
      setOpen(null);
    }
  };document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}},[]);useEffect(() => {
  if (isStickyHeader) return;
  const desktop = window.matchMedia('(min-width: 1200px)');
  const reset = () => {
    setOpen(null);
    dialog.current?.close();
  };
  desktop.addEventListener('change', reset);
  return () => desktop.removeEventListener('change', reset);
}, [isStickyHeader]);
function hoverItem(event, item) {
  if (event.pointerType !== 'mouse') return;
  const next = item.submenu?.length ? item.name : null;
  if (next !== open) {
    hoverOpened.current = next;
    setOpen(next);
  }
}
function toggleItem(name) {
  setOpen(open === name && hoverOpened.current !== name ? null : name);
  hoverOpened.current = null;
}

  if (isStickyHeader) return null;
  function close() {
    dialog.current?.close();
    trigger.current?.focus();
  }
  const label = name => name === 'Insight' ? 'Insights' : name;
  const masthead = <header id={s.masthead} data-computyne-header="v12" className={s.header} data-menu-open={open ? '' : undefined} ref={root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(null)}}
    onPointerLeave={e=>{if(e.pointerType==="mouse" && !e.currentTarget.querySelector('[data-menu] :focus-visible'))setOpen(null)}}>{open&&open!=='Insight'&&<div className={s.menuOverlay} onPointerEnter={e=>{if(e.pointerType==="mouse")setOpen(null)}} aria-hidden="true" onClick={()=>setOpen(null)}/>}<div className={s.bar}><Link href="/" aria-label="Computyne home"><img className={s.logo} src="/images/site-logo/white-logo.svg" alt="Computyne" width="170" height="48"/></Link><nav className={s.nav} aria-label="Main navigation">{navigation.map(x=><div key={x.name} className={s.navItem} data-nav={x.name} onPointerEnter={e=>hoverItem(e,x)}>{x.submenu?.length?<><button type="button" aria-expanded={open===x.name} aria-controls={`nav-${x.name.replaceAll(" ", "-")}`} onClick={()=>toggleItem(x.name)}>{label(x.name)} <span className={s.chevron} aria-hidden="true"/></button><div id={`nav-${x.name.replaceAll(" ", "-")}`} className={s.mega} data-menu={x.name} hidden={open!==x.name} onClick={e=>{if(e.target.closest('a'))setOpen(null)}}>{x.name === 'Hire Resources' || x.name === 'Industries' ? <DirectoryMenu item={x} descriptions={descriptions}/> : <MegaContent item={x}/>}</div></>:<Link aria-current={path===x.path?'page':undefined} href={x.path}>{x.name}</Link>}</div>)}</nav><div className={s.actions}><Link className={s.cta} href={CONTACT_PATH} data-scroll-target="get-a-quote" data-quote-intent="quote"><b>Get a <em>custom </em>quote</b> <span aria-hidden="true"><svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12.5 12.5 3.5m-8.5 0h8.5V12"/></svg></span></Link><button ref={trigger} className={s.menu} aria-label="Open navigation and contact panel" onClick={()=>{setOpen(null);dialog.current.showModal()}}><span/><span/><span/></button></div></div></header>;
  return <>
    {overlay ? masthead : <>
      <div ref={spacer} data-header-pending={mounted ? undefined : ""} className={s.headerSpace} aria-hidden="true"/>
      {mounted && createPortal(masthead,document.body)}
    </>}
    <dialog ref={dialog} className={s.drawer} aria-label="Navigation and contact information" onClick={e=>{if(e.target===dialog.current)close();else if(e.target.closest('a'))close()}}><div className={s.drawerInner}><div className={s.drawerTop}><Link href="/"><img className={s.logo} src="/images/site-logo/white-logo.svg" alt="Computyne"/></Link><button className={s.close} onClick={close} aria-label="Close panel">×</button></div><p>Secure, scalable data processing and AI training solutions for global businesses.</p><nav className={s.mobileNav} aria-label="Mobile navigation">{navigation.map(x=>x.submenu?.length?<details key={x.name}><summary>{label(x.name)}</summary>{x.path&&<NavigationLink href={x.path}>Explore {x.name}</NavigationLink>}<Items items={x.submenu}/></details>:<NavigationLink key={x.name} href={x.path}>{x.name}</NavigationLink>)}</nav><h2>Contact information</h2>{contact.map(([label,icon,value,href])=><div className={s.contact} key={label}><i className={'tji-'+icon} aria-hidden="true"/><div><small>{label}</small>{href?<a href={href}>{value}</a>:<span>{value}</span>}</div></div>)}<h2>Follow us</h2><div className={s.social}>{social.map(([name,icon,url])=><a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer"><i className={'fa-brands fa-'+icon}/></a>)}</div><div className={s.drawerQuote}><strong>Have a project in mind?</strong><p>Discuss your requirements with our team.</p><Link className={s.cta} href={CONTACT_PATH} data-scroll-target="get-a-quote" data-quote-intent="quote">Get a custom quote <span aria-hidden="true">↗</span></Link></div></div></dialog></>}
