export const fields=[
  {
    "name": "name",
    "label": "Full Name",
    "required": true,
    "maxLength": 100,
    "autoComplete": "name"
  },
  {
    "name": "email",
    "label": "Business Email",
    "required": true,
    "maxLength": 254,
    "type": "email",
    "autoComplete": "email"
  },
  {
    "name": "phone",
    "label": "Phone",
    "maxLength": 60,
    "type": "tel",
    "autoComplete": "tel"
  },
  {
    "name": "company",
    "label": "Company",
    "maxLength": 160,
    "autoComplete": "organization"
  },
  {
    "name": "sourceType",
    "label": "Source Type",
    "maxLength": 300,
    "prompt": "PDFs, websites, APIs, databases or other sources"
  },
  {
    "name": "volume",
    "label": "Approximate Volume",
    "maxLength": 300,
    "prompt": "Approximate record or document count"
  },
  {
    "name": "format",
    "label": "Required Format",
    "maxLength": 300,
    "prompt": "CSV, Excel, JSON, XML or agreed schema"
  },
  {
    "name": "requirements",
    "label": "Project Details",
    "required": true,
    "maxLength": 5000,
    "prompt": "Target fields, intended use, update cadence and access restrictions"
  }
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.phone)&&!/^\+?[0-9() .-]{7,60}$/.test(clean(values.phone)))errors.phone='Please enter a valid phone number.';if(clean(values.requirements).length<10)errors.requirements='Please describe your requirements in at least 10 characters.';return errors;}
