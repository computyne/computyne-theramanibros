'use client';
import React from 'react';
import s from './staffing.module.css';
const defaultGroups=[
 {label:'Service & scope',indices:[0,4,6]},
 {label:'Payroll & compliance',indices:[1,2,3,7]},
 {label:'Quality & systems',indices:[5,8,9]},
 {label:'Pricing & pilot',indices:[10,11]},
];
export default class StaffingFaq extends React.Component {
 constructor(props){super(props);this.state={active:0};this.tabs=[];}
 select(index,focus=false){this.setState({active:index},()=>{if(focus)this.tabs[index]?.focus({preventScroll:true});});}
 move(event,index){const n=(this.props.groups ?? defaultGroups).length;let next;if(event.key==='Home')next=0;else if(event.key==='End')next=n-1;else if(event.key==='ArrowRight')next=(index+1)%n;else if(event.key==='ArrowLeft')next=(index+n-1)%n;else return;event.preventDefault();this.select(next,true);}
 render(){const {items,groups=defaultGroups}=this.props,{active}=this.state;return <div className={s.faqTabs} data-staffing-faq>
 <div className={s.faqTabList} role="tablist" aria-label="FAQ categories" aria-orientation="horizontal">{groups.map((group,i)=><button key={group.label} type="button" role="tab" id={`staffing-faq-tab-${i}`} aria-controls={`staffing-faq-panel-${i}`} aria-selected={active===i} tabIndex={active===i?0:-1} ref={el=>{this.tabs[i]=el;}} onClick={()=>this.select(i)} onKeyDown={e=>this.move(e,i)}>{group.label}</button>)}</div>
 {groups.map((group,i)=><div key={group.label} className={s.faqPanel} id={`staffing-faq-panel-${i}`} role="tabpanel" aria-labelledby={`staffing-faq-tab-${i}`} hidden={active!==i} tabIndex={active===i?0:-1} data-staffing-faq-panel><span className={s.faqGroupLabel}>{group.label} / {group.indices.length} {group.indices.length===1?'question':'questions'}</span><div className={s.faqList}>{group.indices.map((j,k)=><details key={items[j].question} className={s.faqItem} name={`staffing-faq-group-${i}`} open={k===0?true:undefined}><summary id={`staffing-faq-question-${j}`}><span>{items[j].question}</span><span className={s.plus} aria-hidden="true"/></summary><div className={s.faqAnswer}><p>{items[j].answer}</p></div></details>)}</div></div>)}
 <noscript dangerouslySetInnerHTML={{__html:'<style>[data-staffing-faq-panel][hidden]{display:block!important}</style>'}}/>
 </div>;}
}
