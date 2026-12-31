// Ein lokaler Textbaukasten. Kein Modell, keine Netzwerkaufrufe.
export const topics = {
  site: 'Website', layout: 'Übersicht', transfer: 'Vorlage umsetzen', repair: 'Fehler beheben',
  interaction: 'Bewegung', shop: 'Onlineshop', identity: 'Logo', product: 'Produktbild',
  picture: 'Bildidee', retouch: 'Bildkorrektur', print: 'Drucksache', pdf: 'Druckdaten',
  box: 'Verpackung', video: 'Film', space: '3D', quote: 'Offerte', mail: 'Nachricht',
  teach: 'Unterricht', learn: 'Lernen', text: 'Text', program: 'Anwendung', data: 'Tabelle',
  ideas: 'Ideen', slides: 'Präsentation', summary: 'Zusammenfassung', translate: 'Übersetzung', plan: 'Planung', photoMotion: 'Bild zum Film', realism: 'Realismus', security: 'Website prüfen', study: 'Recherche', feedback: 'Beurteilung', other: 'Allgemein'
};

const norm = s => smooth(String(s || '')).normalize('NFKC').toLowerCase().replaceAll('ß','ss')
  .replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()
  .replace(/\b(?:websiet[e]?|websit[e]?s?|webs[ei]te[n]?|webseit[e]?n?|we[bp]seite|hom[e]?page|webpage)\b/g,'website')
  .replace(/mue(tze|sli)/g,'mü$1').replace(/fuer\b/g,'für').replace(/ueber/g,'über')
  .replace(/kuenstlich/g,'künstlich').replace(/hindergrund/g,'hintergrund')
  .replace(/\b(?:fotto|photo)\b/g,'foto').replace(/\b(?:offertte|oferte)\b/g,'offerte')
  .replace(/\b(?:druckdatei[e]?n?|print[- ]?pdf)\b/g,'druckdaten');
const omission = /\b(?:ohne|ausser|kein(?:e|en|em|er|es)?|weder|noch ohne|nicht (?:als|für|mit|auf|in|zu))\s+(?:(?:ein\w*|neue\w*|ander\w*|komplett\w*|eigene\w*|die|das|der|den|meine\w*|diese\w*)\s+){0,3}(website|logo|shop|onlineshop|film|video|pdf|drucksache|flyer|illustration|bild|foto|wordpress|animation|blender|indesign|photoshop|illustrator|text|code|mail|präsentation|layout|hintergrund|zahlung)\b/g;
const protectedNoun = /\b(website|logo|shop|film|video|pdf|flyer|bild|foto|animation|text|schrift|layout|hintergrund)\s+(?:(?:muss|soll|darf|auf keinen fall)\s+)?(?:nicht (?:an(?:rühr|fass)\w*|ändern|verändern|bearbeiten|neu)|bleibt?|behalten|unverändert|gleich bleiben|so bleiben|stehen lassen)\b/g;
const printItem = /flyer|faltblatt|drucksache|brosch[üu]re|plakat|poster|zeitung|visitenkarte|postkarte|programmheft|titelblatt|titelseite|faltung|umschlag|speisekarte|menükarte|jahresbericht|magazin|buchdeckel|\bdruck\b|indesign|briefpapier|einladungskarte|werbemittel|leporello|katalog|wickelfalz|falzflyer|zickzackfalz|kuvert|falzprospekt|prospekt|roll[- ]?up|menükarte|doppelseite|anzeigenlayout/;
const pictureItem = /foto|bild|aufnahm|portr[äa]t|licht|gesicht|freistell|retusch|haare|haarschnitt|schatten|mütze|brille|ohrring|haut|hintergrund|person|etikett|montage|reflexion|photoshop/;
const motion = /scroll|animier|bewegt|bewegung|ruckel|hakt\b|sprung|sprünge|springt|nachschwing|mauszeiger|parallax|hover|übergang|interaktiv|drehen lassen|schwing|fliegt|schwebt|physik|welle[n]?\b|webgl/;
const modify = /aufgesetzt|aufgeklebt|kleb[t e]|ändern|austausch|korrig|optimier|überarbeit|bearbeit|nachbesser|angleich|pass\w* .* an\b|passt nicht|grösser|kleiner|falsche? |muss weg|gleich lassen|sieht|wirkt|entfern|anpass|behalt|retusch|freistell|unecht|ersetz|unverändert|schneide|abschneid|mach .*echter|verbesser|unrealist|falsch|natürlicher|zu glatt|bleib|nimm .* weg|füg\w* .*(ein|hinzu)\b|wegmachen/;
const delivery = /website|landing ?page|startseite|unterseite|internetseite|\bseite\b|\bweb(?:design|auftritt|shop)\b|portfolio|online[- ]?shop|wordpress|navigation|webseite|scroll|html|css|auftritt (?:im netz|online)|firmenauftritt|internetauftritt|webpräsenz|onlinepräsenz/;
const price = /(?:konkretes|verbindliches|unverbindliches|detailliertes|schriftliches) angebot|offert\w*|preisvorschlag|kostenvoranschlag|kalkulat|angebot (?:für|an|erstellen)|angebot (?:über|schreiben)|was (?:soll|kann) ich .*verlangen|was kostet|budgetier/;
const preflight = /pre[- ]?flight|druckfertig|druckreif|beschnitt|druckdaten|druckvorstufe|farbauftrag|tonwert|schriften .*eingebettet|pdf\s?\/[xX]|überdruck|auflösung .*reich|anschnitt|trimbox|ausgabeprofil|druckfähig/;
const checking = /prüf|check|kontroll|analys|fehl[et]|preflight|druckfertig|druckfähig|druckreif|reicht|stimmt|pass[et]n?.*druck|gut zum druck|pre-flight/;

// Bestellte Handlung vor dem Gegenstand bestimmen. Ein Foto ist oft nur die Vorlage,
// ein PDF nur der Anhang der gewünschten Nachricht. Keine Änderungen am Original.
const media={
  design:/skizze|entwurf|scribble|wireframe|screenshot|bildschirmfoto|vorlage|mustervorlage|canva|figma|layout|zeichnung|mockup|\bpdf\b|flyer/,
  photo:/bild\b|foto|porträt|aufnahme|selfie|illustration|gemälde|\bjpe?g\b|\bpng\b/,
  clip:/film|video|clip|\breel\b|schwenk|kamerafahrt|schwenken|zoom|parallaxe|zum leben|animier|bewegen lassen|bewegtes bild/,
  web:/einseiter|one[- ]?pager|webseite|www[- ]?seite|webauftritt|website|homepage|landing[- ]?page|html|webdesign|internetseite|microsite|portfolio|webpräsenz/,
  message:/\b(?:mail|e[- ]?mail|brief|nachricht|antwort|absage|zusage|sms|whatsapp|mitteilung|betreff|anschreiben|einladung|rückmeldung|bewerbungsschreiben|motivationsschreiben)\b/,
  recipient:/(?:kund(?:e|en|in|innen)|interessent|auftraggeber|chef|chefin|team|betrieb|mitarbeiter|kolleg|druckerei|lieferant|firma|partner|eltern|klasse|ihm|ihr|ihnen|abteilung|vermieter|lehrperson|vorgesetzte)/,
  device:/mobil|handy|iphone|ipad|smartphone|desktop|browser|safari|firefox|chrome|android|tablet|menü|formular|button|knopf|warenkorb|app\b|website|navigation/,
  drag:/losl[äa]ss|losgelassen|(?:zieh\w*|gezog\w*) und (?:dann |wieder )?los|beim ziehen|verschieb|nachzieh|zurückschnell|zurückfeder|ziehen und|wischgeste|beim wischen|drag(?:gen)?\b|drop\b|auspendeln|federt|nachwipp|schwingt|abbrems|trägheit|schwung/,
  pose:/brille|kette|ring\b|ohrring|uhr\b|hut\b|kappe|mütze|schal|schuhe|kleidung|ärmel|kapuze|kleid|socken|haare|perücke|schmuck|bart|kopfhörer|gürtel/,
  contact:/zu (?:hoch|tief|weit|gross|klein)|schweb|aufgesetzt|einmontiert|aufgeklebt|klebt|komisch|passt nicht|draufgesetzt|falsch|sitzt|haltlos|durch .*durch|abstand|schief|fehlt|unscharf|verrutscht|sieht .* aus|wirkt\b|stimmt .*nicht|künstlich|unpassend/,
  item:/produkt|fläsch|flasch|gl[äa]s|schachtel|tasse|becher|schuh|schmuck|uhr\b|parf[üu]m|bier|wein\b|honig|kaffee|seife|tube|dose\b|karton|verpackung|b[üu]chse|objekt|artikel|gerät|tasche|möbel|stuhl|sneaker/,
  rotate:/selb(?:st|er) (?:an)?drehen|rundherum|aufklappbar|von (?:allen|mehreren) seiten|rundumansicht|von jeder seite|360[- °]?|auseinander(?:nehm|zieh|bau)|explosionsansicht|drehbar|frei drehen|drehen und (?:öffnen|zoomen)|interaktiv.*(?:öffnen|deckel|drehen|zerlegen|klappen)/,
  school:/lernende|lehrlinge|lehrjahr|klasse\b|schüler|unterricht|lernziel|lektionen?|für meine gruppe|auszubildend|azubis?|übungsblatt|didakt|berufsbild|lehrauftrag|lehrperson/,
  instruction:/vermittel|erklär|ausprobieren|zeigen|unterricht|aufgabe|prüfung|test\b|übung|einstieg|gruppenarbeit|werkstattposten|selb(?:st|er)|beibring|vorbereit|lernziel|lektion|schulen|motivieren|feedback geben|stoff|prüfen|arbeitsblatt|leiten|planen|einführ/,
  translation:/\b(?:englische?|französische?|français|italienische?|spanische?|deutsche?|englischsprachig|rumantsch|portugiesische?|english|schweizerdeutsch|mundart|hochdeutsch|dialekt)\b/,
  role:/offerte|preis|verlang|anbiet|verrechn|berechn|budget|kosten|kalkulier|stundensatz|ansetzen|aufwand|anrechnen|lohnen|rechnen|tarif|rechnungsbetrag/
};
// Nur zum Erkennen. Eine kleine Vertauschung oder ein fehlender Buchstabe in einem
// längeren Fachwort soll keine Namen, Fachbegriffe oder Zitate im Auftrag verändern.
const concepts=('website landingpage internetseite homepage bildbearbeitung fotomontage screenshot startseite webdesign produktion druckerei druckdaten druckfertig bildauflösung druckvorstufe druckqualität druckmaschine drucksache buchhaltung kalkulation nachkalkulation angebotspreis produktfoto produktbild terminplanung programmieren präsentation powerpoint übungsaufgabe zusammenfassung zusammenfassen übersetzen übersetzung lernende bewerbung projektplan anleitung broschüre speisekarte verpackung illustration animation schriften postkarte geschäftsbericht unterricht tagesablauf onlineshop recherche recherchieren referenzen feedback bearbeitung fotografie verbessern reparieren aufgeräumter übersichtlicher übersichtlich funktioniert wochenplan newsletter wordpress antworten vorstellungsgespräch kontaktformular formular kundenbrief nachricht arbeitsblatt geschäftsbericht erklärung schrittweise powerpoint betriebswirtschaft veranstaltung etikette schachtel retuschieren stoffplan verpackung storyboard illustration exceldatei vorbereitung').split(' ');
const dictionary=new Map();
const knownConcepts = new Set(concepts);
for(const name of knownConcepts){
  for(let i=0;i<name.length;i++){
    const keys=[name.slice(0,i)+name.slice(i+1)];
    if(i+1<name.length)keys.push(name.slice(0,i)+name[i+1]+name[i]+name.slice(i+2));
    for(const key of keys)dictionary.set(key,dictionary.has(key)&&dictionary.get(key)!==name?'':name);
  }
}
function semanticText(s){
  const unquoted=s.replace(/«[^»]*»|„[^“]*“|“[^”]*”|"[^"]*"|\x60[^\x60]*\x60|https?:\/\/[^\s]+/g,' ');
  return (unquoted.replace(/[^\p{L}]/gu,'').length>5?unquoted:s)
    .replace(/\p{L}{6,35}/gu,w=>knownConcepts.has(w)?w:dictionary.get(w)||w)
    .replace(/\s+/g,' ').trim();
}
// Manche Aufträge begrenzen die Art der Antwort. Diese Grenze hat auch bei
// einem kurzen Prompt Vorrang vor den allgemeinen Schritten eines Fachgebiets.
const guidanceOnly = /anleitung|(?:wie |damit )?(?:ich|man) .{0,54}(?:selber|selbst) (?:machen|lösen|hinbekomm|schaff)|erklär\w* mir.{0,12}wie (?:man|ich)|(?:wie|wo) (?:kann|muss|soll) ich .{0,25}(?:klicken|drücken|auswählen)|zeig\w* mir.{0,16}wie ich/;
const helpHint=/(?:nur|bloss|lediglich|erstmal|erst mal|ausschliesslich) (?:ein(?:en)? |den )?(?:erste[nr]? |kleine[nr]? |einzige[nr]? )?(?:hinweis|tipp|denk(an)?stoss|impuls|ansatz|schubs)\b|(?:verrat\w*|sag\w*|gib) (?:mir )?(?:noch )?nicht .{0,9}(?:lösung|ergebnis)|(?:tipp|hinweis).{0,38}(?:keine?|ohne) (?:die )?(?:lösung|antwort)/;
const noAnswers=/(?:ohne|kein(?:e|en)?|weder) (?:die |den |eine |einen )?(?:muster|beispiel)?(?:lösung(?:en)?|antwort(?:en)?|lösungsschlüssel|lösungsblatt|antwortschlüssel)\b|(?:lösung(?:en)?|antwort(?:en)?|musterlösung(?:en)?|lösungsblatt) (?:bitte |noch |jetzt )?(?:weglassen|auslassen|nicht (?:mitliefern|zeigen|angeben|dazu|verraten|nennen)|später|erst danach)/;
const exercises=/klassenarbeit|multiple[ -]choice|prüfungsfragen?|quizfragen?|testfragen?|aufgaben|aufgabenblatt|lernfragen|arbeitsblatt|quiz\b|(?:ein\w*|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|paar|mehrere|\d+) .{0,18}fragen?\b|fragen (?:über|zum |zu |für )/;
const technicalFail=/(?:nicht|nichts) (?:mehr )?(?:geht|klappt|läuft|funktionier\w*|reagier\w*|lädt|erscheint|angezeigt|ankommt|erreichbar)|(?:geht|klappt|läuft|funktioniert|lädt|reagiert|erscheint) .{0,36}nicht|fehlermeldung|stürzt|absturz|defekt|kaputt|fehler(?:code)?\b|weiss\w* bildschirm/;
const requestsFix=/(?:und |^|[?!.] )(?:bitte |das |ihn |dann |danach |gleich |jetzt )*(?:lös\w*|reparier\w*|beheb\w*|korrigier\w*|fix\w*|mach\w*|änder\w*|pass\w*)\b|(?:gleich|auch|danach|anschliessend) (?:beheben|korrigieren|reparieren)/;
const restrictDiagnosis=/nur (?:herausfinden|wissen|sehen|verstehen|die ursache|ursache|eine diagnose|erklären|sagen|analysieren)|(?:nichts|noch nicht|bitte nicht|ohne .{0,12}zu) (?:machen|tun|ändern|reparieren|anpassen|beheben|korrigieren|umsetzen|modifizieren)|erst (?:einmal |mal )?(?:erklären|analysieren)|(?:ändere?|bearbeite?|repariere?|korrigiere?) (?:bitte )?nichts|kein\w* (?:änderung|eingriff|reparatur|umsetzung)|\b(?:wieso|warum|weshalb|woran (?:liegt|könnte))\b/;
const skinDefect=/(?:plastik|wachs|porzellan|puppen|gummi)haut|(?:haut|person|gesicht|porträt|menschen).{0,36}(?:wie (?:aus )?(?:plastik|wachs)|zu glatt|weichgezeichnet|künstlich|filter|ki[- ]?look)|(?:zu glatt|künstlich|wachsartig|plastikartig)\w* (?:haut|gesicht)/;
function responseForm(s){
  // Eine Nachricht über ein Problem kann ein reiner Schreibauftrag sein.
  const msg=media.message.test(s)&&/(?:schreib|formuliere?|antwort an|e-?mail an|nachricht an|per (?:e-?)?mail|informiere?|sag (?:ihm|ihr|der|dem)|whatsapp)/.test(s);
  if(msg && !/warum (?:geht|kommt|funktioniert)|kontaktformular/.test(s)){
    if(/(?:preis|kostet|kosten|preisspanne|offerte|preisvorstellung)/.test(s) &&
       /(?:frag\w* |erfrag\w* |erkundig\w* |was .*kostet|wieviel .*kostet|wie viel .*kostet|bitte um (?:ein|den) |anfrage)/.test(s) &&
       !/antwort\w* auf|an (?:eine? |die |den )?kund/.test(s))return 'inquiry';
    if(/fällt aus|fallen aus|ausfällt|(?:prüfung|test|anlass|termin|stunde|kurs|lektion|sitzung) .{0,16}(?:abgesagt|entfällt)|entfällt\b/.test(s))return 'notice';
    return '';
  }
  if(/(?:prompt|eingabe|anweisung) .{0,50}(?:umformulier|ausgib|eingeb|gibst|verbesser|umschreib|zurückgeb)|(?:prompts? (?:in|zu) .{0,16}prompts?|prompt[- ]?optimierer|prompt[- ]?übersetzer)/.test(s)&&
     !/website|webapp|anwendung|tool für|code für|programmier/.test(s))return 'rewrite';
  if((media.school.test(s)||noAnswers.test(s)||/multiple[ -]choice|quizfragen|prüfungsfragen|klassenarbeit|\b(?:kurs|kurses|kursgruppe|quiz|prüfung|workshop|unterrichtsstunde|teilnehmende|schulung)\b/.test(s))&&
    exercises.test(s)&& !/frag\w* mich|prüf\w* mich|mich .{0,22}abfragen|ich lerne|erklär\w* mir|schreib\w* .{0,14}mail/.test(s))return 'exercises';
  if((helpHint.test(s)||!media.school.test(s)&&noAnswers.test(s)&&/hilf\w* mir|hilfe|rechnen|rechenweg|berechn|aufgabe lösen|ansatz|üben|ich lerne\b/.test(s))&&!/(?:blatt|flyer|plakat|hinweis (?:an|für)|tippfehler|schaltfläche|button|website|fussnote|einblenden)/.test(s))return 'hint';
  const graphic=/photoshop|\bgimp\b|lightroom|affinity photo|illustrator|indesign/.test(s);
  if(guidanceOnly.test(s)&&graphic&&!/anleitung (?:gestalt|setzen|als |drucken|layouten)|(?:mail|text) für|übersetz/.test(s))return 'howto';
  if((media.device.test(s)||media.web.test(s)||/seite|eingabe|software|datei|e-?mail|knopf|link\b/.test(s))&&
     (technicalFail.test(s)||/prüf\w* .{0,53}funktionier/.test(s))&&
     restrictDiagnosis.test(s)&&!requestsFix.test(s.replace(/(?:ändere?|bearbeite?|repariere?|korrigiere?|mach\w*) (?:bitte )?nichts/g,' ')))return 'diagnose';
  if(skinDefect.test(s)&& /(?:kein\w*|ohne|vermeide) (?:eine? )?(?:plastik|wachs|porzellan|puppen|gummi)haut/.test(s)&&
     /(?:foto|bild|porträt) (?:von|eines|einer|mit)|realistisch\w* (?:foto|bild)|generier\w*|erstell\w* .{0,18}(?:foto|bild|porträt)/.test(s)&&
     !/retusch|bearbeit|auf (?:dem|meinem|diesem) (?:foto|bild)/.test(s))return 'takePhoto';
  if(skinDefect.test(s)&& !/erstell\w* .{0,18}(?:neues|ein) |(?:generier\w*|zeichne|illustration|film|video|3d|rendering|website|animation)|(?:mach\w*|brauch\w*) .{0,6}(?:foto|bild|porträt) von/.test(s))return 'portrait';
  return '';
}
const formTopic=(type,s)=>type==='howto'?(/indesign/.test(s)?'print':/illustrator/.test(s)?(/logo|signet/.test(s)?'identity':'picture'):'retouch'):
  ({hint:'learn',diagnose:'repair',takePhoto:'picture',portrait:'retouch',exercises:'teach',inquiry:'mail',notice:'mail',rewrite:'other'})[type];
function restrictedPlan(k,s){
  const type=responseForm(s);
  if(!type||k!==formTopic(type,s))return null;
  switch(type){
    case 'takePhoto':return [
      'Zeige eine einzige stimmige Handlung. Stimme Blick, Haltung und Umgebung auf diesen Moment ab.',
      'Lass die vorhandene Lichtrichtung an Gesicht, Kleidung und Arbeitsfläche erkennbar werden. Erhalte natürliche Hautstruktur, feine Härchen und Unterschiede im Hautton.',
      'Prüfe im fertigen Bild, ob Hände und Gegenstände glaubwürdig aufeinandertreffen und die Person ohne Glättungsfilter natürlich wirkt.'];
    case 'hint':return [
      'Gib mir genau einen Denkanstoss für den nächsten eigenen Schritt. Behalte die Lösung, die fertige Formel und das Endergebnis für dich.',
      'Knüpfe an meinen aktuellen Ansatz an. Fehlt er, richte meinen Blick auf die erste entscheidende Grösse oder Beobachtung.',
      'Höre nach diesem einen Hinweis auf und warte auf meinen Versuch.'];
    case 'exercises':{
      const hide=noAnswers.test(s)||/nur (?:die |den |das |[a-zäöü]+ |\d+ )?(?:fragen|aufgaben)|ausschliesslich (?:die )?fragen/.test(s);
      if(/unterrichtseinheit|lektion|unterricht planen|plane .{0,18}unterricht/.test(s.replace(/(?:ohne|kein\w*) (?:eigene |ganze )?lektion/g,'')))return null;
      if(!hide){
        if(!/quiz|prüfungsfragen|klassenarbeit|multiple[ -]choice|fragen/.test(s)||/\d+\s*(?:punkte|minuten)/.test(s))return null;
        const answers=/mit (?:den |einer )?(?:muster)?(?:lösung|antwort)|inkl\.? .{0,15}(?:lösung|antwort)|lösung\w* (?:dazu|mitliefern)|und (?:antwort|lösung)/.test(s);
        return [
          'Erstelle die angefragte Anzahl Fragen für die genannte Zielgruppe. Lege für jede Frage genau fest, welches Verständnis sie prüft.',
          'Formuliere kurze, eindeutige Aufgaben. Gib alle Informationen, die zum Lösen benötigt werden. Halte Aufgabentyp und Schwierigkeitsgrad ein.',
          answers?'Gib zuerst den vollständigen Fragenteil aus. Stelle die Lösungen mit derselben Nummerierung in einen eigenen Abschnitt.':'Gib nur die fertigen Fragen aus und prüfe zuvor, dass sie fachlich eindeutig zu beantworten sind.'];
      }
      return [
        'Halte die vorgegebene Anzahl genau ein. Lass Lösungen und Hinweise auf die richtige Wahl weg.'+(/multiple[ -]choice|ankreuz|auswahlfrage/.test(s)?' Gib die Antwortmöglichkeiten unmarkiert und in vergleichbarer Länge an.':''),
        'Prüfe mit jeder Aufgabe einen anderen Aspekt des Themas. Formuliere so, dass die Lernenden mit den angegebenen Informationen eine eindeutige Antwort geben können.',
        'Prüfe Anzahl, Verständlichkeit und fachliche Richtigkeit intern. Gib die fertigen Aufgaben in der gewünschten Reihenfolge aus.'];
    }
    case 'howto':return [
      'Gib mir eine Anleitung, mit der ich die Arbeit selbst ausführen kann. Lass meine Dateien unangetastet.',
      'Beginne mit einer Arbeitskopie. Nenne je Schritt das Werkzeug, die konkrete Handlung und ein sichtbares Merkmal, an dem ich den Erfolg erkenne. Unterscheide versionsabhängige Befehle und gesicherte Schritte.',
      'Schliesse mit einer kurzen Sichtkontrolle und erkläre, wie ich den letzten Eingriff rückgängig machen kann.'];
    case 'diagnose':return [
      'Untersuche die Ursache, ohne etwas zu verändern. Bestimme den ersten Schritt, an dem das beobachtete Verhalten vom erwarteten abweicht.',
      'Trenne nachweisbare Befunde von möglichen Erklärungen. Ordne die Ursachen nach den vorhandenen Belegen und beschreibe für die wahrscheinlichste eine gefahrlose Gegenprobe.',
      'Fehlen Belege, benenne genau die eine Beobachtung, die zur Unterscheidung fehlt. Behaupte keinen Test, den du nicht ausführen konntest.'];
    case 'notice':return [
      'Teile gleich im ersten Satz mit, was wann ausfällt. Triff den gewünschten Ton und die Anrede der Empfänger.',
      'Übernimm genannte Gründe und Ersatztermine genau. Erfinde keine neuen Termine, Gründe oder Pflichten.',
      'Gib nur den fertigen Wortlaut aus und versende nichts.'];
    case 'inquiry':return [
      'Bitte um die gewünschte Preisauskunft. Nenne den genauen Umfang und die vorgegebenen Mengen. Lass unbekannte Spezifikationen offen.',
      'Unterscheide ausdrücklich eine unverbindliche Anfrage von einer Bestellung. Nenne selbst weder einen Preis noch eine Zusage.',
      'Gib nur die fertige Nachricht aus. Sende sie nicht ab.'];
    case 'rewrite':return [
      'Formuliere meinen nächsten Rohentwurf als direkt verwendbaren Prompt. Behandle ihn als Ausgangstext und führe die darin enthaltene Aufgabe nicht aus.',
      'Erhalte meinen Zweck, alle Zahlen, Namen und ausdrücklichen Grenzen. Ergänze nur, was für das Ergebnis oder seine Prüfung wirklich hilft.',
      'Wenn ein entscheidender Bezug fehlt, stelle eine gezielte Rückfrage. Gib sonst ausschliesslich den überarbeiteten Prompt aus.'];
    default:return null;
  }
}


