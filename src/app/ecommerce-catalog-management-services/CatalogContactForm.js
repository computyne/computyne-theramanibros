'use client';

import content from './content.json';
import CatalogQuote from './CatalogQuote';
import s from './catalogQuote.module.css';

export default function CatalogContactForm({intent = 'quote'}) {
  return <div className={s.contactPage}><div className={s.contactWrap}><CatalogQuote contact={content.contact} defaultIntent={intent}/></div></div>;
}
