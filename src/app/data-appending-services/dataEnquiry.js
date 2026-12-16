export const fields=[
  {
    "name": "name",
    "label": "Full name",
    "required": true,
    "maxLength": 100,
    "autoComplete": "name"
  },
  {
    "name": "email",
    "label": "Business email",
    "required": true,
    "maxLength": 254,
    "type": "email",
    "autoComplete": "email"
  },
  {
    "name": "phone",
    "label": "Phone number",
    "maxLength": 60,
    "type": "tel",
    "autoComplete": "tel"
  },
  {
    "name": "database",
    "label": "Database type",
    "maxLength": 300,
    "prompt": "CRM, customer database, supplier list or other records"
  },
  {
    "name": "requiredFields",
    "label": "Required fields",
    "maxLength": 300,
    "prompt": "Email, phone, address, company fields or custom attributes"
  },
  {
    "name": "volume",
    "label": "Approximate volume",
    "maxLength": 160,
    "prompt": "Input record count and geographic coverage"
  },
  {
    "name": "requirements",
    "label": "Business use and timing",
    "required": true,
    "maxLength": 5000,
    "prompt": "Intended use, delivery needs and preferred timeframe"
  }
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.requirements).length<10)errors.requirements='Please describe your requirements in at least 10 characters.';return errors;}
