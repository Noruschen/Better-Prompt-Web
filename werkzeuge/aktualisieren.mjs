// Abrufbare Dateien ändern, dann node werkzeuge/aktualisieren.mjs und node --test ausführen.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
const file=s=>new URL('../docs/'+s,import.meta.url);
const bytes=s=>readFileSync(file(s));
const hash=s=>createHash('sha384').update(bytes(s)).digest('base64');
let html=bytes('index.html').toString('utf8');
for(const [tag,resource] of [['link','stil.css'],['script','app.js'],['link','engine.js']]){
 const rx=new RegExp('<'+tag+'\\b[^>]*(?:href|src)="[.]/'+resource.replace('.','[.]')+'"[^>]*>');
 const match=html.match(rx)?.[0];
 if(!match)throw new Error('Fehlender Verweis auf '+resource);
 html=html.replace(match,match.replace(/\s+integrity="[^"]*"/,'').replace(/>$/,' integrity="sha384-'+hash(resource)+'">'));
}
if(process.argv.includes('--check')){
 if(html!==bytes('index.html').toString())throw Error('Bitte die Integritätswerte aktualisieren.');
}else writeFileSync(file('index.html'),html);
console.log('CSS und JavaScript geprüft.');
