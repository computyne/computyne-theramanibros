'use client';

import content from './content.json';
import CleansingQuote from './CleansingQuote';
import s from './cleansingQuote.module.css';

export default function CleansingContactForm({intent = 'quote'}) {
  return <div className={s.contactPage}><div className={s.contactWrap}><CleansingQuote contact={content.contact} defaultIntent={intent}/></div></div>;
}
