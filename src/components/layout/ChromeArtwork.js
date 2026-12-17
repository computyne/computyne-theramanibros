import styles from './ChromeArtwork.module.css';

export function PilotArtwork() {
  return (
    <div className={styles.pilotArt} aria-hidden="true">
      <span className={styles.stack}><i/><i/><i/></span>
    </div>
  );
}
