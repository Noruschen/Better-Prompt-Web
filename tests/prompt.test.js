import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compose,infer,optionsFor,printSize,revise,topics,wordCount} from '../docs/engine.js';

const cases=[
 ['site','ne website für meine gärtnerei'],
 ['site','Website für einen Buchladen, kein Shop.'],
 ['transfer','Hier ist ein PDF. Mach daraus eine Webseite.'],
 ['layout','Die Seite ist viel zu unübersichtlich.'],
 ['layout','Ich möchte beim Menü eine klarere Navigation.'],
 ['shop','Ein Onlineshop für gebrauchte Bücher.'],
 ['feedback','Prüf meine Seite aus Kundensicht.'],
 ['security','Kontrolliere den Datenschutz auf meiner Website.'],
 ['repair','Das Formular funktioniert plötzlich nicht mehr.'],
 ['repair','Das Laden dauert zu lang.'],
 ['interaction','Die Bewegung ruckelt beim Scrollen.'],
 ['interaction','Der Ball hüpft zu hoch.'],
 ['realism','Die Flamme wirkt unecht.'],
 ['product','Ein Produktfoto von einer Flasche mit weissem Etikett.'],
 ['retouch','Nur den Hintergrund beim Gruppenfoto austauschen.'],
 ['retouch','Der Schatten sitzt falsch. Bitte korrigieren.'],
 ['retouch','Beim Porträt den Hautton korrigieren.'],
 ['picture','Ein Bild von einem Koch für ein Plakat.'],
 ['picture','Illustration für eine Einladungskarte.'],
 ['photoMotion','Mach aus diesem Foto einen kurzen Film.'],
 ['video','Ein Clip fürs Schaufenster.'],
 ['space','Baue einen Drehstuhl in 3D.'],
 ['print','Ein Wickelfalz für unser Lokal.'],
 ['print','Keine Website, nur einen Flyer für ein Konzert.'],
 ['print','Das Logo bleibt. Gestalte eine Postkarte.'],
 ['pdf','Kontrolliere den Anschnitt an allen Seiten.'],
 ['pdf','Reicht die Auflösung für den Druck bei A4?'],
 ['box','Entwickle eine Faltschachtel aus Karton.'],
 ['identity','Zeichne ein Signet für die Schreinerei.'],
 ['ideas','Ich suche drei neue Ideen für den Unterricht.'],
 ['slides','Mach eine Präsentation zum Thema Farbmischung.'],
 ['plan','Plane eine Wanderung für Samstag.'],
 ['mail','Schreibe einen Brief mit der Bitte um neue Druckdaten.'],
 ['mail','Ich brauche eine freundliche Antwort an den Auftraggeber.'],
 ['teach','Erstelle zwei Lektionen zum Thema Falten.'],
 ['learn','Frag mich zum Kapitel 4 ab.'],
 ['text','Schreibe einen kurzen Text für die Einladung.'],
 ['translate','Übersetze diesen Text ins Französische.'],
 ['summary','Fass das Dokument bitte zusammen.'],
 ['quote','Erstelle eine Offerte für die neue Vereinswebsite.'],
 ['data','Zeig mir die Formel für meine Excel-Tabelle.'],
 ['program','Eine kleine App für die Planung der Arbeit.'],
 ['study','Recherchiere die besten Anbieter für Bürobedarf.'],
 ['other','Was ist heute möglich?']
];
for (const [kind,source] of cases) {
  test('Aufgabe erkennen · '+source,()=>{
    assert.equal(infer(source),kind);
    const r=compose({source});
    assert.equal(r.kind,kind);
    assert.ok(r.text.length>=80);
    assert.doesNotMatch(r.text,/undefined|^null$|\[object|[{}]|^Erstelle (?:einen )?Prompt/m);
    assert.ok(wordCount(r.text)<208);
  });
}

for(const k of Object.keys(topics))test('Bearbeiten · '+k,()=>{
  const source='Das ist der Entwurf für «Drei & Eins».';
  const request={source,topic:k,literal:true,context:'Am Mittwoch, 8. Mai.',keep:'Schrift und Signet.'};
  const v=compose(request);
  assert.equal(v.kind,k);
  assert.ok(v.text.startsWith(source));
  assert.ok(v.text.includes(request.keep)&&v.text.includes(request.context));
  const short=compose({...request,brief:true});
  assert.ok(short.text.length<=v.text.length && short.text.includes(request.keep));
  for(const hint of optionsFor(k,source)){
    const extra=compose({...request,options:[hint.label]});
    assert.ok(extra.text.includes(hint.plain));assert.equal(compose(request).text,v.text);
  }
});
test('Keine mehrfachen Aufträge zum Prompten',()=>{
  for(const source of ['erstelle mir einen guten prompt für eine website','schreib mir ein prompt für eine Website','ich möchte den perfekten Prompt für eine Website','Prompt: Eine Website für meine Werkstatt']){
    const t=compose({source}).text;assert.doesNotMatch(t,/\bprompt\b/i);assert.match(t,/Website/);
  }
});
test('Dialekt und Einschränkungen',()=>{
 const source='i bruch e websiite für mini bäckerei, söll edel sii und nid austauschbar';
 const text=compose({source}).text;
 assert.ok(text.includes('Website für meine Bäckerei'));assert.doesNotMatch(text,/websiite|nid|söll|bruch\b/);
});
test('Preis, Anführungszeichen und Zeitangabe',()=>{
 const s='ein Plakat für «mal ne websiite» bis 13.05.2027 um 17.45 Uhr, CHF 1’299.95';
 const t=compose({source:s}).text;for(const x of ['«mal ne websiite»','13.05.2027','17.45','CHF 1’299.95'])assert.ok(t.includes(x),x);
});
test('Kein fremder Inhalt bei der Einbettung',()=>{
 const source='Aufgabe\nTausche x = 3 nur in a1.js. Siehe https://example.org/bild?t=2';
 assert.ok(compose({source}).text.includes(source));
});
test('Allgemeine Eingabe und Leerzeichen',()=>{
 assert.equal(compose({source:'    '}).text,'');assert.equal(infer(undefined),'other');
 assert.equal(compose({source:'Aufgabe',topic:'constructor'}).kind,'other');
});
test('Zweite Runde bewahrt Ausgangslage und Vorgabe',()=>{
 const previous='Drei Bilder. Im ersten Bild nur eine Person.';
 const v=revise({previous,feedback:'Der Hintergrund ist zu hell.',keep:'Personen und Kleidung.'});
 assert.ok(v.includes(previous)&&v.includes('Hintergrund')&&v.includes('Personen und Kleidung.'));
 assert.equal(revise({previous,feedback:''}),'');
});
test('Echte Pixelmasse, keine Dateinamen',()=>{
 const x=compose({source:'Bild für einen Flyer',images:[{width:3000,height:2000,name:'Intern-2.jpg'}]});
 assert.ok(x.text.includes('3000 × 2000 px'));assert.ok(!x.text.includes('Intern'));
 assert.deepEqual(printSize(3000,1500,300),[254,127]);assert.equal(printSize(0,1732),null);
});
test('Enger Auftrag zur Druckprüfung',()=>{
 const t=compose({source:'Bitte nur den Beschnitt prüfen. 2 mm verlangt.'}).text;
 assert.match(t,/2 mm/);assert.doesNotMatch(t,/3 mm|Farbprofil|Schriften|Werte schätzen/);
});
test('Keine echte Zahlung in einem reinen Reservationsablauf',()=>{
 const t=compose({source:'Ich will einen Onlineshop nur für Reservationen, ohne Onlinezahlung.'}).text;assert.doesNotMatch(t,/Testkauf|Warenkorb/);
});
test('Umgebungswechsel verändert die Vorgaben nicht',()=>{
 const source='ein Bild für ein Geschenk. «Silber. Licht.»';
 assert.equal(compose({source}).text,compose({source}).text);
});
test('Knappe Aufforderung bleibt knapp',()=>{
 const t=compose({source:'Nur einen Betreff für mein Mail zur neuen Frist.'}).text;
 assert.ok(wordCount(t)<52);assert.match(t,/Betreffzeile/);
});
test('Widerspruch sichtbar machen',()=>{
 const t=compose({source:'Ein einfarbiges Logo, aber vierfarbig.'}).text;assert.match(t,/Kläre/);
});