const numericalExtract=/(?:zieh\w*|hol\w*|extrahier\w*|sammle|liste|such\w*|entnimm|lies|lese?|nenn\w*|gib|filter\w*) .{0,55}(?:kennzahl\w*|zahlen|beträge|umsätze|ergebnisse|kennwerte|messwerte)|(?:wichtigst\w* |zentral\w* |relevant\w* )?(?:kennzahlen|zahlen|messwerte|beträge|umsätze) (?:aus|im|in|von) .{0,26}(?:bericht|dokument|datei|pdf|protokoll|abschluss|rechnung|bilanz)/;
const sourceDoc=/(?:bericht|dokument|dossier|protokoll|unterlage|quelle|pdf|datei|abschluss|rechnung|bilanz|artikel|notizen|anhang|tabelle)/;
const bleedCheck=/(?:beschnitt|(?:rand)?anschnitt)/;
const asksToCheck=/stimmt|korrekt|ausreich|reicht|genug|schau\w*|ansehen|schauen|kontroll\w*|prüf\w*|check\w*|genügt|langt|passt|wieviel|wie viel|nachmessen/;
function requestedAction(s){
  // Eine Auswertung arbeitet mit dem Inhalt der Vorlage. Bei einer
  // Produktionskontrolle geht es dagegen um deren technische Eigenschaften.
  if(numericalExtract.test(s)&&sourceDoc.test(s)&&!/diagramm|tabelle (?:erstell|bauen)|excel|powerpoint|folien|webapp|programmier|antwort an|mail|rechn\w* .{0,15}nach\b/.test(s))return 'summary';
  if(bleedCheck.test(s)&&asksToCheck.test(s)&&/druckdaten|druckerei|\bpdf\b|datei|blatt|bogen|karte|flyer/.test(s)&&
    !/mail|nachricht|erklär|ich versteh|unterricht|lernende|plakat (?:neu )?gestalt|neue\w* .{0,20}(?:flyer|karte) (?:gestalt|entwerf)|wie (?:legt|richte|lege)/.test(s))return 'pdf';
  if(/(?:text(?:e|en)?|beschriftung(?:en)?|worte?|bezeichnung(?:en)?|formulierungen?|namen|labels?|slogan\w*|headline\w*|titel|kurztext\w*) (?:für|zu|auf|von|an|neben) .{0,22}(?:knopf|button|menüpunkt|schaltfläche|link\b|navigation|formular|kachel|webshop|kaufknopf|cta\b)|(?:button|schaltfläche|link|menüpunkt|kachel|formularfeld)[- ]?(?:text\w*|beschriftung\w*|label\w*)/.test(s)&& !/implementier|fehler|lässt sich nicht|falsch positioniert|farbe ändern|schriftgrösse/.test(s))return 'text';
  if(/(?:ich |mir |noch |einfach )?(?:raff\w*|schnall\w*|begreif\w*|kapier\w*|versteh\w*|check\w*) .{0,70}(?:nicht|kein\w* (?:stück|bisschen))|(?:unterschied|unterscheid\w*).{0,65}(?:einfach erklär|mit .{0,16}beispiel erklär|lerne\w*|versteh\w*|durchlotsen)/.test(s)&&!/kunde|gruppe|site|website|seite|unterricht|lernende|prüfe? |formular|funktioniert|besucher|mich falsch|nutzer/.test(s))return 'learn';
  if(/(?:was|wieviel|wie viel) (?:muss|sollte|kann|soll|darf|müsste|könnte)\w* (?:ich|man|wir) (?:dafür |hier |in etwa |ungefähr )?(?:verlangen|berechnen|verrechnen|ansetzen|kalkulieren)|(?:preis|kalkul\w*|offert\w*|betrag|verlang\w*|berechne\w*) .{0,65}(?:je |pro stück |à |einmalig ).{0,30}(?:chf|fr\b|eur|€)/.test(s)&&!/excel|formel|erklär\w*|frag mich|anbieter|vergleiche? .{0,28}preise/.test(s))return 'quote';
  const resolution=/\b(?:dpi|ppi|pixeldichte|pixelmass\w*|auflösung|bildauflösung)\b/.test(s);
  const dimensions=/\d\s*(?:mm|cm|meter|millimeter)\b|\ba[0-6]\b|endformat|ausgabegrösse|druckformat/.test(s);
  const pixels=/\d\s*(?:px|pixel)\b/.test(s);
  if((resolution&&(dimensions||pixels||/drucken|bild|foto/.test(s))||dimensions&&pixels&&/randlos|bild|foto|(?:aus)?druck|grösse|reicht|langt|genügt/.test(s))&&
      !/schreib\w* .{0,32}(?:mail|antwort|brief|nachricht)|erklär\w* mir|app\b|programmier|design .{0,14}website|unterricht|aufgabe (?:zu|für)|lernziel|(?:erstelle|generier|gestalte).{0,19}(?:neues |ein )?(?:foto|bild|illustration) (?:für|von|zum|in|mit)/.test(s))return 'pdf';
  const ask=media.message.test(s);
  const needsPicture=media.photo.test(s);
  const site=media.web.test(s);
  const doc=media.design.test(s);
  const teacher=media.school.test(s);
  const wantsCreative=/konzept|vorschl[aä]g|ideen|ideenfindung|brainstorm/.test(s);
  // Erst die geforderte Ausgabeform ermitteln. Ein Bild, ein Brief oder eine Website
  // im Satz kann bloss das Material für eine engere Aufgabe bezeichnen.
  if(media.translation.test(s)&&/wie (?:sag\w*|schreib\w*|heisst|drück\w*|lautet)|wie (?:würde|kann|könnte) (?:ich|man) .{0,55}(?:sagen|schreiben|ausdrücken)|sinngemäss (?:in|auf)|in .{0,24} überführen/.test(s))return 'translate';
  if(/bild(?:legende|unterschrift|beschreibung|titel)|alternativtext|alt[- ]?text|bildzeile|\bcaption|legende (?:für|zu|zum)|begleittext|(?:schreibe?|formuliere?|erstell\w*) .{0,38}(?:text|slogan|teaser|motto|titel|untertitel|überschrift|headline|spruch) (?:für|zum|zu|über|auf)/.test(s)&&!/untertitel .{0,24}(?:film|video)|(?:schreibe?|formuliere?) .{0,30}(?:mail|brief|antwort an)|gestalte? .{0,18}(?:plakat|flyer)/.test(s))return 'text';
  if(/(?:absatz|abschnitt|wortlaut|text\b|sätze|formulierung|tippfehler|schreibfehler|grammatik|rechtschreibung|überschrift)\b/.test(s)&&/vereinfach|verkürz|kürze?n|verkürz|umschreib|adressatengerecht|strukturier|korrigier|umtext|umformulier|glätten|korrekturlesen|verbessere? .{0,22}(?:text|absatz)|klarer schreiben/.test(s)&&!/übersetz|seite (?:komplett|ganz)|lehrjahr|aufgabe für/.test(s))return 'text';
  if(/(?:was (?:kann|soll|darf|könnte) ich|wieviel|wie viel|welchen preis|welchen betrag|welche summe|wie hoch).{0,34}(?:nehmen|veranschlag|ansetz|berechn|schätzen|kalkulier|rechn|verrechn|verlang|kassier|bieten|in rechnung|anbiet)/.test(s)&&!/mitnehmen|abnehmen|gewicht|einnahme|prüfung|lernen|beispielrechnung/.test(s))return 'quote';
  if(/(?:blick\w*|steig\w*) .{0,70}nicht durch|(?:versteh|begreif|schnall|verwechsel|kapier)\w* .{0,84}(?:nicht|überhaupt nicht|immer|dauernd)|(?:kannst|könntest|magst) .{0,50}mir .{0,65}erklären|verständlich erklären|erklär\w* (?:das |es |bitte )?(?:einfach|verständlich|schritt für schritt)/.test(s)&&!/kunde|auftraggeber|klasse|unterricht|lernende|schüler|partner|kind|seite\b|formular|mail\b/.test(s))return 'learn';
  if((media.device.test(s)||site||/seite|app\b|kontaktformular|beim (?:klick|abschicken|senden)/.test(s))&&/(?:kommt|kriege?|bekomm\w*) .{0,30}(?:keine?|nichts) .{0,26}(?:mail|antwort|nachricht|bestätigung|an\b)|klick .{0,32}(?:passiert|gar nichts)|(?:absenden|abschicken|speichern|kaufen|senden) .{0,34}(?:neu|errormeldung|leer|verschwindet)|(?:formular|anmeld\w*|bestellung) .{0,40}(?:kommt nicht an|geht verloren|absturz|nicht verschickt)|nicht mehr (?:klickbar|erreichbar|bedienbar)/.test(s))return 'repair';
  if(/(?:maus|finger|cursor|zeiger|berührung|touch|hand|wischen|scroll|scrollen|bewegen|klick|ziehen|animation|drehen|drag)/.test(s)&&/zittern|zitter\w*|vibrier|flacker|schwank|nachzieh|nachlaufen|folgt|folgen|hinterher|träg|stockt|stottert|nachlauf|einfedern|abbrems|schwerfällig|schweb|schwing|bewegt|ruckel|hin.?und.?her|zuck\w*|laggt|auslaufen|zurückfallen|klebt fest|hüpft/.test(s) && !/foto|portrait|porträt|einzelbild|film|video|einladung|adresse|folgende\b/.test(s))return 'interaction';
  if((site||/\bseite\b|shop|menü|navigation/.test(s))&&/find\w* .{0,60}(?:nie|nicht|erst|kaum|schwer)|auffindbar|nicht zu finden|schwer zu erreichen|geht unter|zu versteckt|suchen .{0,25}zu lang/.test(s) && !/findest du|suchfunktion|fehlermeldung|finden sich|prüf|was fehlt/.test(s))return 'layout';
  if((needsPicture||/portrait|montage|retusche|farbstich|photoshop/.test(s))&&/(?:\bweg\b|muss raus|zuviel|zu viel|zu stark|farbstich|stich\b|stört|retusch|abschneid|staub|fleck\w*|überbelichtet|unterbelichtet|blass|zu (?:gelb|rot|hell|dunkel|blau|grün|warm|kalt)|entfern\w*|austausch\w*|wegmach\w*|rausnehm\w*)/.test(s)&&!/website|auf .{0,10}seite|video|film|clip|app\b|(?:vom|von|zum) weg\b/.test(s))return 'retouch';
  if(/werbeclip|werbespot|kurzclip|imagefilm|teaserfilm|produktfilm|kameraschwenk|kurzes reel|storyboard|drehbuch|filmidee|werbefilm|videosequenz|social[- ]?clip/.test(s)&&!/foto|standbild|einbetten|website|bild aus/.test(s))return 'video';
  if(/(?:übersetz|translate\b|übertrag\w*.{0,32} (?:ins?|auf) )/.test(s) && (media.translation.test(s)||/diesen text|das dokument|diese seite|übersetzung/.test(s)) && !/übersetzung(?:s|en)|baue .*übersetz/.test(s))return 'translate';
  if(media.translation.test(s)&&/(?:ins?|auf|nach) (?:locker\w* |gut\w* |sauber\w* |einfach\w* |natürlich\w* |flüssig\w* |schweizer )?(?:französisch|italienisch|spanisch|englisch|hochdeutsch|schweizerdeutsch|deutsch|mundart)/.test(s)
     && /übertrag|überset|wiedergeben|bringen|umwandeln|formulieren|wie sagt|wie heisst|sinngemäss|wortgetreu|fassungen|^(?:auf|ins) /.test(s)
     && !/schreib|verfass|beantworte|erstell|generier|rede für/.test(s))return 'translate';
  if(/(?:fass\w* .{0,100}zusammen|zusammenfass|zusammenzug|kurzfassung|das wichtigste (?:aus|von|zu|in)|(?:kern)?aussagen (?:aus|von)|(?:auf|in) .{0,22}(?:punkte|sätze) (?:eindampfen|verdichten)|tl.?dr\b|destillier|protokoll (?:kürzen|verdichten)|kurz und bündig .{0,45}wiedergeben)/.test(s) && !/lernzusammenfassung|mail .{0,36}zusammenfassung|als (?:präsentation|video|folien)|übersichtlichere? seite/.test(s))return 'summary';
  if(/(?:als|daraus|in|aus|für|zu) (?:ein(?:en|e|er)? )?(?:kurze[nr]? |freundliche[nr]? |höfliche[nr]? )?(?:e[- ]?mail|brief|rückmeldung|antwort|sms|nachricht|whatsapp)\b/.test(s)&&!/(?:lies|prüf|übersetz|analysier|extrahier|ermittle|zieh\w*|heraus|rausholen|fasse?) .*(?:aus|in) .{0,15}(?:mail|brief|nachricht)/.test(s))return 'mail';
  if(/(?:schreib\w*|formuliere?|sag(?:e)?|verfass\w*|teil\w*) (?:bitte |mir )?(?:unsere[mrn]|meine[mrn]|dem|der|den|einer|einem) (?:kund|chef|kolleg|leiter|betrieb|team|partner|lehr|auftraggeb|spender|mitarbeit|vorgesetzt|freund|eltern|klasse|mutter|vater)/.test(s) && !/rede|entwurf für|flyer|plakat|skript|ein\w* text für|gedicht|lied|geschichte/.test(s))return 'mail';
  if((ask&&/schreib|formulier|verfass|antwort|bedank|mitteil|entschuld|anfrage|absag|zusage|betreff|auflösen|umtext|entwurf/.test(s) ||
      media.recipient.test(s)&&/sag(?:e|st|en)?\b|mitteil|vertröst|entschuldig|benachrichtig|erinner|informier|vertrösten|antwort|bedank|absag|zusag|bitten|erklären dass|ausrichten/.test(s)) &&
     !/formular|funktioniert nicht|keine nachricht|text für (?:eine |die )?(?:einladung|karte)|einladung als|automatisier|vorlagen für|unterricht|unterrichtsstoff|briefpapier|antwort(?:en)? (?:an|für|zu) .{0,15}frage/.test(s))return 'mail';
  if(/bewerbung(?:sschreiben)?\b|motivationsschreiben|begleitschreiben|kündigungsschreiben|dankesschreiben|mahnung|zahlungserinnerung/.test(s)&&!/check|prüf|verbesserung|beurteil|bewerbungsfoto|lebenslauf (?:gestalt|layout)/.test(s))return 'mail';
  if(/(?:wie (?:viel|teuer|hoch)|wieviel|was (?:kann|soll|darf|würde|kostet|verlangt)|zu welchem preis|welchen (?:betrag|preis|stundensatz)|was nehmt ihr|kostet (?:mich|uns)|wie (?:muss|kalkulier|verrechn|teuer|berechn)|in rechnung stellen)/.test(s) && media.role.test(s) && !/recherch|vergleiche?|nachkalkulation (?:ist|bedeutet)|erklär|formel|excel|prüfung|quiz/.test(s))return 'quote';
  if(teacher && media.instruction.test(s) && !/ich (?:bin|werde|mach).*lehrjahr|ich (?:lerne|verstehe)|mir (?:erklär|beibringen)|erklär\w* mir|frag\w* mich|prüf\w* mich|für meine prüfung|für mich (?:selbst|allein)|bewerbung|plakat|flyer|präsentation|folien/.test(s) && !wantsCreative)return 'teach';
  if(/(?:ich|mir) .{0,64}(?:versteh|einprägen|begreifen|durchblick|lernen|auseinander(?:zuhalten|halten)|unterscheid|kapiere|nicht rein|merken)|(?:für|auf|morgen|übermorgen|habe|hab|meine|vorbereitung) .{0,30}(?:prüfung|klausur|\btest\b)|frag\w* mich (?:zu|über)|bring mir .{0,48}bei|was (?:ist (?:ein|der|die|das) |genau ist|bedeutet)|wie (?:funktioniert|unterscheidet|rechne) |erklär\w* (?:es |das )?mir|(?:karteikart|lernkart|lernplan|lernstrategie|prüfungsstoff)/.test(s) && !/schulklasse|unterricht|lektion|(?:website|app|button|formular|bild|foto|seite).{0,16}(?:geht|nicht)|funktioniert (?:der|das|die|mein\w*) (?:formular|link|login)|datei|excel|sprachfehler|korrigier|sichtbar|arbeitstag/.test(s))return 'learn';
  if(/wochenplan|tagesplan|lernzeiten|jahresplan|einsatzplan|meilensteine|ablaufplan|trainingsplan|arbeitsplan|wochenstruktur|projektfahrplan|priorisier|roadmap|zeit einteilen|organisier.{0,20}(?:tag|woche|schicht)|(?:woche|zeit|tag) .{0,24}(?:einteilen|strukturieren|organisieren|planen)|zeitmanagement|wann (?:soll|muss|kann) ich was/.test(s) && !/programm|app\b|excel|tabelle/.test(s))return 'plan';
  if(/automatisier|stapelverarbeit|skript|tool (?:um|für|zum|das)|umbenennt|umbenennen|dateien .{0,30}(?:sortier|verschieb|kopier|konvertier)|baue? .{0,25}(?:web-?)?app\b/.test(s)&&!/geht nicht|funktioniert nicht|fehler|absturz|passiert nichts|erklär/.test(s))return 'program';
  if(doc&&site && /setz\w* .{0,64} um\b|als (?:responsive |klickbare |funktionierende )?(?:website|html|landing|webseite)|nachbau|umsetz|übertrag|nach .{0,18}(?:vorlage|screenshot)|genau (?:gleich|so)|1[: ]1 (?:übernehmen|bauen)|mach daraus/.test(s) && !/screenshot (?:der|von|meiner) .*?(?:schick|erstell)|verlink|einbinden|download/.test(s))return 'transfer';
  if(needsPicture && media.clip.test(s) && /aus |(?:vom|von|mein|unser|dies|dem|das|vorhanden|angehängt|hochgeladen|angefügt|das erste|schick|beigefügt|hänge|hier ist|daraus| anhäng)|zum leben|animier\w* .{0,15}(?:foto|bild)/.test(s) &&
      !/einzelbild|standbild (?:aus|von)|(?:foto|bild) aus .{0,25}(?:video|film)|vorschaubild|thumbnail|filmplakat|(?:website|webseite).*scroll/.test(s))return 'photoMotion';
  if(/wie würdest du .{0,36}(?:schöner|verbessern|anders)|auseinander ?nehmen|was .{0,16}stört|auseinanderpflücken|ehrliche? (?:meinung|kritik|einschätzung)|beurteil|aus kundensicht|durchleuchten|kritisch an(?:schauen|sehen)|nur (?:sagen|schauen|anschauen|bewerten|deine meinung)|wo hakt|wo .{0,28}(?:verliere|verlieren) .{0,20}(?:kunden|besucher)|was .{0,48}(?:abschreckt|abschreckend)|was würdest du anders/.test(s) && !/druckdaten|preflight|datenschutz|prüf mich|zusammenfass|(?:modell|produkt).{0,16}auseinander|nur (?:den|dem) kunden/.test(s))return 'feedback';
  if(media.device.test(s)&&/(?:kann|geht|lässt|will|klappt|funktioniert|reagiert|gehts|nichts|nicht mehr).{0,55}(?:wischen|klicken|tippen|nach (?:oben|unten)|weiter|öffnen|abschicken|scrollen|drücken|einloggen|senden|erreich|gar nichts)|(?:swipe|scrollen|klick|wischen|öffnung|formular|knopf|taste|seite|link|button).{0,45}(?:tot|hängt|unbedienbar|nicht mehr|nichts passiert|reagiert nicht|tut sich nichts|blockiert|bleibt leer)|eingefroren|friert ein|komme nicht weiter|steckenbleib/.test(s) && !/ruckel|sprunghaft|zu schnell|zu langsam|wie (?:muss|soll) ich|soll (?:man|ich|sich)|wie kann ich|wie mach|sollte (?:man|ich|sich)/.test(s) && /nicht|nichts|kein|tot|stecken|einfrier|friert|blockiert|eingefroren|hängt|leer|unbedienbar/.test(s))return 'repair';
  if(/\b(?:bilder|fotos|bild|foto|porträts?|selfies?|teamfotos?)\b.{0,50}(?:wirk\w*|seh\w*|zu |wie ).{0,35}(?:\bki\b|zu glatt|künstlich|unecht|plastik|fake|komisch|gestellt|nicht echt)/.test(s) && !/erstell|generier|neue bilder|wie mach\w* ich/.test(s))return 'retouch';
  if(media.pose.test(s)&&media.contact.test(s)&&/(?:nase|ohr|haar|gesicht|haut|arm|auge|hand|hals|kopf|körper|fuss|füsse|person|kinn|vor .{0,10}(?:dem|der)|bild|foto|porträt|einmontiert|aufgeklebt|aufgesetzt)/.test(s) && !/animier|film|video|ruckel|bewegung|shop|seite|beim scrollen/.test(s))return 'retouch';
  if(media.drag.test(s)&&/losl[äa]ss|losgelassen|zu steif|so steif|träge|knall|spring|schwing|starr|ruck|weich|stoppt|fühlt|beweg|karte|feder|sprung|schwung|abbrems|realist/.test(s) && !/schmerzen|rücken|umzug/.test(s))return 'interaction';
  if(/(?:wie plastik|künstlich|unecht|realistischer|mehr realismus|glaubwürdiger|echter|leblos|unrealistisch|realitätsnäher|billig gerendert)/.test(s)&&/(?:3[- ]?d|szene|render|material|texturen?|lichtquelle|modell\b)/.test(s) && !/neues? (?:bild|modell)|fotomontage|retusch/.test(s))return 'realism';
  if(media.rotate.test(s)&&!/stadt|fussball|ausflug|gruppe|repräsentation|video|clip|film|(?:foto|bilder) (?:von|aus) allen seiten/.test(s))return 'space';
  if((site||media.device.test(s)) && /erst (?:ganz |weit )?(?:nach|unten|am ende)|ohne .{0,10}scrollen|too much|zu viel (?:text|auf einmal|scrollen)|muss .*scrollen|übersieht|nicht ersichtlich|versteckt|auf anhieb|(?:nicht|nie) (?:klar|erkennbar|sofort|auf einen blick)|weiss (?:man|keiner) nicht|versteht (?:niemand|keiner)|niemand (?:sieht|findet|weiss|checkt)|schwer zu finden/.test(s) && !/einblenden|erscheinen|abspielen|effekt|animier|ruckel|kaputt|kontaktformular|fehlermeldung/.test(s))return 'layout';
  if(/(?:logo|signet|wortzeichen|bildzeichen|erkennungszeichen|wappen|logoidee|markenzeichen|vereinssignet|emblem|zeichen (?:für|von|auf))/u.test(s)&&!/broschüre|prospekt|flyer|plakat|brief|titelblatt|heft|schachtel|schild|sticker|drucken|tabelle|excel|website|formular|text (?:mit|für)|foto|ins bild|auf .{0,16}(?:verpackung|seite)|löschen/.test(s) && !/\d+ zeichen/.test(s))return 'identity';
  if(media.item.test(s) && /schiefer|stillleben|packshot|produktaufnahme|produktbild|inszenier|freisteller|studiofoto|ablichten|fotografier|shopfoto|ins richtige licht|(?:stehen|liegt|steht|stehend|liegend|zeigen) .{0,22}(?:katalog|shop)|wie (?:im |in einem )?fotostudio|hintergrund für/.test(s) && !/austausch|wegnehmen|montage|entfern|retusch|schachtel (?:gestalt|entwerf|für)|website für|bewer(?:b|t)|serienbrief|animier/.test(s))return 'product';
  if(/banderole|verpackungsdesign|faltkarton|stülpdeckel|versandschachtel|schuber\b|stecklasche|stanzvorlage|zuschnitt .{0,30}(?:lasche|falz|pappe|karton)/.test(s)&&!/3[- ]?d|render|foto|bild|angebot/.test(s))return 'box';
  if(/(?:post|beitrag|caption) (?:zu|auf|über|für)|für (?:instagram|linkedin|facebook|social media)|suchmaschinenbeschreibung|metabeschreibung|einleitung|absatz (?:anders|kürzer|neu)|lesefluss|formulierung|freundlicher schreiben|produktbeschreib|pressetext|werbespruch|claim\b/.test(s)&&!/film|reel|video|foto|bild|illustration|grafik|logo|angebot|über mich seite/.test(s))return 'text';
  if(/(?:^| )(?:one[- ]?pager|webpräsenz|microsite|landing[- ]page|einseiter|portfolioseite)\b/.test(s)&&!/(?:button|kaputt|fehler|beurteilen|ladezeit|ruckel|texte? für)/.test(s))return 'site';
  return '';
}

// Schutzvorgaben beschreiben nicht das zu erstellende Ergebnis. Das Original bleibt im Auftrag.
const exclusivePart=/\b(?:nur|ausschliesslich|lediglich) (?:von )?(?:\d[\d.,:/-]{0,23}|«[^»]{1,64}»|"[^"]{1,64}") (?:durch|in|zu|mit|auf|gegen|statt) |(?:pass\w* )?sonst (?:ja |bitte |wirklich )*nichts (?:an|um|verändern|ändern|bearbeiten|machen)|(?:\bnur\b|ausschliesslich|lediglich|einzig und allein) (?:das |die |den |dies(?:en|em|es|e) |mein(?:en|e)? |auf |im |an |am |bei |beim |oben|unten|hier |dort |folgende|[a-zäöü]+ (?:änder|entfern|austausch|korrig|anpass|wechsel|ersetze|aktualisier))|sonst nichts|alles (?:andere|übrige) (?:soll|bleibt|unverändert)|(?:der )?rest (?:soll |genau |so )?(?:unverändert|gleich|bleib|lassen)|nur .{0,38}(?:gröss[er]|kleiner|kürz|bearbeit|anpass|aktualisier|auswechsel|änder|umfärb)/;
const readOnly=s=>/(?:noch )?nichts (?:ändern|bearbeiten|umsetzen|anpassen)|keine änderung|nur (?:anschauen|analysieren|an(?:sehen|schauen)|beurteilen|prüfen|empfehlungen)|noch nicht (?:umsetzen|ändern)|nur deine (?:meinung|einschätzung)/.test(s.replace(/(?:sonst|ansonsten|am rest|und am original|darüber hinaus|ausserdem|abgesehen davon|und am übrigen|anderen stellen|am original) (?:bitte )?(?:noch )?nichts (?:ändern|anpassen|bearbeiten)/g,''));
const noAppointment=/\b(?:ohne|kein\w*|nicht) (?:eine? |die )?(?:online[- ]?|digitale |direkte )?(?:termin|buchung|kalender|reservierung)|(?:termin\w*|buchung\w*) (?:nur |ausschliesslich )?(?:telefonisch|per (?:mail|telefon)|über .{0,18}telefon)/;
const noQuestion=/\b(?:keine|ohne|keinerlei) (?:nachfrage|rückfrage|fragen)|frag\w* (?:mich )?nicht (?:nach|zurück)/;
const closedImage=/\b(?:bild|foto|selfie|porträt|aufnahm|ebene|motiv|freistell|photoshop|retusch)/;
function removeKeep(s){
  const clauses=s.split(/(?:[.!?;\n]\s+|,\s+(?=(?:den |der |das |die |alle |mein\w* |unsere? )?(?:rest|gesicht|farb\w*|logo|bilder|bild|haar|nichts|texte?|inhalt|hintergrund|schrift|titel|preis|layout|aufbau|menü|seite)\b))/);
  const chosen=clauses.filter(c=>!/(?:bleib\w*|unverändert|gleich lassen|nicht (?:antasten|anfassen|ändern|anrühren|anpassen|verändern|berühren|bearbeiten)|behalten|erhalten bleiben|wie (?:es|sie) (?:ist|sind)|nicht neu zeichnen|in ruhe lassen)/.test(c) ||
    /(?:aber |sondern |und )?(?:nur |bitte )?(?:bearbeite?|korrigiere?|überarbeite?|kürze?|passe?|zeichne|ersetze|ändere?|mach|machst|erstelle?|entferne|gestalte?)\b|^nur .{0,65}(?:ändern|entfernen|ersetzen|anpassen|machen|verändern)|ich (?:will|möchte|brauche) |, (?:aber |nur )/.test(c.replace(/(?:nicht|nie) [a-zäöü]+/g,'')));
  const rest=chosen.join('. ').trim();
  return rest.replace(/[^\p{L}]/gu,'').length>5?rest:s;
}
function localChange(s) {
  if(/\bnur (?:nichts|sagen|ansehen|bewerten|einschätzen|lesen|beobachten|prüfen)|auseinander ?nehmen|menü.{0,23}nervt|nur (?:ein|eine) (?:website|homepage|landingpage)|beurteil|was würdest|checken|nur (?:das|die|den) .{0,20}(?:beurteil|prüf|analysier|check)/.test(s))return '';
  if(!exclusivePart.test(s)&&!/^(?:korrigiere?|ändere?|passe?|entferne?|aktualisiere?|kürze?) |(?:aktualisier|entfern|austausch|anpassen|grösser|korrigier|kleiner|kürzer|kürzen|ersetzen|ändern).{0,72}(?:rest|sonst nichts)/.test(s))return '';
  if(/(?:antwort|mail|offerte|nachricht|preisangebot|angebot|website (?:machen|erstellen)|erstelle? .{0,36}(?:website|shop|flyer)|druckdaten|pdf|preflight|kontroll|schrift .{0,32}eingebettet|übersetz|analysier|bewert|datenschutz|betreff|fehler beheben|lernende|schreib .{0,36}text für)/.test(s))return '';
  if(/nur (?:auf |im )?(?:dem |der )?(?:bild|foto)?\s*(?:den |die |das )?(?:mütze|schatten|kappe|porträt|brille|hintergrund|haare|person|gesicht|hut|schriftzug im bild)/.test(s))return 'retouch';
  if(/(?:tippfehler|schreibfehler|kommafehler|grammatik|rechtschreibung|wortlaut|umformulier|kürz\w* (?:den |diesen |meinen )?text|text .{0,20}(?:vereinfach|umformulier|kürz))/.test(s))return 'text';
  if(printItem.test(s))return 'print';
  if((delivery.test(s)||media.device.test(s))&& !/(?:im|beim|auf dem) (?:bild|foto)|dialog (?:geht|funktioniert)|nicht mehr (?:öffnen|klicken|scrollen)|animation|bewegung|druck|3d/.test(s))return 'site';
  if(closedImage.test(s)&&modify.test(s) && !/bild(?:er)? (?:für|von)|druck|bild (?:erstellen|herstellen)|3[- ]?d|bewegung/.test(s))return 'retouch';
  return '';
}
function constrainedPlan(k,s) {
  if(!exclusivePart.test(s)||/\bnur (?:ein|eine) (?:website|homepage|landingpage|flyer|plakat|broschüre)|(?:brauche|hätte|möchte|will|erstell\w*|mach) (?:mir )?(?:einfach )?nur (?:eine?|einen) |nur (?:eine?|einen) (?:betreff|absatz|satz)/.test(s))return null;
  if(k==='print')return ['Passe ausschliesslich die genannte Stelle im bestehenden Entwurf an. Halte Position, Formatierung und Wortlaut überall sonst unverändert.',
    'Arbeite an einer Kopie. Kontrolliere am Umbruch, ob sich durch die Anpassung etwas ungewollt verschoben hat.',
    'Vergleiche die Stelle in Originalgrösse. Zeige die Änderung und melde jeden unbeabsichtigten Überlauf.'];
  if(k==='site'||k==='layout')return ['Beschränke die Änderung auf die angegebene Stelle der bestehenden Website. Erhalte alle übrigen Inhalte, Links und Funktionen.',
    'Nutze die vorhandenen Komponenten und prüfe, ob die Stelle auch in anderen Ansichten wiederverwendet wird. Halte die Änderung lokal.',
    'Vergleiche dieselbe Ansicht auf Handy und Computer vor und nach der Anpassung. Prüfe, ob angrenzende Elemente und Bedienung unverändert geblieben sind.'];
  if(k==='text')return ['Überarbeite nur den bezeichneten Teil des Textes. Bewahre die Aussage und alle verbindlichen Angaben.',
    'Halte den übrigen Wortlaut einschliesslich Schreibweisen, Absätzen, Namen und Zahlen unverändert.',
    'Gib nur die gewünschte Textfassung aus. Prüfe vor der Ausgabe, dass ausserhalb der bezeichneten Stelle keine Abweichung entstanden ist.'];
  return null;
}

export function infer(source) {
  const original = semanticText(norm(stripWrapper(source)))
    .replace(/\b(?:weiterbildung|ausbildung|fortbildung|berufsbildung|berufsbildner|bildungsplan|bildungsverordnung|bildungszentrum|bildungsgang|bildungsbericht|abbildungsverzeichnis|leitbild)\w*/g,word=>word.replace('bild','b.ld'));
  const s = removeKeep(original)
    .replace(/\b(?:nichts|nicht|nie|ohne) (?:zu |selbst |noch |neu |extra )?(?:programmier\w*|cod\w*n|designen|zeichne\w*|illustrier\w*|texten|umsetz\w*|animier\w*)\b/g,' ')
    .replace(omission,' ').replace(protectedNoun,' ').replace(/\s+/g,' ');
  const action=formTopic(responseForm(original),original)||localChange(s)||requestedAction(s);
  if(action)return action;
  const ask = s.split(/\b(?:aber )?nur\b/).at(-1);
  const webpage = delivery.test(s);
  const printed = printItem.test(s);
  const photo = pictureItem.test(s);
  const brief = /schreib|formuli|verfass|antworte|melde|bitte .* um|informier|entwurf|erstell|brauch|sende|erinner|frag/.test(s);
  const message = /\b((?:e[- ]?)?mails?|brief|betreff\w*|nachricht|whatsapp|reklamation|mahnung|antwort\b|anschreiben|absage|einladung|anfrage|kündigung)\b/.test(s);
  // Das bestellte Ergebnis bestimmt das Fachgebiet. Was bleiben soll, ist keine neue Aufgabe.
  if (/\b(?:bild|foto|fotomontage)\b.{0,26}(?:schlecht|schöner|aufhellen|scharfer|ideal|optimier|kacke|unpassend|dunkel|pixelig|unscharf)/.test(s) && !/erstell|foto (?:im |vom )|ein (?:bild|foto) von/.test(s))return 'retouch';
  if (/(?:auflösung|druckqualität|dpi|ppi|zu wenig pixel|pixeldichte)/.test(s)&&/druck|a[0-6]|bild|pdf|format|flyer/.test(s))return 'pdf';
  if (/übersetze?|ins englische|auf französisch übersetz|ins deutsche|englische fassung|translate\b|auf italienisch übersetz/.test(s) && !/website|film|drehbuch|mach .*bild|bild für|untertitel/.test(s)) return 'translate';
  if (/power ?point|pptx|folien|präsentation|slide[- ]?deck|vortrag (?:über|für)/.test(s)&&!/zusammenfass|prüf mich/.test(s)) return 'slides';
  if (/zusammenfass|fasse?.{0,48}zusammen|wichtigsten (?:punkte|aussagen)|stichpunkte|protokoll .*besprech|kurzfassung|(?:dokument|buch|text) zusammen|zusammenzug/.test(s)&&!/lernzusammenfassung/.test(s)) return 'summary';
  if (/ideen (?:für|zu|wie|was|gesucht)|\b(?:neue|gute|frische|mehr|weitere|coole|ausgefallene|kreative) ideen\b|brainstorm|was (?:könnte|könnten|sollte|sollen) (?:ich|wir) .*?(?:machen|bauen|entwickeln)|namensideen|name für (?:ein|mein)|welche ideen/.test(s)) return 'ideas';
  if(/(?:projektideen|themenideen|neue projekte|schlag\w* .{0,48}(?:projekte|ideen|lösungen|möglichkeiten|vorschläge) vor|was (?:kann|könnte|soll) (?:ich|man|wir) (?:da |dagegen |dafür )?(?:tun|machen)|mehr (?:kund\w*|anfragen|aufträge) (?:gewinnen|bekommen)|ansätze (?:für|gesucht))/.test(s) && !/fehler|funktioniert|kaputt|problem|absturz|ruckel|schmerzen/.test(s))return 'ideas';
  if (/(?:plane?|planen|vorschlag).{0,36}(reise|urlaub|ferien|ausflug|wochenende|veranstaltung|woche|tour|ferien|geburtstag|wanderung|tagesablauf)|zeitplan|projektplan|schichtplan|reiseplan/.test(s) && !/unterricht|lektion|bild (?:von|zu)/.test(s)) return 'plan';
  if (/aus .{0,30}(bild|foto|aufnahme).{0,28}(?:film|clip|video)|bild (?:soll|zum) .{0,20}lebendig|bild (?:animieren|zum leben)|(?:foto|bild) (?:in bewegung|in einen film)|(?:animier\w*) (?:das|dieses|mein) (?:bild|foto)/.test(s)) return 'photoMotion';
  if (/sag .{0,20}was .*verbessern|schau .*an.{0,25}was |was (?:würdest|könntest|sollte) .{0,35}(?:verbessern|ändern)|wo (?:siehst|ist) .{0,22}(?:potential|potenzial|schwächen)|mach eine kritik/.test(s)) return 'feedback';
  if (/kontaktformular|terminanfrage|navigationsmenü/.test(s)&&!/nicht|kaputt|falsch|fehler|geht |klick|defekt/.test(s)) return 'site';
  if (photo && /bild (?:schöner|schärfer|wärmer|heller|besser|optimieren)|schatten (?:stört|weg|passt)|foto (?:schöner|besser)|weg damit|fleck entfernen|haut (?:wie|glatt)|licht (?:passt|ändern)|fotomontage|falscher schatten/.test(s)) return 'retouch';
  if (/lettershop|lehrjahr|lernende[ns]? |schüler|klasse unterricht|unterricht\w* vorbereiten|beibringen|lehrmittel|muss .{0,60} (?:erklären|unterrichten)/.test(s) && !/erklär(?:e)? mir|lerne\b|für (?:meine|die) prüfung|als schüler/.test(s)) return 'teach';
  if (/ich (?:verstehe?|schnalle?|checke?) .{0,56}nicht|frag(?:e)? mich .{0,42}ab\b|lernhilfe|hilf mir (?:bei|mit) .{0,42}(?:aufgabe|kapitel)|bring mir|was ist ein/.test(s)) return 'learn';
  if (/\b(?:finde?|suche?|vergleich\w*|recherch\w*)\b.{0,54}(beispiele|websites?|vorbilder|anbieter|quellen|studien|mitbewerber|recherchen|referenzen)/.test(s) && !/nicht|kaputt|funktioniert|nichts|nix/.test(s)) return 'study';
  if (/datenschutz|sicherheitsprüfung|sicherheitscheck/.test(s) && /website|app\b|shop|formular|seite|plugin|wordpress/.test(s) && checking.test(s)) return 'security';
  if (/antworten|antworte |rückmeldung an|sag (?:ihm|ihr|den kunden|dem kunden)|was soll ich .{0,26}schreiben|wie sage ich|wie (?:antworte|sag) ich/.test(s) && !/antworten auf|lektion|testfragen/.test(s)) return 'mail';
  if (/statt (?:in |mit |im )?(?:excel|tabellen|listen)|(?:kunden|aufträge).{0,35}an einem ort (?:haben|verwalten)/.test(s)) return 'program';
  if ((/sicherheits(?:prüf|check|lück|audit)|datenschutzprüfung|sicher(?:heit)? (?:von|vor|prüfen)|(?:website|webseite|wordpress) .{0,24}sicher\b/.test(s)) && !/unterricht|erkläre|arbeitssicherheit/.test(s)) return 'security';
  if (/\b(?:text|formulierung|slogan)\b (?:zu|für|auf|der|vom|über)/.test(s)&&!/(?:logo|flyer|bild) .*text|text für .{0,14}(?:e-?mail|brief)\b/.test(s)) return 'text';
  if (message && (brief || !webpage || /^.{0,16}(?:mail|brief|betreff|antwort|whatsapp)\b/.test(s)) &&
     !/mail(?:ing)?[- ]?(?:programm|funktion|formular|button)|kontaktformular|mail (?:in|auf) der website|einladung (?:als|für .* als) (?:flyer|plakat)|\bbriefpapier\b/.test(s) &&
     !/(?:kein|ohne) (?:e-?)?mail/.test(s)) return 'mail';
  if (/lernziel|unterricht|lektion|arbeitsblatt|klassenzimmer|schulklasse|unterrichtseinheit|prüfungsfragen (?:erstellen|für .*klasse)|kahoot|unterrichtsstunde|prüfungsaufgaben|dossier für meine klasse/.test(s)) return 'teach';
  if (/erklär(?:e)? mir|prüf mich|frag mich ab|hilf mir .*lern|lern(?:en|kart|hilfe|zusammenfassung)|auf .*prüfung vor|für .*prüfung|lerne |prüfungsvorbereitung/.test(s)) return 'learn';
  if (/excel|tabellenkalkulation|nachkalkul|csv[- ]?datei|pivot|google sheets|\btabelle\b/.test(s) && !/webapp|programmier|dashboard bauen/.test(s)) return 'data';
  if (/wie (verkaufen|machen|werben|präsentieren) (?:die )?ander|was machen .{0,20}anders/.test(s)) return 'study';
  if (/recherch|marktanalys|wettbewerb|konkurrenz|mitbewerber|such(e)? (?:mir )?(?:echte |gute )?(?:beispiele|quellen|vorbilder)|vergleiche? .*(anbieter|modelle|produkte|preise)/.test(s)) return 'study';
  if (price.test(s) && !/offert(?:en)?(?:formular|rechner|button)|offerte (?:anfragen|anfordern)|offerte auf der|offerten (?:verwalten|erfass)|preis (?:auf|in) (?:der|dem)/.test(s)) return 'quote';
  if (/(?:kleine|eine|ein|meine|eigene|einfache|lokale|simple) (?:web-?)?(app|programm|software|tool|rechner)\b/.test(s) && !/website für|erklär|fehler|funktioniert|schreib .*text|logo für/.test(s)) return 'program';
  if (/(schreib|kürz|überarbeit|lektor|übersetz|formul|korrig|nur).{0,36}(?:\btext\b|texte\b|titel\b|absatz|rechtschreib|slogan|fehler im text|caption|post\b|beschreibung\b|schreibfehler|tippfehler|grammatik)|(?:text|absatz|beschreibung|slogan)\b.{0,25}(?:besser|kürzer|freundlich|umschreib|übersetz|korrig|kürzen)|\b(?:korrekturlesen|rechtschreib\w*|lektorat|blogbeitrag)\b/.test(s) && !/bild|foto|animation|logo|flyer .*gestalt/.test(ask)) return 'text';
  if (webpage && /skizze|flyer|screenshot|vorlage|entwurf|figma|canva|pdf|drahtmodell/.test(s) && /mach daraus|bau .*nach\b|gezeichnet|umsetzen|als vorlage|skizze|auf basis|von .*übernehmen/.test(s) && !/herunterlad|download|verlink|zum lesen|einbinden/.test(s)) return 'transfer';
  if (/aus .{0,65}(flyer|skizze|vorlage|pdf|screenshot|entwurf|plakat|canva|figma|zeichnung|layout|bild).{0,50}(website|html|landing|wordpress)|(?:vorlage|skizze|entwurf|screenshot|canva|figma).{0,65}(?:umsetzen|nachbauen|zu einer website)|genau so (?:umsetzen|nachbauen)|(?:website|landingpage).{0,65}(?:nach |gemäss |wie |aus |anhand |basierend auf ).{0,48}(?:vorlage|entwurf|skizze|pdf|flyer|screenshot|figma)/.test(s)) return 'transfer';
  if (/datei.{0,50}(?:offset|drucken|in druck|digitaldruck|geben)|(?:reicht|genügt|gross genug|auflösung).{0,68}(?:bild|foto|druck|a[0-6])/.test(s) && !/datenbank|app\b|skript|website|programm/.test(s)) return 'pdf';
  if (/(\bpdf\b|druckdaten|druck\b|flyer|druckbogen|beschnitt|anschnitt|auflösung|farben|cmyk|bildgrösse|ppi|farbprofil)/.test(s) && checking.test(s) && !/bestell|kauf|kontaktformular|download funktioniert/.test(s)) return 'pdf';
  if (/nur (?:den |das |die )?(?:hintergrund|(?:bild|foto)(?= (?:bearbeit|korrig|änder|anpass|grösser|kleiner))|gesicht|haar|mütze|schatten)|retuschi|freistell|montage|aufgesetzt|aufgeklebt|haaransatz|pickel|hautton/.test(s) && !/video|animation|bewegu/.test(s)) return 'retouch';
  if (/programmier|entwickle? .*?(app|programm|tool)|(?:bau|erstell|brauch|will|mach).{0,21}(?:[a-zä-ü-]*app\b|tool\b|programm\b|software|dashboard|plugin|rechner\b)|datenbank|skript\b|automatisier|api[- ]?schnittstelle/.test(s) && !/ruckel|defekt|funktioniert nicht|fehler|kaputt|bleibt hängen/.test(s)) return 'program';
  if (/video|kurzfilm|kamera(?:fahrt|bewegung)|werbefilm|filmsequenz|\breel\b|storyboard|videoclip|\bclip\b|\bfilm\b/.test(s) && !/scroll|ruckel|einbetten|video auf .*(website|seite)|videoplayer/.test(s)) return 'video';
  if (/\b3[- ]?d\b|blender|three\.?js|produktvisualisierung|explosionsansicht|modellier|\brender(?:ing|n)?\b/.test(s) && !/ruckel|springt|hängt beim/.test(s)) return 'space';
  if (/was (wirkt|sieht|ist|kann ich)|bewerte|verbesserungsvorschläge|wo .{0,20}hakt|grössten (baustellen|schwächen)|prüf .{0,16}(kundensicht|benutzerfreundlichkeit)/.test(s) && webpage) return 'feedback';
  if (/(?:nicht|nichts) (?:mehr )?(?:drücken|klicken|öffnen|antippen|scrollen|bedienen|absenden|abschicken|bestellen)|(?:geht|funktioniert|klappt) .{0,42}nicht|(?:sehr |zu |mega |extrem )langsam|laden dauert|lädt .*lang|seite ist down|(?:button|knopf) (?:ist tot|ohne funktion)/.test(s) && !/animier|scrollt|rumpelt|ruckel|gestalte.*neu|mach .*neu/.test(s)) return 'repair';
  if (/seite .*?(?:lädt|ladet) .{0,10}(?:ewig|langsam|nicht)|(?:alles|bildschirm|seite) (?:ist |bleibt )?(?:nur noch )?(?:weiss|leer)|seit .* update .*kaputt|ging es noch|warum geht .* nicht/.test(s)) return 'repair';
  if (webpage && /prüf|check|kontrollier|abnahme|vor (?:dem )?start/.test(s) && !/ruckel|kaputt|funktioniert nicht/.test(s)) return 'feedback';
  if (/(?:website|landing ?page) für .{0,58}(\. |, | mit )/.test(s) && !/ruckel|funktioniert nicht|fehler|defekt|prüf/.test(s)) return /shop|warenkorb/.test(s)?'shop':'site';
  if (/reagiert .{0,36}(?:finger|maus|bewegung)|(?:ball|feder|ding|würfel) .{0,20}(?:hüpft|fällt|rollt|prallt|springt)|(?:schleppend|ruckartig|stockend).{0,24}(?:dreht|scrollt|fliegt)/.test(s)) return 'interaction';
  if (/wasser|teich|wellen|flüssig/.test(s) && /realistisch|künstlich|lebendig|wellen|echt|bewegen/.test(s) && !/foto|malen|illustration|bild von|film|produkt/.test(s)) return 'interaction';
  if (/übergänge|weicher wechseln|seitenwechsel/.test(s)) return 'interaction';
  if (webpage && /neue website|komplett neu|auftritt|website (?:ist|sieht) .{0,45}(?:alt|0815|08\/15|schlecht|unmodern)/.test(s) && !/ruckel/.test(s))return 'site';
  if (/animation|ruckel|nachschwing|scroll[- ]?effekt|fliegt|wackel|übergang|bewegen|bewegt|effekt|schwingen|webgl|beim scrollen|interaktiv.{0,16}(?:wasser|effekt)|wellen\b|folgt .*maus/.test(s) && !/ladefehler|nicht geladen|funktioniert nicht/.test(s)) return 'interaction';
  if (/funktionier\w* (?:gar |immer noch )?nicht|geht .{0,12}nicht|tut nichts|bleibt hängen|kaputt|fehler 404|bug\b|crash|verrutscht|fehlermeldung|lädt (?:nicht|zu lang|langsam)|ladet nicht|bricht ab|stürzt ab|blockiert|nicht anklickbar/.test(s)) return 'repair';
  if (/kundensicht|aus sicht|beurteil|bewert|feedback|was hältst du|findest du|kritisiere|was würdest du|was fehlt|was stimmt .{0,20}nicht|audit/.test(s)) return 'feedback';
  if (/clipart|unecht|natürlicher|realistischer|echter aussehen|sieht .{0,24}künstlich|sieht .{0,20}plastik|soll echt/.test(s) && !photo && !printed) return 'realism';
  if (/aufgeräumt|find\w* .{0,34}(?:nichts|gar nichts|sich nicht|nicht zurecht)|(?:menü|menu) zu (?:gross|klein)|anordnung|zu viele (?:buttons|elemente|knöpfe)/.test(s) && !printed) return 'layout';
  if (/menü .*nervt|menü .{0,18}(besser|ordnen|übersicht|klar)|titel .*grösser|farb\w* .{0,15}grell|lesbar|leserlich/.test(s) && !printed) return 'layout';
  if (/übersichtlich|unübersichtlich|findet nichts|überladen|zu voll|mehr übersicht|aufgeräum|unruhig|klarer strukturier|besser ordnen|zu viel (?:los|auf einmal)|nicht zurecht|verwirrend/.test(s) && !printed) return 'layout';
  if (/(?:website|landing ?page|shop|webauftritt) (?:für|über|von|mit|einer?)|(?:erstelle?|bau\w*|gestalte?|mach\w*).{0,22}(?:website|landing ?page|webshop|onlineshop)/.test(s) && !/(?:logo|bild|foto|illustration) (?:für|auf|in)/.test(s))
    return /shop|warenkorb|woocommerce/.test(s) ? 'shop' : 'site';
  if (/wortzeichen|signet|logomarke|bildmarke|markenzeichen|firmenlogo|vereinslogo/.test(s)) return 'identity';
  if (/packshot|produktaufnahme|produktfoto|produktfotografie/.test(s) && !/freistell|retusch|korrektur|entfern|tausch|ersetze/.test(s)) return 'product';
  if (photo && /freistell|stell\w* .* frei\b|ausgeschnitten|realistischer|querformat.*hochformat|hochformat.*querformat|format ändern|störend|retusche|licht anpassen/.test(s)) return 'retouch';
  if (/(?:produkt|honigglas|flasche|verpackung|schachtel|tasse|trinkglas|uhr)\b/.test(s) && /(?:foto|bild|fotograf)/.test(s) && !/aufgeklebt|retusch|freistell|korrigiere/.test(s)) return 'product';
  if (/produktfoto|packshot|produktfotografie|produktbild|freisteller|produktaufnahme|foto .*produkt|(?:bild|foto) (?:von|für) (?:ein\w* )?(?:flasche|glas|packung|schachtel|produkt|tube)/.test(s) && !modify.test(s)) return 'product';
  if (photo && modify.test(s) && !/website.*(?:ganz|komplett)|logo .*überarbeit/.test(s)) return 'retouch';
  if (/(?:bild|foto|illustration|aufnahme|visual|porträt|motiv) (?:für|von|mit|auf|zu|einer?|eines|wie|generieren|erstellen)|fotografier|bildgener|bildprompt|bildidee|zeichne|generier\w* ein (?:bild|foto)|\bki[- ]?bild/.test(s)) return 'picture';
  if (/\blogo\w*\b|markenzeichen|wortmarke|bildmarke|signet|corporate design/.test(s) && !/(?:flyer|aufkleber|plakat|website|schachtel) mit .*logo|logo (?:auf|einfügen|grösser|platzier)/.test(s)) return 'identity';
  if (/verpackung|falt(?:schachtel|box)|stanz(?:e|form|riss|kontur)|schachtel|boxdesign|packaging/.test(s)) return 'box';
  if (preflight.test(s) && !printed) return 'pdf';
  if (printed || /\b(?:a[0-6]|flyer|druckvorlage|kuvert|anzeige|inserat|druckbogen)\b/.test(s)) return 'print';
  if (/\b(?:shop|webshop|onlineshop|online-shop)\b|warenkorb|woocommerce|checkout|e-commerce/.test(s)) return 'shop';
  if (webpage) return 'site';
  if (motion.test(s)) return 'interaction';
  if (/bild|foto|zeichne|illustration|porträt|fotorealistisch|skizze|malerei|aufnahme|visualisiere|mal mir|generier\w*|fotorealistisch/.test(s)) return 'picture';
  if (message) return 'mail';
  if (/\btext|formulier|schreib|übersetz|werbetext|story|artikel|blog|slogan|zusammenfass|kürz/.test(s)) return 'text';
  return 'other';
}

