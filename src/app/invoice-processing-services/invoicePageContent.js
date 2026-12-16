import { faq, roles } from './content.json';
import schema from './schemaBase.json';

const [, webPage, service] = schema['@graph'];
const paragraph = text => ({type: 'paragraph', text});
const bullet = text => ({type: 'bullet', text});
const item = (title, text) => ({title, blocks: [paragraph(text)]});
const group = (title, entries) => ({title, items: entries.map(([name, text]) => item(name, text))});

const serviceDetails = [
  roles[0], roles[2], roles[1],
  {desc: 'Capture supplier, line-item, quantity and price data from purchase orders for downstream matching.'},
  {desc: 'Capture merchant, transaction date, currency, taxes and totals from expense receipts.'},
  {desc: 'Capture and standardise ingredient descriptions, packs and units from food supplier invoices.'},
  {desc: 'Capture delivery references and quantities from goods receipts and delivery notes.'},
  roles[5],
];

const documentTypes = [
  ['Supplier invoices', 'PDF, scanned, email and EDI invoices.', 'Invoice', 'invoice', 'teal'],
  ['Purchase orders', 'Standard and multi-line purchase orders.', 'Purchase order', 'po', 'orange'],
  ['Expense receipts', 'Travel, card and other business expense receipts.', 'Expense receipt', 'receipt', 'blue'],
  ['Goods receipts', 'Goods receipt notes and receiving records.', 'Goods receipt', 'box', 'violet'],
  ['Delivery notes', 'Packing slips and supplier delivery notes.', 'Delivery note', 'entry', 'green'],
  ['Food supplier invoices', 'Ingredient, pack size, unit and price records.', 'Food invoice', 'food', 'gold'],
  ['Utility invoices', 'Consumption, tariff and contract details.', 'Utility invoice', 'invoice', 'teal'],
  ['Intercompany invoices', 'Entity codes and reconciliation references.', 'Intercompany', 'layers', 'blue'],
];

