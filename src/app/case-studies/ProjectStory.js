import Link from "next/link";
import StoryCover, {Arrow, StudyCard} from "./StoryCover";
import s from "./story.module.css";

function Results({item}) {
  return <section className={s.results} aria-labelledby="reported-results">
    <div className={s.wrap}>
      <h2 className={s.eyebrow} id="reported-results">Reported results</h2>
      <dl className={s.figures}>
        {item.kpis.map(({label, value, symbol}) =>
          <div key={label}><dt>{label}</dt><dd>{value}{symbol}</dd></div>
        )}
      </dl>
      <p>{item.story.resultNote}</p>
    </div>
  </section>;
}

function Example({example}) {
  return <figure className={s.example}>
    <figcaption>
      <span className={s.eyebrow}>Illustrative example</span>
      <strong>{example.title}</strong>
    </figcaption>
    {example.comparison && <dl className={s.comparison}>
      {example.comparison.map(([label, value], index) =>
        <div key={label}>
          <dt>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {index === 0
                ? <path d="M5 3h9l5 5v13H5z M14 3v5h5 M9 12h6m-6 4h4"/>
                : <path d="m4 15 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1z M14 5l5 5 M4 15l5 5"/>}
            </svg>
            {label}
          </dt>
          <dd>{value}</dd>
        </div>
      )}
    </dl>}
    <dl>
      {example.rows.map(([key, value]) =>
        <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
      )}
    </dl>
    <div className={s.takeaway}>
      <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.3"/><path d="m7.8 12 2.9 3 5.7-6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      {example.decision ? <div><b>{example.decision}</b>{example.takeaway}</div> : example.takeaway}
    </div>
  </figure>;
}

export default function ProjectStory({item, related}) {
  const {story} = item;
  return <>
    <article>
      <StoryCover item={item}/>
      <Results item={item}/>
      <div className={s.wrap}>
        <section className={s.context}>
          <div>
            <span className={s.eyebrow}>The challenge</span>
            <h2>{story.challenge}</h2>
            <p>{item.brief}</p>
          </div>
          <dl className={s.profile}>
            <div><dt>Client</dt><dd>{story.client}</dd></div>
            <div><dt>Location</dt><dd>{item.location}</dd></div>
            <div><dt>Service</dt><dd><Link href={`/${item.services[0]}`}>{story.service} <Arrow direction="out"/></Link></dd></div>
          </dl>
        </section>

        <section className={s.process} id="approach">
          <div>
            <span className={s.eyebrow}>The approach</span>
            <h2>{story.approach}</h2>
            <ol>{item.sections.map(section =>
              <li key={section.id}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </li>
            )}</ol>
          </div>
          <Example example={story.example}/>
        </section>
        <aside className={s.measure}>
          <div>
            <span className={s.eyebrow}>What to track in your own project</span>
            <h2>{story.measure.label}</h2>
          </div>
          <p>{story.measure.text}</p>
        </aside>
        <section className={s.faq}>
          <div>
            <span className={s.eyebrow}>Project details</span>
            <h2>Frequently asked questions</h2>
          </div>
          <div>{item.faqs.map(({question,answer}) =>
            <details key={question}>
              <summary><h3>{question}</h3></summary>
              <p>{answer}</p>
            </details>
          )}</div>
        </section>
      </div>
    </article>
    <section className={s.related}>
      <div className={s.wrap}>
        <div className={s.sectionHead}>
          <h2>Related case studies</h2>
          <Link href="/case-studies">View all cases <Arrow/></Link>
        </div>
        <div className={s.cards}>{related.map(study=><StudyCard key={study.slug} item={study}/>)}</div>
      </div>
    </section>
  </>;
}
