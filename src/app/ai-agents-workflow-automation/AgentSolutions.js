'use client';

import React from 'react';
import Link from 'next/link';
import EnquiryButton from './EnquiryButton';
import Icon from './AgentIcon';
import {serviceVisuals, Tile} from './AgentGraphics';
import s from './agent.module.css';

// Every panel is rendered on the server, including its description and link.
// The client only changes which panel is visible. No service copy is fetched on click.
export default class AgentSolutions extends React.Component {
  constructor(props){super(props);this.state={active:0,horizontal:false};this.tabs=[];this.media=null;this.updateMedia=()=>this.setState({horizontal:this.media.matches});}
  componentDidMount(){this.media=window.matchMedia('(max-width: 1000px)');this.updateMedia();if(this.media.addEventListener)this.media.addEventListener('change',this.updateMedia);else this.media.addListener(this.updateMedia);}
  componentWillUnmount(){if(this.media?.removeEventListener)this.media.removeEventListener('change',this.updateMedia);else this.media?.removeListener(this.updateMedia);}
  select(index,focus=false){this.setState({active:index},()=>{if(focus){this.tabs[index]?.focus({preventScroll:true});if(this.state.horizontal)this.tabs[index]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});}});try{(window.dataLayer=window.dataLayer||[]).push({event:'ai_agent_service_tab_select',service:this.props.items[index].title,page_path:'/ai-agents-workflow-automation'});}catch{}}
  move(event,index){const n=this.props.items.length,horizontal=this.state.horizontal;let next=index;if(event.key==='Home')next=0;else if(event.key==='End')next=n-1;else if(event.key===(horizontal?'ArrowRight':'ArrowDown'))next=(index+1)%n;else if(event.key===(horizontal?'ArrowLeft':'ArrowUp'))next=(index+n-1)%n;else return;event.preventDefault();this.select(next,true);}
  trackLink(item) {
    try {
      (window.dataLayer = window.dataLayer || []).push({
        event: 'ai_agent_service_click', service: item.title, destination: item.href,
      });
    } catch {}
  }

  render(){const {items}=this.props,{active,horizontal}=this.state;const count=String(items.length).padStart(2,'0');return <div data-cp-solution-workspace className={s.solutionsWorkspace} data-ai-agent-service-workspace>
    
    <div data-cp-solution-nav className={s.solutionsNavigation} data-ai-agent-service-tabs>
      <div data-cp-rail-heading className={s.railHeading}><span>EXPLORE OUR SERVICES</span><span>{count}</span></div>
      <div data-cp-solution-rail className={s.solutionsRail} role="tablist" aria-label="AI agent and workflow automation services" aria-orientation={horizontal ? 'horizontal' : 'vertical'}>
        {items.map((item, i) => <button key={item.title} type="button" role="tab"
          id={`ai-agent-service-tab-${i}`} aria-controls={`ai-agent-service-panel-${i}`} aria-selected={active === i}
          tabIndex={active === i ? 0 : -1} ref={el => { this.tabs[i] = el; }}
          onClick={() => this.select(i)} onKeyDown={event => this.move(event, i)}>
          <span className={s.railIcon}><Icon name={serviceVisuals[i][0]} size={20}/></span>
          <span className={s.railText}>{item.title}</span>
          <span data-cp-rail-arrow className={s.railArrow} aria-hidden="true"><Icon name="arrow" size={15}/></span>
        </button>)}
      </div>
      <div data-cp-rail-hint className={s.railHint}>{horizontal ? 'Swipe or scroll to explore all service options.' : 'Select a service to explore its scope.'}</div>
    </div>
    <div data-cp-solution-panels className={s.solutionPanels}>
      {items.map((item, i) => {
        const [icon, , from, step, to] = serviceVisuals[i];
        return <article data-cp-solution-panel data-cp-compact-panel key={item.title} role="tabpanel" id={`ai-agent-service-panel-${i}`} aria-labelledby={`ai-agent-service-tab-${i}`}
          hidden={active !== i} tabIndex={active === i ? 0 : -1} data-ai-agent-service-panel className={s.solutionPanel}>
          <div data-cp-solution-title className={s.solutionTitle}>
            <Tile name={icon} index={i} size={24}/>
            <div className={s.solutionTitleText}><span>{'CONTROLLED WORKFLOW AUTOMATION'}</span><h3>{item.title}</h3></div>
            <span data-cp-solution-index className={s.solutionIndex}>{String(i + 1).padStart(2, '0')} / {count}</span>
          </div>
          <p data-cp-solution-description className={s.solutionDescription}>{item.text}</p>
          {item.bullets.length>0&&<ul data-cp-solution-bullets className={s.checkList}>{item.bullets.map(text => <li key={text}><Icon name="check" size={15}/><span>{text}</span></li>)}</ul>}
          {item.cta&&<div className={s.actions}><EnquiryButton intent="consult">{item.cta}</EnquiryButton></div>}
          {item.relatedText&&<p className={s.solutionRelated}>{item.relatedText}</p>}{item.href && <Link className={`${s.explore} ${s.solutionExplore}`} href={item.href} onClick={() => this.trackLink(item)}>{item.link}<Icon name="arrow" size={17}/></Link>}
          {<div data-cp-solution-flow className={s.solutionFlow} aria-hidden="true">
            {[from, step, to].map((label, j) => <div key={label}>
              <Tile name={j === 0 ? 'entry' : j === 1 ? icon : 'verify'} index={i} size={17}/><span>{label}</span>
              {j < 2 && <span className={s.flowArrow}><Icon name="arrow" size={15}/></span>}
            </div>)}
          </div>}
        </article>;
      })}
    </div>
    <noscript dangerouslySetInnerHTML={{__html:`<style>[data-ai-agent-service-panel][hidden]{display:flex!important}</style>`}}/>
  </div>;
  }
}

