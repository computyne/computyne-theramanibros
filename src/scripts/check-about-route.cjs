const fs=require('node:fs');
const path=require('node:path');
const root=process.cwd();
if(!fs.existsSync(path.join(root,'package.json'))) {console.error('Run from the Next.js project root containing package.json.');process.exit(1);}
const route='src/app/about-us/page.js';
const required=[route,'src/app/about-us/content.js','src/app/about-us/about.module.css','src/app/home.module.css','src/app/case-studies/QuoteForm.js','src/app/case-studies/caseStudies.css','src/components/sections/about-page/HowWeWork.js'];
let bad=false;for(const p of required){const ok=fs.existsSync(p);console.log((ok?'OK ':'MISSING ')+p);bad ||= !ok;}
if(fs.existsSync('app')) console.warn('Root app directory exists: Next.js may ignore src/app. Check which app directory is active.');
if(bad)process.exit(1);
console.log('Route files present. Stop dev server, clear .next, restart and test /about-us.');
