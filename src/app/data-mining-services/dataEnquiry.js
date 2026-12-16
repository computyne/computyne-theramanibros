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
    "label": "Work Email",
    "required": true,
    "maxLength": 254,
    "type": "email",
    "autoComplete": "email"
  },
  {
    "name": "company",
    "label": "Company",
    "maxLength": 160,
    "autoComplete": "organization"
  },
  {
    "name": "phone",
    "label": "Phone",
    "maxLength": 60,
    "type": "tel",
    "autoComplete": "tel"
  },
  {
    "name": "industry",
    "label": "Industry",
    "maxLength": 160
  },
  {
    "name": "goal",
    "label": "Project Goal",
    "required": true,
    "maxLength": 500
  },
  {
    "name": "sources",
    "label": "Data Sources or Sample",
    "maxLength": 500,
    "prompt": "Describe sources only; do not send sensitive data"
  },
  {
    "name": "volume",
    "label": "Approximate Record Volume",
    "maxLength": 100
  },
  {
    "name": "format",
    "label": "Delivery Format",
    "maxLength": 100
  },
  {
    "name": "timeline",
    "label": "Target Timeline",
    "maxLength": 100
  },
  {
    "name": "requirements",
    "label": "Message",
    "required": true,
    "maxLength": 5000
  }
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.phone)&&!/^\+?[0-9() .-]{7,60}$/.test(clean(values.phone)))errors.phone='Please enter a valid phone number.';if(clean(values.requirements).length<10)errors.requirements='Please describe your requirements in at least 10 characters.';return errors;}
