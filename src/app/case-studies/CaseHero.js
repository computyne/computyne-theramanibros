"use client";

import {useState} from "react";
import StoryCover, {Arrow} from "./StoryCover";
import s from "./story.module.css";

export default function CaseHero({studies}) {
  const [index, setIndex] = useState(0);
  const count = studies.length;
  if (!count) return <h1>Case studies</h1>;
  const step = direction => setIndex(i => (i + direction + count) % count);
  return <StoryCover item={studies[index]} controls={
    <div className={s.controls} role="group" aria-label="Featured case navigation">
      <button type="button" onClick={()=>step(-1)} aria-label="Previous case study"><Arrow direction="left"/></button>
      <span>{String(index+1).padStart(2,"0")}</span>
      <i aria-hidden="true"><b style={{width: `${100*(index+1)/count}%`}}/></i>
      <span>{count}</span>
      <button type="button" onClick={()=>step(1)} aria-label="Next case study"><Arrow/></button>
    </div>
  }/>;
}
