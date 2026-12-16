// Illustrative records for the section diagrams. Published results come from each page's case studies.
export const industries = {
  'real-estate': {
    source: 'Lease schedule', output: 'Property register', system: 'Property system',
    fields: [['Unit number','Unit ID'],['Lease end','Expiry date'],['Floor area','Area']],
    exception: 'Missing unit reference', record: 'Lease record', owner: 'Property manager'
  },
  'logistics-and-transportation': {
    source: 'Carrier manifest', output: 'Shipment register', system: 'Transport system',
    fields: [['Load number','Shipment ID'],['Carrier code','Carrier'],['Arrival time','Milestone']],
    exception: 'Unmatched load number', record: 'Shipment record', owner: 'Freight operations lead'
  },
  ecommerce: {
    source: 'Supplier catalogue', output: 'Listing file', system: 'Commerce platform',
    fields: [['Product code','SKU'],['Item name','Listing title'],['Stock count','Quantity']],
    exception: 'Missing product code', record: 'Seller account', owner: 'Store owner'
  },
  ites: {
    source: 'CRM export', output: 'Validated dataset', system: 'Business system',
    fields: [['Contact ID','Record key'],['Organisation','Account'],['Last update','Modified date']],
    exception: 'Duplicate record key', record: 'Client dataset', owner: 'Client system owner'
  },
  'finance-and-accounting': {
    source: 'Supplier invoice', output: 'Posting file', system: 'Finance system',
    fields: [['Supplier ID','Vendor code'],['Invoice no.','Reference'],['Gross amount','Document total']],
    exception: 'Missing PO reference', record: 'Payables record', owner: 'Finance controller'
  },
  'energy-and-utilities': {
    source: 'Meter readings', output: 'Billing input file', system: 'Utility billing system',
    fields: [['Meter serial','Meter ID'],['Read date','Period end'],['Usage','Billing units']],
    exception: 'Missing read interval', record: 'Meter account', owner: 'Utility billing lead'
  },
  healthcare: {
    source: 'Charge record', output: 'Claim preparation file', system: 'Practice system',
    fields: [['Encounter ID','Visit reference'],['Service date','Date of service'],['Charge','Billed amount']],
    exception: 'Missing visit reference', record: 'Patient record', owner: 'Authorised client reviewer'
  }
};
