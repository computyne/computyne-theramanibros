'use client';

import React from 'react';
import s from './hire.module.css';

const groups = [
 {label:'Roles & fit',indices:[0,3,4,9]},
 {label:'Pricing & pilots',indices:[1,7,8]},
 {label:'Onboarding & scaling',indices:[2,6,10]},
 {label:'Security & quality',indices:[5,11]},
];

export default class HireFaq extends React.Component {
  constructor(props){super(props);this.state={active:0};this.tabs=[];}
  select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
  move(event,index){let next;if(event.key==='Home')next=0;else if(event.key==='End')next=groups.length-1;else if(event.key==='ArrowRight')next=(index+1)%groups.length;else if(event.key==='ArrowLeft')next=(index+groups.length-1)%groups.length;else return;event.preventDefault();this.select(next,true);}
  render(){const {items}=this.props,{active}=this.state;
  return <div className={s.faqTabs} data-hire-resources-faq>
    
    <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal" data-hire-resources-faq-tabs>
      {groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`hire-resources-faq-tab-${i}`} aria-controls={`hire-resources-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={event=>this.move(event,i)}>{group.label}</button>)}
    </div>
    {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`hire-resources-faq-panel-${i}`} role="tabpanel" aria-labelledby={`hire-resources-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-hire-resources-faq-panel>
      <span className={s.faqGroupLabel}>{group.label} / {group.indices.length} questions</span>
      <div className={s.faqList}>{group.indices.map((index,j)=><details key={items[index].question} name={`hire-resources-faq-group-${i}`} open={j===0?true:undefined}><summary><h3>{items[index].question}</h3><span aria-hidden="true"/></summary><p>{items[index].answer}</p></details>)}</div>
    </div>)}
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-hire-resources-faq-panel][hidden]{display:block!important}</style>`}}/>
  </div>;
  }
}
