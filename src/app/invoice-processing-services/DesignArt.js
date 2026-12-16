import a from "./objects.module.css";
import Icon from "./InvoiceIcon";

export function ReviewArt() {
  return (
    <figure
      className={a.review}
      role="img"
      aria-label="A reviewer checks the purchase order reference on the invoice and corrects the OCR reading from PO-73B4 to PO-7384."
    >
      <div className={a.scene} aria-hidden="true">
        <div className={a.sheet}>
          <div className={a.documentTitle}>
            <span>Invoice</span>
            <i className={a.code} />
          </div>
          <div className={a.address} />
          <div className={a.focus}>
            PO reference
            <b>PO-7384</b>
          </div>
          <div className={a.print} />
          <svg className={a.signature} viewBox="0 0 94 33" fill="none">
            <path d="M2 23C16 19 38-2 31 3S9 34 18 30 43 8 41 12L33 24Q51 8 48 16T54 18Q58 12 58 18T72 14M35 28Q62 20 92 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        <div className={a.link} />
        <div className={a.panel}>
          <div className={a.reviewer}>
            <Icon name="user" /> Human review
          </div>
          <div className={a.reading}>OCR reading<b>PO-73<span>B</span>4</b></div>
          <div className={a.reading}>Checked value<b>PO-73<span>8</span>4</b></div>
          <div className={a.logged}><Icon name="check" /> Correction logged</div>
        </div>
      </div>
    </figure>
  );
}

export function CaseArt({ index }) {
  return (
    <div className={a.case} aria-hidden="true">
      <div className={a.monitor}>
        <div className={a.monitorHead}>{index ? "Ingredient review" : "Shipment matching"}</div>
        {(index ? [["Oil", "12 L"], ["Flour", "25 kg"], ["Rice", "10 kg"]]
          : [["Invoice", "INV-472"], ["Delivery", "POD-82"], ["Order", "PO-114"]]).map(([key,value]) => (
          <div className={a.screenRow} key={key}>{key}<span>{value}</span><b>✓</b></div>
        ))}
      </div>
      <div className={a.caseSlip}>
        {index ? "Supplier bill" : "Freight bill"}
        <div className={a.lines} />
        <i className={a.code} />
      </div>
    </div>
  );
}

const documents = ["Freight bill", "Records", "Bill of lading", "Archive", "AI review"];
export function RelatedArt({ index }) {
  return (
    <div className={a.mini} aria-hidden="true">
      <div className={a.ticket}>{documents[index]}<i className={a.code} /></div>
      <div className={[a.parcel, a.binder, a.container, a.scanner, a.processor][index]} />
    </div>
  );
}
