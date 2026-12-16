import styles from "./hire.module.css";
import ExploreButton from "./ExploreButton";
import Icon from "./HireIcon";

const platformRows = [
    {
        category: "ERP Systems",
        systems: ["SAP (S/4HANA, ECC)", "Oracle Financials Cloud", "Oracle EBS", "NetSuite", "Microsoft Dynamics 365", "Sage Intacct"],
        note: "Direct posting and import-ready outputs for enterprise finance teams.",
    },
    {
        category: "Accounting Platforms",
        systems: ["QuickBooks Online", "QuickBooks Desktop", "Xero", "Sage 50", "FreeAgent"],
        note: "Validated invoice data prepared for small-business and mid-market accounting workflows.",
    },
    {
        category: "AP Automation Tools",
        systems: ["Coupa", "Basware", "Tipalti", "Stampli", "Medius", "Yooz", "Chrome River"],
        note: "Exception-ready AP records aligned to approval and automation rules.",
    },
    {
        category: "P2P Platforms",
        systems: ["SAP Ariba", "Oracle Procurement Cloud", "Ivalua", "Jaggaer", "GEP SMART"],
        note: "Purchase-to-pay matching support across PO, GRN, and supplier data.",
    },
    {
        category: "Document Management",
        systems: ["SharePoint", "DocuWare", "Hyland OnBase", "OpenText", "M-Files"],
        note: "Structured intake and controlled document handoff for audit-ready processing.",
    },
    {
        category: "Output Formats",
        systems: ["CSV", "XML", "EDI (EDIFACT, ANSI X12)", "JSON", "PDF", "Flat file ERP imports"],
        note: "Delivery formats matched to your ERP, AP, or reporting environment.",
    },
];

const InvoiceProcessingPlatforms = () => {
    return (
        <section className={`${styles.section} ${styles.erpSection}`}>
            <div className={styles.container}>
                <div className={styles.erpHeading}>
                    <span data-cp-label className={styles.eyebrow}>
                        ERP and AP Integrations
                    </span>
                    <h2 className={styles.erpTitle}>
                        ERP and Accounts Payable System Integrations
                    </h2>
                    <p className={styles.erpIntro}>
                        Computyne prepares validated invoice data for the finance systems your team already uses, from enterprise ERPs to AP automation tools and flat-file imports.
                    </p>
                </div>

                <div data-cp-grid className={styles.erpGrid}>
                    {platformRows.map((row) => (
                        <article className={styles.erpCard} key={row.category}>
                            <div className={styles.erpCardHeader}>
                                <span className={styles.erpIcon}>
                                    <Icon name="technology"/>
                                </span>
                                <h3>{row.category}</h3>
                            </div>
                            <p>{row.note}</p>
                            <div className={styles.erpTags}>
                                {row.systems.map((system) => (
                                    <span key={system}>{system}</span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <div className={styles.erpSummary}>
                    <div>
                        <strong>Built for clean AP handoff</strong>
                        <span>Capture, validation, matching, exception notes, and ERP-ready export data in one controlled workflow.</span>
                    </div>
                    <ExploreButton className={styles.erpButton} target="quote-request">Discuss Your ERP Setup ↗</ExploreButton>
                </div>
            </div>
        </section>
    );
};

export default InvoiceProcessingPlatforms;
