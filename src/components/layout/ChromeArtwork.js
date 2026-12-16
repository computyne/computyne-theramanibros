import styles from './ChromeArtwork.module.css';

export function PilotArtwork() {
  return (
    <div className={styles.pilotArt} aria-hidden="true">
      <span className={styles.stack}><i/><i/><i/></span>
    </div>
  );
}

export function FooterArtwork() {
  return (
    <div className={styles.atlas} aria-hidden="true">
      <div className={styles.globe}>
        {[24, 52, 78, 96].map(width => <i key={width} style={{width: width + '%'}}/>)}
        {[16, 36, 58, 80].map(top => <b key={top} style={{top: top + '%'}}/>)}
        <span/>
      </div>
    </div>
  );
}
