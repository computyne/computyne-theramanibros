import React from 'react';
import styles from './service.module.css';
import ServiceIcon from './ServiceIcon';

function Product({ type = 'shirt', colour = 'blue' }) {
  return <span className={`${styles.product} ${styles[colour]}`}><span className={styles[type]}><i/><b/></span></span>;
}
function Lines({ count=3 }) {return <span className={styles.lines}>{Array.from({length:count},(_,i)=><i key={i}/>)}</span>;}
function Chip({ kind, label, tone=0 }) {return <span className={styles.visualChip}><ServiceIcon kind={kind} tone={tone}/><span>{label}</span></span>;}

export function HeroGraphic(){return <div className={styles.heroGraphic} aria-hidden="true">
  <div className={styles.graphGrid}/><div className={styles.graphGlow}/><span className={styles.graphLabel}>CATALOGUE LIFECYCLE <small>Illustrative workflow</small></span>
  <div className={styles.heroScene}>
    <div className={`${styles.floatCard} ${styles.sourceCard}`}><ServiceIcon kind="file" tone={1}/><strong>Supplier feeds</strong><Lines/><span className={styles.miniStatus}>Source records</span></div>
    <div className={`${styles.floatCard} ${styles.assetsCard}`}><strong>Media assets</strong><div className={styles.productRow}><Product/><Product type="bag" colour="mint"/></div></div>
    <div className={styles.connectorLeft}/><div className={styles.connectorRight}/>
    <div className={styles.masterCard}><div className={styles.masterHead}><ServiceIcon kind="database" tone={2}/><div><strong>Master product record</strong><small>Approved taxonomy + attributes</small></div></div><div className={styles.masterBody}><Product/><div><small>Parent SKU</small><strong>JK-014</strong><span className={styles.swatches}><i/><i/><i/></span><Lines count={2}/></div></div><div className={styles.masterFields}><span>Variants</span><b>BLU / TAN</b><span>Category</span><b>Outerwear</b></div><div className={styles.validation}><span><i/> Category mapping approved</span><span><i/> Size guide · owner review</span></div></div>
    <div className={`${styles.floatCard} ${styles.storeCard}`}><strong>Web store</strong><div className={styles.channelProduct}><Product/><Lines count={2}/></div><span className={styles.miniStatus}>Mapped product fields</span></div>
    <div className={`${styles.floatCard} ${styles.marketCard}`}><strong>Marketplace</strong><div className={styles.channelProduct}><Product colour="amber"/><Lines count={2}/></div><span className={styles.miniStatus}>Channel rules applied</span></div>
    <div className={styles.plinth}><div className={styles.plinthTop}/><span>PIM</span><i/></div>
    <div className={styles.reviewCard}><ServiceIcon kind="check" tone={2}/><div><strong>Catalogue health log</strong><span>Mapping · Exceptions · Review</span></div></div>
  </div><div className={styles.graphFoot}><span>Source</span><span>Govern</span><span>Reconcile</span><span>Publish</span></div>
</div>}

const flow = {
  taxonomy:['Supplier categories','Attribute tree','Mapped taxonomy'],
  enrich:['Supplier fields','Normalised master','Approved attributes'],
  media:['Source assets','Image processing','Linked media'],
  maintain:['Change request','Review queue','Approved update'],
  migrate:['Legacy records','Field mapping','Reconciled export'],
  support:['Catalogue priorities','Delivery contact','Reviewed exceptions'],
  quality:['Source evidence','Field-level review','Accepted / held'],
  overview:['Source catalogue','Product master','Channel outputs'],
  faq:['Product taxonomy','Catalogue quality','Pilot scope'],
  engagement:['Sample records','Agreed scope','Reviewed deliverables'],
};
export function WorkflowGraphic({kind='overview', compact=false}) {
  const labels=flow[kind] || flow.overview;
  const icons=kind==='media'?['media','enrich','channels']:kind==='migrate'?['database','migrate','check']:kind==='support'?['file','support','check']:kind==='quality'?['file','shield','check']:kind==='faq'?['taxonomy','question','check']:kind==='maintain'?['file','maintain','check']:kind==='taxonomy'?['file','taxonomy','channels']:['file','database','check'];
  return <div className={`${styles.workflowGraphic} ${compact?styles.compactGraphic:''}`} aria-hidden="true"><div className={styles.workflowGrid}/><div className={styles.workflowStage}><div className={styles.stackBack}/><div className={styles.miniDoc}><ServiceIcon kind={icons[0]} tone={1}/><Lines/><span className={styles.docLabel}>{labels[0]}</span></div></div><span className={styles.flowConnector}/><div className={styles.workflowStage}><div className={styles.coreNode}><ServiceIcon kind={icons[1]} tone={2}/><span className={styles.docLabel}>{labels[1]}</span><div className={styles.nodeLights}><i/><i/><i/></div></div></div><span className={styles.flowConnector}/><div className={styles.workflowStage}><div className={styles.miniDoc}><ServiceIcon kind={icons[2]} tone={4}/><Lines/><span className={styles.docLabel}>{labels[2]}</span></div></div></div>;
}
export function OverviewGraphic(){return <div className={styles.overviewGraphic} aria-hidden="true"><div className={styles.overviewHeader}><span>PRODUCT MASTER</span><span className={styles.pill}>Illustrative record</span></div><div className={styles.overviewProduct}><div className={styles.productGallery}><Product/><div><Product colour="amber"/><Product type="bag" colour="mint"/></div></div><div className={styles.overviewData}><span className={styles.smallCaps}>PRODUCT FAMILY</span><strong>JK-014</strong><span>Apparel / Outerwear</span><div className={styles.swatches}><i/><i/><i/></div><Lines count={4}/><Chip kind="taxonomy" label="Parent–child variants" tone={3}/><Chip kind="check" label="Approved attributes" tone={2}/></div></div><WorkflowGraphic kind="overview" compact/></div>}