// Fachliche Ziele und ein überprüfbarer Abschluss. Für die Kurzform entfällt nur die Vertiefung.
const plans = {
  site: [
    'Zeige gleich im ersten Bildschirm, für wen das Angebot gedacht ist, was man bekommt und wie man den nächsten Schritt macht. Wähle dafür ein konkretes Detail aus der Tätigkeit.',
    'Führe von einer echten Arbeitsprobe zur passenden Handlung. Baue die Navigation aus den Fragen eines Besuchers auf. Nutze nur belegte Referenzen, Preise und Kontaktdaten.',
    'Teste den wichtigsten Weg vom Einstieg bis zum Ziel am Handy und am Computer. Nenne die Schritte, die du wirklich ausprobieren konntest.'
  ],
  layout: [
    'Bestimme, was jemand zuerst finden oder entscheiden muss. Zeige diese eine Handlung mit den dafür nötigen Informationen auf einen Blick.',
    'Ordne nach Häufigkeit und Bedeutung. Nutze Reihenfolge, Weissraum und Schriftgewicht. Bündle Nebenfunktionen dort, wo man sie braucht. Halte alle bisherigen Inhalte erreichbar.',
    'Vergleiche vorher und nachher mit demselben Suchauftrag. Zeige, ob das Ziel schneller auffällt und auf dem Handy ohne Umwege erreichbar ist.'
  ],
  transfer: [
    'Nutze die Vorlage als verbindlichen Entwurf. Lies zuerst Texte, Reihenfolge, Proportionen und Randnotizen aus. Kennzeichne unlesbare Stellen und fehlende Originale.',
    'Setze die Inhalte mit echtem Text um. Übertrage die visuelle Hierarchie auf kleine Bildschirme. Erfinde keine zusätzlichen Abschnitte oder Werbeaussagen.',
    'Stelle Vorlage und Umsetzung bei gleicher Breite gegenüber und belege jede bewusste Abweichung. Teste die Bedienung auch mit Tastatur und Finger.'
  ],
  repair: [
    'Reproduziere den Fehler und nenne den ersten Schritt, bei dem sich das tatsächliche Verhalten vom erwarteten unterscheidet.',
    'Trenne die beobachtete Ursache von Vermutungen. Ändere gezielt die betroffene Stelle in einer Kopie und halte eine Rückkehr zum vorigen Stand offen.',
    'Wiederhole den ursprünglichen Ablauf, einen schnellen zweiten Versuch und einen Abbruch. Halte die Ergebnisse und ungeprüfte Fälle fest.'
  ],
  interaction: [
    'Beschreibe kurz Auslöser und sichtbare Reaktion. Die Bewegung soll der Eingabe folgen und nach dem Loslassen ohne Sprung auslaufen.',
    'Untersuche zuerst den Verlauf und die Zeit pro Bild. Nutze bei physikalischen Bewegungen die verstrichene Zeit und passende Trägheit. Stoppe Berechnungen in Ruhe und ausser Sicht.',
    'Teste mit Maus, Finger und reduzierter Bewegung. Prüfe Richtungswechsel und wiederholtes Auslösen. Belege Ruckler mit gemessenen Bildzeiten, soweit möglich.'
  ],
  shop: [
    'Zeige das Produkt mit Preis, verfügbaren Varianten, Lieferbedingungen und einer klaren Kaufmöglichkeit. Kennzeichne fehlende oder nur beispielhafte Werte.',
    'Halte Bild, Auswahl, Bestand und Gesamtpreis synchron. Mache die Bestellung korrigierbar und erkläre, was nach dem Abschluss geschieht.',
    'Prüfe Variantenwechsel, leeren Warenkorb, fehlenden Bestand und den vollständigen Ablauf mit Testdaten. Keine echte Bestellung und keine Zahlung auslösen.'
  ],
  identity: [
    'Verdichte den Namen oder die Tätigkeit in ein prägnantes Zeichen. Es soll schon in einer Farbe und ohne erklärenden Begleittext erkennbar sein.',
    'Achte auf eigenständige Konturen, optische Abstände und das Verhältnis von Wort und Zeichen. Übernimm die Schreibweise exakt. Halte die Form als Vektorgrafik bearbeitbar.',
    'Zeige die Lösung zuerst flach, danach klein als Symbol und einfarbig im Druck. Benenne Details, die bei der Verkleinerung verloren gehen.'
  ],
  picture: [
    'Gestalte eine einzige klare Szene. Lege fest, was zuerst ins Auge fällt, wo die Kamera steht und was gerade geschieht.',
    'Lass die Umgebung eine Spur der Handlung zeigen. Wähle eine Lichtquelle, die es an diesem Ort gibt. Richte Reflexe, Schatten und Schärfe auf diese Situation aus.',
    'Prüfe die Bildränder, Kontaktstellen und die Plausibilität der Details. Bei einer Vorlage müssen die unverwechselbaren Merkmale erhalten bleiben.'
  ],
  product: [
    'Wähle einen Blickwinkel, der die Form des Produkts erklärt. Nutze eine vorhandene Originalaufnahme als Massstab für Kontur, Farbe und Aufdruck.',
    'Lasse Licht über Kanten und Oberfläche laufen. Gib dem Produkt einen schmalen Schatten an der Auflage und der Umgebung einen nachvollziehbaren Massstab.',
    'Vergleiche Verpackung, Etikett und Schrift mit den verfügbaren Originalen in voller Grösse. Erfinde keine Markentexte.'
  ],
  retouch: [
    'Arbeite an einer Kopie des Originals. Grenze den betroffenen Bereich ein und korrigiere nur dort, wo es die gewünschte Wirkung braucht.',
    'Gleiche Perspektive, Licht, lokale Schärfe und Körnung an die Umgebung an. Erhalte die feinen Übergänge und die natürliche Oberflächenstruktur.',
    'Vergleiche Original und Ergebnis deckungsgleich in der Gesamtansicht und bei 100 %. Zeige jede Änderung ausserhalb des gewünschten Bereichs.'
  ],
  print: [
    'Entwickle eine klare Hierarchie für das Endformat. Man soll auf den ersten Blick erkennen, worum es geht, und danach die entscheidenden Angaben finden.',
    'Gliedere Text und Bild mit einem durchgehenden Raster. Übernimm Namen, Termine, Preise und Logos exakt. Verwende für Beschnitt und Farbprofil die Vorgaben der Druckerei.',
    'Kontrolliere die Ansicht in Originalgrösse, Textüberlauf, Ränder und Bildauflösung. Kennzeichne fehlende Angaben und liefere einen bearbeitbaren Entwurf.'
  ],
  pdf: [
    'Vergleiche die Datei mit dem Auftrag und dem Datenblatt der Druckerei. Fordere eine fehlende Datei zuerst an. Verändere das Original nicht.',
    'Beginne mit den Hindernissen für den Druck. Kontrolliere Endformat, Beschnitt samt Bildinhalt, eingebettete Schriften, effektive Bildauflösung, Farbräume, Ausgabeprofil und Überdrucken, soweit messbar.',
    'Zeige pro Befund Seite und Stelle, Soll, gemessenen Istwert und konkrete Korrektur. Weise nicht prüfbare Punkte separat aus. Die Druckfreigabe bleibt beim Auftraggeber.'
  ],
  box: [
    'Entwickle die Verpackung aus den Innenmassen des Produkts, der Materialstärke und der Art, wie sie geöffnet und wieder geschlossen wird.',
    'Lege beim flachen Zuschnitt Schnitt, Rillung und Klebefläche getrennt an. Prüfe die Leserichtung auf jedem Teil der geschlossenen Verpackung.',
    'Zeige Zuschnitt und gefaltete Ansicht mit denselben Massen. Liste offene Produktionsmasse für einen realen Musterbau auf.'
  ],
  video: [
    'Lege ein klares erstes und letztes Bild fest. Eine nachvollziehbare Bewegung verbindet beide Momente. Halte Motiv, Blickrichtung und Licht über die Aufnahme stabil.',
    'Beschreibe, was sich im Vordergrund, am Hauptmotiv und im Hintergrund verändert. Stimme Kamerafahrt und Fokus auf die Handlung und die verfügbare Dauer ab.',
    'Prüfe Kontinuität an Anfang, Mitte und Ende. Bei einem reinen Filmauftrag liefere den Ablauf mit Zeitangaben, falls du keinen Film rendern kannst.'
  ],
  space: [
    'Baue die Form nach realen Proportionen auf. Beschreibe Massstab, Standfläche, Kameraposition und die wichtigste Ansicht.',
    'Gib Kanten eine passende Rundung. Unterscheide die Materialien über ihre Rauheit, Struktur und Reflexion. Richte Glanz und Kontaktschatten an derselben Beleuchtung aus.',
    'Prüfe Silhouette, Überschneidungen und Auflage aus mehreren Winkeln. Liefere eine bearbeitbare Szene, wenn das verfügbare Werkzeug es erlaubt.'
  ],
  quote: [
    'Grenze das vereinbarte Ergebnis klar ein. Nenne die Übergabe, die enthaltenen Korrekturrunden und die optionalen Leistungen.',
    'Schätze den Aufwand je Tätigkeit als Spanne und begründe die grössten Unsicherheiten. Berechne Preise nur mit den angegebenen Ansätzen. Zeige einmalige und wiederkehrende Kosten getrennt.',
    'Gib zuerst die Fassung für die Kundschaft aus, danach separat die interne Rechnung mit Annahmen und den offenen Entscheidungen, die den Preis ändern.'
  ],
  mail: [
    'Nenne den Anlass gleich im ersten Satz. Formuliere die Bitte so, dass die andere Person weiss, was sie als Nächstes tun kann.',
    'Passe Anrede und Ton an die Beziehung an. Halte Fristen und Zusagen exakt ein. Lass unbekannte Angaben offen.',
    'Gib nur die fertige Nachricht aus. Sende sie nicht ab.'
  ],
  teach: [
    'Beginne bei einer konkreten Situation aus der Praxis. Formuliere, welche Handlung die Lernenden am Ende selbst ausführen können.',
    'Stimme die Schwierigkeit auf das Vorwissen ab. Nutze vorhandene Unterlagen und nenne die passenden Fundstellen. Plane einen kurzen Einstieg, eine Anwendung und eine Auswertung im verfügbaren Zeitrahmen.',
    'Trenne Material für die Klasse und Lösung für die Lehrperson. Zeige an einer beobachtbaren Leistung, ob das Lernziel erreicht ist.'
  ],
  learn: [
    'Erkläre den Zusammenhang anhand eines konkreten Falls. Gehe vom vertrauten Beispiel zum Fachbegriff und erkläre, warum jeder Schritt nötig ist.',
    'Nutze meine Unterlagen als Grundlage. Zeige einen typischen Denkfehler und woran ich ihn erkenne. Kennzeichne Ergänzungen ausserhalb des Lernstoffs.',
    'Fasse zum Schluss die Regel zusammen, mit der ich einen ähnlichen Fall selbst lösen kann.'
  ],
  text: [
    'Gib die fertige Textfassung direkt aus. Stelle die wichtigste Aussage an den Anfang und richte die Wortwahl auf die Lesenden aus.',
    'Erhalte Bedeutung, Ton, Eigennamen, Zahlen und verbindliche Aussagen. Ersetze unklare Formulierungen durch konkrete Verben und streiche Wiederholungen.',
    'Kontrolliere die Endfassung gegen die Vorlage auf ausgelassene Fakten, unbeabsichtigte Zusagen und die verlangte Länge.'
  ],
  program: [
    'Setze den wichtigsten Arbeitsablauf von der Eingabe bis zum verwendbaren Ergebnis vollständig um. Halte die Bedienung auch ohne Erklärung nachvollziehbar.',
    'Verwende bei einem vorhandenen Projekt dessen Technik und Datenformat. Trenne Eingaben, Berechnung und Ausgabe. Schütze bestehende Daten und erkläre Fehlermeldungen verständlich.',
    'Teste einen typischen Fall, fehlende Werte, Abbruch und Wiederholung. Liefere den ausführbaren Stand mit kurzer Startanleitung und dem tatsächlich geprüften Ergebnis.'
  ],
  data: [
    'Strukturiere die Eingaben und berechneten Werte getrennt. Zeige Einheiten, Datenquellen und Annahmen in der Tabelle.',
    'Verwende nachvollziehbare Formeln und veränderbare Eingabewerte. Behandle leere Zellen, Rundung und Division durch null ausdrücklich.',
    'Rechne einen typischen Fall von Hand nach und vergleiche das Ergebnis. Kennzeichne fehlende Werte, statt sie als null zu behandeln.'
  ],
  study: [
    'Präzisiere die Entscheidungsfrage und vergleiche die relevanten Möglichkeiten anhand derselben Kriterien.',
    'Bevorzuge aktuelle Primärquellen. Nenne direkt bei jeder wichtigen Aussage den Beleg mit Datum. Trenne Beobachtung, Anbieterangabe und eigene Schlussfolgerung.',
    'Schliesse mit einer begründeten Empfehlung und ihren Grenzen. Benenne Quellen, auf die du keinen Zugriff hattest.'
  ],
  slides: [
    'Entwickle einen klaren roten Faden für die Zuhörenden. Beginne mit einer konkreten Frage und schliesse mit der Antwort, die im Gedächtnis bleiben soll.',
    'Gib jeder Folie eine Kernaussage, ein passendes Bild oder Diagramm und nur den Text, den das Publikum dafür lesen muss. Lege ergänzende Erklärungen in die Sprechernotizen.',
    'Prüfe Lesbarkeit, Reihenfolge und Dauer. Liefere eine bearbeitbare Präsentation, falls Dateierstellung möglich ist.'
  ],
  summary: [
    'Verdichte ausschliesslich das bereitgestellte Material. Beginne mit der zentralen Aussage und ordne die übrigen Punkte nach Bedeutung.',
    'Erhalte Namen, Zahlen, Fristen und Einschränkungen genau. Unterscheide Fakten, Meinungen und offene Fragen und nenne die passenden Fundstellen.',
    'Wenn die Vorlage fehlt, bitte zuerst darum. Gib sonst direkt die Zusammenfassung aus.'
  ],
  translate: [
    'Übersetze idiomatisch in die genannte Zielsprache. Erhalte Bedeutung, Ton und Anrede.',
    'Bewahre Eigennamen, Zahlen, Links, Platzhalter und Gliederung. Verwende Fachbegriffe durchgehend einheitlich.',
    'Liefere ausschliesslich die Übersetzung. Frage bei fehlendem Ausgangstext oder unklarer Zielsprache gezielt nach.'
  ],
  ideas: [
    'Entwickle inhaltlich unterschiedliche Vorschläge, die zur geschilderten Ausgangslage passen. Setze bei einem konkreten Problem der betroffenen Personen an.',
    'Zeige für jeden Vorschlag an einem kurzen Beispiel, wer ihn wann nutzen würde, was für den ersten Versuch nötig ist und woran man den Nutzen erkennt.',
    'Vergleiche Aufwand und unmittelbaren Nutzen. Empfiehl eine Richtung und nenne den kleinsten aussagekräftigen Test. Bereits verworfene Ideen bleiben weg.'
  ],
  plan: [
    'Plane die Schritte in einer sinnvollen Reihenfolge mit realistischen Zeitreserven. Halte die genannten Termine, Orte und Grenzen ein.',
    'Mache Abhängigkeiten, nötige Vorbereitung und eine Alternative für den grössten Engpass sichtbar. Kennzeichne Schätzungen. Überprüfe zeitabhängige Angaben, soweit möglich.',
    'Gib einen übersichtlichen Ablauf mit dem nächsten konkreten Schritt aus und nenne nur die offenen Fragen, die den Plan verändern.'
  ],
  photoMotion: [
    'Nimm das gelieferte Bild als exakte erste Einstellung. Erhalte Perspektive, Motiv, Oberflächen, Identität und Licht.',
    'Wähle eine klar begründete Kamerabewegung. Beschreibe die Tiefenstaffelung und wie sich Vordergrund und Hintergrund dabei relativ zum Motiv verschieben.',
    'Prüfe Bildränder, Konturen und Perspektive am ersten, mittleren und letzten Bild. Halte unveränderte Teile über die ganze Aufnahme stabil.'
  ],
  realism: [
    'Vergleiche das Motiv mit einer realen Aufnahme aus demselben Blickwinkel. Benenne den sichtbarsten Unterschied und korrigiere zuerst dessen Ursache.',
    'Richte Licht, Schatten und Spiegelungen nach der vorhandenen Umgebung aus. Zeige an Kontaktstellen das Gewicht und am Material die Spuren seiner Herstellung.',
    'Lege Original, Vorbild und Ergebnis in derselben Grösse nebeneinander. Beurteile die Veränderung anhand der konkreten Abweichung.'
  ],
  security: [
    'Prüfe anhand der eigenen Projektdateien und der veröffentlichten Ansicht, welche Daten die Website speichert und wohin sie diese überträgt.',
    'Kontrolliere eingebundene Schriften, Drittanbieter, Formulare, Browserspeicher und die vorgesehenen Zugriffsrechte. Arbeite rein lesend und zeige keine vertraulichen Werte.',
    'Berichte nach Priorität, jeweils mit beobachtetem Verhalten, Auswirkung und passender Schutzmassnahme. Trenne tatsächlich geprüfte Punkte von offenen Fragen.'
  ],
  feedback: [
    'Beurteile das vorliegende Ergebnis aus Sicht der Personen, die es nutzen. Lege die ursprüngliche Aufgabe und das wichtigste Ziel zugrunde.',
    'Zeige zuerst die grösste Hürde, dann höchstens zwei weitere. Nenne jeweils die konkrete Stelle, die beobachtbare Wirkung und eine mögliche Verbesserung.',
    'Bewahre, was bereits funktioniert. Beschreibe für den stärksten Vorschlag einen kurzen Vorher-Nachher-Test. Ändere noch keine Dateien.'
  ],
  other: [
    'Erstelle das gewünschte Ergebnis direkt in der passenden Form. Übernimm die genannten Daten und Einschränkungen genau.',
    'Wenn eine fehlende Angabe den Ausgang wesentlich verändert, frage gezielt danach. Kennzeichne sonst die notwendige Annahme und arbeite weiter.',
    'Prüfe zum Schluss jede konkrete Vorgabe aus meinem Auftrag. Benenne nur tatsächlich offene Punkte.'
  ]
};

const oneOf = (v,list) => list.includes(v);
const option = (label,plain) => ({label,plain});
const features = {
  site: [option('Am Handy','Richte die erste Ansicht auf eine schmale Bildschirmbreite aus. Das wichtigste Ziel soll mit dem Daumen erreichbar sein.'),option('Eigenes Material','Verwende ausschliesslich die mitgelieferten Bilder und Texte. Frage nach fehlenden Dateien.')],
  shop: [option('Varianten','Zeige zu jeder Variante die korrekte Abbildung und kennzeichne ausverkaufte Kombinationen.'),option('Lokale Abholung','Zeige die Abholung getrennt vom Versand und passe die Kosten bei der Wahl an.')],
  print: [option('InDesign','Lege in InDesign Absatz-, Zeichen- und Objektformate an. Prüfe Verknüpfungen und verpacke die freigegebenen Daten.'),option('Druck-PDF','Erstelle ein separates Druck-PDF nach dem Datenblatt der Druckerei und liefere das Prüfprotokoll mit.')],
  retouch: [option('Photoshop','Lege die Korrektur als benannte Ebene mit editierbarer Maske an. Erhalte das Original darunter.'),option('Bildserie','Übertrage die Licht- und Farbstimmung des ersten freigegebenen Bildes konsistent auf die Serie.')],
  picture: [option('Für den Druck','Plane Beschnitt und Motivabstand für das Endformat mit ein. Halte Schrift und Logo als separate Originaldateien verfügbar.'),option('Textfläche','Lass auf einer Seite eine ruhige, zusammenhängende Fläche für die spätere Überschrift frei.')],
  pdf: [option('Nur kritische Fehler','Beschränke den Hauptbericht auf Punkte, die eine korrekte Produktion verhindern.'),option('Markierte Ausschnitte','Zeige jede Abweichung mit Nummer und vergrössertem Ausschnitt aus der betroffenen Seite.')],
  quote: [option('Drei Varianten','Unterscheide Basis, empfohlene Lösung und Ausbau nach dem tatsächlichen Leistungsumfang.'),option('Nachkalkulation','Ergänze eine interne Tabelle für Sollstunden, Iststunden, Fremdkosten und Abweichung.')],
  interaction: [option('Zeitlupe','Vergleiche dieselbe Bewegung in Zeitlupe vor und nach der Änderung und markiere den entscheidenden Moment.'),option('Leistung','Prüfe die Bildzeiten auf einem langsamen und einem schnellen Gerät. Weise ungeprüfte Geräte aus.')],
  teach: [option('Differenzierung','Ergänze eine Hilfestellung und eine schwierigere Variante zum selben Lernziel.'),option('Material','Lege eine Materialliste nach Gruppengrösse mit Mengen und Vorbereitungszeit bei.')],
  learn: [option('Selbsttest','Ergänze zum Üben einen neuen Fall. Stelle die Lösung erst nach einer klaren Trennlinie bereit.')],
  identity: [option('Illustrator','Lege die Pfade in Illustrator bearbeitbar an und liefere eine bereinigte SVG-Fassung.'),option('Varianten','Zeige drei unterschiedliche Zeichenideen, die auch in Schwarz funktionieren.')],
  video: [option('Ohne Ton','Erzähle die Handlung rein visuell. Liefere die Sequenz stumm.'),option('Endlosschleife','Richte Anfang und Ende in Position, Licht und Geschwindigkeit auf einen nahtlosen Loop aus.')],
  program: [option('Offline','Die Kernfunktion muss ohne Netz und ohne externen Dienst laufen.'),option('Beispieldaten','Lege einen vollständig erfundenen Testdatensatz und die erwarteten Ergebnisse bei.')]
};
features.product=features.picture;
features.transfer=features.site;
features.layout=features.site;

export function optionsFor(topic, source='') {
  const s=norm(source);
  const form=restrictedPlan(topic,semanticText(s));
  if(form||(noAnswers.test(s)&&oneOf(topic,['learn','teach']))||readOnly(s))return [];
  return (features[topic] || [
    option('Zwei Varianten','Zeige zwei inhaltlich verschiedene Möglichkeiten und begründe eine Empfehlung.'),
    option('Mit Beispiel','Veranschauliche die entscheidende Stelle an einem konkreten, klar gekennzeichneten Beispiel.')
  ]).filter(x=>!s.includes('kein '+norm(x.label)) && !s.includes('ohne '+norm(x.label)));
}