export default {
  meta: {title: webPage.name, description: service.description, url: webPage.url},
  breadcrumb: [['Home', '/'], [service.name, '/invoice-processing-services']],
  hero: {
    title: service.name,
    tagline: 'Invoice and financial document processing for SaaS and finance teams',
    description: service.description,
    actions: ['Get a Quote', 'Start a Free Pilot'],
    metrics: [['10,000+', 'invoices processed monthly'], ['99.95%+', 'data accuracy'], ['45%', 'faster processing'], ['40%', 'lower operational expenditure']],
  },
  related: [
    ['Document Processing Services', '/document-processing-services'],
    ['Freight Audit Services', '/freight-audit-services'],
    ['AI Agents and Workflow Automation', '/ai-agents-workflow-automation'],
    ['Data Entry Services', '/data-entry-services'],
    ['Bill of Lading Data Entry Services', '/bill-of-lading-data-entry-services'],
    ['Finance and Accounting', '/finance-and-accounting'],
  ],
  sections: {
    overview: item('From financial documents to validated data', roles[0].desc),
    services: {
      ...item('Invoice and financial document processing services', 'Choose the processing support you need, from document capture to human verification and structured delivery.'),
      items: service.hasOfferCatalog.itemListElement.map(({itemOffered}, index) => {
        const {desc, data = []} = serviceDetails[index];
        return {title: itemOffered.name, blocks: [paragraph(desc), ...data.map(({value}) => bullet(value))]};
      }),
      cta: 'Discuss Your Requirements',
    },
    documents: {
      ...item('Financial documents we process', 'We work with invoices, purchasing records and expense documents across different formats.'),
      items: documentTypes.map(([title, description, label, icon, tone]) => ({title, description, label, icon, tone})),
    },
    audiences: {
      ...group('Who we support', [
        ['SaaS platforms', 'Add specialist review to automated document workflows.'],
        ['Accounts payable teams', 'Prepare validated records for existing AP workflows.'],
        ['Restaurant technology', 'Standardise supplier invoice data for food cost reporting.'],
        ['Finance teams', 'Capture invoice fields for reconciliation and reporting.'],
        ['Logistics teams', 'Process invoices and supporting delivery records.'],
        ['FinTech and expense platforms', 'Capture transaction details from receipts.'],
      ]),
      cta: 'Discuss Your Requirements',
    },
    food: {
      ...item('Food and restaurant invoice processing', 'We capture ingredient-level information from supplier invoices and apply client-approved product mappings.'),
      items: group('', [
        ['Ingredient capture', 'Extract descriptions, quantities and prices.'],
        ['Unit validation', 'Check package sizes and standardise units.'],
        ['Structured delivery', 'Prepare records for food cost and inventory software.'],
      ]).items,
    },
    expense: item('Expense receipt data entry', 'Capture merchant, date, amount, tax and currency from travel and business receipts for expense reporting and reconciliation.'),
    human: group('AI-assisted capture with specialist review', [
      ['AI and OCR capture', 'Extract fields from supplied documents.'],
      ['Specialist verification', 'Review uncertain fields and correct them against the source.'],
      ['Quality checks', 'Apply your rules and flag exceptions for review.'],
    ]),
    matching: {
      title: 'Invoice matching and exception handling',
      blocks: [
        'Apply the matching rules agreed for your workflow.',
        'Compare the invoice with its purchase order.',
        'Compare the invoice, purchase order and goods receipt.',
        'Validate invoices without a purchase order against your coding and approval rules.',
        'Check receipts against transaction data for date, currency and amount.',
        roles[4].desc,
      ].map(paragraph),
    },
    platforms: {
      ...group('Platforms and delivery formats', [
        ['ERP systems', 'SAP, Oracle Financials, NetSuite, Microsoft Dynamics 365 and Sage Intacct'],
        ['Accounting platforms', 'QuickBooks, Xero and Sage 50'],
        ['AP automation', 'Coupa, Basware, Tipalti, Stampli and Medius'],
        ['Procurement platforms', 'SAP Ariba, Oracle Procurement Cloud and Ivalua'],
        ['Document management', 'SharePoint, DocuWare, OpenText and other agreed intake systems.'],
        ['Output formats', 'CSV, XML, EDI, JSON, PDF and flat-file imports.'],
        ['Delivery options', 'Agree on an import-ready file or handoff to your existing system.'],
      ]),
      cta: 'Discuss Your Requirements',
    },
    workflow: group('How invoice processing works', [
      ['Document intake', 'Receive files through the agreed channels.'],
      ['Field capture', 'Extract headers, line items and supporting fields.'],
      ['Validation and matching', 'Run document and business-rule checks.'],
      ['Exception handling', 'Route discrepancies for review and resolution.'],
      ['Quality review', 'Check output against the agreed requirements.'],
      ['Delivery and reporting', 'Deliver validated records and report volumes, quality and open exceptions.'],
    ]),
    why: group('Why choose Computyne?', [
      ['Financial document expertise', 'Support for invoices, purchasing documents and expense receipts.'],
      ['Human review', 'Specialists handle uncertain fields and exceptions.'],
      ['Flexible processing capacity', 'Scale support around recurring peaks and batch volumes.'],
      ['System-ready delivery', 'Prepare validated data in a format your systems can accept.'],
    ]),
    cases: {
      title: 'Invoice processing case studies',
      items: [
        {...item('Invoice processing for food cost management software', 'Computyne helped a restaurant technology platform capture and validate supplier invoice data.'), href: '/case-studies/invoice-processing-food-cost-management-software', linkLabel: 'Read the case study'},
        {...item('Invoice processing automation for a global logistics company', 'Computyne helped a logistics company automate invoice capture and streamline accounts payable.'), href: '/case-studies/invoice-processing-automation-for-global-logistics-company', linkLabel: 'Read the case study'},
      ],
    },
    security: item('Secure financial document handling', 'Processing follows ISO 27001 information security protocols with signed NDAs, role-based access controls and encrypted data handling.'),
    pricing: {
      ...group('Invoice processing pricing and onboarding', [
        ['Per-document pricing', 'Price recurring work according to the document type and field requirements.'],
        ['Batch pricing', 'Scope a defined batch around volume and turnaround.'],
        ['Tailored engagement', 'Agree on ongoing support for your processing and integration needs.'],
      ]),
      closing: ['Pricing depends on volume, document complexity, validation and integration requirements.', 'Use a representative sample to evaluate quality and turnaround before production.'],
      actions: ['Get a Quote', 'Start a Free Pilot'],
    },
    global: item('Global invoice processing support', 'Computyne supports clients in the United States, United Kingdom, Australia, Singapore, Europe, Canada and the GCC.'),
    faq: {items: faq.map(({title, desc}) => item(title, desc))},
  },
};
