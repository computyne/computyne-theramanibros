import { createElement } from 'react';
import BlogCalculator from './BlogCalculator';
import GuideChecklist from './GuideChecklist';
import GuidePanels from './GuidePanels';
import GuideComparison from './GuideComparison';
import ReviewCalculator from './ReviewCalculator';
import TaskCostCalculator from './TaskCostCalculator';
import Icon from '@/app/_data-services-shared/HireIcon';
const names = {class:'className',tabindex:'tabIndex',viewbox:'viewBox',patternunits:'patternUnits'};
const voidTags = new Set(['img','br','hr']);
const allowed = new Set('p li div strong td h3 section h2 tr ul span path a circle th rect svg details summary g h4 text h6 table thead tbody code line br em article h5 hr ol b blockquote ellipse defs pattern figure img i'.split(' '));
// Both bars in a row use the same scale. The text remains the accessible value.
function ComparisonRow({icon, cells}){
 const [label, ...values] = cells.map(cell => cell.children.join(''));
 const numbers = values.map(value => Number.parseFloat(value));
 const max = Math.max(...numbers);
 return <tr className={numbers[1] > numbers[0] ? 'metric-increase' : undefined}>
   <th scope="row"><span><Icon name={icon} size={20}/>{label}</span></th>
   {values.map((value, i) => <td key={i}>
     {value}
     {max > 0 && <span aria-hidden="true" className="metric-bar" style={{'--share': `${100 * numbers[i] / max}%`}}/>}
   </td>)}
 </tr>;
}
function render(n,key,path){
 if(typeof n==='string')return n;
 if(n.tag==='tr' && n.attrs['data-metric'])return <ComparisonRow key={key} icon={n.attrs['data-metric']} cells={n.children}/>;
 if(n.attrs['data-guide-panel'])return <GuidePanels key={key} node={n}/>;
 if(n.attrs['data-table']==='cost'){
   const readRow=row=>row.children.map(cell=>cell.children.join(''));
   const [head,body]=n.children;
   return <TaskCostCalculator key={key} headings={readRow(head.children[0])} rows={body.children.map(readRow)}/>;
 }
 if(n.attrs['data-blog-calculator']==='cv')return <BlogCalculator key={key}/>;
 if(n.attrs.class==='guide-checklist'){
   const groups=n.children.map(({children:[heading,list]})=>({
     title:heading.children.join(''),
     items:list.children.map(item=>item.children.join('')),
   }));
   return <GuideChecklist key={key} groups={groups}/>;
 }
 if(!allowed.has(n.tag))return null;
 const props={key};
 for(const [k,v] of Object.entries(n.attrs)){
  if(k==='style'||k.startsWith('on'))continue;
  if((k==='href'||k==='src')&&/^\s*(javascript|vbscript|data):/i.test(v))continue;
  if(n.tag==='a'&&k==='href'&&typeof v==='string'&&v.startsWith('#')){
   const target=v.slice(1);
   props.href=target ? path : '/blog';
   if(target)props['data-scroll-target']=target;
   continue;
  }
  const name=names[k] || (k.startsWith('aria-')||k.startsWith('data-')?k:k.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()));
  props[name]=v;
 }
 // Wide invoice diagrams can be scrolled independently on small screens.
 if (props.className === 'cptn-workflow' || props.className === 'modern-blog-section') {
   const diagram = n.children.find(child => child.tag === 'svg' && child.attrs.class?.includes('bl-diagram'));
   if (diagram) {
     props.role = 'region';
     props.tabIndex = 0;
     props['aria-label'] = diagram.attrs['aria-label'] || 'Invoice workflow';
   }
 }
 // Older articles carry only a contact link and a plain-text action.
 if(n.tag==='a' && props.href==='/contact-us' && !props['data-contact-page']){
   const label=n.children.filter(child=>typeof child==='string').join(' ');
   props['data-scroll-target']='quote-request';
   props['data-quote-intent'] ??= /pilot/i.test(label) ? 'pilot' : /quote/i.test(label) ? 'quote' : 'consult';
 }
 if(voidTags.has(n.tag))return createElement(n.tag,props);
 const element=createElement(n.tag,props,n.children.map((c,i)=>render(c,i,path)));
 if(n.tag==='table' && props['data-comparison']){
   return <div key={key} className="review-example">{element}<GuideComparison table={n}/></div>;
 }
 return element;
}
export default function BlogContentRenderer({nodes=[],path='/blog',example}){
  return nodes.map((n,i)=>{
    const kind = n.attrs?.['data-review-calculator'];
    if (!kind) return render(n,i,path);
    const table = nodes.find(node => node.attrs?.['data-comparison'] === kind);
    const rows = table.children[1].children.map(row => row.children.map(cell => cell.children.join('')));
    return <ReviewCalculator key={kind} kind={kind} id={n.attrs.id} title={n.children.join('')}
      rows={rows} example={example} transition={n.attrs['data-transition']}/>;
  });
}