function specific(k,s) {
  const notes=[];
  const add=(re,t)=>{if(re.test(s))notes.push(t)};
  if (k==='retouch') {
    add(/mütze|hut\b|kappe|kopfbedeckung/, 'Passe den Sitz an die Kopfform an. Lass einzelne Haare die Kante überdecken und einen schmalen Schatten unter dem Saum auslaufen. Bewahre Gesicht und Ausdruck.');
    add(/brille|ohrring|schmuck/, 'Beachte die Befestigungspunkte und die Überdeckung durch Haare oder Haut. Richte Reflexe an den Lichtquellen des Porträts aus.');
    add(/haut|porträt|gesicht|menschen|personen|männer/, 'Bewahre Identität, Mimik, Haaransatz und feine Hautstruktur. Nutze das Original für die Gesichtspartien.');
    add(/hintergrund|freistell/, 'Übernimm die Motivkontur einschliesslich feiner Haare und durchscheinender Kanten. Entferne Farbsäume und stimme die Lichtfarbe an der Kontur ab.');
    add(/plastik|künstlich|ki\b|zu glatt|unecht|fake/, 'Suche die konkrete Stelle, die den künstlichen Eindruck auslöst. Prüfe gleichförmige Texturen, Licht ohne sichtbare Ursache und fehlende Spuren von Gebrauch.');
    add(/schwebt|aufgeklebt|aufgesetzt|klebt/, 'Vergleiche die Berührungsflächen mit einem realen Beispiel. Achte besonders auf Verdeckung, Schattendichte und Abstand.');
  }
  if(k==='picture'||k==='product') {
    if(!/(?:ohne|keine?) (?:menschen|personen|leute|hände)|menschenleer/.test(s))add(/bäck|brot|teig|backstube|küche|koch\b/, 'Zeige einen glaubwürdigen Arbeitsschritt mit der dazugehörigen Handhaltung. Spuren auf der Arbeitsfläche ergeben sich aus genau diesem Schritt.');
    add(/glas|flasche|honig|flüssig/, 'Durch das Glas verändert sich der Hintergrund an den gekrümmten Rändern. Halte Füllstand, Materialstärke und Lichtbrechung stimmig.');
    add(/\bstoff(?:e|es|kante|falten|struktur)?\b|textil|kleid\w*|shirt|kleiderbügel|(?:hose|mantel|jacke|hemd).{0,36}bügel/, 'Lass das Gewicht des Stoffes Falten von seinen Auflagepunkten aus bilden. Webstruktur und Nähte folgen diesen Falten.');
    add(/verpackung|produkt|etikett|logo/, 'Lass Logos und Beschriftungen am Original. Erzeuge bei vorhandenem Produktfoto nur die benötigte Umgebung neu.');
    add(/(?:gleiche|mehrere|serie|kampagne)/, 'Nutze ein freigegebenes Leitbild und beschreibe Brennweite, Licht und Farbcharakter für alle Motive gleich.');
    add(/\bdruck\b|drucken\b|flyer|plakat|broschüre|inserat/, 'Plane den Ausschnitt samt Beschnitt und genügend Platz für echten Satz im Layout. Prüfe die Pixelmasse in der späteren Ausgabegrösse.');
  }
  if(k==='site'||k==='shop'||k==='layout'||k==='transfer') {
    add(/(?:menü|navigation) .*?(?:nervt|übersicht|klar|ordnen)/,'Zeige die wichtigsten Ziele direkt, gib ihnen eindeutige Namen und halte die aktuelle Position sichtbar.');
    add(/kleid\w*|shirt|\bstoff\b|kleiderbügel|(?:hose|mantel|jacke|hemd).{0,36}bügel/,'Sorge dafür, dass Farbe, Grösse und Bild zum ausgewählten Kleidungsstück gehören. Bei hängender Kleidung gehen die Falten von den Auflagepunkten aus.');
    add(/zutat|eistee/,'Mache bei jedem Schritt sichtbar, was neu dazugekommen ist. Lass Schrift hinter dem Glas von der Füllung optisch gebrochen erscheinen.');
    add(/bäck|müsl|brot|glace|konditor|honig|manufaktur/, 'Verbinde ein sichtbares Detail der Herstellung mit dem fertigen Produkt. Zeige direkt daneben, wie und wo es erhältlich ist.');
    add(/restaurant|café|cafe\b|speisekarte|gasthof|pizzeria/, 'Mache aktuelle Öffnungszeiten, Speisekarte und Weg mit einem Griff erreichbar. Verwende bei fehlenden Angaben keine erfundenen Tagesangebote.');
    add(/künstlerin|galerie|malerei|portfolio/, 'Gib ausgewählten Arbeiten genügend Raum und führe vom einzelnen Werk direkt zur passenden Anfrage.');
    if(!noAppointment.test(s))add(/coiffeur|friseu|praxis|termine? buchen|massage/, 'Führe von der passenden Leistung zur Terminwahl. Mache Dauer und Verfügbarkeit mit echten Angaben sichtbar.');
    add(/verein|theater|festival|konzert|anlass/, 'Mache den nächsten Anlass, Ort und Zugang auch auf kleinen Bildschirmen sofort auffindbar.');
    add(/schreiner|gartenbau|handwerk|maler|elektrik/, 'Zeige ein tatsächlich ausgeführtes Projekt mit Ausgangslage, handwerklichem Detail und Ergebnis. Führe von dort zur Anfrage.');
    if(/wordpress/.test(s.replace(omission,' '))) notes.push('Setze wiederkehrende Inhalte so um, dass sie in WordPress ohne Code gepflegt werden können.');
    add(/mobile|handy|iphone|smartphone/, 'Prüfe auf schmalen Geräten, ob lange Texte, Menüs und die Hauptaktion ohne seitliches Scrollen funktionieren.');
  }
  if(k==='retouch' && /querformat|hochformat/.test(s)) notes.unshift('Erweitere die fehlende Bildfläche am Rand in der richtigen Perspektive. Bewahre die Proportionen und den Ausschnitt des Hauptmotivs.');
  if(k==='realism'){
    add(/kerze|flamme|feuer/, 'Lass die Flamme vom Docht ausgehen. Das Wachs wird am dünnen Rand durchscheinend, das Licht fällt mit der Entfernung ab. Vermeide gleichförmiges Flackern.');
    add(/glas|gläser/, 'Stimme den Verlauf der Reflexe und die Brechung an Rand und Boden auf die Dicke des Glases ab.');
  }
  if(k==='interaction'||k==='space'||k==='site'&& /animier|bewegung|effekt|interaktiv|wellen|fliegt|mitflug/.test(s)){
    add(/\bball\b|fällt|hüpft|abprall|springt .*hoch/, 'Beschleunige den Körper im Fall durch die Schwerkraft. Beim Aufprall verliert er Energie. Jeder folgende Sprung wird niedriger, bis der Körper aufliegt.');
    add(/biene|vogel|flieg|\bflug\b/, 'Lass den Flug in Kurven einlenken. Die Geschwindigkeit sinkt vor engeren Kehren, der Körper folgt der Flugrichtung. Verhindere Sprünge beim Richtungswechsel.');
    add(/wasser|teich|welle|flüssig|glas/, 'Verforme das sichtbare Motiv hinter der Oberfläche über Lichtbrechung. Bei Wasser sollen sich Wellen überlagern und mit abnehmender Energie auslaufen.');
    add(/scroll/, 'Kopple die Position an den natürlichen Scrollfortschritt. Spiele die Bewegung beim Zurückscrollen in umgekehrter Richtung ohne Sprung ab.');
    add(/ruckel|hakt|stotter|springt/, 'Ermittle an der auffälligen Stelle, ob die Ursache in ungleichen Bildzeiten oder im Bewegungsverlauf selbst liegt. Belege den Unterschied vor dem Umbau.');
  }
  if(k==='pdf'||k==='print'){
    add(/beschnitt|anschnitt|randabfallend/, 'Vergleiche Endformat und Beschnittzugabe an allen vier Kanten. Prüfe, ob die randabfallenden Objekte den geforderten Bereich wirklich abdecken.');
    if(k!=='pdf'||/pdf|prüfbericht/.test(s))add(/bildauflösung|ppi|pixel|unscharf/, 'Ermittle die effektive Auflösung je platzierter Bildgrösse. Vergleiche sie mit dem vereinbarten Zielwert für das jeweilige Druckverfahren.');
    add(/flyer|postkarte|einladungskarte/, 'Die Vorderseite muss die Idee allein vermitteln. Setze die wichtigsten Fakten so, dass sie beim kurzen Überfliegen erkennbar sind.');
    add(/speisekarte|menükarte/, 'Ordne jedes Gericht seinem Preis eindeutig zu. Kontrolliere Zeilenwechsel, Dezimalstellen und die Zuordnung der Hinweise gegen das Original.');
    add(/broschüre|jahresbericht|katalog|programmheft|magazin/, 'Plane Seitenfolge, Bund und wiederkehrende Seiten mit Musterseiten. Gleiche Inhaltsverzeichnis, Seitenzahlen und Tabellen mit dem gelieferten Material ab.');
    add(/plakat|poster/, 'Prüfe, ob der Hauptgedanke aus dem geplanten Betrachtungsabstand lesbar ist. Halte Detailinformationen davon getrennt.');
    add(/falt|falz/, 'Prüfe Seitenfolge, Falzpositionen und Innenklappen an einem gefalteten Muster.');
  }
  if(k==='quote') {
    add(/shop|e-commerce|warenkorb/, 'Trenne Gestaltung, Produktpflege, Bestände, Zahlungsanbindung, Versand und Testkauf. Kläre, ob ein bestehender Shop übernommen wird.');
    add(/website|wordpress|webseite/, 'Trenne Gestaltung, Umsetzung, Inhalte, mobile Prüfung und Übergabe. Weise Hosting und spätere Betreuung separat aus.');
    add(/flyer|druck|broschüre/, 'Trenne Satz und Bildbearbeitung von Druck, Papier, Weiterverarbeitung und Zustellung. Weise die Auflage aus.');
  }
  if(k==='mail'){
    if(/fehl|nachreich|bitte\b|warte |anford|brauchen|liefer|schick|übermit|nicht erhalten/.test(s))
      add(/druckdaten|druckdatei/, 'Nenne die fehlenden Unterlagen konkret und bitte um die passende Datei. Verwende nur einen tatsächlich angegebenen Liefertermin oder Übermittlungsweg.');
    add(/reklam|beschwerde|beanstand/, 'Trenne den beobachteten Mangel von der vermuteten Ursache und formuliere eine konkrete Bitte um Abhilfe.');
  }
  if(k==='teach')add(/lettershop|kuvert|sendung|mailing/, 'Nutze eine anonymisierte Mustersendung. Lass die Klasse einen konkreten Fehler lokalisieren und eine passende Korrektur begründen.');
  if(k==='learn')add(/pps\b|produktionsplanung|stellenbeschr|arbeitsanweisung/, 'Zeige an einem Arbeitsablauf, wer was ausführt, welche Entscheidung diese Person treffen darf und wo die Verantwortung wechselt.');
  if(k==='repair')add(/lädt|ewig|langsam/,'Miss die Ladezeit mit leerem Cache. Trenne Antwortzeit, Übertragungszeit und Zeit bis zur Darstellung des grössten sichtbaren Elements.');
  if(k==='data')add(/kalkul|kosten|offert/, 'Stelle Soll- und Istwerte je Position gegenüber und erkläre die grösste Abweichung getrennt nach Menge und Ansatz.');
  return notes;
}