// Compact technology and integration tabs: all table content is present at initial render.
export class AgentDataTabs extends React.Component {
 constructor(props){super(props);this.state={active:0};this.tabs=[];}
 select(i,focus=false){this.setState({active:i},()=>{if(focus){this.tabs[i]?.focus({preventScroll:true});this.tabs[i]?.scrollIntoView({block:'nearest',inline:'nearest'});}});}
 move(e,i){let n=this.props.groups.length,k;if(e.key==='ArrowRight')k=(i+1)%n;else if(e.key==='ArrowLeft')k=(i+n-1)%n;else if(e.key==='Home')k=0;else if(e.key==='End')k=n-1;else return;e.preventDefault();this.select(k,true);}
 render(){const {groups,id,label}=this.props;return <div className={s.agentDataTabs}><div role="tablist" aria-label={label} aria-orientation="horizontal" className={s.agentDataTabRail}>{groups.map((g,i)=><button key={g.label} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={this.state.active===i} tabIndex={this.state.active===i?0:-1} ref={el=>this.tabs[i]=el} onClick={()=>this.select(i)} onKeyDown={e=>this.move(e,i)}>{g.label}</button>)}</div>{groups.map((g,i)=><div data-cp-solution-panel key={g.label} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} hidden={this.state.active!==i} data-ai-agent-data-panel tabIndex={this.state.active===i?0:-1} className={s.agentDataPanel}>{g.title&&<h3>{g.title}</h3>}{g.intro&&<p>{g.intro}</p>}{g.subtitle&&<p className={s.agentTableCaption}>{g.subtitle}</p>}<div className={s.aMatrix}><table><thead><tr>{g.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{g.rows.map(row=><tr key={row[0]}>{row.map((v,j)=>j===0?<th key={j} scope="row" data-label={g.headers[j]}>{v}</th>:<td key={j} data-label={g.headers[j]}>{v}</td>)}</tr>)}</tbody></table></div></div>)}<noscript dangerouslySetInnerHTML={{__html:'<style>[data-ai-agent-data-panel][hidden][role="tabpanel"]{display:block!important}</style>'}}/></div>;}
}
