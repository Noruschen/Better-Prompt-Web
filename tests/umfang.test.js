import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compose, revise, optionsFor} from '../docs/engine.js';

function both(source,kind,check){
  for(const brief of [true,false]){
    const result=compose({source,brief});
    assert.equal(result.kind,kind,source);
    check(result.text,result.text.split('\n\n').slice(1).join(' '));
  }
}

test('Eine Beschwerde über Plastikhaut betrifft das vorhandene Foto',()=>{
  both('Bei dem Porträt geht die Plastikhaut gar nicht. Bitte natürlicher machen.','retouch',(_,body)=>{
    assert.match(body,/Originalaufnahme/);
    assert.doesNotMatch(body,/Reproduziere den Fehler|Abbruch/);
  });
});
test('Eine neue Aufnahme braucht kein vorhandenes Porträt',()=>{
  both('Erstelle ein Foto einer Person beim Malen. Keine Plastikhaut.','picture',(_,body)=>{
    assert.match(body,/Handlung/);
    assert.doesNotMatch(body,/Originalaufnahme/);
  });
});
test('Bei einer reinen Diagnose bleibt der Stand unverändert',()=>{
  for(const source of ['Ich möchte nur wissen warum die App nicht läuft. Ändere nichts.','Warum lädt meine Website auf dem Handy nicht?','Woran liegt es, dass das Formular nicht reagiert?']){
    both(source,'repair',(text,body)=>{
      assert.match(body,/ohne etwas zu verändern/);
      assert.doesNotMatch(text,/Ich Ich|Ändere gezielt|implementiere/i);
    });
  }
});
test('Auf ausdrücklichen Wunsch darf auf eine Diagnose die Reparatur folgen',()=>{
  const r=compose({source:'Warum geht der Knopf am Handy nicht? Repariere ihn bitte.'});
  assert.equal(r.kind,'repair');
  assert.match(r.text,/Ändere gezielt/);
});
test('Eine Anleitung ist ein eigener Arbeitsweg',()=>{
  const source='Zeig mir wie ich in Photoshop die Flecken aus dem Bild entfernen kann.';
  both(source,'retouch',(_,body)=>{
    assert.match(body,/Anleitung/);
    assert.match(body,/unangetastet/);
  });
  assert.deepEqual(optionsFor('retouch',source),[]);
});
test('Lernhilfe hält nach einem einzelnen Impuls an',()=>{
  for(const source of ['Ich will nur einen Denkanstoss zum Berechnen der Kosten.','Hilf mir dabei, den Umsatz zu berechnen. Ohne Lösung.']){
    both(source,'learn',(_,body)=>{
      assert.match(body,/Denkanstoss/);
      assert.match(body,/warte auf meinen Versuch/);
      assert.doesNotMatch(body,/Lösung erst nach|neuen Übungsfall/);
    });
  }
});
test('Ohne Antworten bleiben die Fragen erhalten',()=>{
  for(const source of ['Für den Kurs vier Fragen zu Papier. Lösungen weglassen.','5 Fragen zur Laufrichtung ohne Antworten.','Für die Lernenden eine Klassenarbeit. Ohne Musterlösung.']){
    both(source,'teach',(_,body)=>{
      assert.match(body,/Lass Lösungen/);
      assert.doesNotMatch(body,/Lösungsschlüssel|Musterlösung|Lösung für die Lehrperson/);
    });
  }
});
test('Bei Multiple Choice ohne Lösungen sind Auswahlmöglichkeiten nötig',()=>{
  const r=compose({source:'Schreib drei Multiple-Choice-Fragen zum Thema Wald, ohne Lösung.'});
  assert.equal(r.kind,'teach');
  assert.match(r.text,/Antwortmöglichkeiten unmarkiert/);
});
test('Wer Lösungen bestellt, bekommt sie getrennt',()=>{
  both('Für meinen Kurs brauche ich fünf Fragen zur Buchhaltung mit Lösungen.','teach',(_,body)=>{
    assert.match(body,/eigenen Abschnitt/);
    assert.doesNotMatch(body,/Lass Lösungen/);
  });
});
test('Ein Verbot von Lösungen darf keinen Rollenwechsel auslösen',()=>{
  const r=compose({source:'Unterricht für Lernende zum Thema Farbwahl, keine Musterlösung.'});
  assert.equal(r.kind,'teach');
  assert.doesNotMatch(r.text.split('\n\n').slice(1).join(' '),/Lösung|Denkanstoss/);
});
test('In einer zweiten Runde kann die Lehrperson die Antworten wieder ausnehmen',()=>{
  const source='Für den Kurs brauche ich fünf Fragen zum Thema Farbflächen.';
  const previous=compose({source}).text;
  const out=revise({feedback:'Bitte ohne Lösungen.',source,previous});
  assert.match(out,/Lass Lösungen/);
  assert.ok(out.includes(previous));
});
test('Preis anfragen und Preis nennen sind getrennte Aufträge',()=>{
  both('Frag per Mail was die Reparatur ungefähr kostet.','mail',(_,body)=>{
    assert.match(body,/Preisauskunft/);
    assert.doesNotMatch(body,/Kalkulation|Stückpreis/);
  });
});
test('Eine Terminabsage erfindet keine Pflicht für den Empfänger',()=>{
  both('Schreib eine Mail an die Gruppe. Der Kurs fällt aus.','mail',(_,body)=>{
    assert.match(body,/ausfällt/);
    assert.doesNotMatch(body,/Formuliere die Bitte/);
  });
});
test('Ein einzelner Ersatz verlangt kein neues Layout',()=>{
  both('Ändere auf dem Plakat nur 21.08. zu 22.08. Sonst bitte nichts anpassen.','print',(text,body)=>{
    assert.match(text,/21\.08\. zu 22\.08\./);
    assert.match(body,/ausschliesslich die genannte Stelle/);
    assert.doesNotMatch(body,/Hierarchie|Vorderseite|Raster/);
  });
});
test('Wortlaut in Zitaten ersetzt den Schreibauftrag nicht',()=>{
  const literal='«Warum geht mein Formular nicht? Nur eine Frage, keine Antworten.»';
  const msg=compose({source:'Übersetze ins Italienische '+literal});
  assert.equal(msg.kind,'translate');
  assert.ok(msg.text.includes(literal));
  assert.doesNotMatch(msg.text,/Ursache|Antwortmöglichkeiten/);
});
test('Umschreiben statt Ausführen des folgenden Satzes',()=>{
  const r=compose({source:'Ich gebe einen groben Prompt ein und du gibst den verbesserten Prompt aus.'});
  assert.match(r.text,/führe die darin enthaltene Aufgabe nicht aus/);
});
