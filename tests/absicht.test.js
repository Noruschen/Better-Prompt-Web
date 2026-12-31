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
test('Technische Druckgrösse ist keine Bildidee',()=>{
  for(const s of ['Langt das Foto 1920 x 1080 auf 18 x 12 cm bei 260 ppi?','Wie gross kann ich 3400 × 1600 Pixel bei 300 ppi drucken?','Eine Aufnahme mit 1200 px für 85 mm, wie viele ppi?']){
    const x=compose({source:s});assert.equal(x.kind,'pdf');assert.match(x.text,/Achse/);assert.doesNotMatch(x.text,/Szene|Motiv.*Kamera/);
  }
});
test('Bügelverschluss erzeugt keine Hinweise zu Kleidung',()=>{
  const x=compose({source:'Produktbild einer Glasflasche mit Bügelverschluss. Das Fenster ist rechts, ohne Schrift.'});
  assert.equal(x.kind,'product');assert.match(x.text,/Licht kommt von rechts/);
  assert.doesNotMatch(x.text,/Webstruktur|Kleiderbügel|Falten|Stoff|Etikett/);
});
test('Bei einer Entfernung zuerst die richtige Seite klären',()=>{
  const s='Nur den Ohrring links entfernen. Haare unverändert.';
  const x=compose({source:s});
  assert.equal(x.kind,'retouch');assert.match(x.text,/Bildseite/);assert.match(x.text,/Originalbild/);
  assert.doesNotMatch(compose({source:s,images:[{width:1000,height:500}]}).text,/Fehlt das Originalbild/);
});
test('Ein Widerspruch führt vor der Textarbeit zu einer kurzen Frage',()=>{
  const t=compose({source:'Kürze den Text auf 30 Wörter. Der Wortlaut soll vollständig unverändert bleiben.'}).text;
  assert.match(t,/Passagen streichen/);assert.doesNotMatch(t,/Ersetze unklare|fertige Textfassung/);
});
test('Eine Formel lässt Nullwerte zu',()=>{
 const t=compose({source:'Excel-Formel für D7 mal E7. Wenn leer, leer lassen, sonst Zahl inklusive 0.'}).text;
 assert.match(t,/Zahl 0/);assert.match(t,/Formel/);assert.doesNotMatch(t,/Division/);
});
test('Stückzahlen lösen keine unbestellten Zuschläge aus',()=>{
 const t=compose({source:'Offerte für 25 Karten. 1 h à CHF 100, Material CHF 10.'}).text;
 assert.match(t,/Preis pro Stück/);assert.doesNotMatch(t,/Spanne|Korrekturrunden/);
});
test('Schweizerdeutsch und Freigabe ohne Zusage',()=>{
 const t=compose({source:'schrib de kundin e mail, wenn ich bis 12.15 das ok ha chame am montag liefere. nüt verspräche'}).text;
 assert.match(t,/Wenn ich bis 12\.15/);assert.match(t,/Montag möglich/);assert.doesNotMatch(t,/Wenn eine kurze Nachricht/);
});
test('Mehrteilige Dateinamen bleiben nach einem Satzende unverändert',()=>{
  for(const f of ['fassung01.klein.v02.pdf','export_v4.07.tiff','äpfel-2027.v2.indd','app.light-mode.ts','neu.2028.b015.zip']){
    for(const brief of [false,true]){
      const s='Prüfe den Beschnitt. '+f;
      assert.ok(compose({source:s,brief}).text.includes(f),f);
    }
  }
});
test('Schaltflächentext ist keine Programmieraufgabe',()=>{
  const t=compose({source:'Vier kurze Texte für Buttons in der App. Nichts programmieren.'});
  assert.equal(t.kind,'text');assert.match(t.text,/Beschriftungen/);assert.doesNotMatch(t.text,/ausführbaren Stand/);
});
test('Illustration bleibt eine Zeichnung',()=>{
  const t=compose({source:'Flache Illustration von einem Tier im Siebdruck. Zweifarbig.'});
  assert.equal(t.kind,'picture');assert.match(t.text,/Farbflächen/);
  assert.doesNotMatch(t.text,/Kamera|Lichtquelle|Reflexe|Schärfe/);
});
test('Ein unklarer Verweis auf eine frühere Auswahl verlangt Klärung',()=>{
 const t=compose({source:'Mir gefällt das andere, wie gestern. Mach das.'});
 assert.match(t.text,/welche Fassung/);
});
test('Pauschale und Stückpreis sind getrennte Beträge',()=>{
 const t=compose({source:'Offerte für 40 Tassen für je 5 fr und einmalig 30 fr Einrichtung.'});
 assert.match(t.text,/genau einmal/);assert.doesNotMatch(t.text,/Spanne/);
});
test('Eine einzelne technische Frage löst keine Gesamtprüfung aus',()=>{
 const a=compose({source:'Sind die Fonts in der PDF eingebettet? Nur das prüfen.'}).text;
 assert.match(a,/Untergruppen/);assert.doesNotMatch(a,/Beschnitt|Auflösung|Farbräume/);
 const b=compose({source:'Prüfe nur Beschnitt im PDF. Endformat 100 x 140 mm.'}).text;
 assert.match(b,/Bildinhalt/);
});
test('Farbsaum und Buntstiftzeichnung bekommen eine passende Anleitung',()=>{
 const t=compose({source:'Beim Foto den weissen Saum am Haar entfernen.'}).text;
 assert.match(t,/Kontur/);assert.doesNotMatch(t,/verdeckt/);
 const i=compose({source:'Ein Kinderbuchbild mit Buntstiften gemalt.'}).text;
 assert.match(i,/Schraffur/);assert.doesNotMatch(i,/Kamera|Lichtquelle/);
});
test('Mengen und Stückpreise für die Kalkulation erkennen',()=>{
 const r=compose({source:'Was muss ich verlangen für 50 Pins zu je CHF 1.50 plus CHF 15 einmalig?'});
 assert.equal(r.kind,'quote');assert.match(r.text,/Menge mal Stückpreis/);
});
