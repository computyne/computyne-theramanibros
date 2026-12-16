'use client';

import React from 'react';
import s from './labelling.module.css';

const groups = [
 {label:'Service & scope',indices:[0,5,7,8]},
 {label:'Quality & security',indices:[2,4,11]},
 {label:'Delivery & formats',indices:[1,3,6]},
 {label:'Pricing & pilot',indices:[9,10]},
];

export default class LabellingFaq extends React.Component {
  constructor(props){super(props);this.state={active:0};this.tabs=[];}
  select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
  move(event,index){let next;if(event.key==='Home')next=0;else if(event.key==='End')next=groups.length-1;else if(event.key==='ArrowRight')next=(index+1)%groups.length;else if(event.key==='ArrowLeft')next=(index+groups.length-1)%groups.length;else return;event.preventDefault();this.select(next,true);}
  render(){const {items}=this.props,{active}=this.state;
  return <div className={s.faqTabs} data-labelling-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-labelling-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`labelling-faq-tab-${i}`} aria-controls={`labelling-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={event=>this.move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`labelling-faq-panel-${i}`} role="tabpanel" aria-labelledby={`labelling-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-labelling-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`labelling-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-labelling-faq-panel][hidden]{display:block!important}</style>`}}/>
  </div>;
  }
}
