import Link from 'next/link';
import actions from './HomeActions.module.css';
import styles from './HomeHero.module.css';

const homeArtwork = '/images/hero/computyne-business-operations';
export const homeHeroImage = homeArtwork + '.webp';
export const homeHeroImageDescription = 'Connected process routes, ordered information terraces and a network of research relationships in a blue architectural landscape';

const trustHighlights = [
  ['Data Verification', 'Reviewers check records against the original sources.'],
  ['Data Validation', 'We check required fields, formats and business rules.'],
  ['Human Review', 'Specialists resolve discrepancies flagged by AI or OCR.'],
  ['Quality Reports', 'Each batch lists corrections and open questions.'],
];

const experience = [
  { value: 'ISO 27001:2022', label: 'Information Security Certified', icon: 'shield' },
  { value: '250+', label: 'Dedicated Specialists', icon: 'people' },
  { value: '1,200+', label: 'Projects Delivered', icon: 'projects' },
];

function CredentialIcon({ icon }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {icon === 'shield' && <><path d="M12 3 4.5 6v5.5c0 4.5 3.4 7.8 7.5 9.5 4.1-1.7 7.5-5 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.4 2.4 4.8-5"/></>}
      {icon === 'people' && <><circle cx="9" cy="8" r="3"/><path d="M3 19v-2a6 6 0 0 1 12 0v2M16 5.5a3 3 0 0 1 0 5.7M18 13a5 5 0 0 1 3 4.5V19"/></>}
      {icon === 'layers' && <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>}
      {icon === 'target' && <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/><circle cx="12" cy="12" r="1"/></>}
      {icon === 'projects' && <><rect x="4" y="4" width="16" height="17" rx="2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m8 13 3 3 5-6"/></>}
    </svg>
  );
}

function Arrow({ diagonal = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

function HeroAction({action, primary = false}) {
  const className = `${actions.action} ${primary ? actions.bright : actions.outline}`;
  const content = <>{action.label} <Arrow diagonal={primary} /></>;
  if (action.href) return <Link href={action.href} className={className}>{content}</Link>;
  return (
    <button type="button" className={className} aria-controls={action.target}
      data-scroll-target={action.target} data-quote-intent={action.intent}>
      {content}
    </button>
  );
}

export function CompanyHero({
  titleId, artwork, eyebrow, heading, intro, primary, secondary, note,
  highlights, firstCredential = { value: 'HITL', label: 'Human Review for AI', icon: 'target' },
}) {
  const credentials = [firstCredential, ...experience];
  return (
    <section className={styles.hero} aria-labelledby={titleId} data-home-hero>
      <div className={styles.scene}>
        <picture className={styles.art} aria-hidden="true">
          <source media="(max-width: 900px)" srcSet={artwork + "-mobile.webp"} />
          <img src={artwork + ".webp"} srcSet={artwork + "-1280.webp 1280w, " + artwork + ".webp 1672w"} sizes="100vw" width="1672" height="941" alt="" loading="eager" fetchPriority="high" decoding="async" />
        </picture>
        <div className={styles.shade} aria-hidden="true" />
        <div className={styles.frame} data-cp-wrap>
          <div className={styles.copy}>
            <div className={styles.eyebrow}>{eyebrow}</div>
            <h1 id={titleId}>{heading}</h1>
            <p data-home-intro>{intro}</p>
            <div className={styles.actions}>
              <HeroAction action={primary} primary />
              <HeroAction action={secondary} />
            </div>
            <p className={styles.commitmentNote}>{note}</p>
          </div>
          <aside className={styles.credentials} aria-label="Computyne capabilities, certifications and experience">
            <ul className={styles.credentialGrid}>
              {credentials.map(({ value, label, icon }) => (
                <li key={icon} className={styles.credential} data-credential={icon}>
                  <span className={styles.credentialIcon}><CredentialIcon icon={icon} /></span>
                  <strong className={styles.credentialValue}>{value}</strong>
                  <span className={styles.credentialLabel}>{label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className={styles.trust}>
          <dl className={styles.trustList} aria-label="How Computyne supports your business">
            {highlights.map(([title, description], index) => <div key={title}><dt><span aria-hidden="true">0{index + 1}.</span>{title}</dt><dd>{description}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function HomeHero() {
  return (
    <CompanyHero
      titleId="home-title"
      artwork={homeArtwork}
      eyebrow="BPO • KPO • AI DATA SERVICES | SINCE 2009"
      heading={<>Data solutions and{' '}<span>back-office outsourcing.</span>{' '}<em>Delivered with precision.</em></>}
      intro={<>Computyne provides data verification, validation and <strong>human-in-the-loop (HITL) review</strong> for AI workflows. Our reviewers compare AI output with source documents and correct errors before delivery.</>}
      primary={{label: 'Start a Pilot Project', target: 'home-quote', intent: 'pilot'}}
      secondary={{label: 'Explore Our Services', target: 'our-services'}}
      note="Share your requirements and receive a tailored project proposal."
      highlights={trustHighlights}
    />
  );
}
