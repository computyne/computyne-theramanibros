'use client';
import React from 'react';
import styles from './service.module.css';
import { WorkflowGraphic } from './ServiceGraphics';
import EnquiryButton from './EnquiryButton';
const groups=[{title:'Fundamentals',indices:[0,1,2]},{title:'Systems & updates',indices:[3,4,5]},{title:'Quality & delivery',indices:[6,7,8,9]},{title:'Pricing & pilot',indices:[10,11]}];
export default class ServiceFaq extends React.Component {
  constructor(props){super(props);this.state={active:0};}
  select(i,focus=false){this.setState({active:i},()=>{if(focus)document.getElementById(`catalogue-faq-tab-${i}`)?.focus();});}
  key(e,i){const n=groups.length;const next={ArrowRight:(i+1)%n,ArrowDown:(i+1)%n,ArrowLeft:(i+n-1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[e.key];if(next!==undefined){e.preventDefault();this.select(next,true);}}
  render(){const {items}=this.props;const {active}=this.state;return <section id="catalogue-faq" className={styles.section} aria-labelledby="catalogue-faq-title"><div className={`${styles.container} ${styles.faqLayout}`}><div><p data-cp-label className={styles.eyebrow}>Frequently asked questions</p><h2 id="catalogue-faq-title">Frequently asked questions — catalogue management</h2><p>Catalogue fundamentals, delivery and commercial scope.</p><WorkflowGraphic kind="faq"/><EnquiryButton type="Discuss Your Requirements">Discuss Your Requirements</EnquiryButton></div><div data-catalogue-faq="true" className={styles.faqBody}><div role="tablist" aria-label="FAQ categories" className={styles.faqTabs}>{groups.map((g,i)=><button type="button" role="tab" id={`catalogue-faq-tab-${i}`} aria-controls={`catalogue-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} onClick={()=>this.select(i)} onKeyDown={e=>this.key(e,i)} key={g.title}>{g.title}</button>)}</div>{groups.map((g,i)=><div role="tabpanel" id={`catalogue-faq-panel-${i}`} aria-labelledby={`catalogue-faq-tab-${i}`} hidden={active!==i} tabIndex={0} key={g.title} className={styles.faqPanel}>{g.indices.map(idx=><details key={items[idx].question} className={styles.faqItem}><summary>{items[idx].question}<span aria-hidden="true" className={styles.plus}/></summary><p>{items[idx].answer}</p></details>)}</div>)}<noscript dangerouslySetInnerHTML={{__html:`<style>[data-catalogue-faq] [role="tabpanel"][hidden]{display:block!important}</style>`}}/></div></div></section>;}
}
