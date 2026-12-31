// Vor der Veröffentlichung Abhängigkeiten in ihrer Reihenfolge prüfen und versionieren.
// Die Versionskennung wechselt mit dem Inhalt. So werden bereits zwischengespeicherte
// JavaScript-Dateien beim Aktualisieren der Seite zuverlässig ersetzt.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
const file=s=>new URL('../docs/'+s,import.meta.url);
const original=s=>readFileSync(file(s),'utf8');
const hash=(s,type='sha384',format='base64')=>createHash(type).update(s).digest(format);
const address=(name,text)=>'./'+name+'?v='+hash(text,'sha256','hex').slice(0,12);
const check=process.argv.includes('--check');
const engine=original('engine.js');
const app=original('app.js').replace(/from '\.\/engine\.js(?:\?v=[a-f0-9]+)?'/, "from '"+address('engine.js',engine)+"'");
if(!app.includes("from '"+address('engine.js',engine)+"'"))throw Error('Import der Sprachregeln fehlt.');
let html=original('index.html');
for(const [tag,name,data] of [['link','stil.css',original('stil.css')],['link','engine.js',engine],['script','app.js',app]]){
  const rx=new RegExp('<'+tag+'\\b[^>]*(?:href|src)="[.]/'+name.replace('.','[.]')+'(?:\\?v=[a-f0-9]+)?"[^>]*>');
  const current=html.match(rx)?.[0];
  if(!current)throw new Error('Fehlender Verweis auf '+name);
  const next=current.replace(/\s+integrity="[^"]*"/,'').replace(/(href|src)="[^"]+"/,'$1="'+address(name,data)+'"')
    .replace(/>$/,' integrity="sha384-'+hash(data)+'">');
  html=html.replace(current,next);
}
for(const [name,data] of [['app.js',app],['index.html',html]]){
  if(data===original(name))continue;
  if(check)throw Error('Versionskennung oder Integritätswert in '+name+' aktualisieren.');
  writeFileSync(file(name),data);
}
console.log('Versionen und Integrität von CSS und JavaScript geprüft.');
