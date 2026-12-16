import {Fragment} from 'react';

/** Preserve the source's citation labels while making each one a usable link. */
export default function CleansingText({text, references = {}}) {
  if (typeof text !== 'string') return null;
  return text.split(/(\[\d+(?:,\s*\d+)*\])/g).map((part, i) => {
    if (!/^\[\d+(?:,\s*\d+)*\]$/.test(part)) return part;
    const numbers = part.slice(1, -1).split(/,\s*/);
    return <Fragment key={i}>[{numbers.map((number, j) => <Fragment key={number}>{j > 0 ? ', ' : ''}{references[number] ? <a href={references[number].href} title={references[number].title} aria-label={`Reference ${number}: ${references[number].title}`}>{number}</a> : number}</Fragment>)}]</Fragment>;
  });
}
