'use client';
import {Fragment, useRef, useState} from 'react';
import Link from 'next/link';
import Icon from './CatalogIcon';
import s from './catalog.module.css';

const previews = [
  ['PRODUCT STRUCTURE', 'Audio', 'Headphones', 'Colour variants'],
  ['PRODUCT MASTER', 'Specifications', 'Approved copy', 'Complete attributes'],
  ['ASSET LIBRARY', 'Product image', 'Variant match', 'Channel format'],
  ['CONTROLLED UPDATES', 'Approved source', 'Scheduled changes', 'Current listings'],
  ['CATALOG MAPPING', 'Source fields', 'Target structure', 'Reconciled records'],
];
function ProductPreview({index}) {
  const labels = previews[index];
  return <div className={s.productPreview} aria-hidden="true"><span>{labels[0]}</span><div className={s.previewProduct}><Icon name="headphones"/><span className={s.previewScan}/></div><div className={s.variantSwatches}><i/><i/><i/></div><div className={s.previewFields}>{labels.slice(1).map((label, i) => <div key={label}><b>{label}</b><span><i/>{i === 2 && <Icon name="check"/>}</span></div>)}</div><small>Illustrative catalog structure</small></div>;
}
function PanelContent({item, index}) {
  return <><div className={s.solutionBody}><div className={s.solutionTitle}><Icon name={item.icon}/><h3>{item.title}</h3></div><p>{item.description}</p><ul className={s.solutionBullets}>{item.bullets.map(text => <li key={text}><Icon name="check"/><span>{text}</span></li>)}</ul>{item.href && <span className={s.solutionLink}>Explore {item.linkLabel}</span>}</div><ProductPreview index={index}/></>;
}
export default function CatalogSolutions({items, sourceGroups}) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  function move(event, index) {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + items.length - 1) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else return;
    event.preventDefault(); setActive(next); tabs.current[next]?.focus();
  }
  return <div className={s.solutionsWorkspace}><div className={s.solutionsRail} role="tablist" aria-label="Catalog management solutions" aria-orientation="vertical">{items.map((item, i) => <Fragment key={item.id}>{(i === 0 || i === 3) && <span className={s.railGroup}>{sourceGroups[i === 0 ? 0 : 1]}</span>}<button type="button" role="tab" id={`catalog-solution-tab-${i}`} aria-selected={active === i} aria-controls={`catalog-solution-panel-${i}`} tabIndex={active === i ? 0 : -1} ref={el => {tabs.current[i] = el;}} onClick={() => setActive(i)} onKeyDown={event => move(event, i)}><Icon name={item.icon}/><span>{item.title}</span><span className={s.tabIndicator} aria-hidden="true"/></button></Fragment>)}</div><div className={s.solutionPanels}>{items.map((item, i) => <section data-cp-compact-panel key={item.id} role="tabpanel" id={`catalog-solution-panel-${i}`} aria-labelledby={`catalog-solution-tab-${i}`} hidden={active !== i} tabIndex={item.href ? undefined : 0} className={s.solutionPanel}>{item.href ? <Link className={s.solutionCard} href={item.href} aria-label={`${item.title}: ${item.linkLabel}`}><PanelContent item={item} index={i}/></Link> : <div className={s.solutionCard}><PanelContent item={item} index={i}/></div>}</section>)}</div></div>;
}
