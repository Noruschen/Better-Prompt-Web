import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compose,infer,revise} from '../docs/engine.js';

// Dieselbe Sache kann Vorlage, Inhalt oder verbindliche Grenze des Auftrags sein.
const cases=[
  ['Aus meiner Skizze eine Website machen.','transfer'],
  ['Ein Mail wegen der fehlenden Skizze der Website.','mail'],
  ['Die Kunden finden die Öffnungszeiten auf der Website nicht.','layout'],
  ['Ich brauche eine Offerte für diese Website.','quote'],
  ['Nur den Titel der Website ändern, das Logo bleibt.','site'],
  ['Ein Bild von einer Person mit Hut.','picture'],
  ['Der Hut sitzt auf dem Kopf zu hoch.','retouch'],
  ['Eine Bildunterschrift zum Foto mit Hut.','text'],
  ['Den ersten Absatz vom Brief vereinfachen.','text'],
  ['Werbeclip von der Montage.','video'],
  ['Verwandle das Foto in ein Video.','photoMotion'],
  ['Rösterei als Onepager.','site'],
  ['Eine kurze Übung für die Lernenden.','teach'],
  ['Ich lerne selber. Erklär mir die Vollkostenrechnung.','learn'],
  ['Was würdest du für dieses Logo verrechnen?','quote'],
  ['Eine Banderole aus Karton ohne Kleber.','box'],
  ['Diesen Brief bitte ins Italienische übersetzen.','translate'],
  ['Die Kamera auf dem Bild wirkt zu gross.','retouch'],
  ['Website für den Verein. «Unser Logo» ist der Titel.','site'],
  ['Beim Scrollen zittert mein Foto auf der Website.','interaction'],
  ['Als Berufsbildner brauche ich neue Projektideen.','ideas'],
  ['Ordne mir diese Woche, ich brauche einen Wochenplan.','plan'],
  ['Ich brauche eine Liste der Druckfehler im PDF. Bitte prüfen.','pdf'],
  ['Erstelle einen Auftrag für den Unterricht.','teach']
];
for(const [s,kind] of cases)test('Ziel der Anfrage · '+s,()=>assert.equal(infer(s),kind));
test('Beschnitt bleibt isoliert und messbar',()=>{
  const t=compose({source:'Nur den Beschnitt prüfen, 4 mm.'}).text;
  assert.match(t,/4 mm/);assert.match(t,/Kante/);assert.match(t,/Bildinhalt/);
  assert.doesNotMatch(t,/3 mm|Schrift|Farbprofil/);
});
test('Aus einer Bitte um Kürzung wird kein Bearbeitungsverbot',()=>{
  const t=compose({source:'Kürze den Text. Sonst nichts ändern.'}).text;
  assert.doesNotMatch(t,/Beurteile den aktuellen Stand|\.\.\s/);
  assert.match(t,/Kürze/);assert.match(t,/unverändert/);
});
test('Der feste Wortlaut wird als Nutztext behandelt',()=>{
  const source='Korrigiere nur die Rechtschreibung im Text: chasch mer es MAIL schriibe? «1x».';
  assert.ok(compose({source}).text.startsWith(source));
});
test('Ausschlüsse gelten auch für die Fachhinweise',()=>{
  const t=compose({source:'Website für eine Praxis. Keine Terminbuchung. Keine Öffnungszeiten.'}).text;
  assert.doesNotMatch(t.split('\n').slice(1).join('\n'),/Terminwahl|Öffnungszeiten|Buchungssystem/);
});
test('Eine solche Anfrage verschickt noch keine E-Mail',()=>{
  const t=compose({source:'Schreib der Kundin dass die Freigabe bis 15.45 da sein muss.'}).text;
  assert.match(t,/15\.45/);assert.match(t,/nicht ab/);
});
test('Sprechzeit folgt den Vorgaben',()=>{
  for(const [n,min,seconds] of [[4,6,90],[8,4,30],[15,5,20]]){
    const t=compose({source:n+' Folien für '+min+' Minuten'}).text;
    assert.ok(t.includes(seconds+' Sekunden pro Folie'));
  }
  assert.doesNotMatch(compose({source:'12 Folien und 30 Sekunden pro Folie.'}).text,/im Mittel/);
});
test('Keine Fachfremdheit durch Wortteile',()=>{
  for(const w of ['Weiterbildung','Ausbildung','Preise ändern','Berufsbildner','Leitbild']){
    const r=compose({source:w});
    assert.notEqual(r.kind,'picture');assert.doesNotMatch(r.text,/Reiseplan|realistischem Zeitbedarf, Weg/);
  }
});
test('Änderung an der Brille behält den ursprünglichen Auftrag',()=>{
  const previous='Bearbeite das Porträt mit «rot.04» und 3100 px Breite.';
  const t=revise({previous,source:'Das Foto soll natürlicher wirken.',feedback:'Die Brille schwebt vor der Nase.',keep:'Augen und Ausdruck.'});
  assert.ok(t.includes(previous));assert.match(t,/Bügel/);assert.match(t,/Augen und Ausdruck/);
});
test('Vorschau, eindeutige Zuordnung und Namenskonflikte',()=>{
  const t=compose({source:'Ein Programm zum Umbenennen meiner Dateien.'}).text;
  assert.match(t,/Probelauf/);assert.match(t,/Namenskonflikte/);
});
test('Optionen schützen gegen Fachverwechslung',()=>{
  const s='Ein Text mit dem Slogan «Webseite Druck Logo 12.00» für das Team.';
  assert.ok(compose({source:s,topic:'text'}).text.includes('«Webseite Druck Logo 12.00»'));
});
test('Lange Aufträge bleiben erhalten und ergeben keine Platzhalter',()=>{
  const s='ein Auftrag mit Notizen\n'+('weitere Angaben '.repeat(371));
  const t=compose({source:s}).text;
  assert.ok(t.startsWith(s.trim()));assert.doesNotMatch(t,/undefined|\[object Object\]|NaN/);
});
