import Icon from './ListingIcon';
import { Tile } from './ListingGraphics';
import s from './listing.module.css';

const environments = [
  ['building', 'MLS platforms and regional systems in the United States.'],
  ['globe', 'Residential property portals in the United States.'],
  ['store', 'Commercial property listing and research platforms.'],
  ['home', 'Residential property portals in the United Kingdom.'],
  ['globe', 'Property portals in Australia and Canada.'],
  ['database', 'Customer and property record management environments.'],
  ['layers', 'Property management and rental record systems.'],
];
const tones = ['teal', 'blue', 'orange', 'violet', 'green', 'gold', 'blue'];

function PlatformExplorer({ platforms }) {
  return <div data-cp-grid className={s.platformCards} aria-label="MLS, portal and CRM environments">
    {platforms.map(([name, examples], i) => <article data-cp-card key={name} className={`${s.platformCard} ${s[tones[i]]}`}>
      <div className={s.platformCardHead}><Tile name={environments[i][0]} index={i} size={27}/><div className={s.platformCardArt} aria-hidden="true"><i/><i/><i/><Icon name={environments[i][0]} size={45}/></div><span className={s.platformCardIndex}>{String(i+1).padStart(2,'0')}</span></div>
      <div className={s.platformCardBody}><h3>{name}</h3><p>{environments[i][1]}</p><div className={s.platformCardExamples}><span>Platform examples</span><ul>{examples.split(/[,;]\s*/).map(example=><li key={example}>{example}</li>)}</ul></div></div>
    </article>)}
  </div>;
}

const inputIcons = ['po', 'image', 'tag', 'verify'];
const outputIcons = ['entry', 'image', 'database', 'chart'];
const outputTones = [1, 2, 3, 4];
function HandoffList({ pairs, output = false }) {
  return <div className={s.handoffListCard}>
    <div className={s.handoffListHeading}><Tile name={output ? 'layers' : 'po'} index={output ? 4 : 0} size={23}/><h4>{output ? 'Typical outputs' : 'Typical inputs'}</h4></div>
    <ul>{pairs.map((pair, i) => <li key={pair[output ? 1 : 0]}><Tile name={output ? outputIcons[i] : inputIcons[i]} index={output ? outputTones[i] : i} size={19}/><p>{pair[output ? 1 : 0]}</p></li>)}</ul>
  </div>;
}

export default function ListingDelivery({ delivery }) {
  return <>
    <PlatformExplorer platforms={delivery.platforms}/>
    <div className={s.handoffWorkspace}>
      <div className={s.handoffBanner}>
        <div><span className={s.handoffKicker}>PROPERTY LISTING HANDOFF</span><h3>{delivery.inputsTitle}</h3></div>
        <ol className={s.handoffSteps} aria-label="Property listing handoff workflow">
          {[['po', 'Source brief'], ['verify', 'Map & check'], ['monitor', 'Prepared listing']].map(([icon, label], i) => <li key={label}><Tile name={icon} index={i} size={24}/><span>{label}</span>{i < 2 && <span className={s.handoffStepArrow}><Icon name="arrow" size={20}/></span>}</li>)}
        </ol>
      </div>
      <div className={s.handoffLists}>
        <HandoffList pairs={delivery.pairs}/>
        <div className={s.handoffConnector} aria-hidden="true"><Icon name="arrow" size={23}/></div>
        <HandoffList pairs={delivery.pairs} output/>
      </div>
    </div>
    <div className={s.handoffNote}><Icon name="help" size={19}/><p>{delivery.note}</p></div>
  </>;
}
