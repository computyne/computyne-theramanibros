'use client';

import React from 'react';
import s from './textAnnotation.module.css';

const groups = [
 {label:'Service & scope',indices:[0,2,8,10]},
 {label:'Quality & security',indices:[1,3]},
 {label:'Delivery & formats',indices:[4,5,6,9]},
 {label:'Pricing & pilot',indices:[7,11]},
];

export default class TextAnnotationFaq extends React.Component {
  constructor(props){super(props);this.state={active:0};this.tabs=[];}
  select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
  move(event,index){let next;if(event.key==='Home')next=0;else if(event.key==='End')next=groups.length-1;else if(event.key==='ArrowRight')next=(index+1)%groups.length;else if(event.key==='ArrowLeft')next=(index+groups.length-1)%groups.length;else return;event.preventDefault();this.select(next,true);}
  render(){const {items}=this.props,{active}=this.state;
  return <div className={s.faqTabs} data-text-annotation-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-text-annotation-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`text-annotation-faq-tab-${i}`} aria-controls={`text-annotation-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={event=>this.move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`text-annotation-faq-panel-${i}`} role="tabpanel" aria-labelledby={`text-annotation-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-text-annotation-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`text-annotation-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-text-annotation-faq-panel][hidden]{display:block!important}</style>`}}/>
  </div>;
  }
}
