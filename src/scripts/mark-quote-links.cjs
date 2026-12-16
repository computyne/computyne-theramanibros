const fs = require('node:fs');
const path = require('node:path');
let count = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (!/^(header|footer|navigation)$/i.test(entry.name)) walk(file); continue; }
    if (!/\.[jt]sx?$/.test(file) || /header|footer|navigation/i.test(entry.name)) continue;
    const old = fs.readFileSync(file,'utf8');
    const next = old.replace(/<(Link|a)\b([^<>]*?\bhref\s*=\s*["']\/contact-us["'][^<>]*?)>(\s*(?:Get a Free Quote|Get Free Consultation|Get a Free Consultation|Request a Free Quote)\b[^<]*(?:<span\b[^>]*>[^<]*<\/span>\s*)?)<\/\1>/gi, (all,tag,attrs,body) => {
      if (/data-(?:home-)?quote-scroll/.test(attrs)) return all;
      return `<${tag}${attrs} data-quote-scroll="true">${body}</${tag}>`;
    });
    if(next !== old){ fs.writeFileSync(file,next); count++; console.log(file); }
  }
}
walk('src'); console.log(`Updated ${count} files. Review git diff before deployment.`);
