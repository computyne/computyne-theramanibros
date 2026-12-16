import Link from "next/link";
import { RecordArt } from "./DataArtwork";
import Icon from "./HireIcon";
import s from "./design.module.css";

export function Section({ id, heading, intro, light = false, children }) {
  const [label, title] = heading;
  return (
    <section id={id} data-hire-section={id} aria-labelledby={`${id}-heading`}
      className={`${s.section} ${light ? s.light : ""}`}>
      <div className={s.wrap}>
        <div data-cp-heading className={`${s.sectionHeading} ${intro ? s.sectionHeadingSplit : ""}`}>
          <div className={s.sectionHeadingCopy}>
            <span className={s.eyebrow}>{label.toUpperCase()}</span>
            <h2 id={`${id}-heading`}>{title}</h2>
          </div>
          {intro && <div className={s.sectionHeadingDescription}><p>{intro}</p></div>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function ClientOutcomes({ id = "cases", heading, intro, cases }) {
  return (
    <Section id={id} heading={["Client outcomes", heading]} intro={intro} light>
      <div className={s.caseGrid}>
        {cases.map(({ category, title, description, metrics, href, type }) => (
          <Link href={href} key={href} className={s.caseCard}>
            <RecordArt type={type} large/>
            <div className={s.caseBody}>
              <div className={s.caseCategory}><span>{category}</span><span>CASE STUDY</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className={`${s.caseResults} ${s.hireCaseResults}`}>
                <span className={s.smallLabel}>REPORTED PROJECT RESULT</span>
                <dl>
                  {metrics.map(([value, label]) => (
                    <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
                  ))}
                </dl>
              </div>
              <span className={s.textLink}>Read case study <Icon name="arrow" size={17}/></span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
