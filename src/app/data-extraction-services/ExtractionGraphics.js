import Icon from "./ExtractionIcon";
import s from "./design.module.css";
const tones = [
  "teal",
  "blue",
  "violet",
  "green",
  "blue",
  "teal",
  "violet",
  "green",
];
export const serviceVisuals = [
  [
    "globe",
    "Authorised web observations",
    "Web pages",
    "Extract fields",
    "Mapped web records",
  ],
  [
    "invoice",
    "Document field capture",
    "PDF & forms",
    "Parse / OCR",
    "Structured tables",
  ],
  [
    "database",
    "Governed database extracts",
    "SQL / NoSQL",
    "Select & map",
    "Reconciled records",
  ],
  [
    "ai",
    "Automation with human review",
    "Source batches",
    "Apply rules",
    "Reviewed data",
  ],
  [
    "building",
    "Industry-specific extraction",
    "Business sources",
    "Map to scope",
    "Relevant datasets",
  ],
  [
    "layers",
    "Training dataset preparation",
    "Permitted content",
    "Capture & check",
    "Provenance-linked data",
  ],
];
export function Tile({ name, index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
