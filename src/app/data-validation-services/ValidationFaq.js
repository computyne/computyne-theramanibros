'use client';

import React from 'react';
import s from './validation.module.css';

const groups = [
 {label:'Service & scope',indices:[0,1,2]},
 {label:'Process & scale',indices:[3,4,5,6]},
 {label:'Security & delivery',indices:[7,8,9,11]},
 {label:'Pricing',indices:[10]},
];

export default class ValidationFaq extends React.Component {
  constructor(props){super(props);this.state={active:0};this.tabs=[];}
  select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
  move(event,index){let next;if(event.key==='Home')next=0;else if(event.key==='End')next=groups.length-1;else if(event.key==='ArrowRight')next=(index+1)%groups.length;else if(event.key==='ArrowLeft')next=(index+groups.length-1)%groups.length;else return;event.preventDefault();this.select(next,true);}
  render(){const {items}=this.props,{active}=this.state;
  return <div className={s.faqTabs} data-validation-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-validation-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`validation-faq-tab-${i}`} aria-controls={`validation-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={event=>this.move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`validation-faq-panel-${i}`} role="tabpanel" aria-labelledby={`validation-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-validation-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`validation-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-validation-faq-panel][hidden]{display:block!important}</style>`}}/>
  </div>;
  }
}
