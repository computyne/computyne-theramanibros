'use client';
import React from 'react';
import styles from './service.module.css';
import ServiceIcon from './ServiceIcon';
import { WorkflowGraphic } from './ServiceGraphics';
import EnquiryButton from './EnquiryButton';

const destinations={taxonomy:['/data-management-services','Explore Data Management'],enrich:['/data-enrichment-services','Explore Data Enrichment'],media:['/ecommerce-product-data-entry-services','Explore Product Data Entry'],maintain:['/data-validation-services','Explore Data Validation'],migrate:['/data-standardization-services','Explore Data Standardisation']};
const labels=['Structure & index','Enrich & normalise','Process media','Maintain & update','Map & reconcile','Coordinate support'];
export default class ServiceSolutions extends React.Component {
  constructor(props){super(props);this.state={active:0};}
  select(i,focus=false){this.setState({active:i},()=>{if(focus)document.getElementById(`catalogue-solution-tab-${i}`)?.focus();});}
  key(event,i){const len=this.props.data.items.length;const next={ArrowDown:(i+1)%len,ArrowRight:(i+1)%len,ArrowUp:(i+len-1)%len,ArrowLeft:(i+len-1)%len,Home:0,End:len-1}[event.key];if(next!==undefined){event.preventDefault();this.select(next,true);}}
  render(){const {data}=this.props; const {active}=this.state;return <section id="catalogue-solutions" className={`${styles.section} ${styles.tint}`} aria-labelledby="catalogue-solutions-title"><div className={styles.container}>
    <div className={styles.sectionSplit}><div><p data-cp-label className={styles.eyebrow}>Our solutions</p><h2 id="catalogue-solutions-title">{data.title}</h2></div><p>{data.intro}</p></div>
    <div className={styles.explorer} data-catalogue-solutions="true"><div className={styles.tabNav} role="tablist" aria-label="Catalogue management services">{data.items.map((item,i)=><button key={item.kind} type="button" id={`catalogue-solution-tab-${i}`} role="tab" aria-selected={active===i} aria-controls={`catalogue-solution-panel-${i}`} tabIndex={active===i?0:-1} className={styles.solutionTab} onClick={()=>this.select(i)} onKeyDown={e=>this.key(e,i)}><ServiceIcon kind={item.kind} tone={i}/><span>{item.title}</span><span className={styles.tabNumber}>{String(i+1).padStart(2,'0')}</span></button>)}</div>
    <div className={styles.panelShell}>{data.items.map((item,i)=><article data-cp-compact-panel key={item.kind} id={`catalogue-solution-panel-${i}`} role="tabpanel" aria-labelledby={`catalogue-solution-tab-${i}`} hidden={active!==i} tabIndex={0} className={styles.solutionPanel}><div className={styles.panelIntro}><div><p data-cp-label className={styles.eyebrow}>{i>=2&&i<=4?data.groupTitle:labels[i]} <span> / {String(i+1).padStart(2,'0')} of {data.items.length}</span></p><h3>{item.title}</h3><p>{item.text}</p></div><ServiceIcon kind={item.kind} tone={i}/></div><WorkflowGraphic kind={item.kind}/>{item.bullets.length>0&&<ul className={styles.solutionBullets}>{item.bullets.map(b=><li key={b}><ServiceIcon kind="check" bare/>{b}</li>)}</ul>}{destinations[item.kind]?<a className={styles.textLink} href={destinations[item.kind][0]}>{destinations[item.kind][1]} <ServiceIcon kind="arrow" bare/></a>:<EnquiryButton type="Discuss Your Requirements">{data.supportCta}</EnquiryButton>}</article>)}</div></div>
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-catalogue-solutions] [role="tabpanel"][hidden]{display:block!important;margin-bottom:16px}</style>`}}/>
  </div></section>;}
}
