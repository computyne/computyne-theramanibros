import {readFileSync} from 'node:fs';
import {join} from 'node:path';
// RFC 4180 quoted fields, including embedded line breaks.
const source=readFileSync(join(process.cwd(),'src/app/data-collection-services/content.csv'),'utf8');
const rows=[];let row=[],field='',quoted=false;
for(let i=0;i<source.length;i++){const c=source[i];if(c==='"'){if(quoted&&source[i+1]==='"'){field+='"';i++;}else quoted=!quoted;}else if(!quoted&&c===','){row.push(field);field='';}else if(!quoted&&c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}else field+=c;}
if(field||row.length){row.push(field);rows.push(row);}
export const roles=rows.slice(1).filter(r=>r[0]==='solution').map(r=>({id:r[1],title:r[2],desc:r[3],url:r[4],data:JSON.parse(r[5])}));
export const faq=rows.slice(1).filter(r=>r[0]==='faq').map(r=>({title:r[2],desc:r[3]}));
