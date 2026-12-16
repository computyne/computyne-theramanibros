import Link from 'next/link';
import s from './service.module.css';

export default function ClientFeedback({feedback}) {
  return <section className={s.entryFeedback} aria-labelledby="entry-feedback-heading">
    <div data-cp-wrap className={s.wrap}>
      <div className={s.proofFeedbackSection}>
        <div className={s.proofFeedbackLabel}>
          <span className={s.proofQuoteAccent} aria-hidden="true"/>
          <h2 id="entry-feedback-heading">{feedback.heading}</h2>
        </div>
        <div className={s.proofFeedbackContent}>
          <blockquote><p>{feedback.quote}</p></blockquote>
          <div className={s.proofFeedbackAttribution}>
            <cite>{feedback.attribution}</cite>
            <Link className={s.proofFeedbackSource} href={feedback.sourceUrl}>{feedback.sourceLabel}</Link>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
