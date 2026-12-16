const fs=require('fs'); const path=require('path');
const dir=path.resolve('src/app/about-us'); const file=path.join(dir,'page.js');
if(!fs.existsSync(file)) throw Error('Run from project root containing src/app/about-us/page.js');
let s=fs.readFileSync(file,'utf8');
if(s.includes('AboutPageEnhancements')) throw Error('Update already applied');
const main=/<main(?=\s|>)[^>]*>/; if(!main.test(s)) throw Error('No static main element found; manual integration required.');
const backup=file+'.before-about-update'; if(fs.existsSync(backup)) throw Error('Backup already exists; inspect before retrying.');
fs.copyFileSync(file,backup);
s=s.replace(main,tag=>tag.replace(/>$/, ' data-about-page="true">')+'<AboutPageEnhancements/>');
s=s.replace(/href\s*=\s*(["'])#quote-request\1/g,'href="/contact-us" data-about-quote="true"');
const imports='import AboutPageEnhancements from "./AboutPageEnhancements";\nimport "./about-enhancements.css";\n';
// Preserve any existing client directive.
s=s.replace(/^(\s*["']use client["'];?\s*)?/,m=>m+imports);
fs.writeFileSync(file,s); console.log('Updated '+file+'; backup: '+backup);
