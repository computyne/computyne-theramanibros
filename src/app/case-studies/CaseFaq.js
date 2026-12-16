// Visible Q&A. The same text is used in the FAQPage schema.
export default function CaseFaq({ faqs, title = "Frequently Asked Questions" }) {
  if (!faqs?.length) return null;
  return (
    <section className="cs-faq" id="faq">
      <h2>{title}</h2>
      {faqs.map((f, i) => (
        <details key={f.question}>
          <summary><h3>{f.question}</h3></summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </section>
  );
}
