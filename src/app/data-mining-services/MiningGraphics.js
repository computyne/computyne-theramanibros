import Icon from "./MiningIcon";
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
    "Comparable online observations",
    "Permitted web data",
    "Compare observations",
    "Research dataset",
  ],
  [
    "user",
    "Customer and purchase patterns",
    "Customer records",
    "Segment and compare",
    "Reviewed customer groups",
  ],
  [
    "database",
    "Enterprise pattern discovery",
    "Large datasets",
    "Prepare and mine",
    "Enterprise findings",
  ],
  [
    "invoice",
    "Structured content intelligence",
    "Permitted text",
    "Categorise themes",
    "Traceable text insights",
  ],
  [
    "trend",
    "Commercial intelligence",
    "Sales and campaign data",
    "Review outcomes",
    "Sales opportunities",
  ],
  [
    "card",
    "Financial pattern review",
    "Transaction data",
    "Flag anomalies",
    "Risk-team evidence",
  ],
  [
    "verify",
    "Governed healthcare analytics",
    "Authorised health data",
    "Prepare indicators",
    "Specialist review",
  ],
  [
    "monitor",
    "Aggregate social intelligence",
    "Permitted social data",
    "Compare signals",
    "Audience patterns",
  ],
  [
    "layers",
    "Historical data preparation",
    "Legacy records and PDFs",
    "Extract and map",
    "Analysis-ready archive",
  ],
];
export function Tile({ name, index = 0, size = 23 }) {
  return (
    <span className={`${s.tile} ${s[tones[index % tones.length]]}`}>
      <Icon name={name} size={size} />
    </span>
  );
}
