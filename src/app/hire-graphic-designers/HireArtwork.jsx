import Icon from "../_hire-shared/HireIcon";
import s from "../_hire-shared/design.module.css";

export function HireHeroBackdrop(){return <div className={`${s.heroBackdrop} ${s.hireBackdrop}`} aria-hidden="true"/>;}

// All samples below are original CSS illustrations, not client portfolio work.
function Poster({variant=""}){return <div className={`${s.creativePoster} ${variant?s[variant]:""}`}><span className={s.posterBrand}><i/> FORMA<span> / STUDIO</span></span><div className={s.posterGeometry}><i/><i/><i/></div><div className={s.posterWords}>Make it<br/>distinct<span>.</span></div><div className={s.posterFooter}><span>DESIGN SYSTEM / 01</span><Icon name="arrow" size={13}/></div></div>;}
export function HireHeroArt(){
 return <figure className={s.creativeHeroArt} aria-hidden="true">
  <div className={s.staffBar}><span className={s.artLogo}><Icon name="design" size={22}/></span><div><strong>Creative production studio</strong><small>Brand workspace</small></div><span className={s.artTag}>DESIGN / EDIT / EXPORT</span></div>
  <div className={s.creativeStudio}>
   <div className={s.studioBrief}><div><Icon name="brief" size={18}/><b>Creative brief</b></div><span>Brand kit</span><span>Asset specs</span><span>Approved copy</span></div>
   <div className={s.studioEditor}>
    <div className={s.editorTools}><Icon name="design" size={18}/><Icon name="entry" size={18}/><span className={s.typeTool}>T</span><Icon name="spark" size={18}/><Icon name="research" size={18}/></div>
    <div className={s.editorMain}><div className={s.editorTitle}><span>Campaign concept / 01</span><span>ARTBOARD</span></div><div className={s.artboard}><Poster/><div className={s.artboardHandles}><i/><i/><i/><i/></div></div><div className={s.editorCaption}><span>Brand-aligned composition</span><Icon name="check" size={15}/></div></div>
    <div className={s.editorInspector}><small>BRAND KIT</small><div className={s.brandSwatches}><i/><i/><i/><i/></div><small>TYPE SYSTEM</small><strong>Aa</strong><span>Heading / Body</span><div className={s.layerStack}><small>LAYERS</small>{["Identity","Headline","Artwork"].map(t=><div key={t}><Icon name="check" size={11}/>{t}</div>)}</div></div>
   </div>
   <div className={s.creativeExport}><div><span><Icon name="review" size={17}/> Review &amp; adapt</span><small>Brand · Format · Approval</small></div><Icon name="arrow" size={18}/><div><span><Icon name="handover" size={17}/> Ready to deliver</span><small>Digital · Print · Editable files</small></div></div>
  </div>
 </figure>;
}
function ProductImage({before=false}){return <div className={`${s.productSample} ${before?s.productBefore:s.productAfter}`}><div className={s.sampleBottle}><i/><div><strong>FORMA</strong><span>STUDIO</span><b>01</b></div></div><span>{before?"Source crop":"Edited asset"}</span>{!before&&<div className={s.productCorner}><Icon name="check" size={14}/></div>}</div>}
export function HireOverviewArt(){return <figure className={`${s.overviewArt} ${s.creativeOverview}`} aria-hidden="true"><div className={s.staffBar}><span className={s.artLogo}><Icon name="spark" size={22}/></span><div><strong>Image editing &amp; asset review</strong></div></div><div className={s.reviewStudio}>
 <div className={s.reviewTitle}><div><small>PRODUCT IMAGE / 01</small><strong>From source photo to clean product visual</strong></div><span>EXAMPLE</span></div>
 <div className={s.productPair}><ProductImage before/><span className={s.productArrow}><Icon name="arrow" size={20}/></span><ProductImage/></div>
 <div className={s.reviewSpecs}>{[["Background","Clean white"],["Colour","Reference matched"],["Crop","Consistent framing"]].map(([a,b])=><div key={a}><Icon name="check" size={15}/><span>{a}<strong>{b}</strong></span></div>)}</div>
 <div className={s.reviewExport}><Icon name="document" size={21}/><div><strong>Deliver with the agreed specifications</strong><small>Editable source · Channel-ready export · Version naming</small></div><Icon name="review" size={20}/></div>
 </div></figure>}
export function RecordArt({type,large=false}){
 const info={cart:["Product assets","SKU alignment","Listing checks"],document:["Source content","Formatted files","Layout review"],entry:["Product details","Structured data","Field checks"],research:["Market brief","Source findings","Evidence review"],assistant:["Task brief","Creative support","Handover"]}[type]||["Creative brief","Design output","Review"];
 return <figure className={`${large?s.caseArt:s.relatedArt} ${s.recordArt} ${large?s.largeRecord:""}`} aria-hidden="true"><div className={s.recordCanvas}><div className={s.recordMini}><Icon name={type} size={large?33:25}/><span>{info[0]}</span></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="list" size={large?33:25}/><span>{info[1]}</span><span className={s.miniLines}/></div><Icon name="arrow" size={16}/><div className={s.recordMini}><Icon name="review" size={large?33:25}/><span>{info[2]}</span></div></div></figure>;
}
