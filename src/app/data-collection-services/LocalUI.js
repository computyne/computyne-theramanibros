import s from "./design.module.css";
import Icon from "./ServiceIcon";
const tones = ["teal", "blue", "violet", "green", "blue", "violet"];
export function Tile({ name = "database", index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
export function SectionHeading({ id, label, title, intro }) {
  return (
    <div
      data-cp-heading
      className={`${s.sectionHeading} ${intro ? s.sectionHeadingSplit : ""}`}
    >
      <div className={s.sectionHeadingCopy}>
        <span data-cp-label className={s.eyebrow}>
          {label}
        </span>
        <h2 id={id}>{title}</h2>
      </div>
      {intro && <p className={s.sectionHeadingDescription}>{intro}</p>}
    </div>
  );
}
export function Section({
  id,
  label,
  title,
  intro,
  light = false,
  commercial = false,
  children,
}) {
  return (
    <section
      id={id}
      data-cp-section
      data-cp-commercial={commercial || undefined}
      className={`${s.section} ${light ? s.light : ""}`}
      aria-labelledby={`${id}-heading`}
    >
      <div data-cp-wrap className={s.wrap}>
        <SectionHeading
          id={`${id}-heading`}
          label={label}
          title={title}
          intro={intro}
        />
        {children}
      </div>
    </section>
  );
}
export function Copy({ items }) {
  return (
    <div data-cp-copy className={s.copy}>
      {items.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
    </div>
  );
}
export function JsonLd({ id, data }) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
