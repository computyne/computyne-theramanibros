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
    "name": "sources",
    "label": "Appraisal Document Types / Source Format",
    "maxLength": 200
  },
  {
    "name": "volume",
    "label": "Approximate Monthly Report Volume",
    "maxLength": 100
  },
  {
    "name": "system",
    "label": "Target Output System",
    "maxLength": 200
  },
  {
    "name": "turnaround",
    "label": "Desired Turnaround",
    "maxLength": 100
  },
  {
    "name": "requirements",
    "label": "Required Fields and Project Notes",
    "maxLength": 5000
  }
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.phone)&&!/^\+?[0-9() .-]{7,60}$/.test(clean(values.phone)))errors.phone='Please enter a valid phone number.';return errors;}
