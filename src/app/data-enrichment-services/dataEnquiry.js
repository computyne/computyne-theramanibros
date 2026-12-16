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
    "label": "Work email",
    "required": true,
    "maxLength": 254,
    "type": "email",
    "autoComplete": "email"
  },
  {
    "name": "company",
    "label": "Company",
    "required": true,
    "maxLength": 160,
    "autoComplete": "organization"
  },
  {
    "name": "phone",
    "label": "Phone number",
    "maxLength": 60,
    "type": "tel",
    "autoComplete": "tel"
  },
  {
    "name": "useCase",
    "label": "Company and use case",
    "maxLength": 300,
    "prompt": "CRM enrichment, ABM, account profiling or ongoing maintenance"
  },
  {
    "name": "volume",
    "label": "Records and required fields",
    "maxLength": 300,
    "prompt": "Approximate volume and attributes to be added"
  },
  {
    "name": "crm",
    "label": "CRM or delivery format",
    "maxLength": 300,
    "prompt": "System name, CSV/Excel schema or import requirements"
  },
  {
    "name": "requirements",
    "label": "Timeframe and access restrictions",
    "required": true,
    "maxLength": 5000,
    "prompt": "Desired schedule, source constraints and confidentiality requirements"
  }
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.phone)&&!/^\+?[0-9() .-]{7,60}$/.test(clean(values.phone)))errors.phone='Please enter a valid phone number.';if(clean(values.requirements).length<10)errors.requirements='Please describe your requirements in at least 10 characters.';return errors;}