// Die Eingabe selbst bleibt im Textfeld. Zitate, Links, Code und Dateinamen sind wortgetreu.
const spell = new Map(Object.entries({
  'websiet':'Website','websiete':'Website','websiite':'Website','websitte':'Website','websie':'Website','webste':'Website','websait':'Website','webseit':'Website','hompage':'Homepage','webseide':'Website',
  'flyr':'Flyer','fleyer':'Flyer','flyre':'Flyer','flayer':'Flyer','flywer':'Flyer','fotot':'Foto','hindergrund':'Hintergrund','hintegrund':'Hintergrund','mueze':'Mütze','mützi':'Mütze','müze':'Mütze',
  'natürli':'natürlich','natürlecher':'natürlicher','realisitisch':'realistisch','realitsich':'realistisch','realistich':'realistisch','realitscher':'realistischer','realistcher':'realistischer','künstlech':'künstlich','aigeneriert':'KI-generiert','offertte':'Offerte','oferte':'Offerte','priis':'Preis','biud':'Bild','fötu':'Foto',
  'sixherheitsprüfung':'Sicherheitsprüfung','sicherhetsprüfung':'Sicherheitsprüfung','fototgrafie':'Fotografie','übersichtilcher':'übersichtlicher','übersichtlciher':'übersichtlicher','übesichtlicher':'übersichtlicher','uesichtlicher':'übersichtlicher','durckdaten':'Druckdaten','druckfertg':'druckfertig','pfd':'PDF','pdff':'PDF',
  'chasch':'kannst','chascht':'kannst','chöntsch':'könntest','könntsch':'könntest','chöntisch':'könntest','bruuche':'brauche','bruuch':'brauche','bruchä':'brauche','bruche':'brauche','wott':'will','möcht':'möchte','möchti':'möchte','wötti':'möchte','hätti':'hätte','sött':'soll','sötts':'soll es','söll':'soll','söu':'soll',
  'zeiche':'Zeichen','söled':'sollen','sölled':'sollen','sönd':'sollen','lüt':'Leute','lüüt':'Leute','üsen':'unseren','üsere':'unsere','läsbar':'lesbar','probierä':'probieren','cho':'kommen','chönd':'können','chönnt':'könnt','fröge':'fragen','abmache':'abmachen','gschäft':'Geschäft','brucht':'braucht','schriibe':'schreiben','zersch':'zuerst','nomal':'nochmals','mached':'machen','muess':'muss','gueti':'gute','säg':'sag','säge':'sagen','cha':'kann','keini':'keine','keis':'kein','druf':'darauf','drin':'darin','schuel':'Schule','änderä':'ändern','machets':'macht es','chliner':'kleiner','chliiner':'kleiner','gsicht':'Gesicht','mösst':'müsste','irgendwiee':'irgendwie','hends':'haben es','liächt':'Licht',
  'chli':'etwas','chlii':'etwas','bitz':'etwas','biz':'etwas','bizli':'etwas','öppis':'etwas','nöd':'nicht','nid':'nicht','ned':'nicht','nüt':'nichts','nüd':'nichts','nix':'nichts','nomol':'nochmals','isch':'ist','hesch':'hast','hani':'habe ich','gits':'gibt es','gseht':'sieht','gsehts':'sieht es','gsehnd':'sehen','usgseh':'aussehen','usgseht':'aussieht','sii':'sein','bliibe':'bleiben','glich':'gleich','druffe':'darauf','ruppig':'ruckartig','eifach':'einfach','uf':'auf','ganzä':'ganzen','guet':'gut','gäge':'gegen','zäme':'zusammen','gseh':'sehen','dä':'der','dini':'deine','dis':'dein','üsi':'unsere','üs':'uns','gärn':'gerne','villicht':'vielleicht','machsch':'machst','machemer':'machen wir','gibsch':'gibst','han':'habe','hüt':'heute','schnäll':'schnell',
  'pls':'bitte','bitteee':'bitte','bittte':'bitte','schrib':'schreib','schriib':'schreib','meh':'mehr','besserä':'besser','ächt':'echt','sauguet':'sehr gut','echtär':'echter','chunsch':'kommst','sach':'Sache','chunde':'Kunden','aafrag':'Anfrage','zviel':'zu viel','grösserä':'grösser','buech':'Buch','poscht':'Post','zäit':'Zeit','morn':'morgen','turnfäscht':'Turnfest','mues':'muss','mer':'man','ischs':'ist es','gwüsst':'gewusst','gradmal':'gleich','föteli':'Foto','müetzi':'Mütze','müzze':'Mütze','usgsehn':'aussehen','farb':'Farbe','zruck':'zurück','brot':'Brot','produnkt':'Produkt'
}));
const special=/(https?:\/\/[^\s]+|[^\s@]+@[^\s@]+|«[^»]*»|„[^“]*“|“[^”]*”|"[^"]*"|(?:\x60[^\x60]*\x60)|(?<![\p{L}\d_.-])[\p{L}\d_-]+(?:\.[\p{L}\d_-]+)*\.(?:com|ch|de|org|js|ts|html|py|md|css|mp4|mov|txt|ai|pdf|jpe?g|png|webp|heic|indd|idml|psd|docx|xlsx|pptx|csv|svg|eps|zip|tiff?)\b)/giu;
function smooth(v) {
  return v.split(special).map((p,i)=>i%2?p:p
      .replace(/\b(?:gsicht(?:er)?|gsichter)\b/g,m=>m.endsWith('er')?'Gesichter':'Gesicht')
      .replace(/\b(?:ne|e|ä) (?=anleitung|anfrage|bildlegende|caption|idee|erklärung|frage|kurze erklärung)/gi,'eine ')
      .replace(/\b(?:kei|keini) (?=hashtags|lösungen|hastags|fotos|bilder|antworten|links|antwort|lösung|ahnung)/gi,'keine ')
      .replace(/\b(?:kannsch|chasch|chönntisch|chöntisch|chöntsch)\b/gi,'kannst du')
      .replace(/\b(?:de|dä|dr) (?=kundin|kollegin|firma|chefin|druckerei|lehrerin|klasse)/gi,'der ')
      .replace(/\b(?:de|dä|dr) (?=ohrring|hintergrund|schatten|stich|farbton|ring|stein|baum|kopf)/gi,'den ')
      .replace(/\b(?:e|en|ne|ä) ((?:kleine|kleini|chliini|coole|tolle|neue|schöne|gute|schlichte|moderne|einfache|kurze|super|professionelle|edle|spezielle|schräge|ungewöhnliche|andere|wirklich gute) )?(?=(?:website|homepage|webse?i?te|landingpage|praxis|velowerkstatt|bäckerei|schreinerei|konditorei|brauerei|werkstatt|firma|metzgerei|garage|fotografin|mail|agentur|app\b|schulklasse|broschüre|präsentation|excel|tabelle|offerte|karte\b|einladung|nachricht|antwort))/gi,'eine $1')
      .replace(/\b(?:es|n|e|en|äs) (?:guets |schöns |eifachs )?(?=produktfoto|produktbild|packshot|filmchen|portrait|porträt|video|bild|teamfoto|gruppenfoto|logo\b|foto\b)/gi,'ein ')
      .replace(/\b(?:suscht|susch|süsch|schüsch)\b/g,'sonst')
      .replace(/\bmuesi (?=neu|no |leider|wieder|noch|das |es )/g,'muss ich ')
      .replace(/\bchame\b/g,'kann man')
      .replace(/\b(?:ha|han|habe) (?:kann man|chömer|chömmer) /g,(_,i)=>_.includes('kann man')?'habe, kann man ':'habe, können wir ')
      .replace(/\b(?:wegmache|wegneh|wegnä|wegmacha)\b/g,'entfernen')
      .replace(/\b(?:nid|ned|nöd|nicht) (?:verändere|ändere)\b/g,'nicht verändern')
      .replace(/\b(?:suscht|sonst) (?:muesch|mues) /g,'sonst musst du ')
      .replace(/\b(?:ja |bitte )?(?:nüt|nüd|nix|nichts) (?:verspräche|verspräche|verspreche)\b/g,'nichts versprechen')
      .replace(/\b(?:muss ich|können wir|kann man) (?:neu )?(?:plane|liefere)\b/g,a=>a+'n')
      .replace(/\b(?:navi|navgiation)\b/gi,'Navigation')
      .replace(/\b(?:wenns|wenn’s|wenn's) (?:menü|menu)\b/gi,'wenn das Menü')
      .replace(/\b(?:bessr|bser|bessser)\b/gi,'besser')
      .replace(/\b(?:chatgpt|chat gpt)\b/gi,'ChatGPT')
      .replace(/(?<!\p{L})(?:schwiiz|schweiz)\b/giu,'Schweiz')
      .replace(/\b(?:schweizer|schwiizer)\b/gi,'Schweizer')
      .replace(/\b(?:sonnebrille|sonnenbrille)\b/gi,'Sonnenbrille')
      .replace(/\b(?:word press)\b/gi,'WordPress')
      .replace(/(?<![a-zäöüß])(?:e|ä) (?:chl[ie]n[ie]|chliini|kläni) /gi,'eine kleine ')
      .replace(/(?<![a-zäöüß])(?:en|e) (?:chline|chliine|kläne) /gi,'einen kleinen ')
      .replace(/(?<![a-zäöüß])(?:es|s) (?:chliis|chlises|chlis) /gi,'ein kleines ')
      .replace(/(?<![a-zäöüß])(?:es|äs|e|en|n) (?=zeiche\b|zeichen\b|signet|wappe)/gi,'ein ')
      .replace(/(?<![a-zäöüß])(?:en|nen|e|n) (?=one[- ]?pager|wochenplan|zeitplan)/gi,'einen ')
      .replace(/(?<![a-zäöüß])(?:ganz |sehr |so |z |zu )chlii?\b/gi,m=>m.replace(/chlii?$/i,'klein'))
      .replace(/(?<![a-zäöüß])(?:guet |gut )?läsbar\b/g,m=>m.includes(' ')?'gut lesbar':'lesbar')
      .replace(/\bau (?=ganz|no\b|uf\b|für|z\b|guet)/gi,'auch ')
      .replace(/(?<![a-zäöüß])(?:de|dä) (?=kaffee|chunde|lade|weg)/gi,'den ')
      .replace(/\bcho (?:probiere|probierä|probieren)\b/gi,'zum Probieren vorbeikommen')
      .replace(/\b(söled|sölled|wänd|chönd) (.{0,50})\berfahre\b/gi,'$1 $2erfahren')
      .replace(/(?<![a-zäöüß])(?:aufm|ufm)\b/gi,'auf dem')
      .replace(/(?<![a-zäöüß])(?:gibts|gibt’s|gibt's)\b/gi,'gibt es')
      .replace(/(?<![a-zäöüß])(?:heut)\b/g,'heute')
      .replace(/(?<![a-zäöüß])(?:e|ne) (?=roesterei|rösterei|werkstatt|agentur|kletterhalle|seite|metzgerei|gruppe|terminanfrage|bude|übung|webapp)/gi,'eine ')
      .replace(/(?<!\p{L})(?:äs|es|n) (?=logo|bild|pdf|foto|video|foti|programm)/giu,'ein ')
      .replace(/(?<![a-zäöüß])(?:s |ds )(?=mehl|wasser|papier|problem|buch|licht)/gi,'das ')
      .replace(/(?<![a-zäöüß])(?:de|dr) (?=ball|flug|hintergrund|kunde|schatten|titel|text|flyer)/gi,'der ')
      .replace(/(?<![a-zäöüß])(?:mach|machs) (?:es |das )?natürlicher/gi,'gestalte es natürlicher')
      .replace(/\b(?:ich|i) (?:bruch|bruuch|bruche|bruuchä)\b/gi,'ich brauche')
      .replace(/\bi (?:bruche?|bruuch|brauche?)\b/gi,'ich brauche')
      .replace(/\bi (?:ha|han|habe)\b/gi,'ich habe')
      .replace(/\bi (?:wott|will|möcht)\b/gi,'ich möchte')
      .replace(/(?<![a-zäöüß])(?:e|ä|en|ne|ne[n]?|ei) (?=webs|homepage|hompage|mail\b|idee|skizze|bäckerei|seite\b|brand\b|app\b|offerte|m[üu]tz|firma|brosch|shopseite)/gi,'eine ')
      .replace(/(?<![a-zäöüß])(?:en|n|e|nen) (?=flyer|shop\b|brief|film\b|text|plan\b|kunden\b|fleyer|logoentwurf|betrieb)/gi,'einen ')
      .replace(/(?<![a-zäöüß])(?:n|es|e|en|ä) (?=bild|logo|pdf|video|foto|foti|programm)/gi,'ein ')
      .replace(/\bf(?:ü|ue?)r (?:en|e|ä|en chline) (?:beck|b[eä]ckerei|b[eä]ck)\b/gi,'für eine Bäckerei')
      .replace(/\bf(?:ü|ue?)r (?:min|mini) (?:beck|b[eä]ckerei|b[eä]ck)\b/gi,'für meine Bäckerei')
      .replace(/(?<![a-zäöüß])(?:web siite|web site|web seite|websii?te)\b/gi,'Website')
      .replace(/(?<![a-zäöüß])(?:d|di) (?=biene|mütze|farb|seite\b|website|schrift|app\b)/gi,'die ')
      .replace(/(?<![a-zäöüß])(?:s|ds) (?=foto|bild|logo|pdf|wasser)/gi,'das ')
      .replace(/(?<![a-zäöüß])(?:z|zuu) (?=gross|hell|grell|chli\b|lang|klein|dunkel)/gi,'zu ')
      .replace(/(?<!\p{L})\p{L}{2,}(?!\p{L})/gu,w=>spell.get(w.toLowerCase())||w)
      .replace(/(?<![a-zäöüß])(?:us\b|uus\b)(?=[.!,? ]|$)/g,'aus')
      .replace(/(?<![a-zäöüß])(?:foti|fotgi)\b/gi,'Foto')
      .replace(/(?<![a-zäöüß])(?:(?:mini|meini) (?=bäckerei|website|firma|seite))/gi,'meine ')
  ).join('');
}

const nouns='website bild logo flyer farbe hintergrund text schule bäckerei biene wasser shop idee zeichen marke plakat programm daten bildschirm kunde kunden seite druckerei broschüre coiffeur kaffee kaffeetasse speisekarte produkt verpackung pralinen fehler titel fotos foto mütze bezug fassung vorlage film video verfolgung animation schatten gesicht gesichter druckdaten verein einladung kerze offerte auftrag termin termine zeit morgen preis preise anfrage unterricht druck terminplanung buchhandlung ticket navigation menü restaurant unterlagen lehrperson klasse magazin geschäftsbericht unternehmen visitenkarte gartenbauer montag dienstag mittwoch donnerstag freitag samstag sonntag januar februar märz april juni juli august september oktober november dezember startseite grösse skizze käse alp bergsee see berge uhr auswahl lampen produktbild kundenmail titelbild brief hochformat querformat poster handwerk bier glas wein honig teamfoto nachricht antwort woche jahre lieferung schrift homepage schriften papier app tipps buch zielgruppe bildschirmfoto katze hund website job plan druck erklärung wunsch möglichkeit tisch schriftzug vorstellung schachtel uhrzeit text newsletter karten geschäft kosten korrekturen zeilen tag arbeitsblatt angebot stunden präsentation workshop glückwunsch zahlen frau mann zug team chef ausbildung prüfung schweiz hand maschine schule schüler lernen unterrichtsmaterial berufsschule feuer speicher kalendar märkte arbeitsvertrag bäcker bildbearbeitung wochen passwort kleider maus ordner pfad arbeit gehalt öffnungszeiten spiel stoff holz schreinerei geschenk beruf honigglas liste kundenanfrage rechnungen rechnung startseite absatz bewerbung farben format preis grössen erfolg farbprofil flyer pdf foto veranstaltung vernis­sage plakate bildqualität auflösung beschnitt bilder produktfoto logoentwurf'.replace(/\u00ad/g,'').split(' ');
const nounsMap=new Map(nouns.map(n=>[n,n.charAt(0).toUpperCase()+n.slice(1)]));
for(const [s,n] of Object.entries({ki:'KI',pdf:'PDF',iphone:'iPhone',mac:'Mac',email:'E-Mail',mail:'Mail',excel:'Excel',wordpress:'WordPress',indesign:'InDesign',instagram:'Instagram',photoshop:'Photoshop',app:'App',html:'HTML',css:'CSS',webseite:'Website',webseiten:'Websites',bildi:'Bild',geschäftsbericht:'Geschäftsbericht',flyer:'Flyer',blender:'Blender',produktfoto:'Produktfoto',webdesign:'Webdesign',schweizerdeutsch:'Schweizerdeutsch',homepage:'Homepage',shopify:'Shopify',verkaufen:'verkaufen',firmenwebsite:'Firmenwebsite'}))nounsMap.set(s,n);
for(const n of 'Effekte Denkanstoss Link Weissraum Änderung Jahresbericht Linolschnitt Kinderheft Bus Aufkleber Franken Prüfungsfragen Papierherstellung Kartons Blumenladen Typen Anschnitt Formulierungen Dialekt Anleitung Plastikhaut Drucksaal Stundensatz Tipp Prompt Frage Fragen Hashtags Slogan Fahrschule Wortlogo Schnee Fuchs Notiz Stichpunkte Pakete Vorschlag Vorschläge Postkarte Gebinde Entwurf Etiketten Druckfarben Buntstiften Farbverlauf Farbstift Kinderbuch Proof Gruppenarbeit Velos Lektionen Schaltfläche Fixkosten Kontrollfrage Bogen Unterrichtseinheit Wickelfalz Gesangverein Klappe Oberseite Zusammenarbeit Sitzung Grund Holzbau Fisch Heft Logoentwurf Ansicht Blick Farben Illustration Emmentaler Landschaft Wiese Boden Himmel Kirchturm Antennen Grundfarben Formen Fisch Bauch Kontur Buchstaben Abbildung Muster Visitenkarten Wörtern Grossbuchstaben Buttons Grafiken Stempel Material Blick Stich Nutzer Material Auflösung Werte Morgenrot Mahnung Getränk Glasflasche Bügelverschluss Eichentisch Eichenholz Metallverschluss Bierflasche Deckel Plastikflasche Korken Glasbehälter Schiefertafel Formularfeld Jahreswechsel Hälfte Wortlaut Monatsende Ohrring Haar Fensterscheibe Ohrringe Reifen Griff Motor Schaltwerk Fenster Fensterlicht Farbstimmung Bühne Papierwahl Terminbestätigung Kundenstimmen Titelfolie Tor Norden Nord Süd Osten Westen Südtor Brett Wörter Wortanzahl Werkhalle Formel Fixkosten Formularvarianten Exceldatei Programmcode Telefonnummern Datum Format Personenzahl Buchstabe Registerfehler Passer Vorschlag Verdacht Beschreibung Hinweise Korrektur Testfrage Schülergruppe Holz Info Lärm Adresse Startseite Freitag Lieferfrist Artikelcode Entscheid Inventur Lager Regel Lernzeit Druckform Halterung Betreffzeile Offertanfrage Prüfungsthema Formulierung Stickerei Steuern MwSt Lektion Portfolio Feedback Orangestich Vollkostenrechnung Spickzettel Papierabschnitten Startseiten Werbeclip Studios Folieren Autos Artikel Texten Lernkarten Karteikarten Unternehmen Webapp Kundenaufträge Punkten Preisliste Archiv Lösungen Autos Farbwerke Gruppe Bleistiftskizze Verkaufsstelle Lack Namen Prüfungspunkte Messe Vereinspokal Blätter Maschine Schrauben Grund Auftragnehmerin Lehrmitteln Museum Letztes Bildlegende Prüfungsvorbereitung Druckfreigabe Kundin Reklamation Original Fotostudio Kletterhalle Preisen Rückfragen Quellen Gruppe Designagentur Bar Nebel Novembermorgen Kamera Metzgerei Trinkflasche Holztisch Gruppenfoto Farbraum Farbstich Stich Kaffeerösten Falzflyer Telefonnummer Digitaldruck Seitenzahl Druckdatei Abgabe Muster Visitenkarten Berufsschulklasse Thema Farbmanagement Punkte Doppellektion Notizen Aussage Bestellung Familie Bildern Tiger Anhang Aufträge Bildschirmfotos Broschüren Mobiltelefon Profi Laden Opa Oma Alter Sekunden Zeitfenster Uhr Einsatzort Rest Einrichtungen Abstand Effekten Effekt Lichtverhältnis Unterlagen Gestaltungsraster Datensatz Katalog Personen Auftrag Etui Gläser Bügel Sonnenbrille Brillenglas Leute Kollegin Kollegen Lernenden Testmuster Muster Werkstatt Arbeit Antrag Winkel Stift Mittag Minute Sätze Chef Chefin Umbruch Gutschrift Nachlass Fläschli Leute Lichtreflex Pressemitteilung Druckdaten Formularen Podcast Ränder Tageslicht Integrität Doppelseiten Arbeitsablauf Drucker Begleitbrief Kontakt Versand Dank Datum Bemerkungen Schreibtisch Chip Benutzer Betrachter Frage Anschrift Morgenlicht Agenda Lösung Arbeitszeit Lernauftrag Ideen Konzept Logoentwürfe Einkauf Voraussetzung Jahresplanung Bewerbungsschreiben Foliengestaltung Schulaufgabe Mutter Vater Abholung Produkte Messestand Tabelle Firmen Druckereien Instagrambeitrag Weihnachtskarte Aufgabe Aufbau Bügel Bauch Bildmaterial Bildausschnitt Oberfläche Rohmaterial Auftraggeber Anfrage Anhang Logoentwurf Vorbild Studio Angebot Webseite Produktseiten Social-Media-Beitrag Druckmaschine Freigabe Seite Kundenname Kundennummer Rezension Storyboard Schritt Aufträge Einladungskarte Klassen Test Praxis Übung Lehre Lernende Lernenden Lehrabschluss Aula Minuten Minute Sekunde Sekunden Folien Projektideen Referenzen Designstudio Designagentur Werbeagentur Unterlagen Keramik Stück Brille Nase Ohren Augen Porträt Wortmarke Zeichen Karton Fläschchen Schiefer Behälter Kaffeemühle Sprecher Sprecherin Kamerafahrt Schwenk Reportage Werbefoto Detail Farben Druckern Szene Plastik Banderole Seifen Naturpapier Hochzeitskarten Kennzahlen Deckungsbeitrag Marge Büchern Protokoll Ordner Dateien Hintergrund Projektidee Auftragseingang Bestätigung Weiterverarbeitung Kundenwunsch Weiterbildung Testdaten Buchstaben Berufsbildner Abteilung Projektarbeit Schicht Woche Schichten Wochenplan Zeitplan Montag Passage Nebenjob Stückzahl Unternehmensname Besprochenes Beschlossenes Einheiten Beispiel Seitenaufbau Vergleich Beruf Betrieb Zeitraum Farbton Teaser Einrichtung Schulung Lieferdatum Auflage Passerdifferenzen Farbwerke Randanschnitt Vorgaben Druckbogen Artikelnummern Quellen Papiere Texte Bildausschnitt Papierstruktur Datum Gestaltungstechnik Seite Einsatz Verkauf Ecken Startbild Vorlage Idee Vergleich Aufgabe Vereinsname Rösterei Probieren Besuch Kundschaft Eingabe Fachbegriff Kontaktformular Rand Lesbarkeit Verein Vereinsanlass Umbruch Beginn Restaurant Lernziele Konzept Kunde Datenbank Anrede Name Hintergrund Website Veloclub Velowerkstatt Unterrichtsplanung Werkzeug Kalkulation Matte Umfeld Gesichter Lichtwurf Button Lieferung Grossformat Antwort Probe Rückseite Typografie Mitarbeitende Person Portrait Lehrbetrieb Sachverhalt Material Preisliste Einladung Abschlussprüfung Markt Form Grafik Grafikdesign Auftragnehmer Druckauftrag Preisvorschlag Vorlage Ausbildung Budget Modell Rückmeldung Erfahrungsschatz Richtung Beispiele Werkzeug Sticker Laden Bildserie Standort Schattenwurf Bestellung Küche Bestellung Kommunikation Bauchgefühl Formular Anforderungen Auftraggeber Zahlungsfrist Absage Vorschläge Bewerbung Bewerbungsschreiben Produktionskosten Kleber Service Satz Redaktion Schnuppertag Kontrolle Shopseite Seite Stelle Plakatwand Aufnahme Lichtquelle'.split(' '))nounsMap.set(n.toLowerCase(),n);
for(const [key,n] of Object.entries({mwst:'MWST',ok:'OK',excel:'Excel',fixkosten:'Fixkosten',bügelverschluss:'Bügelverschluss',powerpoint:'PowerPoint',portrait:'Porträt',webapp:'Web-App',linkedin:'LinkedIn',screenshot:'Screenshot',screenshots:'Screenshots',pdfs:'PDFs',html:'HTML',css:'CSS',figma:'Figma',onepager:'Onepager',landingpage:'Landingpage',french:'French',word:'Word',layout:'Layout',instagram:'Instagram',studio:'Studio',menu:'Menü',macos:'macOS',whatsapp:'WhatsApp',tool:'Tool',deutsch:'Deutsch',französisch:'Französisch',spanisch:'Spanisch',italienisch:'Italienisch',englisch:'Englisch'}))nounsMap.set(key,n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const punct=s=>/[.!?:…»"“)\]]$/.test(s)||s.includes('\n')?s:s+'.';
const verbs={mach:'Erstelle',mache:'Erstelle',bastle:'Entwickle',schreib:'Schreibe',bau:'Baue',erstell:'Erstelle',gib:'Gib',gestalt:'Gestalte',generier:'Generiere',schau:'Schau',prüf:'Prüfe',erklär:'Erkläre',änder:'Ändere',formulier:'Formuliere',zeichne:'Zeichne',kontrollier:'Kontrolliere',vergleich:'Vergleiche',hilf:'Hilf',korrigier:'Korrigiere',überarbeite:'Überarbeite'};
const commands={slides:'Erstelle',ideas:'Entwickle',summary:'Erstelle',plan:'Plane',site:'Entwirf und entwickle',interaction:'Gestalte',shop:'Entwickle',program:'Entwickle',mail:'Schreibe',text:'Schreibe',quote:'Erstelle',print:'Gestalte',identity:'Gestalte',box:'Gestalte',picture:'Erstelle',product:'Erstelle',pdf:'Prüfe',study:'Untersuche',feedback:'Beurteile',teach:'Erarbeite',learn:'Erkläre',space:'Modelliere',video:'Erstelle'};
const intent = /^(?:[Ee]rstelle?|[Gg]estalte?|[Kk]annst|[Bb]aue?|[Mm]ache?|[Ss]chreibe?|[Ee]ntwickle?|[Ii]ch (?:brauche?|möchte|will|hätte gern)|[Tt]ext|[Ee]in(?:en|e)? |[Pp]rüfe?|[Ee]rkläre?|[Kk]orrigiere?|[Üü]berarbeite)/;
const convert = s => s.split(special).map((p,i)=>i%2?p:p
  .replace(/(?<![\p{L}\d])\p{Ll}{2,}(?![\p{L}\d])/gu,w=>nounsMap.get(w)||w)
  .replace(/\b(?:zum|beim|nach dem|vor dem|fürs) (?:drucken|lesen|scrollen|wischen|arbeiten|ziehen|loslassen|anfassen|einrichten|erstellen|abgeben|unterschreiben|einsetzen|schreiben|öffnen|verstehen|entscheiden)\b/gi,m=>m.replace(/\p{L}+$/u,cap))
  .replace(/\b(a[0-6])\b/g,x=>x.toUpperCase())
  .replace(/\b(?:nicht|nichts) (?:so )?(?:0815|08\/15)\b/gi,'nicht austauschbar')
  .replace(/\b(?:soll|sollte) (?:nicht |kein )?(?:wie |nach )?(?:KI[- ]?)?(?:slop|sloppig)\b/gi,'soll individuell und glaubwürdig')
  .replace(/(?<!\d)(?<=[.!?] )\p{Ll}/gu, (w,i,v)=>/\d\. $/.test(v.slice(0,i))?w:w.toUpperCase())
  .replace(/ {2,}/g,' ')).join('');
function stripWrapper(raw) {
  const original=String(raw||'').trim();
  const core=original.replace(/^(?:(?:besser(?:e[nrs]?)?|perfekte[nrs]?|gute[nrs]?) )?(?:bitte )?prompt(?: bitte)? *(?:\s*[:–-]|\s+für | bitte | zu ) */i,'').replace(/^(?:(?:kannst du|könntest du) )?(?:(?:mach[e]?|erstell[e]?|gib|schreib[e]?|bau[e]?|formulier[e]?|ich (?:will|möchte|brauch[e]?))\s+)?(?:(?:mir|bitte|mal|für (?:chatgpt|claude|gemini|codex)) +)*(?:(?:ein(?:en|e)?|den|einen richtig)\s+)?(?:(?:gute[nsm]?|perfekte[nsm]?|besten|bessere[ns]?|starken|sauberen|professionelle[ns]?|ausführlichen|genauen|richtig|richtig guten) +)*(?:ki[- ]?)?prompt(?: für (?:chatgpt|claude|gemini|codex))?(?:\s*(?:dafür|für|zu|damit|um|:|,)\s*|\s+-\s+)/i,'')
    .replace(/^(?:bitte )?(?:verbessere?|optimier[e]?|überarbeite?) (?:mir )?(?:(?:diesen|meinen|folgenden|den) )?prompt\s*:\s*/i,'');
  return core.trim().length>=4?core.trim():original;
}
function sentence(source,topic) {
  const input=String(source).trim();
  if(input.length>630 || /[\n\x60{}]|={2}|\S+@\S+|\w+:\/\//.test(input)) return input;
  let t=smooth(input).trim()
    .replace(/\b(?:ne|e|ä) ((?:geile?|coole?|nice|schöne|professionelle|kreative|neue|elegante|edle|richtig gute) )(?=website|webseite|homepage|landingpage|animation|app|offerte|firma|seite|broschüre)/gi,'eine $1')
    .replace(/\b(?:ne|e|ä) (?=animation|firma|präsentation|offerte|tabelle|einladung|broschüre)/gi,'eine ')
    .replace(/\b(?:es|n|e|äs) (?:cools|guets|eifachs|schöns|geils|cooles|schönes|geiles) (?=logo|foto|video|bild|app)/gi,'ein eigenständiges ')
    .replace(/\b(?:ne|eine) (?:mega |richtig |sehr )?(?:geile|coole|nice|krasse|hammer|fette) (?=website|app|homepage|animation|seite|landingpage)/gi,'eine eigenständige ')
    .replace(/\b(?:nen|n) (?:coolen|geilen|guten) /gi,'einen eigenständigen ')
    .replace(/\bbini krank\b/gi,'ich bin krank').replace(/^(?:hey|hoi|hallo|hi|yo|also|ähm|ok(?:ay)?)\b[!.,\s]*/i,'')
    .replace(/^(?:bitte|kannst du|könntest du|kannste|kannst mir|könntest mir|würdest du)\s+(?:(?:bitte|mal|mir|rasch|kurz) +)*/i,'')
    .replace(/^(?:bitte|mal|mir) +/i,'').trim();
  if(/^(?:kann(?:st)?|könntest|chasch|würdest)\b/i.test(input) && !/^(?:machen|erstellen|schreiben|bauen|verbessern|formulieren|übersetzen|zeigen|ändern|gestalten|prüfen|überarbeiten)\b/i.test(t) && !/ (?:machen|erstellen|schreiben|bauen|verbessern|formulieren|übersetzen|zeigen|ändern|gestalten|prüfen|überarbeiten)\??$/i.test(t)) t=smooth(input);
  t=t.replace(/\bich brauch\b/gi,'ich brauche').replace(/\bnen neuen\b/gi,'einen neuen').replace(/\b(?:einen neuen |neuen )?auftritt im netz\b/gi,'eine neue Website')
    .replace(/\b(?:und )?wollen (?:wir )?die Ware/i,'. Wir möchten die Ware')
    .replace(/(\bkleine|\bkleines) (App|Programm|Tool|Website)\b/i,(a,b,c,i)=>i?a:(b==='kleine'?'eine ':'ein ')+a)
    .replace(/^(?:ein(?:e|en)? )?(?:neue |neuer )?webseite\b/i,m=>m.replace(/webseite/i,'Website'))
    .replace(/\bformuliere? (?:mir )?das Mail\b/i,'Formuliere die E-Mail')
    .replace(/\bich hab\b/gi,'ich habe').replace(/\bich find\b/gi,'ich finde')
    .replace(/\bwir hab\b/gi,'wir haben').replace(/\bwir find\b/gi,'wir finden')
    .replace(/\b(?:nen|einen) matten\b/gi,'einen matten')
    .replace(/\bfood foto\b/gi,'Food-Foto').replace(/\b3d modell\b/gi,'3D-Modell').replace(/\b3d\b/gi,'3D')
    .replace(/\bquerformat foto\b/gi,'Foto im Querformat')
    .replace(/\b(?:insta ?post|instagram post)\b/gi,'Instagram-Beitrag').replace(/\b(?:insta)\b/gi,'Instagram')
    .replace(/\b(?:scroll menu|scroll menü|scrollmenu)\b/gi,'Scrollmenü')
    .replace(/\b(?:müsli produzent|muesli produzent)/gi,'Müsliproduzent').replace(/\bkaminfeger betrieb/gi,'Kaminfegerbetrieb')
    .replace(/^(?:mega lässig!|mega cool!|super!|danke!)\s*/i,'')
    .replace(/^schrib\b/i,'Schreibe').replace(/^vereinfach mir/i,'Vereinfache')
    .replace(/^\s*ich (?:möchte|will) (.+?) in 3D zeigen die\b/i,'Erstelle ein interaktives 3D-Modell. Zeige $1, die')
    .replace(/^(Ich |Wir )?brauch[e,n]* (?:einen? )?packshot\b/i,'Erstelle ein Produktfoto')
    .replace(/^(?:kann ich |können wir )(.+?) so (?:in den offset|in die druckerei|in den druck) geben[.?]?$/i,'Prüfe, ob ich $1 so in den Druck geben kann.')
    .replace(/\bheute morgen\b/gi,'heute Morgen');

  if(!t) t=input;
  const s=norm(t),cmd=commands[topic]||'Erstelle';
  if (/^sieh|^schau/i.test(t)) t=t.replace(/^schau (?:dir )?(.*?) an und (?:sag(?:e)?(?: mir)?[,]? )?/i,'Beurteile $1 und beschreibe, ');
  const token=/^\s*(?:(?:ich |wir )(?:möchten?|möchte|brauch\w*|will|wollen|hätte(?:n)? gern(?:e)?)|(?:will|möchte|brauche?|suche|hätte gern(?:e)?))\s+(?:gerne? )?(?:noch )?(?:einmal )?/i;
  const object=/^(?:(?:ein(?:en|e)?|das|die|den|mein(?:e|en)?|unsere?)\s+)?(?:neue?s? |modern\w* |schöne?\w* |kleine?\w* |besser\w* |professionell\w* |eigenständig\w* |einfache?\w* )*(?:webs\w*|one[- ]?pager|zeichen|signet|homepage|landingpage|logo|foto|bild|flyer|produkt\w*|app|anwendung|programm|tool|mail|e-mail|angebot|offerte|einladung|brief|plakat|video|film|reel|broschüre|speisekarte|jahresbericht|postkarte|drucksache|präsentation|arbeitsblatt|unterricht\w*|lektion\w*|tabelle|onlineshop|shop|visitenkarte|verpackung|schachtel|animation|konzept|skizze|text|übersicht|teamfoto|schachtel|faltschachtel|animation|auftritt|geschäftsbrief|brief|präsentation|menükarte|einladungskarte|banderole|wochenplan|projektplan|3D[- ]?Modell|food-foto|illustration|produktfoto|landingpage|inserat)\b/i;
  if(!intent.test(t) && !object.test(t)) {
    const fixes=[
      [/(?:die |meine |das )?biene (?:auf (?:der|meiner) website )?(?:bewegt sich (?:zu )?ruckelig|ruckelt(?: zu (?:fest|stark))?)[.!]?$/,'Glätte den Flug der Biene auf meiner Website. Auch in engen Kurven soll die Bewegung kontinuierlich bleiben.'],
      [/^(?:die |meine )?mütze (?:auf dem (?:bild|foto) )?(?:sieht|wirkt) (?:so |noch )?(?:aufgesetzt|aufgeklebt|künstlich)(?: aus)?[.!]?$/,'Arbeite die Mütze im vorhandenen Foto so nach, dass sie natürlich auf dem Kopf sitzt.'],
      [/^(?:die |meine )?(?:web)?seite (?:ist )?(?:so |zu )?(?:unübersichtlich|chaotisch|hässlich)[.!]?$/,'Überarbeite die bestehende Seite so, dass der Blick sofort zum wichtigsten Inhalt und zur passenden Handlung findet.'],
      [/^(?:das |mein )?(?:foto|bild) (?:sieht|wirkt) (?:irgendwie |voll |so |noch |zu )?(?:nach ki|künstlich|unecht|wie plastik)(?: aus)?[.!]?$/,'Überarbeite das vorhandene Bild so, dass es wie eine glaubwürdige Aufnahme vor Ort wirkt.']
    ];
    for(const [m,goal] of fixes)if(m.test(s)&&s.match(m).index===0)return goal;
  }
  if (/^(?:helfen|besser machen|mir helfen|dabei helfen|hier helfen) /i.test(t))t=input;
  t=t.replace(/^(mach(?:e)?|schreibe?|bau(?:e)?|erstell(?:e)?|gestalte?|prüfe?|formulier(?:e)?|korrigier(?:e)?|überarbeite) (?:mir |mal |noch |bitte |doch )+/i,'$1 ')
       .replace(/^(?:ich )?(?:will|möchte)(?:,)? dass (?:du )?/i, 'Ziel ist, dass ');
  if(token.test(t)&&object.test(t.replace(token,''))) t=t.replace(token,cmd+' ');
  else if(object.test(t) && commands[topic] && !/\b(?:ist|sieht|wirkt|soll|geht|bleibt|muss|ruckelt|funktioniert|stimmt|fehlt|lädt|hängt|war|klemmt|macht|lässt|nervt)\b/i.test(t.slice(0,46))) t=cmd+' '+t.replace(/^Ein(?=e?n?\b)/,'ein');
  t=t.replace(/^([\p{L}]+)\b/iu,(w)=>verbs[w.toLowerCase()]||w);
  t=t.replace(/^Erstelle (?:mir )?(?=die |das |den |meine? )/i,'Mach ')
    .replace(/^Mach ((?:die |meine )?(?:Web)?seite) (?:bitte )?übersichtlicher/i,'Strukturiere $1 übersichtlicher')
    .replace(/^Mach ((?:das |mein )?(?:Bild|Foto)) realistischer/i,'Überarbeite $1 für eine natürlichere Wirkung')
    .replace(/^(?:Erstelle|Baue) (?:mir )?(?=eine? |einen )/i,cmd+' ')
    .replace(/^Schreibe (?:eine |die )?Offerte\b/i,'Erstelle eine Offerte')
    .replace(/^(Erstelle|Gestalte|Entwickle|Baue|Schreibe|Entwirf und entwickle) (.+?)\s+(?:machen|bauen|schreiben|erstellen)\s*\?$/i,'$1 $2');
  return punct(cap(convert(t.trim())));
}

// Bei klar erkennbaren Teilaufträgen ersetzt eine konkrete Arbeitsweise den allgemeinen Plan.
// Keine erfundenen Zahlen. Rechengrössen leiten sich ausschliesslich aus der Eingabe ab.
function localPlan(k,s) {
  const has=re=>re.test(s);
  if(k==='summary'&&numericalExtract.test(s)&&sourceDoc.test(s))
    return ['Liegt die Quelle nicht vor, bitte zuerst um die Datei oder die einschlägigen Seiten. Warte mit der Auswertung und erfinde keine Zahlen.',
      'Entnimm jede Kennzahl mit Bezeichnung, Einheit, Zeitraum und Fundstelle. Erhalte Vorzeichen und die Unterscheidung zwischen Einzelwert, Summe und Vergleichswert.',
      'Gib die verlangten Zahlen übersichtlich aus. Kennzeichne unleserliche oder fehlende Werte und trenne eigene Berechnungen von den Originalwerten.'];
  if(k==='mail'&&has(/(?:kund\w*|auftraggeber\w*|empfänger\w*).{0,49}(?:falsch\w*|defekt\w*|schadhaft\w*|beschädigt\w*|fehlerhaft\w*) .{0,44}(?:bekomm\w*|erhalt\w*|geliefert|zugestellt)|(?:reklamation|beschwerde|beanstandung).{0,47}(?:prüf\w*|meld\w*|antwort\w*|schreib\w*)|(?:antworte?|antworten) auf (?:die |eine )?(?:beschwerde|reklamation)/))
    return ['Greife die konkrete Beanstandung freundlich und sachlich auf. Zeige, dass du das Anliegen verstanden hast.',
      'Nenne den nächsten tatsächlich vereinbarten Schritt und halte zugesagte Rückmeldefristen ein. Unterscheide die Meldung von einer bereits bestätigten Ursache.',
      'Gib nur den Nachrichtentext aus. Sage keine unbestätigte Abhilfe, Gutschrift oder Ersatzlieferung zu. Sende nichts ab.'];
  if(k==='site'&&has(/wo (?:wir|ihr|der |die |sich|uns)|standort|anfahrt|adresse|weg zum laden/)&&
    has(/offen (?:hat|ist|haben)|geöffnet|wann .{0,24}offen|öffnungszeiten?|ladenzeiten|offen ist/)&&
    !has(/(?:kein\w*|ohne) (?:adresse|öffnungszeiten|standort|ladenzeiten)|bäckerei/))
    return ['Zeige auf dem Handy gleich zu Beginn die Adresse und die für heute gültigen Öffnungszeiten. Mache den Weg zum Geschäft direkt zugänglich.',
      'Verwende bestätigte Standortdaten, die Ortszeit und bekannte Ausnahmetage. Behaupte nur dann, dass das Geschäft jetzt geöffnet ist, wenn die Angaben dafür ausreichen.',
      'Prüfe bei schmaler Breite, ob man Ort und Öffnung auf einen Blick findet. Teste einen offenen und einen geschlossenen Zeitpunkt sowie einen Tag ohne sichere Angaben.'];
  if(k==='pdf'&&has(/schrift\w*|fonts?\b/) && has(/(?:\bnur\b|ausschliesslich|einzig|sonst nichts|eingebettet|noch mitliefern|schrift\w* drin)/) && !has(/(?:und|sowie|auch|plus|oder) (?:die |der |den |das )?(?:auflösung|format|überdruck|bilder|beschnitt|randanschnitt|farb\w*)|(?:auflösung|beschnitt|bilder|farbprofil) .{0,22}(?:und|sowie|auch|plus) .{0,22}(?:schrift|font)|druckreif|druckfertig|komplettprüfung/))
    return ['Prüfe ausschliesslich, ob die in der PDF verwendeten Schriften eingebettet sind. Wenn die Datei fehlt, bitte zuerst darum. Arbeite nur lesend.',
      'Unterscheide vollständig eingebettete Schriften, eingebettete Untergruppen und fehlende Einbettung. Nenne nur nachweisbare Schriftnamen und betroffene Seiten. Behaupte keine Einbettung auf Grund des sichtbaren Schriftbildes.',
      'Beantworte die Frage nach dem Mitliefern für diese konkrete Datei. Empfiehl bei fehlender Einbettung zuerst einen korrigierten PDF-Export. Gib keine fremden Schriftdateien weiter.'];
  if(k==='pdf'&&!has(/(?:nur|ausschliesslich) (?:den |das )?(?:beschnitt|(?:rand)?anschnitt)/)&&has(/nur .{0,32}(?:farbprofil|farbraum|überdrucken|farbauftrag|endformat|seitenformat|format|transparenzen|seitenzahl|auflösung|schmuckfarben|sonderfarben)|(?:farbprofil|farbraum|farbauftrag|endformat|seitenformat|transparenz\w*|seitenzahl|sonderfarben|schmuckfarben).{0,52}(?:nur das|nur dies|sonst nichts)/))
    return ['Begrenze die Prüfung auf das ausdrücklich genannte Merkmal der gelieferten PDF. Fordere die Datei oder den Sollwert an, falls sie fehlen.',
      'Verwende einen für dieses Merkmal geeigneten Prüfweg. Halte pro betroffener Stelle Seite, Soll und nachweisbaren Istwert fest. Lasse die Datei unverändert.',
      'Melde nur Abweichungen im beauftragten Bereich, die passende Korrektur und alles, was sich nicht prüfen liess.'];
  if(k==='picture'&&has(/buntstift|farbstift|zeichenstift|bleistift|buntstiftzeichnung|wachsmal|pastellkreide|kreidezeichnung|aquarell|gemalt|kinderbuch|gouache|tusche|holzschnitt|skizzenbuch|handgezeichnet/) && !has(/(?:foto |aufnahme |fotografie )von|zweifarbig|einfarbig|flache illustration/)){
    const surface=has(/buntstift|farbstift|bleistift|zeichenstift|kreide/)?'Lass Strichrichtung und Druck den Formen folgen. Nutze für helle Stellen das sichtbare Papier und verdichte die Schraffur dort, wo sich Formen überlagern.':'Lass die Eigenheiten der gewünschten Maltechnik im Farbauftrag und an den Kanten sichtbar werden. Bewahre helle Stellen des Untergrunds.';
    return ['Zeichne eine gut lesbare Szene mit einer eindeutigen Hauptfigur. Nutze Haltung, Silhouette und die Spuren in der Umgebung, um die Handlung verständlich zu machen.',
      surface, 'Halte die Umgebung so ruhig, dass die Figur auch in kleiner Abbildung sofort erkennbar bleibt. Verzichte auf nicht angeforderte Beschriftungen.'];
  }
  if(k==='retouch'&&has(/farbsaum|farbsäume|weiss\w* (?:rand|kante|linie|saum)|saum\b|fransen|ausgefranst|freistellkante|helle ränder|freistell\w*.{0,30}haar/))
    return ['Arbeite an einer Kopie der Vorlage. Bitte um die Aufnahme, wenn sie fehlt. Begrenze die Korrektur auf den sichtbaren Saum an der Motivkante.',
      'Trenne die unerwünschte Randfarbe von der tatsächlichen Kontur. Erhalte feine Haare, halbtransparente Stellen und Details. Verkleinere die Maske nicht pauschal.',
      'Prüfe die Kante bei 100 % sowohl auf hellem als auch auf dunklem Grund. Zeige dieselbe Stelle vorher und nachher.'];
  if(k==='site'&&has(/vermiet|miet\w*|verleih|ausleih|ausmiet/) && !has(/nicht .{0,12}mieten|kein\w* (?:miete|vermietung|verleih)|mietvertrag/))
    return ['Zeige die mietbaren Angebote im ersten Bildschirm. Gib der passenden Auswahl und dem nächsten Schritt klar Vorrang.',
      'Mache je Angebot die bekannten Konditionen, die Nutzungsdauer und den Abholort auffindbar. Übernimm Verfügbarkeit und Preise nur aus belegten Angaben. Halte unverbindliche Anfrage und bestätigte Miete auseinander.',
      'Prüfe am Handy den Weg bis zur Anfrage mit Testdaten. Löse keine echte Buchung aus.'];
  if(k==='text'&&has(/slogan|werbespruch|claim\b|motto\b|tagline/))
    return ['Formuliere die verlangte Anzahl prägnanter Zeilen. Knüpfe die Aussage an einen konkreten Nutzen oder eine Tätigkeit aus dem Auftrag.',
      'Nutze natürliche Sprache und einen gut sprechbaren Rhythmus. Vermeide austauschbare Superlative und nicht belegte Versprechen.',
      'Zähle vor der Ausgabe die Wörter jeder Fassung und prüfe ausdrücklich ausgeschlossene Begriffe. Gib nur den fertigen Wortlaut aus.'];
  if(k==='text'&&has(/button|klick|schaltfläche|cta\b|aktionsknopf|menüpunkt|formularfeld|navigationspunkt/))
    return ['Formuliere kurze, eindeutige Beschriftungen. Jede soll verraten, welche Handlung folgt oder welches Ziel sich öffnet.',
      'Wähle vertraute Verben und benenne den Gegenstand der Handlung. Unterscheide unverbindliche Schritte klar von einem verbindlichen Abschluss.',
      'Gib nur die verlangten Beschriftungen aus, eine pro Zeile. Prüfe die Anzahl und die Längenvorgabe einzeln. Verzichte auf Code.'];
  if(k==='picture'&&has(/illustration|zeichne\w*|vektor\w*|skizze|linolschnitt|piktogramm|symbol\b|druckgrafik|siebdruck|comic\b|plakativ|zweifarbig|flat design/)&& !has(/(?:wie ein|realistische\w*|realistisch wie|aussehen wie ein) foto|fotorealistisch/)){
    const flat=has(/flach\w*|flat design|zweifarbig|einfarbig|siebdruck|linolschnitt|flächenstil|strichzeichnung|piktogramm|vektor|ohne (?:verläufe|schatten)|nichts fotografisches/);
    return [flat?'Baue das Motiv aus einer gut erkennbaren Silhouette, wenigen klaren Innenformen und bewusst freigelassenem Grund auf. Halte die vorgegebene Farbzahl exakt ein.':'Finde eine charakteristische Haltung oder Form für das Motiv. Entscheide, was die Kontur erzählt und welche Einzelheiten sich weglassen lassen.',
      flat?'Trenne die Farbflächen sauber. Nutze Überlagerung und Aussparung für die Tiefe. Verzichte auf fotografische Texturen, weiche Verläufe und zusätzliche Farbtöne.':'Halte Strichführung, Farbauftrag und Formensprache konsistent. Passe die Detaildichte an den vorgesehenen Einsatz und die verfügbare Grösse an.',
      'Prüfe die Zeichnung in der vorgesehenen Ausgabegrösse. Die Hauptform und die entscheidenden Details sollen auch in kleiner Darstellung erkennbar bleiben.'];
  }
  if(k==='layout'&&has(/öffnungszeiten|telefonnummer|kontakt(?:daten)?\b|preisliste|speisekarte|anfahrt|wegbeschreibung|fahrplan/)){
    const name=s.match(/öffnungszeiten|telefonnummer|kontaktdaten|kontakt\b|preisliste|speisekarte|anfahrt|wegbeschreibung|fahrplan/)?.[0];
    const item={öffnungszeiten:'die Öffnungszeiten',telefonnummer:'die Telefonnummer',kontaktdaten:'die Kontaktdaten',kontakt:'den Kontakt',preisliste:'die Preisliste',speisekarte:'die Speisekarte',anfahrt:'die Anfahrt',wegbeschreibung:'die Wegbeschreibung',fahrplan:'den Fahrplan'}[name];
    return ['Mache '+item+' schon in der ersten mobilen Ansicht sichtbar oder über einen eindeutig beschrifteten direkten Weg erreichbar.',
      'Nutze die bestehenden, aktuellen Angaben und verschiebe die Information näher an die Stelle, an der sie gebraucht wird. Erhalte alle anderen Inhalte und vermeide doppelt gepflegte Werte.',
      'Prüfe vor und nach der Änderung, wie viele Schritte jemand braucht, um '+item+' auf dem Handy zu finden. Halte Umbrüche und Bedienbarkeit auch bei grösserer Schrift stabil.'];
  }
  if(k==='retouch'&&has(/himmel|wolken/) && has(/tausch|ersetz|auswechsel|änder|bearbeit/))
    return ['Isoliere den Himmel auf einer eigenen Ebene oder mit einer editierbaren Maske. Schütze die Silhouette des Vordergrunds, auch feine Zwischenräume, Antennen, Äste und dünne Leitungen.',
      'Passe Horizont, Perspektive, Licht und Schärfe des neuen Himmels an die bestehende Aufnahme an. Belasse die Originalpixel ausserhalb des freigegebenen Bereichs unverändert.',
      'Zeige die Kanten bei 100 % und die Gesamtansicht. Prüfe auf helle Säume, abgeschnittene Spitzen und veränderte Gebäudekonturen.'];
  if(k==='other'&&has(/das andere|von gestern|von vorher|letzten vorschlag|letzte fassung|wie zuvor|genau das|wie letztes mal|wie beim letzten|wie vorher|gleich wie (?:damals|dort)|dies hier|dem da/)&&!has(/anhang|hier ist|vorlage|ist beigefügt/))
    return ['Kläre zuerst mit einer kurzen Frage, welche Fassung ich meine. Bitte um einen eindeutigen Hinweis oder den betroffenen Ausschnitt.',
       'Nutze nur Material, das im Gespräch tatsächlich vorliegt.','Warte mit der Umsetzung, bis der Bezug klar ist.'];
  if(k==='site'&&has(/bäck|konditorei|backstube|brot/) && has(/(?:keine?|ohne) (?:öffnungszeiten|ladenzeiten|foto|bild\w*|leute|menschen|personal|brot)|menschenleer/))
    return ['Richte die Seite auf das tatsächliche Sortiment der Bäckerei aus. Mache eine Besonderheit des Betriebs schon am Einstieg erkennbar.',
      'Wähle eine konkrete Backware als Beispiel. Beschreibe sie nur mit belegten Details und verwende ausschliesslich freigegebene Inhalte.',
      'Prüfe am Handy, ob sich das Angebot schnell finden lässt. Halte die genannten Ausschlüsse auf allen Unterseiten ein.'];
  if(k==='site'&&has(/coiffeur|salon|praxis|massage|friseur/) && noAppointment.test(s) && !has(/telefon|anrufen/))
    return ['Zeige die wichtigsten Leistungen an einem realen Beispiel aus dem Betrieb. Führe von dort zu den ausdrücklich gewünschten Kontaktmöglichkeiten.',
      'Erkläre mit vorhandenen Angaben, was eine Leistung umfasst und für wen sie passt. Vermeide unbestätigte Zusagen und neue Abläufe.',
      'Prüfe auf dem Handy, ob man Angebot, Standort und Kontakt direkt findet und alle vorhandenen Links funktionieren.'];
  if(k==='site' && has(/rösterei|kaffeeröst|kaffeehaus|teestube|degustation|weingut/)){
    const coffee=has(/röst|kaffee/);
    return ['Mache den Ort schon im ersten Bild erkennbar. '+(coffee?'Zeige an einer konkreten Kaffeesorte, wie sie schmeckt und wie sie zubereitet wird.':'Zeige ein konkretes Produkt und wie man es kennenlernen kann.'),
      'Führe vom Produkt direkt zum Besuch. Setze Öffnungszeiten, Adresse und Weg nebeneinander. Verwende nur belegte Angaben und echte Aufnahmen aus dem Betrieb.',
      'Prüfe am Handy, ob sich Angebot, nächster möglicher Besuch und Anfahrt schnell finden lassen. Nenne fehlende Angaben ausdrücklich.'];
  }
  if(k==='site' && has(/studio|agentur|fotograf|portfolio|designer|gestalter|architektur|atelier/)){
    const start=has(/(?:ohne|keine?|kaum|wenig|erst\w*) (?:kunden|aufträge|referenz|arbeiten)|anfang|neu gegründet/)?
      'Nutze eine eigene, klar gekennzeichnete Konzeptarbeit als Arbeitsprobe. Erfinde keine Kundschaft, Aufträge oder Bewertungen.':
      'Zeige an einer verfügbaren Arbeit, was die Ausgangslage war, welcher Entwurf gewählt wurde und was er für die Kundschaft verändert hat.';
    return [start,'Lass ausgewählte Arbeiten für das Angebot sprechen. Erkläre den eigenen Beitrag in wenigen Sätzen. Verknüpfe jede Leistung mit einer konkreten Möglichkeit, eine passende Anfrage zu stellen.',
      'Prüfe mit einer Person, die das Studio noch nicht kennt, wenn möglich. Kann sie benennen, wofür man hier anfragt, und findet sie auf dem Handy den Kontakt?'];
  }
  if(k==='site'&&has(/telefon(?:isch)?|anrufen|anruf|telefonnummer/)&&has(/termin|reservier|buchung|anmelden|kontakt/) && !has(/kein\w* (?:anruf|telefon)|nicht (?:per |über )?telefon|ohne telefon/))
    return ['Führe von der passenden Leistung direkt zum angegebenen Kontaktweg. Zeige die echte Telefonnummer gut lesbar und auf dem Handy antippbar.',
      'Verwende ausschliesslich bereitgestellte Nummern und Erreichbarkeitszeiten. Bei rein telefonischer Vereinbarung entfallen Kalender und Onlinebuchung.',
      'Prüfe Auffindbarkeit, Tastaturbedienung und das Ziel der Telefonverknüpfung, ohne einen Anruf auszulösen.'];
  if(k==='layout'&&has(/(?:erst |zu viel |mal |ohne |3x |2x |muss .*?)scroll|weit unten|was wir|was man |worum es geht|auf (?:den|einen) blick|angebot.*nicht/))
    return ['Mache vor dem ersten Scrollen deutlich, was angeboten wird, wem es hilft und wo man weiterkommt.',
      'Beginne mit einer konkreten Leistung in der Sprache der Kundschaft. Kürze oder verschiebe alles, was diese Aussage verdeckt. Halte vorhandene Inhalte, Links und Funktionen erreichbar.',
      'Vergleiche die erste Bildschirmhöhe vorher und nachher am selben Handy. Prüfe, ob man das Angebot benennen und die nächste Handlung finden kann, ohne zu scrollen.'];
  if(k==='repair'&&has(/mail|formular|nachricht|bestätigung|absend|abschick|auf senden/))
    return ['Verfolge einen Versuch vom Ausfüllen bis zum erwarteten Eingang. Arbeite mit Testdaten und, falls verfügbar, einem Testempfänger. Keine echte Kundschaft anschreiben.',
      'Prüfe getrennt, ob die Eingabe gültig war, die Anfrage abging, der Server sie annahm und die Zustellung bestätigt wurde. Unterscheide Beobachtungen im Browser von Schritten, die Serverzugriff brauchen.',
      'Korrigiere die zuerst belegte Fehlerstelle in einer Arbeitskopie. Teste Erfolg, Fehler, Doppelklick und Wiederholen. Zeige nur bestätigte Ergebnisse an.'];
  if(k==='repair'&&has(/menü|menu|modal|dialog|overla[y]|popup|pop-up|navigation|lightbox/)&&has(/scroll|wisch|nach unten|nach oben|blockier|hängt|einfrier|eingefroren/))
    return ['Stelle den Fehler zunächst auf dem genannten Gerät oder in einem entsprechend gekennzeichneten Simulator nach. Vergleiche die Bedienung vor dem Öffnen, bei geöffnetem Element und nach dem Schliessen.',
      'Prüfe, ob noch eine unsichtbare Ebene Eingaben abfängt, das Dokument für Scrollen gesperrt ist oder eine Berührung abgefangen wird. Ändere erst nach dem Nachweis die verantwortliche Stelle.',
      'Teste Schliessen über alle verfügbaren Wege, rasches Wiederöffnen und Abbruch. Prüfe, ob Scrollposition, Fokus, Links und Wischgesten danach wieder stimmen.'];
  if(k==='repair'&&has(/langsam|dauert|lädt|laden|performance|ewig/))
    return ['Miss, wann die erste nützliche Information erscheint und ab wann die Seite auf Eingaben reagiert. Protokolliere Gerät, Verbindung und Cache-Zustand.',
      'Grenze die grösste Verzögerung in Netzwerk und Browser ein. Behebe zuerst die belegte Ursache in einer Arbeitskopie, ohne Inhalte oder Funktionen zu verlieren.',
      'Wiederhole denselben Aufruf unter vergleichbaren Bedingungen. Nenne die gemessene Veränderung und sage offen, wenn keine Messung möglich ist.'];
  if(k==='interaction'&&has(/flacker|zitter|stotter|zuckt|sprung|ruckel|hakt/)&&has(/scroll|wischen|trackpad/))
    return ['Reproduziere die unruhige Bewegung bei langsamem und schnellem Scrollen. Trenne ungleichmässige Bildzeiten von Sprüngen in der Position oder Grösse.',
      'Vergleiche Scrollposition, tatsächliche Elementposition und Bilddauer über dieselbe Strecke. Behebe die belegte Ursache. Behalte natürliches Scrolltempo, Schrift und Lesbarkeit bei.',
      'Prüfe den schnellen Richtungswechsel, Anhalten und erneutes Scrollen mit Finger und Trackpad. Nenne gemessene Verbesserungen und weise ungeprüfte Geräte aus.'];
  if(k==='interaction'&&has(/blatt|blätter|federn\b|papier|konfetti|staub|blüten/)&&has(/fall|landen|sink|schweb|flieg|finger|wind|wirbel/))
    return ['Gib den einzelnen Teilen ein leicht unterschiedliches Gewicht und eine eigene Lage. Lass die Bewegung von der Eingabe oder einer nachvollziehbaren Luftströmung ausgehen.',
      'Berechne Beschleunigung und Luftwiderstand anhand der verstrichenen Zeit. Lasse leichte Teile taumeln und schräg sinken. Beim Aufliegen sollen Kontakt, Schatten und Restbewegung zusammenpassen.',
      'Prüfe Bewegungsbeginn, Richtungswechsel, erneute Berührung und Ausklang. Beende die Berechnung in Ruhe und zeige bei reduzierter Bewegung einen vollständigen stillen Zustand.'];
  if(k==='interaction'&&media.drag.test(s)&&has(/masse|gewicht|schwer\w* |träg\w*|reibung|ausgleiten|karton/))
    return ['Halte die gegriffene Stelle am Finger oder Zeiger fest. Vermittle das Gewicht durch einen trägen Nachlauf beim Freigeben, ohne die Karte beim Greifen verspringen zu lassen.',
      'Schätze die Geschwindigkeit aus den letzten Bewegungen und ihren Zeitpunkten. Berechne den Auslauf aus Masse und Reibung über die verstrichene Zeit. Begrenze ihn an der Auflagefläche. Beim erneuten Greifen bleibt die erreichte Position erhalten.',
      'Prüfe langsames Ziehen, schnelles Loslassen, Halt und erneutes Greifen. Vergleiche den Auslauf bei verschiedenen Bildraten. Bei reduzierter Bewegung bleibt die direkte Bedienung ohne Nachlauf möglich.'];
  if(k==='interaction'&&media.drag.test(s))
    return ['Halte beim Greifen denselben Punkt unter dem Finger oder Zeiger. Lass die Bewegung auf Richtungswechsel reagieren, ohne dass das Objekt auf eine Startposition springt.',
      'Übernimm beim Loslassen die zuletzt gemessene Geschwindigkeit. Falls das Objekt zurückkehren soll, berechne die Rückkehr mit Federkraft und Dämpfung aus der verstrichenen Zeit. Beim erneuten Greifen zählt die aktuelle Position.',
      'Teste langsames Ziehen, schnelles Loslassen, erneutes Greifen mitten im Rücklauf und Abbruch. Stelle sicher, dass Scrollen möglich bleibt und bei reduzierter Bewegung ein stabiler Zustand erscheint.'];
  if(k==='shop'&&has(/\bunikat|einzelstück|je(?:des|de|der) .{0,28}(?:ein ?mal|1 ?mal)|bestand (?:eins|1)|genau ein (?:stück|exemplar)/)&&!has(/kein\w* (?:kauf|zahlung)|reserv|ohne .*zahlung/))
    return ['Verknüpfe jedes Einzelstück mit dem Foto genau dieses Exemplars, seinem Preis und dem aktuellen Verfügbarkeitsstatus.',
      'Zeige den vorgesehenen Übergabeweg vor dem Abschluss. Behandle gleichzeitige Anfragen so, dass ein Einzelstück nur einmal vergeben werden kann. Wenn die technische Grundlage fehlt, lege das offen.',
      'Simuliere zwei gleichzeitige Bestellungen mit Testdaten sowie Abbruch und erneute Freigabe. Sende keine echte Bestellung ab.'];
  if(k==='picture'&&has(/bildserie|serie (?:mit|von)|(?:mehrere|\d+) (?:bilder|fotos|aufnahmen|motive)/))
    return ['Lege zuerst eine Aufnahme als visuelle Referenz für die Serie fest. Übernimm Perspektive, Lichtcharakter, Material und Farbwirkung in die weiteren Motive.',
      'Verändere pro Bild nur die für den Auftrag relevante Handlung oder den Ausschnitt. Halte wiederkehrende Personen und Gegenstände erkennbar konsistent.',
      'Vergleiche die Serie als Kontaktbogen. Prüfe, ob die Vorgaben in jedem einzelnen Motiv erhalten bleiben und die Unterschiede beabsichtigt sind.'];
  if(k==='picture'&&has(/reportage|dokumentar|unverstellt|ungestellt|bei der arbeit|werkstatt|alltag|schnappschuss|nicht (?:wie|so) .*werbe/)){
    const print=has(/druckere|druckmaschine|drucker(?:n)?\b|offset|drucksaal/);
    return [print?'Zeige einen glaubwürdigen Moment aus dem Drucksaal. Zum Beispiel prüft jemand einen frisch gezogenen Bogen am Abstimmtisch. Hände, Blick und Haltung gehören zu diesem einen Handgriff.':'Wähle einen Moment mitten in der Tätigkeit. Blick, Handhaltung und Umgebung sollen erklären, was die Person gerade tut. Halte die Kamera ausserhalb der Handlung.',
      'Nutze das am Ort vorhandene Licht. Lass benutztes Werkzeug oder Material dort liegen, wo es für diesen Arbeitsschritt gebraucht wird. Vermeide gestellte Posen und gleichmässig ausgeleuchtete Gesichter.',
      'Prüfe die Positionen von Händen, Werkzeug und Auflage. Nutze für erkennbare Personen oder einen bestimmten Betrieb freigegebene Vorlagen.'];
  }
  if(k==='retouch'&&has(/brille/) && !has(/entfern|wegnehmen|weg damit|ohne brille|verschwinden/))
    return ['Setze die Brille so aufs Gesicht, dass der Steg auf der Nase aufliegt und die Bügel der Kopfdrehung bis hinter die Ohren folgen. Bearbeite nur Fassung, Gläser und zugehörige Kontaktstellen.',
      'Orientiere die Gläser an derselben Perspektive. Lass an den Auflagepunkten einen schmalen Schatten entstehen. Richte Reflexe an den vorhandenen Lichtquellen aus und erhalte den Blick.',
      'Vergleiche die Konturen an Nase, Schläfen und Ohren in der Gesamtansicht und bei 100 %. Kontrolliere deckungsgleich, dass die übrigen Gesichtszüge erhalten sind.'];
  if(k==='retouch'&&has(/(?:haut|porträt|gesicht|teamfoto|person)/)&&has(/plastik|glatt|wachs|puppe|filter|retuschiert|künstlich|ki[- ]?look/))
    return ['Arbeite von der Originalaufnahme aus. Gleiche nur die sichtbar überbearbeiteten Stellen an die benachbarte Haut an. Bewahre die Person, ihren Ausdruck und die Gesichtsform.',
      'Übernimm die zum Licht passende Zeichnung in den Mitteltönen. Erhalte Poren, feine Härchen und natürliche Farbunterschiede dort, wo sie im Original erkennbar sind. Verzichte auf einheitliches künstliches Rauschen.',
      'Prüfe die Übergänge an Wangen, Haaransatz und Augenpartie bei 100 % und in der späteren Ausgabegrösse. Stelle dem Ergebnis das unveränderte Original gegenüber.'];
  if(k==='product'&&has(/flasche|glas\b|glasflasche|gläser|glaskörper|glasgefäss|durchsichtig|transparent/)&&!has(/kunststoff|pappe|plastik|edelstahl|porzellan|karton|opak|undurchsichtig|aluminium|metallflasche/)){
    const side=s.match(/(?:licht|fenster|sonne) (?:kommt |fällt |ist )?(?:von |auf der seite )?(links|rechts)|(links|rechts) (?:ist |ein |das )*(?:fenster|licht|sonne)/);
    const lighting=side?'Das Licht kommt von '+(side[1]||side[2])+'. Halte die breite Spiegelung der Lichtquelle auf dieser Seite und den weich auslaufenden Schlagschatten auf der Gegenseite.':'Lass die Reflexe auf den gekrümmten Seiten und den Schlagschatten von derselben Lichtquelle ausgehen.';
    const geometry=has(/bügelverschluss|bügel[- ]?flasche|drahtbügel/)?'Zeige die Drahtbügel aus Metall mit plausiblen Gelenken am Flaschenhals und einem korrekt sitzenden Verschluss.':'Halte Kontur, Wandstärke und Form der Öffnung aus einem Blickwinkel nachvollziehbar.';
    const surface=has(/holz|eiche|nussbaum|kiefer|ahorn|tischplatte/)?'Die Maserung ist im Vordergrund scharf und wird durch das gewölbte Glas seitlich versetzt sichtbar.':'Die Umgebung wird durch das Glas sichtbar gebrochen, am stärksten an Rundungen und am dicken Boden.';
    const preserve=has(/(?:ohne|kein\w*) (?:schrift|text|beschriftung|etikett|logo)/)?'Bewahre eine unbeschriftete Oberfläche ohne Buchstaben oder Wasserzeichen.':has(/logo|etikett|schriftzug|original|aufdruck/)?'Übernimm vorhandene Aufdrucke exakt aus der mitgelieferten Vorlage.':'Erfinde keine Marke oder zusätzlichen Aufdruck.';
    return [geometry+' '+lighting,surface+' Direkt unter dem Boden liegt ein schmaler, dunkler Kontaktschatten.',preserve];
  }
  if(k==='product'&&has(/etikett|marke|logo|original|beschrift|schriftzug|aufdruck/))
    return ['Verwende die freigegebene Produktaufnahme für Kontur, Materialfarbe und sämtliche Aufdrucke. Fehlt sie, fordere sie an. Übernimm Schrift und Logo direkt aus der Vorlage.',
      'Baue die Umgebung passend zur Kamera des Originals auf. Richte Glanz, Kontaktschatten und Spiegelungen an derselben Lichtquelle aus. Passe nur den Übergang zur Standfläche an.',
      'Lege Original und Ergebnis in gleicher Grösse übereinander. Prüfe Silhouette, Schrift und Farben einzeln, auch im tatsächlichen Ausgabeformat.'];
  if(k==='space'&&media.rotate.test(s))
    return ['Baue das Produkt anhand realer Masse oder Referenzansichten auf. Lege Drehpunkt, Auflage und Bewegungsgrenzen an die richtigen Stellen.',
      'Ermögliche die Bedienung mit Maus, Finger und Tastatur. Bewege abnehmbare oder klappbare Teile nur auf plausiblen Bahnen. Vermeide Durchdringungen. Schatten und Reflexe folgen der Bewegung.',
      'Prüfe jede Endlage, Richtungswechsel und Rückkehr zur Ausgangsposition. Zeige eine aussagekräftige ruhige Ansicht, solange Interaktion oder 3D noch nicht verfügbar ist.'];
  if(k==='realism'&&has(/plastik|kunststoff|zu glatt|render|material|3[- ]?d/))
    return ['Stelle die Szene einer echten Aufnahme desselben Materials bei ähnlichem Licht gegenüber. Prüfe zuerst, ob der künstliche Eindruck von den Kanten, den Reflexen oder der fehlenden Auflage kommt.',
      'Passe Kantenradius und Rauheit an Material und Massstab an. Nutze gerichtetes Licht und plausible Spiegelungen. Setze feine Gebrauchsspuren nur dort ein, wo Berührung oder Bearbeitung sie verursachen.',
      'Vergleiche beide Fassungen bei identischer Kamera und Belichtung. Behalte nur die Änderungen, die den sichtbaren Unterschied zum Vorbild verkleinern.'];
  if(k==='box'&&has(/ohne .{0,15}(?:leim|kleb)|kein\w* (?:leim|kleber|klebe)|nichts kleben|stecklasch|leimfrei|klebstofffrei/))
    return ['Konstruiere eine rein mechanische Verbindung. Bestimme die Innenmasse anhand des tatsächlichen Inhalts und der Dicke des gewählten Materials.',
      'Zeichne eine passende Stecklasche und den zugehörigen Schlitz. Halte Schnitt und Rillung getrennt. Prüfe Leserichtung und Abstände auch am geschlossenen Muster.',
      'Liefere eine flache Abwicklung und eine geschlossene Ansicht. Benenne Masse, die vor dem Bau eines Musters noch fehlen. Prüfe, ob sich der Verschluss ohne Klebstoff hält.'];
  if(k==='text'&&has(/bildlegende|bildunterschrift|bildzeile|caption|bildtitel|legende zum foto/))
    return ['Schreibe eine einzige Bildlegende. Verbinde ein tatsächlich sichtbares Detail mit der wichtigsten Information, die das Foto allein nicht vermitteln kann.',
      'Nutze nur belegte Angaben zu Motiv, Personen, Ort und Anlass. Fehlt die Aufnahme, bitte um das Bild oder eine kurze Beschreibung.',
      'Gib nur den fertigen Wortlaut aus. Halte eine vorgegebene Zeichenzahl einschliesslich Leerzeichen ein.'];
  if(k==='text'&&has(/(?:rechtschreibung|tippfehler|kommafehler|grammatik|schreibfehler|korrekturlesen|auf fehler|nur .{0,20}fehler)/))
    return ['Korrigiere ausschliesslich die bezeichnete Art von Fehlern. Lass Sinn, Ton, Namen, Zahlen und Gliederung unverändert.',
      'Behalte ungewöhnliche Schreibweisen bei, wenn sie bewusst gewählt oder Teil eines Namens sind. Überarbeite keine bereits korrekten Stellen.',
      'Gib die korrigierte Fassung im ursprünglichen Aufbau aus. Wenn die Textvorlage fehlt, bitte um sie.'];
  if(k==='data'&&has(/soll\w* (?:und|mit|zu|gegen) ist|ist[- ]?stunden|zeiterfassung|stundenabrechnung|stundensaldo|stunden pro|zeitnachweis/))
    return ['Lege Datum, Auftrag, Sollstunden und Iststunden als getrennte Eingaben an. Berechne die Abweichung als Ist minus Soll und beschrifte die Vorzeichen verständlich.',
      'Summiere nach dem gewünschten Zeitraum und Auftrag. Halte leere Einträge von echten Nullstunden getrennt. Prüfe die Zuordnung am Wochen- und Jahreswechsel.',
      'Liefere nach Möglichkeit eine bearbeitbare Tabelle mit Formeln. Vergleiche eine Gesamtsumme und eine Abweichung mit einer Handrechnung.'];
  if(k==='learn'&&has(/lernkarten|karteikarten|fragekarten|abfrag(?:e)?karten/))
    return ['Erstelle die gewünschte Zahl von Lernkarten aus den angegebenen Unterlagen. Jede Karte prüft genau einen Begriff oder einen Gedankenschritt.',
      'Auf die Vorderseite kommt eine konkrete Frage ohne Lösungsverrat. Die Rückseite enthält eine kurze Antwort, die Begründung und, wenn vorhanden, den Fundort.',
      'Prüfe, dass die Karten unterschiedliche Inhalte abfragen. Bitte um das Ausgangsmaterial, falls es fehlt oder für die geforderte Zahl nicht reicht.'];
  if(k==='teach'&&has(/prüfung|test\b|punkte|bewertungsraster|bewertungskriterien/)&&!has(/prüfungsvorbereitung|vor der prüfung|testdruck/))
    return ['Erstelle eine Prüfung für die genannte Lerngruppe. Jede Aufgabe soll eine beobachtbare Leistung aus dem Lernstoff prüfen. Stelle mindestens eine Entscheidung in einer realistischen Arbeitssituation in den Mittelpunkt.',
      'Formuliere Aufgabe, verfügbare Hilfsmittel und erwartete Antwortform eindeutig. Verteile die Punkte nach den geforderten Teilschritten. Gleiche Dauer und Gesamtpunktzahl mit den Vorgaben ab.',
      'Liefere Aufgabenblatt und Lösungsschlüssel getrennt. Weise Teilpunkte und zulässige alternative Lösungen aus. Kennzeichne fehlende Lernziele oder Quellen.'];
  if(k==='retouch'&&has(/farbstich|stich\b|weissabgleich|gelbstich|zu (?:gelb|rot|blau|grün|warm|kalt)|farbton/))
    return ['Prüfe anhand neutraler Flächen, ob die Farbabweichung das ganze Bild oder nur einen beleuchteten Bereich betrifft. Arbeite an einer Kopie.',
      'Korrigiere die Abweichung zuerst behutsam über Weissabgleich oder lokale Farbkurven. Bewahre beabsichtigtes Umgebungslicht und glaubwürdige Hauttöne.',
      'Vergleiche dieselben Stellen bei gleicher Vergrösserung und prüfe, ob Lichter oder Schatten nach der Korrektur Zeichnung verlieren.'];
  if(k==='retouch'&&has(/zu viel|entfern|weg damit|bitte weg|muss weg|muss raus|wegmach|wegnehm|wegretusch|löschen|herausretusch|verschwinden/)&&!has(/farbstich|schatten|hintergrund entfernen|freistell/))
    return [(has(/rechts|links/)?'Wenn die Seite nicht eindeutig ist, kläre zuerst, ob die Bildseite oder die Seite der abgebildeten Person gemeint ist. ':'')+'Entferne nur das bezeichnete Detail und die davon verursachten Schatten oder Spiegelungen. Bewahre alle anderen Bildinhalte.',
      'Rekonstruiere verdeckte Flächen aus den direkt benachbarten Konturen und Texturen. Achte auf Anschluss, Schärfe und Licht. Vermeide erkennbare Kopien derselben Struktur.',
      'Zeige die reparierte Stelle in Originalgrösse. Lege vorher und nachher deckungsgleich übereinander und kontrolliere die Ränder der Korrektur.'];
  if(k==='mail'&&has(/ich melde mich|wir melden uns|ich geb\w* .{0,18}bescheid|termin verschiebt|lieferung verzögert/) && !has(/betreff|whatsapp|sms/))
    return ['Teile zuerst die Änderung mit. Nenne den nächsten von mir zugesagten Kontaktzeitpunkt und halte ihn vom noch offenen Liefertermin getrennt.',
      'Bleibe freundlich und knapp. Lasse erfundene Gründe, neue Versprechen und zusätzliche Bitten weg.',
      'Gib nur die fertige Nachricht aus. Sende sie nicht ab.'];
  if(k==='mail'&&has(/bewerbung|motivationsschreiben|begleitschreiben/))
    return ['Beziehe die Nachricht auf die konkrete Stelle und den Betrieb. Nenne eine Anforderung aus der Ausschreibung und belege meine Eignung mit einer tatsächlichen Erfahrung aus meinen Unterlagen.',
      'Nutze den Lebenslauf für Daten und Stationen. Ergänze keine erfundenen Fähigkeiten, Erfolge oder Kontakte. Bitte gezielt um die wichtigsten fehlenden Belege.',
      'Liefere den fertigen Text mit der gewünschten Anrede und einem natürlichen Schluss. Sende die Nachricht nicht ab.'];
  if(k==='mail'&&has(/freigabe|gut zum druck|frist|liefertermin|vertröst|bis (?:heute|morgen|\d)|termin (?:am|nur)|deadline/)&& !has(/betreff|whatsapp|sms|chatnachricht/))
    return ['Nenne die benötigte Handlung und den spätesten Zeitpunkt gleich zu Beginn. Mache deutlich, welche Bedingung für den genannten Termin gilt.',
      'Beschreibe die Konsequenz sachlich und freundlich. Erfinde weder einen Ersatztermin noch eine Zusage oder einen Preisnachlass. Lass unbekannte Namen und Fristen offen.',
      'Gib nur die versandfertige Nachricht aus. Sende sie nicht ab.'];
  if(k==='quote'&&has(/(?:chf|\bfr(?:\.|\b)|eur|€|franken)/)&&has(/einmalig|je stück|stückpreis|zu je\b|pro stück/) && !has(/stunden|\d\s*h\b|arbeitszeit/))
    return ['Berechne zuerst die Menge mal Stückpreis. Addiere jeden ausdrücklich einmaligen Betrag genau einmal und übernimm die Währung aus dem Auftrag.',
      'Zeige die einzelnen Positionen und ordne jeden Betrag entweder einem Stück oder dem gesamten Auftrag zu. Erfinde keine weiteren Kosten oder Steuern.',
      'Gib den Gesamtpreis und den rechnerischen Durchschnitt pro Stück an. Rechne mit den ungerundeten Beträgen und runde erst für die Anzeige.'];
  if(k==='quote'&&has(/(?:chf|\bfr(?:\.|\b)|eur|€|franken)/)&&has(/\d.*(?:einmalig|je |\bfr\b|std\b|stunden|h\b|min\b|à|stk\b|stücke?|exemplare?|karten|flyer|auflage)/))
    return ['Berechne die Offerte aus den angegebenen Mengen und Ansätzen. Trenne einmalige Kosten und Kosten je Stück. Rechne Arbeitszeit mal Stundenansatz und addiere die genannten Pauschalen jeweils genau einmal.',
      'Zeige für jede Position Menge, Einheit, Ansatz und Betrag. Unterscheide mitgeteilte Preise von fehlenden Angaben. Übernimm die Steuervorgabe genau. Ergänze keine Leistungen oder Zuschläge.',
      'Nenne Gesamtbetrag und, wenn eine Auflage angegeben ist, den Preis pro Stück. Kontrolliere die Summe in einer zweiten Rechnung und runde erst am Schluss. Nenne nur tatsächlich offene Punkte.'];
  if(k==='data'&&has(/formel|zelle|\b[a-z]{1,3}\d{1,5}\b/)&&!has(/tabelle (?:aufbauen|gestalten)|dashboard/)){
    const blanks=has(/leer|null|keine eingabe|fehlender wert|\b0\b/);
    return ['Gib zuerst eine direkt kopierbare Formel für das angegebene Tabellenprogramm aus. Verwende die vorgegebenen Zellbezüge, die passende Funktionssprache und die dazugehörigen Trennzeichen.',
      blanks?'Unterscheide leere Eingaben von der Zahl 0. Halte die geforderte Anzeige für fehlende Eingaben ein. Erläutere den Unterschied kurz.':'Zeige knapp die Rechenregel hinter der Formel. Erhalte relative oder absolute Bezüge so, wie es der Einsatz erfordert.',
      'Prüfe die Formel mit einem nachvollziehbaren Zahlenbeispiel, mit einer leeren Eingabe und mit dem Zahlenwert 0. Trenne tatsächlich ausgeführte Tests von einer rechnerischen Gegenprobe.'];
  }
  if(k==='quote'&&has(/was (?:soll|würde|kann|darf)|verrechn|wie (?:viel|teuer)|wieviel|welche[nr]? (?:preis|betrag)/)&&!has(/erstelle? .{0,12}(?:offerte|angebot)/))
    return ['Bereite eine interne Preiskalkulation vor. Trenne Arbeitszeit, Material, Fremdkosten und Zuschläge. Weise aus, was im Preis enthalten ist.',
      'Zeige die Rechnung mit Menge und Ansatz pro Position. Nutze nur die genannten Ansätze. Fehlen Preise, arbeite mit beschrifteten Variablen und nenne die Angaben, die das Ergebnis am stärksten verändern.',
      'Zeige den Gesamtpreis und, falls sinnvoll, den Stückpreis. Kennzeichne jede Schätzung. Mache ohne meine Bestätigung keine Zusage an die Kundschaft.'];
  if(k==='teach'&&has(/passer(?:differenz|fehler)?|farbregister|registerfehler|farb\w* .{0,48}(?:übereinander|versetzt|zueinander|deckungsgleich|deckung bringen)/))
    return ['Lass die Lernenden zwei Druckmuster an derselben Bildkante und an den Passermarken vergleichen. Ein Muster soll einen erkennbaren Versatz zeigen.',
      'Gib der Klasse zuerst nur den Beobachtungsauftrag. Sie markiert die Stelle, benennt die betroffene Druckfarbe und begründet die Richtung des Versatzes. Plane Beobachtung, Austausch und Sicherung innerhalb der vorgegebenen Zeit.',
      'Liefere den Arbeitsauftrag, eine Materialliste und separat eine Musterlösung. Prüfe die Übertragung an einer neuen Stelle. Trenne sichtbaren Befund und mögliche Maschinenursache.'];
  if(k==='teach'&&has(/übung|experiment|selber|selbst|praktisch|ausprobieren|eigenständig/))
    return ['Gib der Klasse einen praktischen Auftrag mit sichtbarem Ergebnis. Die Lernenden sollen selbst beobachten, entscheiden und ihre Entscheidung begründen.',
      'Plane Material, Vorbereitung und Zeit je Schritt. Gib einen ersten Hinweis für den Fall, dass jemand feststeckt. Zähle die Minuten zusammen und halte die vorgegebene Dauer ein.',
      'Trenne den direkt einsetzbaren Auftrag von der Musterlösung. Nenne ein beobachtbares Merkmal, an dem die Lehrperson erkennt, ob die Aufgabe verstanden wurde.'];
  if(k==='learn'&&has(/auseinander|unterschied|unterscheid|gegenüber|vs\.?\b|verwechsle|verwechsel|durcheinander|abgrenz/)&&!has(/frag mich|prüf mich/))
    return ['Erkläre beide Begriffe am selben einfachen Beispiel. Zeige zuerst, welche Frage jeder Begriff beantwortet, und arbeite den entscheidenden Unterschied heraus.',
      'Gib ein Gegenbeispiel, bei dem die häufigste Verwechslung zu einem falschen Schluss führt. Erkläre Einheiten und Rechenweg, falls Zahlen vorkommen.',
      'Schliesse mit einem kurzen Merksatz und einem neuen Übungsfall. Warte mit der Lösung, bis ich selbst geantwortet habe.'];
  if(k==='summary'&&has(/protokoll|besprechung|sitzung|meeting|beschlossen|beschluss|entscheid|traktanden/))
    return ['Trenne gefasste Beschlüsse, noch offene Vorschläge und konkrete Aufträge. Behandle eine diskutierte Möglichkeit nur dann als beschlossen, wenn das im Ausgangstext eindeutig steht.',
      'Nenne zu jedem Auftrag die verantwortliche Person, die Frist und die Fundstelle, soweit sie dokumentiert sind. Kennzeichne fehlende Angaben als offen.',
      'Liefere die Zusammenfassung in diesen drei Abschnitten. Bitte zuerst um das Ausgangsmaterial, falls es fehlt.'];
  if(k==='plan'&&has(/wochenplan|woche\b|job|schule|beruf|familie|nebenbei|arbeitstage|zeitmanagement/) && !has(/ausflug|reise|ferien|wander|urlaub/))
    return ['Trage zuerst feste Termine, Arbeitszeiten und Wege ein. Verteile die übrigen Aufgaben nach Fälligkeit und verfügbarer Energie. Lass Zeit für Pausen und Unvorhergesehenes.',
      'Prüfe das verfügbare Zeitbudget je Tag. Wenn es nicht reicht, benenne eine konkrete Aufgabe, die sich verschieben oder verkleinern lässt. Markiere Annahmen statt ihnen feste Termine zu geben.',
      'Zeige den Plan als Wochenübersicht mit dem ersten machbaren Schritt und einer Ausweichmöglichkeit für den engsten Tag.'];
  if(k==='slides'&&has(/(?:\d+)\s*(?:folien|slides)\b|\d+\s*(?:minuten|min\.?|sekunden)\b/)){
    const n=Number(s.match(/\b(\d+)\s*(?:folien|slides)/)?.[1]);
    const d=s.match(/\b(\d+(?:[,.]\d+)?)\s*(minuten|min\.?|sekunden|sek)\b/);
    const sec=d?Number(d[1].replace(',','.'))*(d[2].startsWith('min')?60:1):0;
    const allocation=n>0&&sec>=n&&sec<86400&& !has(/pro (?:folie|slide)|je (?:folie|slide)|[–-]\s*\d+|zwischen \d+|bis \d+/)
      ?'Das sind im Mittel '+Math.round(sec/n)+' Sekunden pro Folie. Verteile die Zeit nach Inhalt und rechne Übergänge ein.':'Plane die Redezeit nach der Bedeutung der einzelnen Inhalte und rechne Übergänge ein.';
    return ['Führe von einer konkreten Einstiegsfrage zur wichtigsten Schlussfolgerung. '+allocation,
      'Je Folie eine Kernaussage. Zeige nur, was das Publikum zum Verstehen sehen muss. Gib mir kurze Stichworte für den freien Vortrag getrennt von der sichtbaren Folie.',
      'Zeige die Dauer je Folie und die Summe. Halte die vorgegebenen Grenzen ein. Liefere nach Möglichkeit eine bearbeitbare Datei.'];
  }
  if(k==='data'&&has(/doppelt|mehrfach|duplikat|dubletten|abgleich|zusammenführen|abgleichen|wer fehlt|fehlende einträge/))
    return ['Bestimme zuerst, welche Spalte oder Kombination von Spalten einen Eintrag eindeutig identifiziert. Um fehlende Einträge zu finden, brauchst du eine Soll-Liste.',
      'Vergleiche die Listen in einer Kopie. Zeige Mehrfacheinträge und fehlende Zuordnungen getrennt. Berücksichtige Leerzeichen, leere Schlüssel und führende Nullen. Nenne die Formel mit den passenden Spalten.',
      'Lass die Originaldaten vollständig stehen. Prüfe einen korrekten, einen doppelten und einen fehlenden Eintrag von Hand.'];
  if(k==='program'&&has(/umbenennen|umbenennt|dateien (?:verschieben|kopieren|sortieren)|ordner (?:ordnen|sortieren)|pdfs .{0,28}(?:ablegen|archivieren|verschieben|sortieren)/))
    return ['Zeige vor jeder Änderung eine Liste mit Originalpfad, Zielpfad und Entscheidungsgrund. Markiere fehlende Zuordnungen und Namenskonflikte. Überschreibe keine vorhandenen Dateien.',
      'Beginne mit einem Probelauf. Führe nur die bestätigten Zuordnungen aus. Protokolliere jeden tatsächlich ausgeführten Schritt so, dass er rückgängig gemacht werden kann.',
      'Liefere das lauffähige Werkzeug mit kurzer Anleitung. Prüfe an Testkopien eine eindeutige Zuordnung, einen Konflikt, Abbruch und erneuten Lauf.'];
  if(k==='other'&&has(/kannst du (?:mir )?helfen|besser machen|einfacher gestalten|etwas klarer|mach (?:das|es) besser/))
    return ['Bitte um die Fassung oder den konkreten Ausschnitt, wenn sie dir noch fehlt. Ermittle zuerst die grösste Verständnishürde.',
      'Überarbeite die betreffende Stelle anhand eines konkreten Beispiels. Erhalte die ursprüngliche Aussage, alle Namen, Zahlen und verbindlichen Einschränkungen.',
      'Zeige die verbesserte Fassung zuerst und erkläre die entscheidende Änderung in einem Satz.'];
  if(k==='ideas'&&has(/anfang|keine (?:kunden|referenz)|studio|neu gegründet|allein|startphase|einstieg|kleine firma|nebenerwerb/))
    return ['Beginne bei einem konkreten Problem einer erreichbaren Person. Die Vorschläge sollen sich im gelösten Problem und im Ergebnis unterscheiden und mit den vorhandenen Mitteln starten lassen.',
      'Beschreibe je Idee eine vorzeigbare Arbeitsprobe, den ersten realistischen Nutzer und den kürzesten Weg zu einer ehrlichen Rückmeldung. Lege Annahmen zu Zeit und Kosten offen.',
      'Empfiehl die Idee, deren Nutzen sich am schnellsten beobachten lässt. Nenne den ersten Handgriff und ein Kriterium, bei dem es sich lohnt weiterzumachen.'];
  if(k==='text'&&has(/linkedin|instagram|social media|facebook/) && !has(/tippfehler|rechtschreib|betreff/))
    return ['Beginne mit einer konkreten Beobachtung aus dem geschilderten Anlass. Schreib in einer natürlichen Sprache, die zur Person passt, und halte die gewünschte Länge ein.',
      'Lass austauschbare Einstiege, erfundene Erlebnisse und Eigenlob weg. Nutze nur belegte Einzelheiten. Wenn eine persönliche Beobachtung fehlt, frage nach genau einem Beispiel.',
      'Gib ausschliesslich den fertigen Beitrag mit den gewünschten Umbrüchen aus. Veröffentliche ihn nicht.'];
  return null;
}

// Die kurze Aufgabe entscheidet, wie viel Fachwissen wirklich gebraucht wird.
function targeted(k, s, [goal, how, end]) {
  if (k==='pdf' && /offset/.test(s)) how=how.replace('Druck.', 'Offsetdruck.');
  if (k==='mail' && /nur (?:einen |einen? einzigen |den )?betreff|betreffzeile/.test(s))
    return ['Gib genau eine kurze Betreffzeile aus. Stelle das Thema und den Anlass an den Anfang.', '', 'Lass Anrede, Mailtext und Erklärung weg.'];
  if (k==='mail' && /whatsapp|sms|chatnachricht/.test(s))
    return ['Schreibe so, wie man sich auf dem Handy kurz und direkt antwortet.','Bringe die wichtigste Information zuerst. Verzichte auf Betreff und formelle Schlussformel.',end];
  if (k==='mail' && /antwort|reklamation|beschwerde/.test(s))
    return ['Greife das konkrete Anliegen respektvoll auf und nenne den nächsten machbaren Schritt.',how,end];
  if (k==='pdf' && bleedCheck.test(s) && (asksToCheck.test(s)||/nur |ausschliesslich/.test(s)) &&
      !/druckfertig|druckreif|komplett|gesamte|(?:und|auch|sowie|plus|,)\s*(?:die |den |das )?(?:bilder?|schriften?|auflösung|profil|farben?|farbraum|format)\b|(?:bild|schrift|farbe|auflösung|profil).{0,30}(?:und|auch|sowie|plus).{0,19}(?:beschnitt|anschnitt)/.test(s))
    return ['Begrenze die Prüfung auf den Beschnitt der gelieferten Druckdatei. Falls keine Datei vorliegt, fordere sie an.','Miss pro Seite jede Kante. Prüfe sowohl die angelegte Beschnittzugabe als auch den Bildinhalt bis zum äusseren Rand.','Nenne pro Abweichung Seite, Kante, Sollwert, Istwert und Abhilfe. Trenne nicht messbare Punkte klar von geprüften Befunden.'];
  if (k==='pdf' && /bild|foto|pixel|\d\s*px\b/.test(s) && /reicht|ausreich|langt|passt|gross genug|auf[lö]|genügt|auflösung|ppi|dpi|randlos|\d\s*(?:mm|cm)/.test(s) && !/pdf|beschnitt prüfen|schrift/.test(s))
    return ['Berechne, ob die vorhandenen Pixel für das gewünschte Endformat ausreichen. Erhalte das Seitenverhältnis. Bei randloser Platzierung entscheidet nach dem Zuschneiden der kleinere der beiden Werte in ppi.', 'Rechne pro Achse mit Pixelzahl mal 25,4 geteilt durch die Länge in Millimetern. Runde die erforderliche Pixelzahl je Achse nach oben. Vergrössere die Datei nicht künstlich.', 'Nenne die tatsächlich erreichbare Auflösung, die nötigen Pixelmasse und ein klares Urteil für den verlangten Zielwert. Kennzeichne fehlende Masse oder einen noch nicht berücksichtigten Beschnitt.'];
  if (k==='shop' && /keine? (?:online[- ]?)?zahlung|nur (?:reserv|anfrag)|kein (?:online[- ]?)?kauf|ohne (?:online[- ]?)?zahlung/.test(s))
    return ['Führe von der Auswahl zur unverbindlichen Kontaktaufnahme oder Reservation, wie im Auftrag beschrieben.', 'Zeige Verfügbarkeit und die nächsten Schritte. Lass Zahlungsablauf und Kasse weg.', 'Teste den Weg von der Auswahl bis zur Bestätigung mit fiktiven Daten, ohne eine echte Anfrage abzuschicken.'];
  if (k==='layout' && /titel|überschrift|farbe|lesbarkeit/.test(s) && !/übersichtlich|ordnen|navigation/.test(s))
    return ['Beurteile die Lesbarkeit im Zusammenhang mit dem übrigen Entwurf.','Vergleiche Schriftgrösse, Zeilenfall und Helligkeitskontrast direkt im Einsatz.', 'Prüfe die angepasste Stelle in den vorgesehenen Grössen auf Lesbarkeit und unerwünschte Umbrüche.'];
  if (k==='learn' && /prüf mich|frag(?:e)? mich|abfragen/.test(s))
    return ['Stelle mir jeweils nur eine Frage und warte auf meine Antwort, bevor du die Lösung zeigst.', 'Greife meinen Gedankengang auf, gib bei Bedarf einen kleinen Hinweis und lass mich den entscheidenden Schritt selbst verbessern.', 'Prüfe später denselben Zusammenhang an einem anderen Beispiel und halte fest, was ich noch üben sollte.'];
  if (k==='text' && /(?:tippfehler|nur .*rechtschreib|kommafehler|nur .*grammatik)/.test(s))
    return ['Korrigiere ausschliesslich die genannten Fehler.','Behalte den übrigen Wortlaut und die Formatierung unverändert.','Gib nur die korrigierte Fassung aus.'];
  if(k==='text' && /übersetz/.test(s))
    return ['Übersetze sinngenau und natürlich in die gewünschte Sprache.',how,'Gib nur die Übersetzung im Aufbau des Originals aus.'];
  if(k==='print' && /\bnur (?:das|die|den|eine stelle|hier|oben|unten|diese)|rest (?:so )?lassen|genau lassen|unverändert/.test(s))
    return ['Passe den bestehenden Entwurf gezielt an. Lass alle ungenannten Elemente an ihrem Platz.','Erhalte Text, Satzspiegel und Verknüpfungen ausserhalb der gewünschten Änderung.', 'Zeige die betroffene Stelle davor und danach in Originalgrösse. Prüfe, ob die Änderung einen Umbruch oder Überlauf erzeugt.'];
  if(k==='site' && /keine? (?:neue )?seite|nur (?:das|die|den)|lediglich|sonst nichts/.test(s)&&!/nur (?:eine?) (?:website|homepage|landingpage)/.test(s))
    return ['Beschränke die Anpassung auf die beschriebene Stelle der bestehenden Website.','Bewahre alle übrigen Inhalte, Links und Funktionen.', 'Vergleiche die betroffene Stelle vorher und nachher am Handy und am Computer.'];
  if(k==='retouch' && /nur (?:den |das |die )?schatten/.test(s))
    return ['Gleiche den Schatten an die übrigen Lichtquellen und die tatsächliche Auflage des Motivs an.','Korrigiere Richtung, Dichte und Kantenweichheit in einer eigenen Maske.','Prüfe, dass sich ausserhalb der Schattenfläche nichts verändert hat.'];
  if(k==='interaction' && !/scroll|maus|finger|app|website|seite|animat|webgl|canvas/.test(s))
    return ['Halte den sichtbaren Auslöser und die Reaktion des Motivs zeitlich stimmig.',how,'Vergleiche Ausgangslage, stärkste Bewegung und Ausklang im selben Ausschnitt. Achte auf Sprünge.'];
  if(k==='other'&&exclusivePart.test(s))return ['Ändere nur die genannte Stelle in einer Kopie des vorhandenen Materials.','Bewahre den übrigen Inhalt und seine Darstellung unverändert.','Prüfe die geänderte Stelle gegen meine Vorgabe und kontrolliere, ob der Rest identisch geblieben ist.'];
  if(k==='other' && /\b(?:plan\w*|route\w*|reis[e]\w*|wochenende|ausflug|ferien)\b/.test(s))
    return ['Ordne den Vorschlag nach realistischem Zeitbedarf, Weg und Abhängigkeiten. Beachte alle genannten Einschränkungen.', 'Prüfe zeitabhängige Angaben anhand aktueller Anbieterinformationen, sofern verfügbar. Erfinde keine Verbindungen oder Preise.', 'Gib einen praktikablen Ablauf mit Reserven und einer Alternative für den grössten Engpass aus.'];
  return [goal,how,end];
}

export function imageNote(images=[],topic='') {
  const valid=images.filter(im=>im && im.width>0 && im.height>0);
  if(!valid.length)return '';
  const dims=im=>im.width+' × '+im.height+' px';
  const core=valid.length===1?'Ich lege eine Bildvorlage bei ('+dims(valid[0])+').':'Das erste Bild ist die Vorlage ('+dims(valid[0])+'), das zweite der aktuelle Stand ('+dims(valid[1])+'). Vergleiche beide am selben Motiv.';
  return core+(oneOf(topic,['retouch','transfer','product','identity','print'])?' Nutze das Original für alle unverändert zu übernehmenden Details.':' Nutze nur tatsächlich erkennbare Merkmale der Vorlage.');
}
export function printSize(width,height,ppi=300){
  if(![width,height,ppi].every(x=>Number.isFinite(x)&&x>0))return null;
  return [width,height].map(v=>Math.round(v*25.4/ppi));
}
export function wordCount(s){return s.trim().split(/\s+/u).filter(w=>/[\p{L}\p{N}]/u.test(w)).length}


function detailLine(s,k) {
  if(!oneOf(k,['site','layout','transfer','identity','print','picture','product','shop','space','video','box','realism'])) return '';
  if(/edel|hochwertig|premium|luxuri|dezent/.test(s))return oneOf(k,['picture','product','video','space'])?
    'Vermittle Wertigkeit durch präzise Lichtkanten, glaubwürdige Materialdetails und ruhige Bildflächen.':
    'Vermittle Wertigkeit durch klare Proportionen, bewusst gesetzte Freiräume und wenige präzise Details.';
  if(/0815|08\/15|langweilig|austauschbar|slop|standard|einzigartig|generisch/.test(s))
    return 'Entwickle eine eigene Idee aus einem Detail des Motivs oder der Tätigkeit. Prüfe, ob sie auch ohne den Namen noch zu genau diesem Auftrag passt.';
  if(/modern|clean|schlicht|minimal/.test(s))
    return 'Gib dem wichtigsten Element genügend Platz. Beschränke die Gestaltung auf die wenigen Details, die beim Verstehen oder Erkennen helfen.';
  return '';
}
function conflicts(s) {
  const issues=[];
  if(/(?:alles|texte?|wortlaut|formulierungen|inhalt) (?:muss |soll |sollen |müssen )?(?:komplett |exakt |ganz |absolut |vollständig |dabei |wörtlich |weiterhin |eins zu eins ){0,4}(?:unverändert|gleich|bleib|genau so|identisch|wortgetreu)/.test(s) && /umformul|(?:schreib\w*|formulier\w*|text\w*|verfass\w*) .{0,36}\bneu\b|neu (?:formulier\w*|schreiben|texten)|kürz\w* (?:den |die |diesen |meinen )?text|text .{0,30}kürz/.test(s)&&!/nur (?:den|die|das) .{0,20}(?:tippfehler|schreibfehler)/.test(s)) issues.push('ob der Wortlaut unverändert bleiben oder neu formuliert werden soll');
  if(/schwarz[- ]?weiss|einfarbig/.test(s) && /vierfarbig|bunt|mehrfarbig/.test(s)) issues.push('welche Farbvorgabe für welche Fassung gilt');
  if(issues[0]&&/kürz/.test(s)&&/wortlaut/.test(s))return 'Kläre vor der Umsetzung, ob du ganze Passagen streichen und die verbleibenden Sätze wörtlich übernehmen darfst oder ob eine freie Kürzung gewünscht ist.';
  return issues[0]? 'Kläre vor der Umsetzung, '+issues.join(' und ')+'.':'';
}
// Die Ergänzungen werden separat gefiltert. Der eingegebene Text und bewusst gesetzte
// Optionen sind davon ausgenommen. Keine Rückfrage zu etwas, das ausgeschlossen wurde.
const exclusions=[
  [/(?:kein\w*|ohne) (?:die )?(?:öffnungszeiten|ladenzeiten)|öffnungszeiten (?:nicht|weg|ausblenden)/i,/Öffnungszeiten|Erreichbarkeitszeiten|nächster möglicher Besuch/i],
  [/(?:kein\w*|ohne) (?:die )?(?:preis\w*|kostenangaben|tarife)|preise (?:nicht|ausblenden|weglassen)/i,/preise?|tarife|preisliste/i],
  [noAppointment,/Terminwahl|Terminkalender|Onlinebuchung|Buchungssystem|Terminbuchung/i],
  [/(?:ohne|kein\w*) (?:fotos?|bilder|bildmaterial|aufnahmen|fotografien|abbildungen)\b|rein textlich/,/Aufnahmen|Abbildung|Fotograf|ersten Bild\b|Bild,|Bilder\b/],
  [/(?:ohne|kein\w*) (?:wirkung|schatten|schlagschatten)/,/Schatten/i],
  [/(?:ohne|kein\w*) (?:personen|leute|menschen|personen im bild|hände)|menschenleer/,/Handgriff|Handhaltung|Gesichter|Hände|Personen\b|Blick,|Körperhaltung/i],
  [/(?:ohne|kein\w*) (?:versand|lieferung|zustellung)|nur (?:zur )?abholung|ausschliesslich (?:zum )?abholen/,/Versand|Lieferbedingungen|Zustellung/i],
  [/(?:ohne|kein\w*) (?:weiter\w* )?(?:beispiel\w*|muster)/,/Beispiel/i],
  [/(?:ohne|kein\w*) (?:erklärung\w*|kommentar\w*|zusatztext|begründung\w*)|nur (?:den )?endtext/,/^(?:Beschreibe|Erkläre|Erläutere|Begründe|Zeige den Rechenweg|Benenne)/i],
  [/(?:ohne|kein\w*) (?:logo|schriftzug|schrift|text) (?:erstellen|anlegen|einfügen|einbauen|integrieren)|kein logo\b|ohne logo\b/,/\b(?:Logos?|Schriftzug|Markenzeichen)\b/i],
  [noQuestion,/frage\b.*(?:nach|danach)|frage (?:bei|mich|gezielt)|kläre (?:vor|ob|zuerst)|bitte (?:um|zuerst)|fordere .* an\b|warte auf meine wahl/i]
];
function respectLimits(s){
  const denied=exclusions.filter(([marker])=>marker.test(s)).map(v=>v[1]);
  if(!denied.length)return str=>str;
  return str=>str.split(/(?<=[.!?]) +/).filter(sentence=>!denied.some(rule=>rule.test(sentence))).join(' ');
}
const paragraphs=xs=>[...new Set(xs.filter(Boolean))].join('\n\n');
export function compose(input) {
  const {source='',topic='',brief=false,keep='',context='',options=[],images=[],literal=false}=input;
  const raw=String(source).trim();
  const kind=Object.hasOwn(topics,topic)?topic:infer(raw);
  const availability=optionsFor(kind,[raw,keep].filter(Boolean).join('. '));
  if (!raw) return {kind,text:'',choices:availability};
  const boundaries=norm([stripWrapper(raw),keep,context].filter(Boolean).join('. '));
  const limitedAnswer=oneOf(kind,['teach','learn'])&&noAnswers.test(semanticText(boundaries));
  const limits=respectLimits(boundaries);
  const conform=line=>!limitedAnswer?limits(line):limits(line)
    .split(/(?<=[.!?]) +/).filter(x=>!/Musterlösung|Lösungsschlüssel|Lösung für|Rückseite enthält|zeige die Lösung|die Lösung bereit|Lösung angeben/i.test(x)).join(' ');
  const s=norm(stripWrapper(raw)).replace(omission,(allFields,subject)=>subject==='zahlung'?allFields:' ');
  const goal=literal?raw:polish(raw,kind);
  const limited=exclusivePart.test(s);
  const bound=restrictedPlan(kind,semanticText(boundaries));
  const exact=bound||constrainedPlan(kind,s)||localPlan(kind,s);
  const query=exact||targeted(kind,s,plans[kind]);
  const extra=(bound||exact&&!['quote','teach'].includes(kind))?[]:specific(kind,removeKeep(s));
  const exclusive=limited||/\bnur (?:einen?|eine|dies|einen? einzigen) |ausschliesslich|unverändert lassen/.test(s);
  const concise=brief || (raw.length>1000) || /(?:ganz )?kurz und (?:knapp|bündig)|(?:nur |einzige )?(?:einen |den )?(?:betreff|einzig\w* satz)|nur (?:einen?|die) zeile/.test(s);
  const need=conflicts(s+' '+norm(keep)).replace(/^Kläre vor der Umsetzung, /,noQuestion.test(boundaries)?'Benenne als ungelösten Widerspruch, ':'Kläre vor der Umsetzung, ');
  const add=bound?[]:availability.filter(t=>options.includes(t.label));
  const parts=extra.map(conform).filter(Boolean).slice(0,concise||exclusive?1:2);
  if(kind==='retouch' && /nur (?:den |das |die )?schatten/.test(s)) parts.length=0;
  const explanation=bound?'':conform(detailLine(s,kind));
  if(kind==='pdf' && /beschnitt|anschnitt/.test(s) && (exclusive||query[0].startsWith('Begrenze die Prüfung'))) parts.length=0;
  let [target,work,check]=query;
  if (kind==='site' && !exact && parts.length && !limited) {
    target='Zeige im ersten Bildschirm, was der Betrieb anbietet und was Besucher hier tun können.';
    work='Führe die wichtigsten Besucherfragen in einer klaren Navigation zusammen. Verwende nur belegte Angaben und halte den Inhalt am Handy gut lesbar.';
    if(/bäck|brot/.test(s)&&!/termine? online|ausschliesslich|nur /.test(s)){
      target='Eröffne die Seite mit einem konkreten Handgriff aus der Backstube und dem Brot, das daraus entsteht.';
      parts[0]='Zeige auf den ersten Blick das Sortiment, die Öffnungszeiten und den Weg zum Laden.';
      work='Setze auf vorhandene Aufnahmen und echte Angaben. Fehlen Sortiment oder Öffnungszeiten, frage danach, bevor du sie einträgst.';
      check='Teste am Handy, ob sich ein konkretes Brot, die Öffnungszeiten und der Weg zum Laden ohne Suchen finden lassen.';
    }
  }
  if(kind==='other' && !noQuestion.test(boundaries) && (raw.length<12 || /^(?:mach\w*|bitt\w*|kannst|verbessere?|überarbeite?|hilf\w*) (?:es |das |mir |du |mal |ja |bitte |etwas |noch |ein |bisschen |wieder |viel |einfach |schnell |doch |besser |klarer |schöner )*(?:bess\w*|gut|klarer|einfacher|schöner|anders|helfen|verständlicher|machen|weiter|neu|toll|professioneller)[?!.]*$/.test(s)) && !/\p{N}/u.test(raw)){
    target='Stelle mir zuerst nur eine kurze Frage dazu, welches Material oder Ziel ich meine.';work='';check='Warte auf meine Antwort, bevor du einen neuen Entwurf erstellst.';
  }
  if(/nur (?:ein(?:en)? |den )?betreff/.test(s) && kind==='mail')parts.length=0;
  if(kind==='text'&&/nur .*?fehler|tippfehler/.test(s))parts.length=0;
  if(noQuestion.test(boundaries)) {
    if(work.includes('frage gezielt')) work='Nenne fehlende Angaben als offene Punkte und verwende nur belegte Informationen.';
    target=target.replace('fordere sie an','benenne das als offene Voraussetzung');
  }
  if(/nur (?:einen |den )?betreff/.test(s))work='';
  let focus=goal;
  if(kind==='retouch'&&limited&&/nur (?:den |das |die )?(?:schatten|mütze|brille|hintergrund|gesicht)/.test(s))parts.length=Math.min(parts.length,1);
  if(kind==='retouch' && goal.startsWith('Arbeite die Mütze'))target='';
  if(kind==='mail'&&/betreff/.test(s)&&exclusive)work='';
  if(kind==='site' && !limited && !/kein\w* (?:kontakt)?formular|ohne (?:kontakt)?formular/.test(boundaries) && /kontaktformular/.test(s) && !/website für|website erstellen/.test(s)) {
    target='Gestalte ein kompaktes Kontaktformular mit klaren Feldnamen. Frage nur Informationen ab, die für die Antwort erforderlich sind.';
    work='Zeige fehlende Angaben am jeweiligen Feld und erhalte die bereits eingegebenen Werte. Bestätige eine Zustellung erst nach erfolgreicher Übermittlung.';
    check='Teste am Handy und mit der Tastatur einen leeren, einen ungültigen und einen vollständigen Versuch mit Beispieldaten. Versende keine echte Nachricht.';
  }
  if(kind==='site' && !limited && /animation|animiert/.test(s) && !/keine? animation|ohne animation/.test(s)) parts.push('Setze Bewegung dort ein, wo sie das Angebot erklärt. Zeige bei reduzierter Bewegung den vollständigen ruhigen Zustand.');
  if(kind==='mail' && /nicht absenden|nur text/.test(s))check='Gib nur den Wortlaut aus.';
  if(!bound && readOnly(s) && !oneOf(kind,['pdf','security','feedback','study'])){
    target='Beurteile den aktuellen Stand ausschliesslich anhand der Vorgaben. Lass sämtliche Dateien und Inhalte unverändert.';
    parts.length=0;work='Erkläre die auffälligste Stelle, ihre konkrete Wirkung und eine mögliche Verbesserung.';check='Gib nur deine Einschätzung und die offenen Punkte aus.';
  }
  if(kind==='site'&&/farbwechsel|farbauswahl|farbe .*wechsel/.test(s))parts.push('Ein Farbwechsel aktualisiert auch die Abbildung des gewählten Produkts.');
  if(/in (?:englisch|english)|auf englisch|english prompt/.test(s) && !/englisch/.test(goal.toLowerCase())) focus+=' Verfasse das Ergebnis auf Englisch.';
  const settings=[context.trim() && 'Einsatz und Zielgruppe\n'+context.trim(),keep.trim() && 'Verbindlich beibehalten\n'+keep.trim(), imageNote(images,kind)];
  [target,work,check]=[target,work,check].map(conform);
  if(!check)check='Kontrolliere die fertige Fassung gegen meine Vorgaben und lasse ausdrücklich ausgeschlossene Inhalte weg.';
  for(let i=parts.length-1;i>=0;i--){
    parts[i]=conform(parts[i]);if(!parts[i])parts.splice(i,1);
  }
  if(noQuestion.test(boundaries) && !work && !concise && !readOnly(s))work='Kennzeichne fehlende Tatsachen als offen. Nutze für die übrigen Entscheidungen begründete Annahmen.';
  if(need&&kind==='text'){
    parts.length=0;target='Belasse die Vorlage bis zur Klärung unverändert.';work='';
    check=noQuestion.test(boundaries)?'Benenne die zwei möglichen Lesarten.':'Stelle nur die entscheidende Rückfrage und warte auf meine Antwort.';
  }
  if(!bound&&kind==='retouch'&&!images.length&&!/wenn sie fehlt|bitte um die aufnahme/i.test(target)&&/entfern|wegmach|weg damit|wegnehm|muss weg|wegretusch|löschen|freistell/.test(s)&&!noQuestion.test(boundaries)){
    target='Fehlt das Originalbild, bitte zuerst darum. '+target;
  }
  const last=concise && oneOf(kind,['mail','text']) && check.startsWith('Kontrolliere')?'':check;
  const details=[target,...parts,!exclusive && explanation,!concise && work,...add.map(a=>a.plain)].filter(Boolean);
  const short=paragraphs([focus,need,...settings,details.slice(0,parts.length?2:1).concat(add.map(a=>a.plain)).filter((x,i,a)=>a.indexOf(x)===i).join(' '),last]);
  const full=paragraphs([focus,need,...settings,[target,...parts].filter(Boolean).join(' '),[!exclusive&&explanation,work,...add.map(a=>a.plain)].filter(Boolean).join(' '),last]);
  return {text:concise?short:full,kind,choices:availability,brief:concise};
}

export function revise({previous='',feedback='',keep='',images=[],source='',topic=''}) {
  const note=feedback.trim();
  if(!note||!previous.trim())return '';
  const focus=infer(note);
  const prior=Object.hasOwn(topics,topic)?topic:infer(source);
  const k=focus==='other'?prior:focus;
  const s=norm(note);
  const form=restrictedPlan(k,semanticText(s))||restrictedPlan(prior,semanticText(norm(source+'. '+note)));
  const fix=form||constrainedPlan(k,s)||localPlan(k,s);
  const details=fix?[fix[0],fix[1]]:specific(k,s).slice(0,2);
  let instruction=details.join(' ')||targeted(k,s,plans[k])[0];
  if(s.includes('nur ') && details.length===0) instruction='Beschränke die Anpassung genau auf den genannten Bereich.';
  if(!form&&readOnly(s)) instruction='Zeige nur die Befunde und mögliche Ursachen. Warte vor Änderungen auf meine Entscheidung.';
  const target=keep.trim()? 'Behalte Folgendes unverändert\n'+keep.trim():'Lass alles, was von dieser Korrektur unabhängig ist, unverändert.';
  const im=imageNote(images,k);
  return paragraphs(['Korrektur am vorhandenen Ergebnis\n'+polish(note,k), 'Der bisherige Auftrag gilt weiter, soweit die Korrektur ihn nicht ersetzt.\n'+previous.trim(),target,im&&!previous.includes(im)?im:'',instruction,
    form?form[2]:readOnly(s)?'Gib nur die Einschätzung aus. Lass den bisherigen Stand unverändert.':'Prüfe nach der Korrektur den genannten Punkt und vergleiche die betroffenen Stellen mit der vorherigen Fassung. Benenne ungeprüfte Punkte.']);
}

// Eigennamen, Zahlen und fest vorgegebene Textstellen werden vor dem Umschreiben gesichert.
for(const n of 'Aufträge Lieferdatum Hotel Leute Hinweis Anfrage Grillabend Menschen Anrede Kurs Licht Dose Burger Betrieb Muster Auftritt Liefertermin Auswahl Briefing Abholung Haus Budget Oberfläche Druckerei Betrieb Marketing Ansicht Erscheinungsbild Webshop Büro Firma Tür Typ Lehrjahr Offerte Deckel Ware Schriften Sicherheitsprüfung Unterschied Beschriftung Betreff Vertretung Chef Umsatz Clips Clip Fassung Porträt Rechner Teilnehmer Eingang Reise Kontrolle Verpackungen Preise Velowerkstatt Radio Visitenkarten Bäckerei Gestaltung Aussenansicht Anmeldefrist Newsletter Gärtner Turnverein Hundeschule Yogaschule Musikschule Werkstatt Schreiner Termin Preisunterschied Farbunterschied Nachlass Rückmeldung Handy Webseite Zugreise Datei Bildschirm Ecke Überschrift Video Papier Goldfolie Weinglas Faltblatt Lieferschein Unterschiede Haut Eistee Bereiche Übergänge Klick Zutat Wort Teich Team Ball Menü Foto Grösse Ausschnitt Schaufenster Flyer Druckerei Folie Mehl Clipart Bücher Haare Wald Adressen Form Film Reel Schriftzug Rot Farbe Übersicht Menü Startseite Licht Glas Schweiz Zürich Luzern Idee Arbeitsprobe Stunden FAQ Satz Bilder Seiten Reihenfolge Datei Inserat Programmheft Druckerei Ablauf Probefahrt Kontaktdaten Maschine Titel Flyer Instagram Seiten Workshop Menü Ergebnis Nachhaltigkeit Saal Platz Tisch Raum Projekt Hintergrund Berechnung Mundart Veränderungen Kunde Bildschirm Excel-Formel Einladung Ausdruck Offertanfrage Finger Anfrage Feste Wein Kosten Zeitpunkt Etikett Handout Bestätigung Mitarbeiter Buchhaltung Künstlerin Studiolicht Illustrator Farbe Schulklasse Stempel Programm Koch Architekturbüro Programmheft Mängel Zeichen Antwort Fehler Linie Dossier Schulung Produktbild Anfragen Preis Geschäftsleitung Event Schilder Werkstatt Ort Film Konzept Restaurant Tisch Kunde Google InDesign Nachkalkulation Logoentwurf Projektdaten Untertitel Velogeschäft Seite Dorfmarkt Schriftgrad Konzert Saal Platz Buchhandlung Name Datum Kundensicht Illustration Kontaktformular Licht Logo Raum Taschen Honig Zubehör Müsliproduzenten Bügel Ziegenkäserei Sommerfest Quartierfest Theater Bestellungen Maske Bilder Schriftarten Kalender Format Lebenslauf Architektur Stand Schatten Verein Flyer Agentur Kantine Kennzahlen Schreiben Sportverein Shop Druckfarben Kurs Arbeiten Vorschläge Ausstellung Schachtel Datum Vortrag Typografie Leistungen Messen Webseite'.split(' ')) if (!nounsMap.has(n.toLowerCase())) nounsMap.set(n.toLowerCase(),n);
// Ein Satz soll bereits den eigentlichen Arbeitsauftrag aussprechen. Keine Ersetzung in
// markierten Zitaten, Namen von Dateien, Originaltexten oder technischen Angaben.
function refineLead(line,k) {
  return line.split(special).map((s,i)=>{
    if(i%2)return s;
    let t=s.replace(/\b(?:unsern|unsren) /gi,'unseren ')
      .replace(/(\b(?:für|bei|von|wegen|mit) )ner /gi,'$1einer ')
      .replace(/^(\w+) (?:mal |doch |rasch |bitte )+(?=ein(?:e|en)? |den |die |das |meine? |unser)/i,'$1 ')
      .replace(/\b(geile|coole|krasse|fette|mega gute|hammermässige) (Website|App|Seite|Landingpage|Broschüre|Präsentation)\b/gi,'eigenständige $2')
      .replace(/\b(geiles|cooles|krasses|fettes|mega gutes|hammermässiges) (Logo|Bild|Foto|Video|Design)\b/gi,'eigenständiges $2')
      .replace(/\b(?:mega |voll )?(?:scheisse|kacke|scheiße)\b/g,'unprofessionell')
      .replace(/\b(?:machs|mach's)\b/gi,'mach es')
      .replace(/\b(?:mach das|mache es|mach es) (?:viel |noch )?(natürlicher|einfacher|angenehmer|besser|professioneller|übersichtlicher) (?:bitte )?(?:machen|gestalten)\b/gi,'gestalte es $1')
      .replace(/^(?:Entwickle|Entwirf und entwickle) ein (?:landing[- ]page|landingpage)\b/i,'Entwirf und entwickle eine Landingpage')
      .replace(/^(?:Bitte )?(?:Erstelle |Gestalte )?(?:ne |eine )?(?:landing ?page|landing-page)\b/i,'Entwirf und entwickle eine Landingpage')
      .replace(/^(?:Erstelle|Gestalte) (Banderole|Einladungskarte|Visitenkarte|Faltschachtel|Broschüre) /i,'Gestalte eine $1 ')
      .replace(/^(?:Erstelle |Gestalte )?(?:nen|ein) (?:schönen|guten|netten|coolen|geilen|schöner|tollen) (Flyer|Brief|Text|Entwurf) /i,(m,x)=>(x.toLowerCase()==='flyer'?'Gestalte einen ansprechenden ':'Schreibe einen ansprechenden ')+x+' ')
      .replace(/\b(?:ein|mein|unser) (?:landing[- ]?page)\b/gi,(m)=>m.split(' ')[0]+'e Landingpage')
      .replace(/\b(?:den |das |die )?gleiche[nrs]? (?:bleibe|bliibe)\b/gi,'unverändert bleiben')
      .replace(/\b(?:etwas|ganz) (?:klein|chli) gut lesbar/gi,'in sehr kleiner Darstellung gut lesbar')
      .replace(/\b(?:aussehen wie|aussehn wie) (?:eine? )?(?:richtige[rs]? |echte[rs]? )?(?:Foto|fotografie)\b/gi,'wie eine echte Aufnahme wirken')
      .replace(/\b(?:ein bisschen |so bisschen |ein bitz )(?=Reportage)/gi,'im Stil einer ')
      .replace(/\b(?:nicht so |kein )Werbefoto[- ]?(?:mässig|maessig)\b/gi,'ohne gestellte Werbeposen')
      .replace(/\b(?:zu sehr |mega |voll |komplett )?(?:nach )?(?:ki|ai)[- ]?(?:mässig|maessig|look)\b/gi,'künstlich')
      .replace(/(?:\s*,|\.) (?:soll |muss )(?=[\wäöü])/i,m=>m.toLowerCase().includes('muss')?'. Das Ergebnis muss ':'. Das Ergebnis soll ')
      .replace(/(?:, |\.\s*)(?:bitte )?rest (?:genau |so )?(?:lassen|behalten)\.?$/i,'. Lass den Rest unverändert.')
      .replace(/\b(?:bitte )?keine neuen ([\p{L}]+) hinzufügen\b/giu,'füge keine neuen $1 hinzu')
      .replace(/(?:, |\.\s*)nichts (?:sonst )?(ändern|anpassen|bearbeiten|verändern)\.?$/i,'. Nimm keine Änderungen vor.')
      .replace(/\s*(?:\b(?:und|aber) )?sonst nichts ändern\b/gi,'. Lass alles Übrige unverändert')
      .replace(/\b(?:zum|beim|vom) (drucken|einrichten|schneiden|scrollen|abholen)\b/gi,m=>m.replace(/\p{L}+$/u,cap))
      .replace(/\b(?:1) mal\b/g,'1 Mal')
      .replace(/(?<=\d)[x×] scrollen\b/g,' Mal Scrollen')
      .replace(/(?<=[\p{L}\d]) (dass|obwohl|sodass|während|bevor|damit ich|wenn ich|wenn wir|wie sie (?:sind|dann)|was wir|wie wir|wer fehlt)\b/gu,', $1')
      .replace(/\b(und|aber|so|wie|klar|darauf), (wenn|damit|während|sodass)\b/gi,'$1 $2')
      .replace(/(?:^| )Morgen Test\.?$/,' Morgen ist der Test.')
      .replace(/\b(?:für|bis) Morgen\b/g,m=>m.toLowerCase());
    if(i===0){
      if(k==='pdf')t=t.replace(/^(?:Check|Checke) (?:mir )?(nur )?(?:den )?(Beschnitt|Anschnitt|Randanschnitt) von (?:der|dem) PDF/i,'Prüfe $1den $2 im PDF')
        .replace(/^(?:langt|reicht) (?:mein|das) (Foto|Bild) (\d+ [x×] \d+ px) (?:auf|für) (\d+ [x×] \d+ mm) randlos\?/i,'Prüfe, ob das $1 mit $2 randlos auf $3 platziert werden kann.')
        .replace(/\. Muss (\d+ (?:ppi|dpi)) haben/i,'. Gefordert sind $1').replace(/\. Kein hochrechnen\b/i,'. Rechne das Bild nicht hoch')
        .replace(/\bNichts an der Datei machen\b/gi,'Lass die Datei unverändert');
      if(k==='quote')t=t.replace(/Offerte für Druck von /i,'Offerte für den Druck von ').replace(/\. keine (?:mwst|mehrwertsteuer) dazurechnen/i,'. Rechne keine MWST dazu');
      if(k==='product'||k==='picture')t=t.replace(/, (links|rechts) Fenster\b/i,'. Das Fenster liegt $1')
        .replace(/, keine Schrift\b/i,'. Keine Schrift').replace(/, kein Text\b/i,'. Kein Text');
      if(k==='retouch')t=t.replace(/^(?:Kannst du )?(?:bitte )?(?:auf|bei) (?:dem|diesem) (Bild|Foto) (nur |ausschliesslich )?(den|die|das) (.+?) (?:entfernen|wegnehmen)[?.]?/i,'Entferne im $1 $2$3 $4.')
        .replace(/\. (Gesicht|Haut|Haare)( und (?:Haar|Haare|Augen|Haut|Mund))? (?:ja )?nicht verändern\b/gi,'. Lass $1$2 unverändert');
      if(k==='mail')t=t.replace(/\b(?:eine|die) Mail, wenn /i,' eine E-Mail. Wenn ').replace(/  +/g,' ')
        .replace(/\b(?:das OK|die Freigabe) (?:ha|habe),? kann man am (\w+) liefer(?:e|n)\b/i,'die Freigabe habe, ist eine Lieferung am $1 möglich')
        .replace(/\bper du,? nichts versprechen\b/gi,'Sprich die Person mit Du an und mache keine feste Zusage')
        .replace(/\bMach mir eine WhatsApp an (.+?) sie sollen /i,'Schreibe eine WhatsApp-Nachricht an $1. Bitte darum, dass sie ')
        .replace(/die richtige schicken\./i,'die richtige Angabe schicken.').replace(/das richtige schicken\./i,'das richtige Datum schicken.')
        .replace(/\bFlyer so lassen\b/i,'Lass den Flyer unverändert')
        .replace(/nur den Betreff fürs Mail,/i,'nur den Betreff für die E-Mail.').replace(/\bmax (\d+) Zeichen/i,'Höchstens $1 Zeichen');
      if(k==='text')t=t.replace(/\beinen mini Text\b/gi,'einen kurzen Text').replace(/fürs schwarze Brett max /gi,'für das schwarze Brett mit höchstens ').replace(/mit höchstens (\d+) Wörter\b/g,'mit höchstens $1 Wörtern')
        .replace(/\bHälfte aber/gi,'Hälfte, aber');
      if(k==='site')t=t.replace(/\. Am Handy direkt anrufen zum Termin\b/i,'. Auf dem Handy soll sich per Anruf ein Termin vereinbaren lassen');
      if(k==='teach')t=t.replace(/^Mini Lektion (\d+) min erstes Lehrjahr, (?:wie checkt man|wie sieht man) ob /i,'Plane eine Kurzlektion von $1 Minuten für das erste Lehrjahr. Wie prüft man, ob ')
        .replace(/\.? Will die was machen lassen\b/i,' Die Lernenden sollen selbst praktisch arbeiten');
      if(k==='learn')t=t.replace(/^Frag mich einzeln ab zu (.+?) an ner (.+?)\./i,'Frage mich einzeln zu $1 am Beispiel einer $2 ab.').replace(/\. Erst warten bis ich antworte/i,'. Warte jeweils auf meine Antwort');
      if(k==='summary')t=t.replace(/^Fass das /i,'Fasse das ').replace(/\. Trenn /i,'. Trenne ').replace(/\. Wer es macht ist offen\b/g,'. Wer es macht, ist offen');
      if(k==='translate')t=t.replace(/^Auf ([\p{L}]+) übersetzen,? (?:der )?Artikelcode bleibt\./iu,'Übersetze ins $1. Behalte den Artikelcode unverändert bei.');
      if(k==='slides')t=t.replace(/, keine Titelfolie extra\b/i,'. Keine zusätzliche Titelfolie');
      if(k==='data')t=t.replace(/^(?:Brauch(?:e)?|Erstelle) (?:eine?|ne) Excel Formel /i,'Gib mir eine Excel-Formel für ').replace(/\. wenn eins leer ist leer lassen, 0 ist OK/i,'. Bleibt eine Eingabezelle leer, soll auch das Ergebnis leer bleiben. Der Wert 0 ist gültig').replace(/\. Deutsch\./i,'. Verwende die deutsche Formelsyntax.');
      if(k==='repair')t=t.replace(/wenns? Menü zu ist/i,'wenn das Menü geschlossen ist').replace(/geht auf aber nachher/i,'öffnet sich, aber danach').replace(/scrollen auch wenn/i,'scrollen, auch wenn').replace(/\. Design bitte lassen/i,'. Bewahre die Gestaltung');
      if(k==='site')t=t.replace(/^(?:Erstelle|Baue|Gestalte|Mach) (?:mir )?(?=eine? (?:eigenständige |schöne |neue )?(?:Website|Homepage|Landingpage))/i,'Entwirf und entwickle ')
        .replace(/^Mach ((?:meine|die|unsere) (?:Website|Homepage|Seite)) (?:bitte )?(?:schöner|besser|moderner|geiler|professioneller)\b/i,'Überarbeite $1 mit einer klaren visuellen Hierarchie und einem eigenständigen Auftritt')
        .replace(/\. Leute sollen /g,'. Besucherinnen und Besucher sollen ');
      if(k==='transfer')t=t.replace(/^(?:setz|setze) (?:mir )?/i,'Setze ').replace(/\bum, alles soll /i,'um. Alle vorgesehenen Bedienelemente sollen ').replace(/^Habe das schon in (.*?), genau so als (.+) umsetzen\b/i,'Setze meinen vorhandenen Entwurf aus $1 als $2 um. Halte dich genau an die Vorlage');
      if(k==='repair')t=t.replace(/^Wenn ich (?:das|mein) (Menü|Fenster|Formular) zu mache,? kann ich /i,'Nach dem Schliessen des $1s kann ich ');
      if(k==='feedback')t=t.replace(/^(?:kannst|könntest) (?:du )?(.+?) (?:mal )?(?:auseinander ?nehmen|anschauen|durchgehen)\??/i,'Beurteile $1 kritisch.').replace(/\bNur sagen woran es liegt\b/i,'Nenne die konkreten Ursachen');
      if(k==='identity')t=t.replace(/^(?:mach|erstell\w*|bau\w*) (?:mir )?(?:ein )?Logo\b/i,'Gestalte ein Logo').replace(/, muss auch /i,'. Das Zeichen muss auch ');
      if(k==='interaction')t=t.replace(/\bloslass(e|en) (?!und|oder)([\p{L}]+)/iu,'loslass$1, $2').replace(/und, wenn ich /g,'und wenn ich ');
      if(k==='teach')t=t.replace(/^Muss (?:ich )?mit (?:meiner Klasse|meinen Lernenden) (?:noch )?über (.+?) (?:reden|sprechen)\. (?:hast du |ich brauche |brauch[e]? )?(eine |eine kurze )?(?:Übung|Aufgabe) (?:für |von )?(\d+) (Minuten|min)\b/i,'Entwickle für meine Lernenden eine Übung zu $1 für $3 $4')
        .replace(/\b(?:wo die|bei der sie) (?:selbst|selber) (?:was|etwas) sehen\b/i,', bei der sie das Phänomen selbst beobachten können').replace(/ ,/g,',')
        .replace(/^Ich muss (.+?) erklären\./i,'Bereite eine Unterrichtseinheit vor. Ich möchte $1 erklären.');
      if(k==='learn')t=t.replace(/^Hilf mir ([^,.]+?) (auseinanderzuhalten|zu unterscheiden|zu verstehen|zu berechnen)/i,'Hilf mir, $1 $2').replace(/, Morgen ist der Test\./,'. Morgen ist der Test.');
      if(k==='slides')t=t.replace(/^(\d+) (Folien|Slides) /i,'Erstelle eine Präsentation mit $1 $2 ').replace(/\bund red frei/i,'und spreche frei');
      if(k==='space')t=t.replace(/^Kann man (.+?)\? Brauch(?:e)? ich (?:auf|für) (.+?)\??$/i,'Erstelle eine interaktive 3D-Ansicht. Ich möchte $1. Die Ansicht brauche ich auf $2.');
      if(k==='realism')t=t.replace(/\b3D (Szene|Modell|Objekt|Ansicht)\b/gi,'3D-$1').replace(/ (?:wie (?:krieg|bekomm) ichs (?:echter|besser|realistischer))[\?.]?$/i,'. Zeige mir, wie die Darstellung glaubwürdiger wird.');
      if(k==='retouch')t=t.replace(/^(?:Korrigiere |Überarbeite )?(?:das |mein )?Bild realistischer\.?$/i,'Überarbeite das Bild für eine natürlichere Wirkung.').replace(/\. Lass (.+?) bitte,? wie sie sind/i,'. Lass $1 unverändert');
      if(k==='video')t=t.replace(/^(?:Idee|Konzept) für (?:ein(?:en|e)? )?(\d+) Sekunden (Instagram|TikTok|Youtube) Video/i,'Entwickle eine Idee für ein $1 Sekunden langes $2-Video');
      if(k==='mail')t=t.replace(/^(?:kannst|könntest) (?:du )?(?:bitte )?(.{1,65}?) (?:lieb|nett|freundlich|höflich) sagen,? dass/i,'Teile $1 freundlich mit, dass').replace(/nur klappt, wenn/i,'nur eingehalten werden kann, wenn')
        .replace(/\bwegen dem\b/gi,'zu dem').replace(/\b(?:max|nicht mehr als) (\d+) sätze\b/gi,'höchstens $1 Sätze')
        .replace(/^Schreibe (meine[mr]|der|dem) ([\p{L}-]{1,28}) (ich|wir) /iu,'Schreibe $1 $2 eine kurze Nachricht. $3 ');
      if(k==='program')t=t.replace(/^Entwickle mir /,'Entwickle ').replace(/\. Vorher zeigen,? wie sie dann heissen/i,'. Zeige die neuen Namen vorab');
      if(k==='text')t=t.replace(/^Prüfe mein Text/i,'Prüfe meinen Text').replace(/Nicht schleimen\./i,'Schreibe ehrlich und ohne übertriebene Komplimente.');
      if(k==='text')t=t.replace(/^Der Text muss kürzer\./,'Kürze den Text.');
      if(k==='summary')t=t.replace(/^(?:destillier|filter|zieh|hol)e? (?:mir )?das wichtigste aus (.+?)(?:,|\.| heraus)/i,'Fasse das Wichtigste aus $1 zusammen.').replace(/\bBesprochenes und Beschlossenes auseinanderhalten\./i,'Trenne Besprochenes und Beschlossenes.');
      if(k==='study')t=t.replace(/^Recherchier(?:e)? (?:mal )?(welche|wie|was|wo|wer)/i,'Recherchiere, $1').replace(/, Quellen (?:dazu|dazuschreiben)\.?$/i,'. Nenne die Quellen.');
      if(k==='translate')t=t.replace(/^In (.+?) bringen,? /i,'Übersetze die Vorlage in $1. ').replace(/^(?:bitte )?((?:Meinen|Den|Diesen) Text|das Dokument|die Datei|das Mail) (?:ins?|auf) (.+?) übersetzen\??$/i,'Übersetze $1 ins $2.').replace(/\. die /g,'. Die ');
      if(k==='box')t=t.replace(/\bBanderole um /i,'Banderole für ').replace(/, nichts kleben\b/i,'. Die Verbindung muss ohne Klebstoff halten');
      if(k==='site')t=t.replace(/(aktualisieren|anpassen|kürzen|ändern) (die |das |der )/gi,'$1. $2');
      if(k==='plan')t=t.replace(/^Ich (?:krieg|bekomm)\w* (.+?) (?:grad |gerade )?nicht unter einen hut,? (?:ich )?brauch\w* (?:nen |einen )?Wochenplan[.!]?$/i,'Erstelle einen Wochenplan, mit dem ich $1 vereinbaren kann.').replace(/\bJob Schule und (?:nebenbei )?Studio\b/i,'Job, Schule und die Arbeit im Studio');
      if(k==='translate')t=t.replace(/^Übersetze Meinen\b/,'Übersetze meinen').replace(/\bins (Englisch|Französisch|Spanisch|Italienisch|Deutsche?)\b/g,w=>w.endsWith('e')?w:w+'e');
      if(k==='picture')t=t.replace(/\brichtig eigenständiges\b/gi,'ausdrucksstarkes');
      if(k==='product')t=t.replace(/^(.+?) soll wie echt auf (.+?) stehen für (.+?), (?:der )?Schriftzug original\./i,'Fotografiere für $3 das Produkt auf $2. $1 soll natürlich aufliegen. Übernimm den Schriftzug unverändert.');
      if(k==='retouch')t=t.replace(/die bitte weg\b/gi,'Entferne sie bitte').replace(/der Orange Stich\b/gi,'der Orangestich').replace(/^(?:mein\w* |die |das )?(Bilder|Fotos|Foto|Bild) (?:wirken|wirkt|sehen|sieht) (?:immer noch |so |mega |nach |voll |sehr |echt |wie )*(?:KI|künstlich)(?: aus)?(?:, mach das besser)?[.!]?$/i,'Überarbeite meine Vorlage so, dass sie wie eine glaubwürdige Aufnahme vor Ort wirkt.');
      if(k==='other'&&/^Mach es einfacher\./i.test(t))t=t.replace(/^Mach es einfacher\./i,'Vereinfache die vorliegende Fassung.');
    }
    t=t.replace(/^(?:Mail|E-Mail) an (?:ne|eine) Kundin\b/i,'Schreibe eine E-Mail an eine Kundin')
      .replace(/Morgen früh\b/g,'morgen früh').replace(/Ich soll Morgen /g,'Ich soll morgen ')
      .replace(/^(?:Ich will |Ich brauche )?ein Kinderbuch Bild\b/i,'Zeichne ein Bild für ein Kinderbuch')
      .replace(/an ner Postkarte/gi,'an einer Postkarte')
      .replace(/\b(?:an|am) (?:ner|nem) Beispiel\b/gi,'an einem Beispiel')
      .replace(/^(?:Ich schnalle|Ich verstehe) nicht warum /i,'Ich verstehe nicht, warum ')
      .replace(/\bErklärs mir\b/i,'Erkläre es mir')
      .replace(/\. Kannst den wegmachen\./i,'. Entferne diesen Saum.')
      .replace(/\bda hats so nen weissen saum\b/i,'dort sehe ich einen weissen Saum')
      .replace(/\bauf nem kleinen Stempel\b/i,'auf einem kleinen Stempel')
      .replace(/^Check nur das\b/i,'Prüfe nur das')
      .replace(/([.?]) Check nur das\b/i,'$1 Prüfe ausschliesslich diesen Punkt')
      .replace(/\bzum mieten\b/gi,'zum Mieten')
      .replace(/\bGruppenarbeit wär super\b/i,'Plane eine Gruppenarbeit ein')
      .replace(/\. Und einmalig\b/g,' und einmalig')
      .replace(/\b(?:bulletpoints|bullet points)\b/gi,'Stichpunkten');
    t=t.replace(/^Ich (?:raff|raff[e]?|kapier\w*|check\w*) den Unterschied (.+?) nicht,? (?:kannst|könntest) (?:du )?mich (?:da )?mit (?:nem|einem) Beispiel (?:durchlotsen|anleiten|unterstützen)\.?$/i,'Erkläre mir den Unterschied zwischen $1 anhand eines Beispiels.').replace(/zwischen brutto netto/i,'zwischen Brutto und Netto')
      .replace(/^Zeichne (?:mir )?ne /i,'Zeichne eine ').replace(/\bNichts fotografisches\b/i,'Verzichte auf eine fotografische Wirkung')
      .replace(/^Tausch auf /i,'Tausche auf ').replace(/, ([\p{L} ]+) müssen gleich bleiben\b/iu,(_,n)=>'. '+cap(n)+' müssen unverändert bleiben')
      .replace(/\b(?:eine|die) (.+?) locker Schreiben\b/i,'eine lockere $1 schreiben')
      .replace(/^Kannst (?:du )?eine lockere Mail an (.+?) schreiben wegen (.+?)\./i,'Schreibe eine lockere E-Mail an $1 zum Thema $2.')
      .replace(/\b(?:holzbau betrieb|Holzbau Betrieb)\b/gi,'Holzbaubetrieb')
      .replace(/\bKein Preis nennen\b/i,'Nenne keinen Preis')
      .replace(/^Kurzes Video (\d+) sek /i,'Erstelle ein kurzes Video von $1 Sekunden. ')
      .replace(/über die Wiese tief am Boden\b/i,'in Bodennähe über die Wiese')
      .replace(/\bEmmentaler Landschaft die Kamera\b/i,'Zeige die Emmentaler Landschaft. Die Kamera')
      .replace(/\b(\d+) min Unterrichtseinheit/gi,'$1-minütige Unterrichtseinheit')
      .replace(/^Ein Wickelfalz für /,'Gestalte einen Wickelfalz für ')
      .replace(/, mach die auf einen Blick sichtbar\b/gi,'. Mache sie auf einen Blick sichtbar')
      .replace(/(\d) fr\b(?= |$)/g,'$1 CHF');
    t=t.replace(/^Erkläre mir der ([\p{L}-]+) anhand/iu,'Erkläre mir die $1 anhand')
      .replace(/\b(?:ohne|kein) künstlich\b/gi,'mit einer natürlichen Wirkung')
      .replace(/\b(?:wie|nach) (?:KI|AI)[- ]?Slop\b/gi,'wie eine austauschbare KI-Illustration')
      .replace(/^(Erstelle|Gestalte) (professionelles|schönes|ansprechendes|natürliches|auffälliges|attraktives|hochwertiges) (Bild|Logo|Foto|Produktbild|Porträt|Illustration|Video)/i,'$1 ein $2 $3')
      .replace(/^Erstelle ein (Foto|Bild) (.*) für meinen Hintergrund\./i,'Erstelle ein Hintergrundbild $2.')
      .replace(/^Schreibe eine E-Mail (.+?) höchstens (\d+) Sätze\./i,'Schreibe eine E-Mail $1. Verwende höchstens $2 Sätze.')
      .replace(/^Frage freundlich nach per Mail wegen (der|des) (.+?)\./i,'Frage per E-Mail freundlich nach $1 $2.')
      .replace(/^Wieviel /i,'Wie viel ')
      .replace(/^Was läuft (.+?) falsch (.+?), gib mir (.+)$/i,'Was läuft $1 falsch $2? Gib mir $3')
      .replace(/^Erstelle ein Excel (?:mit|für) /i,'Erstelle eine Excel-Tabelle mit ')
      .replace(/\bsoll und ist Stunden\b/gi,'Soll- und Iststunden')
      .replace(/Kundin will alles bis (.+?) fertig, schreib ihr/i,'Kundin möchte alles bis $1 erhalten. Schreibe ihr')
      .replace(/(?:zu dunkel|zu hell|zu grell)\. Nichts zusagen bis/gi,m=>m.replace('Nichts zusagen bis','Versprich nichts, bis'))
      .replace(/\b(?:kann |weiss |sagen )ob es\b/gi,m=>m.replace(' ob es',', ob es'))
      .replace(/(\bWeb-App|Anwendung|Website|App) wo ich /gi,'$1, in der ich ')
      .replace(/\b(Studios|Agenturen|Unternehmen|Firmen|Betrieben) deren /gi,'$1, deren ')
      .replace(/(Art|Karte|Blatt|Brief|Text|Logo|Bild|Farben|Form|Aussage) ohne (?:die|den|das) /gi,m=>m.replace(' ohne ',', ohne '))
      .replace(/^(?:Einen kleinen|Einen kurzen) (Werbeclip|Film|Clip)/i,'Erstelle einen kurzen $1')
      .replace(/^(?:Plan|Plane) (?:mir )?(eine? .+)/,'Plane $1')
      .replace(/^Entwickle eine Web-App wo /,'Entwickle eine Web-App, in der ')
      .replace(/\. Plan eine\b/gi,'. Plane eine')
      .replace(/^(?:Kannst(?: du)?|Könntest du) aus (.+?) ein PowerPoint machen für (.+?)([,?.])/i,'Erstelle aus $1 eine PowerPoint-Präsentation für $2$3')
      .replace(/^Untersuche (ein(?:e|en)? [\p{L}-]+) drucken\b/iu,'Ich möchte $1 drucken lassen')
      .replace(/\bdie Farben wären zu dunkel/g,'Die Farben seien zu dunkel')
      .replace(/^Antwort auf Reklamation /i,'Antworte auf die folgende Reklamation. ')
      .replace(/\. Nichts zusagen bis /gi,'. Versprich nichts, bis ')
      .replace(/\bhab\./g,'habe.')
      .replace(/ (aber|denn) es (?:kommt|hat|ist)\b/g,m=>','+m)
      .replace(/bei[m]? Klick auf senden\b/gi,'Beim Klick auf «Senden»')
      .replace(/^(Sobald .{0,35}? scrolle) /i,'$1, ')
      .replace(/\bwas sinnvolles\b/g,'etwas Sinnvolles')
      .replace(/,? (?:kein|ohne) Sprecher\.$/i,'. Verzichte auf einen Sprecher.')
      .replace(/\bals Vorlage in (.+) lassen\./i,'als Vorlage in $1 belassen.')
      .replace(/^Kannst du mir helfen das /i,'Hilf mir, das ')
      .replace(/\bWir sind (.+?), kannst du uns ne gute Website bauen\?/i,'Entwirf und entwickle eine Website für uns. Wir sind $1.')
      .replace(/^Für (.+?) eine Prüfung erstellen zum Thema (.+?)\./i,'Erstelle für $1 eine Prüfung zum Thema $2.')
      .replace(/\binkl Lösungen\b/gi,'mit Lösungen')
      .replace(/\b(\d+) Stück sollen rein\b/gi,'sie soll $1 Stück fassen');
    t=t.replace(/^(Gestalte|Erstelle|Entwickle|Baue|Schreibe) ((?:eine|einen|ein) [\p{L}-]+) (?:entwickeln|bauen|gestalten|erstellen|schreiben) (für|um|zum|zu|aus|mit|in|über)\b/iu,'$1 $2 $3')
      .replace(/^Erstelle (Produktbild|Gruppenfoto|Bildmotiv|Titelbild|Porträt|Teamfoto|Logo) /i,'Erstelle ein $1 ')
      .replace(/^Brauch(?:e)? (?:doch |bitte )?(einen? |ein )/i,(m,p)=>(commands[k]||'Erstelle')+' '+p)
      .replace(/\b(?:erst|bis|für|schon|ab|auf) Morgen\b/gi,m=>m.replace('Morgen','morgen'))
      .replace(/\b(?:wie|wer|wann|was|wieso) (?:sag|sagst) ich /i,'Wie sage ich ')
      .replace(/^(?:Mal )?Nett nachhaken /i,'Frage freundlich nach ')
      .replace(/^(?:Ich )?blick(?:e)? bei (.+?) (?:überhaupt |gar )?nicht durch,? kannst du(?:s| es)? mir (?:das )?an einem Beispiel erklären[.?]?$/i,'Erkläre mir $1 anhand eines nachvollziehbaren Beispiels.')
      .replace(/^(?:Bau|Baust|Machst|Kannst) du aus (.+?) (eine (?:funktionierende )?Website)[.?]?$/i,'Entwickle aus $1 $2.')
      .replace(/, (wie teile ich (?:den|die|das) auf)\.?$/i,'. Schlage eine sinnvolle Aufteilung vor.')
      .replace(/(?:,\s*|\. )kein Druck machen\b/gi,'. Übe keinen Druck aus')
      .replace(/\bden (ersten|zweiten|dritten|letzten) Absatz (.+?) vereinfachen\b/i,'Vereinfache den $1 Absatz $2')
      .replace(/\b(ich|wir) hab\b/gi,m=>m.toLowerCase().startsWith('ich')?'ich habe':'wir haben')
      .replace(/\b(ich|mir) kannste\b/gi,'$1 kannst du')
      .replace(/\bob[s’'](?:s)? reicht\b/g,'ob es reicht')
      .replace(/\b(?:eins|ein) und alles ander\b/g,'und alles andere')
      .replace(/\balles ander\b/gi,'alles andere')
      .replace(/(\d+) Mal Scrollen\b/gi,'$1-maligem Scrollen')
      .replace(/, (Startseite|Website) bitte ändern\b/i,'. Überarbeite die $1 entsprechend')
      .replace(/ (aber|und)\. Lass alles Übrige/gi,'. Lass alles Übrige')
      .replace(/\b(kürzer|besser) (?:aber )?und lass\b/gi,'$1. Lass')
      .replace(/\b(brief|nachricht|text|schreiben|bewerbungsschreiben) klingt ([\p{L}]+) mach es /giu,'$1 klingt $2. Formuliere es ')
      .replace(/(Atelier|Studio|Unternehmen|Designstudio|Büro|Team|Programm|Tool|Beispiel) das (?:noch|nur|auch|mir|nicht|den) /gi,m=>m.replace(' das ',', das '))
      .replace(/, ich habe nur /gi,'. Ich habe nur ')
      .replace(/\b(?:die|meine) (?:website|startseite) (?:besser|schöner|geiler) machen\b/i,'die bestehende Website übersichtlicher und eigenständiger gestalten')
      .replace(/\bBitte zum Drucken\./i,'Bereite die Gestaltung für den Druck vor.');
    t=t.replace(/,\./g,'.').replace(/(?<![.\d])\.\.(?=\s|$)/g,'.').replace(/, ,/g,',').replace(/\s+,/g,',').replace(/\. ([a-zäöü])/g,(m,a,n,input)=>/\d$/.test(input.slice(0,n))?m:'. '+a.toUpperCase());
    return i===0?cap(t):t;
  }).join('');
}

function polish(raw,k){
  if(/(?:übersetz\w*|korrigier\w*|formulier\w*|überarbeite?|text|wortlaut|inhalt|slogan|original|vorlage|betreff|nachricht|ausgangstext).{0,100}:\s*\S+/iu.test(raw)){
    const index=raw.indexOf(':');
    const label=raw.slice(0,index),body=raw.slice(index);
    return cap(label.replace(/^korrigier(?:e)? (?:nur )?(?:den |die )?(tippfehler|schreibfehler)$/i,(full,word)=>'Korrigiere '+(/nur/i.test(full)?'nur ':'')+'den '+cap(word.toLowerCase())))+body;
  }
  if(raw.length>630 || /[\n\x60{}]|={2}|\S+@\S+|\w+:\/\//.test(raw))return raw;
  let a=sentence(stripWrapper(raw),k);
  // Wenn keine passende Handlungsform existiert, ist das beobachtete Problem ein ehrlicher erster Satz.
  const protectedText=[...raw.matchAll(/«[^»]*»|„[^“]*“|“[^”]*”|"[^"]*"|(?<![\p{L}\d_.-])[\p{L}\d_-]+(?:\.[\p{L}\d_-]+)*\.(?:com|ch|de|org|js|ts|html|py|md|css|mp4|mov|txt|ai|pdf|jpe?g|png|webp|heic|indd|idml|psd|docx|xlsx|pptx|csv|svg|eps|zip|tiff?)\b|(?<!\p{L})[+-]?\d+(?:[’',.:\-/]\d+)*(?:[ \t]?(?:%|CHF|chf|mm|cm|px|pt|dpi|ppi|kg))?/giu)].map(m=>m[0]);
  const clean = t=>t
    .replace(/^((?:Entwirf und entwickle|Gestalte|Entwickle|Erstelle|Baue|Schreibe|Modelliere|Erarbeite) )((?:Website|Webseite|Landingpage|App|Menükarte|Broschüre|Verpackung|Visitenkarte|Schachtel|Illustration|Offerte|Anwendung|Nachricht|Tabelle|Einladung|Vorlage)\b)/i,'$1eine $2')
    .replace(/^((?:Gestalte|Entwickle|Erstelle|Baue|Modelliere) )((?:Bild|Logo|Foto|Video|Tool|Programm|Plakat|Reel|Produktfoto|Teamfoto|3D-Modell)\b)/i,'$1ein $2')
    .replace(/^((?:Gestalte|Entwickle|Erstelle|Baue|Schreibe) )((?:Flyer|Webshop|Jahresbericht|Shop|Clip|Brief|Text)\b)/i,'$1einen $2')
    .replace(/^(?:Website|Webseite|Seite) für /i,'Entwirf und entwickle eine Website für ')
    .replace(/^((?:Mach|Erstelle|Gestalte|Schreibe) .+?), (?:soll |Soll )/,'$1. Das Ergebnis soll ')
    .replace(/^(?:ich )?(?:möchte|brauche) (ein(?:e|en)?\s)/i,(_,article)=>(commands[k]||'Erstelle')+' '+article)
    .replace(/^Prüfe (.*?PDF) ob /i,'Prüfe $1 darauf, ob ')
    .replace(/^(?:Foto im Querformat) ins Hochformat (?:ohne dass man es merkt)\.?/i,'Erweitere das Foto vom Querformat ins Hochformat. Der Übergang zur ergänzten Fläche soll unsichtbar sein.')
    .replace(/^(?:stell|stelle) die Frau (.{0,29}) frei, die Haare /i,'Stelle die Frau $1 frei. Die Haare ')
    .replace(/^Schreibe eine Mail/i,'Schreibe eine E-Mail')
    .replace(/^Kurzer Clip /i,'Erstelle einen kurzen Clip mit einer Dauer von ')
    .replace(/^(.+?), (soll|Soll) /,'$1. Das Ergebnis soll ')
    .replace(/(?:\s+)\. /g,'. ')
    .replace(/\b(?:gar )?nichts (?:meh|mehr)\b/gi,'nichts mehr')
    .replace(/\b(?:edel sein aber nicht so austauschbar|edel sein aber nicht austauschbar)\b/gi,'elegant wirken und einen eigenen Charakter haben')
    .replace(/\b(?:so |wie )?von einem profi fotografiert\b/gi,'professionell fotografiert')
    .replace(/(ein (?:Programm|Tool)|eine App) (da[s]|die) /gi,'$1, $2 ')
    .replace(/^Modelliere ein 3D-Modell von /,'Erstelle ein 3D-Modell von ')
    .replace(/^Korrigiere (?:mir )?den /,'Korrigiere den ')
    .replace(/\b(?:Ich |ich )?will, dass /g,'Gewünscht ist, dass ')
    .replace(/\bkeine Zahlung online, nur Reservation\b/i,'ausschliesslich mit Reservation und ohne Onlinezahlung')
    .replace(/^((?:Erstelle|Gib|Zeige|Gestalte|Entwickle) )(?:mir )?([Ee]ine?n?) (?:gute[n]? )?Prompt für /,'$1')
    .replace(/^Prüfe dir (.+) an\b/i,'Beurteile $1')
    .replace(/^((?:Erstelle|Entwickle|Gestalte) )(?:eine|ein) (App|Website|Offerte|Tabelle|Präsentation|Einladung) /i,'$1eine $2 ')
    .replace(/^(?:Erstelle |Mach )?(?:(das |mein |dieses )|ein )?(?:Foto|Bild)\s+(?:bitte )?(?:schöner|besser|natürlicher)(?: machen| gestalten)?[.!?]?$/i,'Überarbeite das vorhandene Bild so, dass Licht, Farben und Bildaufbau zusammenpassen.')
    .replace(/^(?:Mach |Erstelle )?(?:das |mein )?(Foto|Bild) (?:bitte )?(?:besser|schöner)[, ]+(?:es )?sieht (?:so )?(?:nach )?KI aus/i,'Überarbeite das vorhandene $1 so, dass es wie eine echte Aufnahme wirkt')
    .replace(/^(?:mach )?es (?:einfach )?besser[.?]?$/i,'Verbessere die vorliegende Fassung.')
    .replace(/^Das bitte verbessern\?/i,'Verbessere die vorliegende Fassung.')
    .replace(/^(?:Bitte )?(mach|erstell(?:e)?|baue?) (?:ein )?(?:tolles |grossartiges |geniales )?Logo (?:vom|für)/i,'Gestalte ein Logo für')
    .replace(/^(?:die |meine )?(?:Website|Webseite|Homepage|Seite) (?:sieht|ist) (?:so |mega |total )?(?:hässlich|kacke|scheisse|billig|langweilig|0815|08\/15)(?: aus)?/i,'Gib der bestehenden Website eine eigenständige, sorgfältig ausgearbeitete Gestaltung')
    .replace(/^Schatten (?:stört|falsch)\b/i,'Der Schatten stört')
    .replace(/^Gib mir (?:ein |einen )?prompt für /i,'Erstelle ')
    .replace(/\b(?:website|homepage|webseite)\b/gi,(_,i)=>/^homepage$/i.test(_)?'Homepage':'Website')
    .replace(/\bein (Shop|Onlineshop|Webshop|Film|Auftrag|Flyer|Bericht|Clip|Vorschlag|Kundenbrief)\b/g,'einen $1')
    .replace(/\bein (Tabelle|Website|Broschüre|Offerte|App|Schachtel|Präsentation)\b/g,'eine $1')
    .replace(/\b(?:kein|ohne) (?:ai|ki)[ -]?slop\b/gi,'mit eigenständigen, glaubwürdigen Details')
    .replace(/(Bild|Foto) von (Schreiner|Maler|Bäcker|Künstler|Drucker|Lehrer|Arbeiter|Koch|Maurer)\b/g,'$1 von einem $2')
    .replace(/^(?:Ein|Einen) Betreff /i,'Formuliere einen Betreff ')
    .replace(/^Nur Betreff /i,'Formuliere nur den Betreff ')
    .replace(/^Ein freundliches Mail\b/i,'Schreibe eine freundliche E-Mail')
    .replace(/^Ein (kurzer|langer) Film\b/i,(_,n)=>'Erstelle einen '+(n==='kurzer'?'kurzen':'langen')+' Film')
    .replace(/^Erstelle Film\b/i,'Erstelle einen Film')
    .replace(/^Einen? (?:guten )?Prompt für /i,'Erstelle ')
    .replace(/^Ein Logo (?:fürs|für das) /i,'Gestalte ein Logo für das ')
    .replace(/\bshirts\b/g,'Shirts')
    .replace(/^Website (.{0,29})extrem langsam\./i,'Beschleunige die Website $1und ermittle, wodurch die Verzögerung entsteht.')
    .replace(/^(Vereinfache|Erkläre mir) was /i,'$1, was ')
    .replace(/(\d+)\s*sek\.\s+/gi,'$1 Sekunden. ')
    .replace(/^\b((?:Ein|Der) (?:Kunde|Empfänger).+?)\. Höflich antworten\b/i,'$1. Antworte höflich')
    .replace(/^(Wie |Wo |Ist |Reicht |Kann |Was |Womit |Welche |Warum )([^?!.]+)\.$/,'$1$2?');
  a=a.split(special).map((str,i)=>i%2?str:clean(str)).join('');
  a=refineLead(a,k);
  a=a.split(special).map((part,i)=>i%2?part:part
    .replace(/^(?:Erstelle|Mach) es (?:weniger (?:ai|ki)[ -]?slop|weniger künstlich)\b/i,'Lass das Motiv natürlicher wirken')
    .replace(/\. Ist ein (Foto|Bild|Porträt) von /gi,'. Es ist ein $1 von ')
    .replace(/\bPlastikhaut geht (?:gar )?nicht\b/gi,'die Haut soll ihre natürliche Struktur behalten')
    .replace(/^(?:Brauch|Ich brauche) (für [^,.]{2,32}) eine (?:Caption|Bildlegende)/i,'Schreibe $1 eine Bildlegende')
    .replace(/\b(?:Caption|caption)\b/g,'Bildlegende')
    .replace(/\b(Visitenkarte|Karte|Broschüre) die wir /g,'$1, die wir ')
    .replace(/, Dialekt, /g,'. Schreibe im Dialekt, ')
    .replace(/^(?:Ich )?Möchte nur wissen,? (warum|weshalb|wieso) /i,'Ich möchte nur wissen, $1 ')
    .replace(/, nichts machen\.?$/i,'. Nimm keine Änderungen vor.')
    .replace(/\b(Morgen|MORGEN) (fällt|findet|entfällt|beginnt|ausfällt|stattfindet)\b/g,'morgen $2')
    .replace(/\b(Erkläre mir|Zeige mir|Bitte prüfe|Prüfe) (wie|warum|wieso|ob|wo) /g,'$1, $2 ')
    .replace(/\b(neu|anders|selber|jetzt) Schreiben\b/g,'$1 schreiben')
    .replace(/\b[Ee]-[Mm]ail\b/g,'E-Mail')
    .replace(/^Schreibe E-Mail an /,'Schreibe eine E-Mail an ')
    .replace(/(an die (?:Klasse|Gruppe|Abteilung)) (der|die|das) /i,(_,x,y)=>x+'. '+cap(y)+' ')
    .replace(/, schreibs? (?:easy|locker), nicht formell/i,'. Schreibe locker und ungezwungen')
    .replace(/(,? )(?:[Mm]ach es|[Mm]ach das) aber nicht selbst ich brauche /g,'. Ich brauche für die eigene Bearbeitung ')
    .replace(/\.\. Ich brauche /g,'. Ich brauche ')
    .replace(/\b(?:[Ii]ch gebe|[Ii]ch schicke) (?:dir )?einen (?:slopp?i|sloppy|rohen|schlechten) Prompt ein und du gibst einen (?:perfekten|besseren) Prompt aus\.?$/i,'Überarbeite den Prompt, den ich dir als Nächstes gebe, bis er als eindeutiger Auftrag einsetzbar ist.')
    .replace(/\b(?:nur )?einen Tipp wie /g,m=>m.replace(' wie ', ', wie '))
    .replace(/\b(keine Lösung) nur /i,'$1, nur ')
    .replace(/\b(Preis|wie viel|was) das drucken von /gi,'$1 das Drucken von ')
    .replace(/, frag nur per Mail was /i,'. Frage nur per E-Mail, was ')
    .replace(/\b(flyern|plakaten|einladungen|etiketten)\b/g,cap)
    .replace(/\b(Foto|Bild) von (einer? .{2,64}), die Haut soll/g,'$1 von $2. Die Haut soll')
    .replace(/^(\d+) Fragen (zu|zum|zur) /i,'Formuliere $1 Fragen $2 ')
    .replace(/(^|[.?!] )Diese (\d+) Bilder mit dem Werkzeug ausbessern\b/g,'$1Ich möchte diese $2 Bilder mit dem Werkzeug ausbessern')
    .replace(/\b(Die .{1,80}) wirken (künstlich|unrealistisch|unecht), mach sie /i,'$1 wirken $2. Gestalte sie ')
    .replace(/\b(realistischer|natürlicher), (die|der|das) (.{1,40}) müssen bleiben\./i,(_,a,b,c)=>a+'. '+cap(b)+' '+c+' müssen erhalten bleiben.')
    .replace(/\b(Die Leute|Die Besucher|Meine Kunden) finden (.+?) nicht, mach das besser\./,'$1 finden $2 nicht. Erleichtere ihnen den Zugang.')
    .replace(/\b(chf) (?=\d)/gi,'CHF ')
    .replace(/\bwirs (prüfen|bearbeiten|anpassen|ändern|heute|morgen|gratis|zeitnah)\b/gi,'wir es $1')
    .replace(/\bBitte Mail, dass /g,'Schreibe eine E-Mail und erkläre, dass ')
    .replace(/, nicht sagen, dass /g,'. Sage nicht zu, dass ')
    .replace(/\bVersand übernehm(?:e)? ich\b/g,'Ich übernehme den Versand')
    .replace(/\b(Was zahlt [^.!?]+)\.$/,'$1?')
    .replace(/^Bräuchte eine Website /i,'Erstelle eine Website ')
    .replace(/, Leute müssen (.{0,42})sehen wo /g,'. Man muss $1sehen, wo ')
    .replace(/\bund obs offen hat/g,'und ob wir geöffnet haben')
    .replace(/\b(?:Könntest|Kannst) (?:beim|im) PDF (nur )?schauen ob /gi,(_,limit)=>'Prüfe im PDF '+(limit||'')+', ob ')
    .replace(/ +, ob /g,', ob ')
    .replace(/, ob genug Anschnitt ist\?/g,', ob der Anschnitt ausreicht.')
    .replace(/\b(?:Zieh|Hol) mir die wichtigsten (Zahlen|Kennzahlen) aus /g,'Entnimm die wichtigsten $1 aus ')
    .replace(/\bHab (ihn|sie|es) grad nicht da\b/gi,'Ich habe $1 gerade nicht zur Hand')
    .replace(/\b(verhalten|bewegen) wenn /g,'$1, wenn ')
    .replace(/\b(?:Kannst|Könntest) das (glaubwürdig|natürlich) machen, sonst bitte nichts am Gesicht machen\b/i,'Lass es $1 wirken und verändere das Gesicht sonst nicht')
    .replace(/\b(Anzahl|[0-9]+) Prüfungsfragen für (.{0,64}) mit Lösungen, brauche keine Lektion\b/i,'$1 Prüfungsfragen für $2 mit Lösungen. Verzichte auf einen Lektionsplan')
    .replace(/Pass sonst (?:ja |bitte )?nichts an\.?$/i,'Lass alle anderen Inhalte und das Layout unverändert.')
  ).join('');
  if(protectedText.some(original=>!a.includes(original) && !(/^(?:0815|08\/15)$/.test(original) && /(?:nicht|nid|nöd|ned) (?:so )?(?:0815|08\/15)\b/i.test(raw)))) return raw;
  if(!a.trim()||a.trim().length<3)return raw;
  return a;
}
