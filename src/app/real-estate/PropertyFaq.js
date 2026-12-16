'use client';
import React from 'react';
import s from './property.module.css';
const groups=[
 {label:'Service & scope',indices:[0,1,2,6]},
 {label:'Quality & security',indices:[3,8,9]},
 {label:'Delivery & systems',indices:[4,5,7]},
 {label:'Pricing & pilot',indices:[10,11]},
];
export default class PropertyFaq extends React.Component {
 constructor(props){super(props);this.state={active:0};this.tabs=[];}
 select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
 move(event,index){const n=groups.length;let next;if(event.key==='Home')next=0;else if(event.key==='End')next=n-1;else if(event.key==='ArrowRight')next=(index+1)%n;else if(event.key==='ArrowLeft')next=(index+n-1)%n;else return;event.preventDefault();this.select(next,true);}
 render(){const {items}=this.props,{active}=this.state;return <div className={s.faqTabs} data-property-faq>
 <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal">{groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`property-faq-tab-${i}`} aria-controls={`property-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={e=>this.move(e,i)}>{group.label}</button>)}</div>
 {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`property-faq-panel-${i}`} role="tabpanel" aria-labelledby={`property-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-property-faq-panel><span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span><div className={s.faqList}>{group.indices.map((j,k)=><details key={items[j].question} className={s.faqItem} name={`property-faq-group-${i}`} open={k===0?true:undefined}><summary id={`property-faq-question-${j}`}><span>{items[j].question}</span><span className={s.plus} aria-hidden="true"/></summary><div className={s.faqAnswer}><p>{items[j].answer}</p></div></details>)}</div></div>)}
 <noscript dangerouslySetInnerHTML={{__html:'<style>[data-property-faq-panel][hidden]{display:block!important}</style>'}}/>
 </div>;}
}
