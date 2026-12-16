"use client";

import { useState } from "react";
import s from "./propertyPage.module.css";

const examples = [
  {
    type: "Residential",
    address: "12 Willow Lane",
    parcel: "WL-042",
    fields: [["Asking price", "$425,000"], ["Recorded sale", "$418,000"], ["Floor area", "1,850 sq ft"], ["Sale date", "16 Apr 2026"]],
    source: "MLS listing and county sale record",
  },
  {
    type: "Commercial",
    address: "8 Riverside Park",
    parcel: "RP-018",
    fields: [["Asking rent", "$24 / sq ft / yr"], ["Lease type", "Triple net"], ["Floor area", "9,600 sq ft"], ["Listed on", "10 Mar 2026"]],
    source: "Leasing brochure and parcel register",
  },
];

// Top-down cadastral sketch. The selected footprint changes with the record.
function ParcelMap({ commercial }) {
  return (
    <svg viewBox="0 0 640 230" className={s.parcels} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="lots" width="184" height="150" patternUnits="userSpaceOnUse" x="229" y="36">
          <rect width="184" height="150" fill="#fffef7"/>
          <path d="M0 140h184M174 0v150" stroke="#d2e2df" strokeWidth="1.6" strokeDasharray="6 6" />
          <rect x="1" y="1" width="162" height="128" rx="7" fill="#deede5" stroke="#bfd9d3"/>
          <path d="M55 1v128M109 1v128M1 64h162" stroke="#afcdc5" fill="none"/>
          {[[13,16],[67,10],[121,18],[17,78],[62,82],[119,77]].map(([x,y],i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M2 4h32v31H2Z" fill="#95bab6" opacity=".48"/>
              <path d="M0 0h32v30H0Z" fill={i%2 ? "#b3cfcc" : "#afc6c6"} stroke="white"/>
              <path d="M0 0l16 7 16-7v30l-16-7-16 7Z" fill="#c8dcdb"/>
              <path d="M16 7v16" stroke="#9bbab9"/>
              <circle cx="-5" cy={i%2 ? 40 : 6} r="5" fill="#8dc8ab"/>
              <circle cx="34" cy={i%2 ? 40 : -6} r="4" fill="#92cfad"/>
            </g>
          ))}
        </pattern>
        <pattern id="plot-lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M1 0v8" stroke="#f79b52" strokeWidth="2"/>
        </pattern>
        <linearGradient id="water" x2=".8" y2=".4">
          <stop stopColor="#62bdca"/><stop offset="1" stopColor="#9ad8df"/>
        </linearGradient>
        <linearGradient id="pin" x2=".7" y2="1">
          <stop stopColor="#ff9d43"/><stop offset="1" stopColor="#ef521c"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-18 310 104)">
        <rect x="-80" y="-180" width="830" height="600" fill="url(#lots)"/>
        <path d="M35-200C-70 55 228 70 76 270L-30 430H-150V-200Z" fill="url(#water)" stroke="#a2debc" strokeWidth="23"/>
        <path d="M42-200C-63 55 235 70 83 270L-23 430" fill="none" stroke="white" strokeWidth="4"/>
        <rect x="415" y="-113" width="161" height="128" rx="6" fill="#b6e5c9"/>
        <path d="M421-114l145 128M575-70Q455-68 472 15" fill="none" stroke="#fff9e7" strokeWidth="7"/>
        <rect x="229" y="36" width="164" height="130" rx="7" fill="#ffe6bf" stroke="#ec671e" strokeWidth="2.5"/>
        <rect x="234" y="41" width="154" height="120" rx="4" fill="url(#plot-lines)" opacity=".58"/>
        <path d="M291 166v-32h37v32" fill="#fff9e7"/>
        {commercial ? (
          <g>
            <path d="M253 73H376V143H253Z" fill="#a35930"/>
            <path d="M247 65H370V135H247Z" fill="#195067" stroke="#fff" strokeWidth="3"/>
            {[258,283,308,333].map(x=><path key={x} d={`M${x} 75h17v50h-17z`} fill="#7bbcbf" />)}
          </g>
        ) : (
          <g>
            <path d="M264 81h98v65h-43v-13h-55Z" fill="#af6b3c" opacity=".68"/>
            <path d="M257 73h96v65h-43v-13h-53Z" fill="#164254" stroke="#fff" strokeWidth="3"/>
            <path d="M258 74h93l-21 26h-51Z" fill="#4e8c93"/>
            <path d="M351 74l-21 26v36l21-20Z" fill="#32717d"/>
            <path d="M278 100h52v36" fill="none" stroke="#c0e7df" strokeWidth="2"/>
          </g>
        )}
        {[246,261,367,378].map((cx,i)=><circle key={cx} cx={cx} cy={i<2 ? 146 : 58+i*15} r={i%2?8:11} fill="#55aa82" stroke="#eaffd5" strokeWidth="2"/>)}
      </g>
      <ellipse cx="312" cy="107" rx="17" ry="6" fill="#032e45" opacity=".46"/>
      <path d="M312 105C304 94 282 73 282 56a30 30 0 1 1 60 0c0 17-22 38-30 49Z" fill="url(#pin)" stroke="white" strokeWidth="4"/>
      <circle cx="312" cy="55" r="11" fill="white"/>
    </svg>
  );
}

export default function ParcelPreview() {
  const [index, setIndex] = useState(0);
  const record = examples[index];

  return (
    <figure className={s.preview} aria-label="Example property records">
      <div className={s.previewMap}>
        <ParcelMap commercial={index === 1}/>
        <span>Example record</span>
      </div>
      <figcaption>
        <div className={s.recordChooser} role="group" aria-label="Choose a property type">
          {examples.map(({type}, i) => (
            <button type="button" key={type} onClick={() => setIndex(i)} aria-pressed={index === i}>{type}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.recordTitle}><strong>{record.address}</strong><span>Parcel {record.parcel}</span></div>
          <dl>{record.fields.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          <div className={s.source}><strong>Sources</strong> {record.source}</div>
        </div>
      </figcaption>
    </figure>
  );
}
