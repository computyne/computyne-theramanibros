'use client';

import {useId, useState} from 'react';
import s from './siteFooter.module.css';

export default function FooterGroup({title, icon, children}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return (
    <nav className={s.nav} aria-label={`Footer ${title}`} data-expanded={expanded}>
      <h2>
        {icon}
        <span className={s.groupTitle}>{title}</span>
        <button type="button" aria-controls={id} aria-expanded={expanded}
          className={s.groupToggle} onClick={() => setExpanded(value => !value)}>
          {title}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
      </h2>
      <ul id={id}>{children}</ul>
    </nav>
  );
}
