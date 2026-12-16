export const fields=[
 {name:'name',label:'Full name',required:true,maxLength:100,autoComplete:'name'},
 {name:'email',label:'Business email',required:true,maxLength:254,type:'email',autoComplete:'email'},
 {name:'company',label:'Company',required:true,maxLength:160,autoComplete:'organization'},
 {name:'phone',label:'Phone',maxLength:30,type:'tel',autoComplete:'tel'},
 {name:'systems',label:'Systems in use',maxLength:300},
 {name:'volume',label:'Approximate record volume',maxLength:160},
 {name:'frequency',label:'One-off or recurring requirement',maxLength:160},
 {name:'requirements',label:'Project brief',required:true,maxLength:5000},
];
export const clean=value=>typeof value==='string'?value.replace(/\u0000/g,'').trim():'';
export function validateDataEnquiry(values){const errors={};for(const f of fields){const v=clean(values[f.name]);if(values[f.name]!==undefined&&typeof values[f.name]!=='string')errors[f.name]='Please enter a text value.';else if(f.required&&!v)errors[f.name]=`Please enter ${f.label.toLowerCase()}.`;else if(v.length>f.maxLength)errors[f.name]=`Use ${f.maxLength} characters or fewer.`;}if(clean(values.name).length<2)errors.name='Please enter your full name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(values.email)))errors.email='Please enter a valid work email.';if(clean(values.phone)&&(!/^[+\d\s().-]+$/.test(clean(values.phone))||clean(values.phone).replace(/\D/g,'').length<7))errors.phone='Enter a valid phone number or leave this blank.';if(clean(values.requirements).length<10)errors.requirements='Please describe your requirements in at least 10 characters.';return errors;}
