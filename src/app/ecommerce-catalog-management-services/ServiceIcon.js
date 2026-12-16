import React from 'react';
import styles from './service.module.css';

const paths = {
  taxonomy: <g><rect x="9" y="3" width="6" height="5" rx="1"/><path d="M12 8v5M4 13h16M4 13v3M12 13v3M20 13v3"/><rect x="1.5" y="16" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1"/><rect x="17.5" y="16" width="5" height="5" rx="1"/></g>,
  enrich: <g><rect x="3" y="3" width="13" height="18" rx="2"/><path d="M7 7h5M7 11h5M7 15h3M19 9v8M15 13h8"/></g>,
  media: <g><rect x="2.5" y="3.5" width="19" height="17" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m3 18 6-6 4 4 3-3 5 5"/></g>,
  maintain: <g><path d="M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5M4 15a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/><path d="M12 7v5l3 2"/></g>,
  migrate: <g><ellipse cx="7" cy="5" rx="4" ry="2"/><path d="M3 5v7c0 1.1 1.8 2 4 2m4-9v4M3 9c0 1.1 1.8 2 4 2M14 5h7m-3-3 3 3-3 3M14 15h7m-3-3 3 3-3 3"/><path d="M3 19h8"/></g>,
  support: <g><path d="M4 13V9a8 8 0 0 1 16 0v4M4 11H3v6h4v-6H4Zm16 0h1v6h-4v-6h3ZM17 18c0 3-3 3-5 3"/></g>,
  search: <g><circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 6 6M7 10h6M10 7v6"/></g>,
  check: <g><rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3 3 7-7"/></g>,
  channels: <g><rect x="2" y="3" width="9" height="7" rx="1"/><rect x="13" y="14" width="9" height="7" rx="1"/><path d="M6 10v8h7M18 14V6h-7"/></g>,
  speed: <g><path d="M3 18a9 9 0 1 1 18 0M12 13l4-5M5 18h14"/><circle cx="12" cy="13" r="1"/></g>,
  cost: <g><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5h-5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4H8M12 6v2.5M12 16.5V19"/></g>,
  shield: <g><path d="m12 2 8 3v7c0 4-4 8-8 10-4-2-8-6-8-10V5l8-3Z"/><path d="m8 12 3 3 5-6"/></g>,
  cart: <g><path d="M2 3h3l3 13h11l3-10H6M9 20h.01M19 20h.01"/><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/></g>,
  chart: <g><path d="M3 3v18h18M7 16l4-5 4 2 5-7M16 6h4v4"/></g>,
  factory: <g><path d="M3 21V10l6 4V8l6 4V3h4l2 18H3ZM7 17h2m4 0h2m3 0h1"/></g>,
  health: <g><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></g>,
  electronics: <g><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8M12 16v5M7 7h5m-5 4h9"/></g>,
  parts: <g><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2"/></g>,
  file: <g><path d="M5 2h9l5 5v15H5V2ZM14 2v5h5M8 12h8M8 16h8"/></g>,
  database: <g><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></g>,
  lock: <g><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></g>,
  clock: <g><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></g>,
  arrow: <g><path d="M4 12h15m-6-6 6 6-6 6"/></g>,
  question: <g><path d="M4 4h16v13h-8l-5 4v-4H4V4Z"/><path d="M9 8a3 3 0 0 1 6 0c0 2-3 2-3 4m0 2h.01"/></g>,
};

export default function ServiceIcon({ kind = 'check', tone = 0, bare = false }) {
  return <span aria-hidden="true" className={bare ? styles.bareIcon : `${styles.icon} ${styles[`tone${tone % 6}`]}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" focusable="false">{paths[kind] || paths.check}</svg></span>;
}
