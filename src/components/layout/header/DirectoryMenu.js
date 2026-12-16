import Link from 'next/link';
import NavigationLink from '../NavigationLink';
import {CONTACT_PATH} from '../siteNavigation';
import s from './DirectoryMenu.module.css';

const icons = {
  '/blog': 'book-open',
  '/case-studies': 'briefcase',
  '/hire-web-researchers': 'magnifying-glass',
  '/hire-data-entry-specialists': 'keyboard',
  '/hire-virtual-assistants': 'headset',
  '/hire-data-science-specialist': 'chart-line',
  '/hire-prompt-engineers': 'code',
  '/hire-graphic-designers': 'pen-nib',
  '/ai-agents-workflow-automation': 'gears',
  '/real-estate': 'building',
  '/logistics-and-transportation': 'truck',
  '/ecommerce': 'cart-shopping',
  '/ites': 'server',
  '/finance-and-accounting': 'chart-pie',
  '/energy-and-utilities': 'bolt',
  '/healthcare': 'heart-pulse',
  '/staffing-and-recruitment': 'user-group',
};

export function DirectoryLinks({items, descriptions, hiring = false, fallbackIcons = []}) {
  return items.map(({name, path, desc, icon}, index) => {
    const fallback = fallbackIcons.length ? fallbackIcons[index % fallbackIcons.length] : 'fa-layer-group';
    const iconClass = icons[path] ? 'fa-solid fa-' + icons[path] : icon || 'fa-solid ' + fallback;
    return (
      <NavigationLink key={path} href={path} className={s.entry}>
        <i className={`${iconClass} ${s.icon}`} aria-hidden="true"/>
        <span className={s.copy}>
          <strong>{hiring ? name.replace(/^Hire /, '') : name}</strong>
          <small>{desc || descriptions[name]}</small>
        </span>
        <span className={s.arrow} aria-hidden="true">↗</span>
      </NavigationLink>
    );
  });
}
export default function DirectoryMenu({item, descriptions}) {
  const hiring = item.name === 'Hire Resources';
  return (
    <div className={s.directory}>
      <aside className={`${s.intro} ${hiring ? s.team : s.industry}`}>
        <h2>{item.name}</h2>
        <p>{hiring ? 'Find a specialist for the work your team needs to deliver.' : 'Explore data and operations support for your industry.'}</p>
        <Link href={CONTACT_PATH} className={s.contact} data-scroll-target="get-a-quote" data-quote-intent="consult">
          {hiring ? 'Discuss your team' : 'Discuss your project'} <span aria-hidden="true">↗</span>
        </Link>
        <div className={s.art} aria-hidden="true">
          {hiring ? <><i/><i/><i/></> : <><b/><b/><b/></>}
        </div>
      </aside>
      <div className={s.entries}>
        <DirectoryLinks items={item.submenu} descriptions={descriptions} hiring={hiring}/>
        {hiring && <Link className={s.overview} href={item.path}>Explore all hire resources <span aria-hidden="true">→</span></Link>}
      </div>
    </div>
  );
}
