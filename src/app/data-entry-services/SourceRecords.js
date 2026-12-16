'use client';

import {useRef, useState} from 'react';
import FieldMap, {FieldLines, RuledTable, MapStatus} from './FieldMap';
import Icon from './Icon';
import s from './service.module.css';

const sources = [
  {
    title: 'Invoice', icon: 'documents', ids: ['Supplier ID', 'Invoice reference'],
    columns: ['Description', 'Quantity', 'Line total'], review: 'Compare dates and totals with the source form.',
  },
  {
    title: 'Scan transcript', icon: 'capture', ids: ['Document reference', 'Page number'],
    columns: ['Text region', 'Code', 'Line item'], review: 'Route unclear characters or cropped fields to a reviewer.',
  },
  {
    title: 'Bill of lading', icon: 'deliver', ids: ['Shipment ID', 'Carrier reference'],
    columns: ['Cargo', 'Weight', 'Unit'], review: 'Compare weights, units and route details with the shipping document.',
  },
  {
    title: 'Property record', icon: 'listing', ids: ['Parcel reference', 'Property address'],
    columns: ['Attribute', 'Value', 'Effective date'], review: 'Check parcel references and confirm the effective date of each value.',
  },
  {
    title: 'Account record', icon: 'catalog', ids: ['Account ID', 'Source record ID'],
    columns: ['Field', 'Current value', 'Update'], review: 'Check record identifiers before applying a change to an existing account.',
  },
];

function mapGroups(source, fields, output) {
  return [
    {name: 'Record identifiers', description: source.ids.join(' and ') + '.', sample: <FieldLines labels={source.ids}/>},
    {name: 'Captured fields', description: fields + '.', sample: <RuledTable columns={source.columns}/>},
    {name: 'Review controls', description: source.review, sample: <FieldLines labels={['Source checked', 'Exception reference']}/>},
    {name: 'Agreed output', description: output + '.', sample: <MapStatus label="Delivery record" value={output}/>},
  ];
}

export default function SourceRecords({data}) {
  const [selected, setSelected] = useState(0);
  const controls = useRef([]);

  function move(event, index) {
    const last = data.rows.length - 1;
    const next = {
      ArrowRight: (index + 1) % data.rows.length,
      ArrowLeft: (index + last) % data.rows.length,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    controls.current[next]?.focus();
  }

  return <section className={s.sourceSection} id="source-to-output" aria-labelledby="source-record-heading">
    <div data-cp-wrap className={s.wrap}>
      <header className={s.featureHeading}>
        <div><span data-cp-label className={s.eyebrow}>Source to output</span><h2 id="source-record-heading">{data.title}</h2></div>
        <p>{data.intro}</p>
      </header>
      <div className={s.recordBrowser}>
        <div role="tablist" aria-label="Source document types" className={s.sourceTabs}>
          {data.rows.map(([name], index) => <button
            key={name} type="button" role="tab" id={'source-tab-' + index}
            aria-controls={'source-panel-' + index} aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            ref={node => { controls.current[index] = node; }}
            onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}>
            <Icon name={sources[index]?.icon || 'documents'}/><span>{name}</span>
          </button>)}
        </div>
        {data.rows.map(([name, fields, output], index) => {
          const source = sources[index] || {title: name, ids: ['Source ID', 'Record ID'], columns: ['Field', 'Value', 'Reference'], review: 'Check the captured fields against the source record.'};
          return <div key={name} id={'source-panel-' + index} role="tabpanel"
            aria-labelledby={'source-tab-' + index} hidden={selected !== index} tabIndex={0} className={s.sourcePanel}>
            <FieldMap title={source.title} kind="Field map" caption="Source document to structured fields"
              legend="Field groups and examples" groups={mapGroups(source, fields, output)}/>
          </div>;
        })}
      </div>
      <p className={s.sectionFootnote}>{data.note}</p>
    </div>
  </section>;
}
