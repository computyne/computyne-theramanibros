export default function CaseVisual({ item }) {
  const challenges = item.visual?.challenges || [];
  const solutions = item.visual?.solutions || [];
  if (!challenges.length && !solutions.length) return null;

  return (
    <section className="cs-visual" aria-labelledby="cs-visual-title">
      <div className="cs-visualHead">
        <span className="cs-visualEyebrow">Project at a glance</span>
        <h2 id="cs-visual-title">Challenges and solutions</h2>
      </div>

      <div className="cs-visualLayout">
        {challenges.length > 0 && (
          <div className="cs-visualGroup cs-visualChallenges">
            <div className="cs-visualGroupHead">
              <span className="cs-visualIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 3 21 19H3L12 3Z"/><path d="M12 9v4m0 3h.01"/></svg>
              </span>
              <div><h3>Challenges</h3></div>
            </div>
            <div className="cs-visualItems">
              {challenges.map((point, i) => (
                <div className="cs-visualItem" key={`${point.title}-${i}`}>
                  <span className="cs-visualMark" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><strong>{point.title}</strong></div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="cs-visualBridge" aria-hidden="true">
          <span><svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
          <small>Workflow</small>
        </div>

        {solutions.length > 0 && (
          <div className="cs-visualGroup cs-visualSolutions">
            <div className="cs-visualGroupHead">
              <span className="cs-visualIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"/></svg>
              </span>
              <div><h3>Solutions</h3></div>
            </div>
            <ol className="cs-processSteps">
              {solutions.map((point, i) => (
                <li className="cs-processStep" key={`${point.title}-${i}`}>
                  <span className="cs-processNumber">{String(i + 1).padStart(2, "0")}</span>
                  <div className="cs-processCopy"><strong>{point.title}</strong></div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
