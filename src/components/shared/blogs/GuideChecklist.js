"use client";

import {useState} from "react";

export default function GuideChecklist({groups}) {
  const [done, setDone] = useState([]);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  return <div className="guide-checklist">
    <div className="guide-progress">
      <progress aria-label="Checklist progress" value={done.length} max={total}/>
      <output aria-live="polite">{done.length} / {total}</output>
      <button type="button" disabled={!done.length} onClick={() => setDone([])}>Reset</button>
    </div>
    {groups.map(({title, items}) => <fieldset key={title}>
      <legend>{title}</legend>
      {items.map(text => <label key={text}>
        <input type="checkbox" checked={done.includes(text)} onChange={event => {
          const checked = event.target.checked;
          setDone(previous => checked ? [...previous, text] : previous.filter(item => item !== text));
        }}/>
        <span>{text}</span>
      </label>)}
    </fieldset>)}
  </div>;
}
