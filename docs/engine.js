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
const price = /offert\w*|preisvorschlag|kostenvoranschlag|kalkulat|angebot (?:für|an|erstellen)|angebot (?:über|schreiben)|was (?:soll|kann) ich .*verlangen|was kostet|budgetier/;
const preflight = /pre[- ]?flight|druckfertig|druckreif|beschnitt|druckdaten|druckvorstufe|farbauftrag|tonwert|schriften .*eingebettet|pdf\s?\/[xX]|überdruck|auflösung .*reich|anschnitt|trimbox|ausgabeprofil|druckfähig/;
const checking = /prüf|check|kontroll|analys|fehl[et]|preflight|druckfertig|druckfähig|druckreif|reicht|stimmt|pass[et]n?.*druck|gut zum druck|pre-flight/;

export function infer(source) {
  const original = norm(stripWrapper(source));
  const s = original.replace(omission,' ').replace(protectedNoun,' ').replace(/\s+/g,' ');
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
  if (/(?:plane?|planen|vorschlag).{0,36}(reise|urlaub|ferien|ausflug|wochenende|veranstaltung|woche|tour|ferien|geburtstag|wanderung|tagesablauf)|zeitplan|projektplan|schichtplan|reiseplan/.test(s) && !/unterricht|lektion|bild (?:von|zu)/.test(s)) return 'plan';
  if (/aus .{0,30}(bild|foto|aufnahme).{0,28}(?:film|clip|video)|bild (?:soll|zum) .{0,20}lebendig|bild (?:animieren|zum leben)|(?:foto|bild) (?:in bewegung|in einen film)|(?:animier\w*) (?:das|dieses|mein) (?:bild|foto)/.test(s)) return 'photoMotion';
  if (/sag .{0,20}was .*verbessern|schau .*an.{0,25}was |was (?:würdest|könntest|sollte) .{0,35}(?:verbessern|ändern)|wo (?:siehst|ist) .{0,22}(?:potential|potenzial|schwächen)|mach eine kritik/.test(s)) return 'feedback';
  if (/kontaktformular|terminanfrage|navigationsmenü/.test(s)&&!/nicht|kaputt|falsch|fehler|geht |klick|defekt/.test(s)) return 'site';
  if (photo && /bild (?:schöner|schärfer|wärmer|heller|besser|optimieren)|schatten (?:stört|weg|passt)|foto (?:schöner|besser)|weg damit|fleck entfernen|haut (?:wie|glatt)|licht (?:passt|ändern)|fotomontage|falscher schatten/.test(s)) return 'retouch';
  if (/lettershop|lehrjahr|lernende[ns]? |schüler|klasse unterricht|unterricht\w* vorbereiten|beibringen|lehrmittel|muss .{0,60} (?:erklären|unterrichten)/.test(s) && !/erklär(?:e)? mir|lerne|für (?:meine|die) prüfung|als schüler/.test(s)) return 'teach';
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
  if (/nur (?:den |das |die )?(?:hintergrund|bild|foto|gesicht|haar|mütze|schatten)|retuschi|freistell|montage|aufgesetzt|aufgeklebt|haaransatz|pickel|hautton/.test(s) && !/video|animation|bewegu/.test(s)) return 'retouch';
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
    add(/bäck|brot|teig|backstube|küche|koch\b/, 'Zeige einen glaubwürdigen Arbeitsschritt mit der dazugehörigen Handhaltung. Spuren auf der Arbeitsfläche ergeben sich aus genau diesem Schritt.');
    add(/glas|flasche|honig|flüssig/, 'Durch das Glas verändert sich der Hintergrund an den gekrümmten Rändern. Halte Füllstand, Materialstärke und Lichtbrechung stimmig.');
    add(/stoff|kleid|shirt|bügel/, 'Lass das Gewicht des Stoffes Falten von seinen Auflagepunkten aus bilden. Webstruktur und Nähte folgen diesen Falten.');
    add(/verpackung|produkt|etikett|logo/, 'Lass Logos und Beschriftungen am Original. Erzeuge bei vorhandenem Produktfoto nur die benötigte Umgebung neu.');
    add(/(?:gleiche|mehrere|serie|kampagne)/, 'Nutze ein freigegebenes Leitbild und beschreibe Brennweite, Licht und Farbcharakter für alle Motive gleich.');
    add(/druck|flyer|plakat|broschüre|inserat/, 'Plane den Ausschnitt samt Beschnitt und genügend Platz für echten Satz im Layout. Prüfe die Pixelmasse in der späteren Ausgabegrösse.');
  }
  if(k==='site'||k==='shop'||k==='layout'||k==='transfer') {
    add(/(?:menü|navigation) .*?(?:nervt|übersicht|klar|ordnen)/,'Zeige die wichtigsten Ziele direkt, gib ihnen eindeutige Namen und halte die aktuelle Position sichtbar.');
    add(/kleid|shirt|stoff|bügel/,'Sorge dafür, dass Farbe, Grösse und Bild zum ausgewählten Kleidungsstück gehören. Bei hängender Kleidung gehen die Falten von den Auflagepunkten aus.');
    add(/zutat|eistee/,'Mache bei jedem Schritt sichtbar, was neu dazugekommen ist. Lass Schrift hinter dem Glas von der Füllung optisch gebrochen erscheinen.');
    add(/bäck|müsl|brot|glace|konditor|honig|manufaktur/, 'Verbinde ein sichtbares Detail der Herstellung mit dem fertigen Produkt. Zeige direkt daneben, wie und wo es erhältlich ist.');
    add(/restaurant|café|cafe\b|speisekarte|gasthof|pizzeria/, 'Mache aktuelle Öffnungszeiten, Speisekarte und Weg mit einem Griff erreichbar. Verwende bei fehlenden Angaben keine erfundenen Tagesangebote.');
    add(/künstlerin|galerie|malerei|portfolio/, 'Gib ausgewählten Arbeiten genügend Raum und führe vom einzelnen Werk direkt zur passenden Anfrage.');
    add(/coiffeur|friseu|praxis|termine? buchen|massage/, 'Führe von der passenden Leistung zur Terminwahl. Mache Dauer und Verfügbarkeit mit echten Angaben sichtbar.');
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
  if(k==='interaction'||k==='space'||k==='site'){
    add(/ball|fällt|hüpft|abprall|springt .*hoch/, 'Beschleunige den Körper im Fall durch die Schwerkraft. Beim Aufprall verliert er Energie. Jeder folgende Sprung wird niedriger, bis der Körper aufliegt.');
    add(/biene|vogel|flieg|flug/, 'Lass den Flug in Kurven einlenken. Die Geschwindigkeit sinkt vor engeren Kehren, der Körper folgt der Flugrichtung. Verhindere Sprünge beim Richtungswechsel.');
    add(/wasser|teich|welle|flüssig|glas/, 'Verforme das sichtbare Motiv hinter der Oberfläche über Lichtbrechung. Bei Wasser sollen sich Wellen überlagern und mit abnehmender Energie auslaufen.');
    add(/scroll/, 'Kopple die Position an den natürlichen Scrollfortschritt. Spiele die Bewegung beim Zurückscrollen in umgekehrter Richtung ohne Sprung ab.');
    add(/ruckel|hakt|stotter|springt/, 'Ermittle an der auffälligen Stelle, ob die Ursache in ungleichen Bildzeiten oder im Bewegungsverlauf selbst liegt. Belege den Unterschied vor dem Umbau.');
  }
  if(k==='pdf'||k==='print'){
    add(/beschnitt|anschnitt|randabfallend/, 'Vergleiche Endformat und Beschnittzugabe an allen vier Kanten. Prüfe, ob die randabfallenden Objekte den geforderten Bereich wirklich abdecken.');
    add(/bildauflösung|ppi|pixel|unscharf/, 'Ermittle die effektive Auflösung je platzierter Bildgrösse. Vergleiche sie mit dem vereinbarten Zielwert für das jeweilige Druckverfahren.');
    add(/flyer|postkarte/, 'Die Vorderseite muss die Idee allein vermitteln. Setze die wichtigsten Fakten so, dass sie beim kurzen Überfliegen erkennbar sind.');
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
  'chli':'etwas','chlii':'etwas','bitz':'etwas','biz':'etwas','bizli':'etwas','öppis':'etwas','nöd':'nicht','nid':'nicht','ned':'nicht','nüt':'nichts','nüd':'nichts','nix':'nichts','nomol':'nochmals','isch':'ist','hesch':'hast','hani':'habe ich','gits':'gibt es','gseht':'sieht','gsehts':'sieht es','gsehnd':'sehen','usgseh':'aussehen','usgseht':'aussieht','sii':'sein','bliibe':'bleiben','glich':'gleich','druffe':'darauf','ruppig':'ruckartig','eifach':'einfach','uf':'auf','ganzä':'ganzen','guet':'gut','gäge':'gegen','zäme':'zusammen','gseh':'sehen','dä':'der','dini':'deine','dis':'dein','üsi':'unsere','üs':'uns','gärn':'gerne','villicht':'vielleicht','machsch':'machst','machemer':'machen wir','gibsch':'gibst','han':'habe','hüt':'heute','schnäll':'schnell',
  'pls':'bitte','bitteee':'bitte','bittte':'bitte','schrib':'schreib','schriib':'schreib','meh':'mehr','besserä':'besser','ächt':'echt','sauguet':'sehr gut','echtär':'echter','chunsch':'kommst','sach':'Sache','chunde':'Kunden','aafrag':'Anfrage','zviel':'zu viel','grösserä':'grösser','buech':'Buch','poscht':'Post','zäit':'Zeit','morn':'morgen','turnfäscht':'Turnfest','mues':'muss','mer':'man','ischs':'ist es','gwüsst':'gewusst','gradmal':'gleich','föteli':'Foto','müetzi':'Mütze','müzze':'Mütze','usgsehn':'aussehen','farb':'Farbe','zruck':'zurück','brot':'Brot','produnkt':'Produkt'
}));
const special=/(https?:\/\/[^\s]+|[^\s@]+@[^\s@]+|«[^»]*»|„[^“]*“|“[^”]*”|"[^"]*"|(?:\x60[^\x60]*\x60)|\b[\w-]+\.(?:com|ch|de|org|js|html|py|md|css|mp4|txt|ai|pdf|jpg|png|indd|docx|psd|xlsx|svg)\b)/gi;
function smooth(v) {
  return v.split(special).map((p,i)=>i%2?p:p
      .replace(/(?<!\p{L})(?:äs|es|n) (?=logo|bild|pdf|foto|video|foti|programm)/giu,'ein ')
      .replace(/\b(?:s |ds )(?=mehl|wasser|papier|problem|buch|licht)/gi,'das ')
      .replace(/\b(?:de|dr) (?=ball|flug|hintergrund|kunde|schatten|titel|text|flyer)/gi,'der ')
      .replace(/\b(?:mach|machs) (?:es |das )?natürlicher/gi,'mach die Bewegung natürlicher')
      .replace(/\bi (?:bruche?|bruuch|brauche?)\b/gi,'ich brauche')
      .replace(/\bi (?:ha|han|habe)\b/gi,'ich habe')
      .replace(/\bi (?:wott|will|möcht)\b/gi,'ich möchte')
      .replace(/\b(?:e|ä|en|ne|ne[n]?|ei) (?=webs|homepage|hompage|mail\b|idee|skizze|bäckerei|seite\b|brand\b|app\b|offerte|m[üu]tz|firma|brosch|shopseite)/gi,'eine ')
      .replace(/\b(?:en|n|e|nen) (?=flyer|shop\b|brief|film\b|text|plan\b|kunden\b|fleyer|logoentwurf|betrieb)/gi,'einen ')
      .replace(/\b(?:n|es|e|en|ä) (?=bild|logo|pdf|video|foto|foti|programm)/gi,'ein ')
      .replace(/\bf(?:ü|ue?)r (?:en|e|ä|en chline) (?:beck|b[eä]ckerei|b[eä]ck)\b/gi,'für eine Bäckerei')
      .replace(/\bf(?:ü|ue?)r (?:min|mini) (?:beck|b[eä]ckerei|b[eä]ck)\b/gi,'für meine Bäckerei')
      .replace(/\b(?:web siite|web site|web seite|websii?te)\b/gi,'Website')
      .replace(/\b(?:d|di) (?=biene|mütze|farb|seite\b|website|schrift|app\b)/gi,'die ')
      .replace(/\b(?:s|ds) (?=foto|bild|logo|pdf|wasser)/gi,'das ')
      .replace(/\b(?:z|zuu) (?=gross|hell|grell|chli\b|lang|klein|dunkel)/gi,'zu ')
      .replace(/(?<!\p{L})\p{L}{2,}(?!\p{L})/gu,w=>spell.get(w.toLowerCase())||w)
      .replace(/\b(?:us\b|uus\b)(?=[.!,? ]|$)/g,'aus')
      .replace(/\b(?:foti|fotgi)\b/gi,'Foto')
      .replace(/\b(?:(?:mini|meini) (?=bäckerei|website|firma|seite))/gi,'meine ')
  ).join('');
}

const nouns='website bild logo flyer farbe hintergrund text schule bäckerei biene wasser shop idee zeichen marke plakat programm daten bildschirm kunde kunden seite druckerei broschüre coiffeur kaffee kaffeetasse speisekarte produkt verpackung pralinen fehler titel fotos foto mütze bezug fassung vorlage film video verfolgung animation schatten gesicht gesichter druckdaten verein einladung kerze offerte auftrag termin termine zeit morgen preis preise anfrage unterricht druck terminplanung buchhandlung ticket navigation menü restaurant unterlagen lehrperson klasse magazin geschäftsbericht unternehmen visitenkarte gartenbauer montag dienstag mittwoch donnerstag freitag samstag sonntag januar februar märz april juni juli august september oktober november dezember startseite grösse skizze käse alp bergsee see berge uhr auswahl lampen produktbild kundenmail titelbild brief hochformat querformat poster handwerk bier glas wein honig teamfoto nachricht antwort woche jahre lieferung schrift homepage schriften papier app tipps buch zielgruppe bildschirmfoto katze hund website job plan druck erklärung wunsch möglichkeit tisch schriftzug vorstellung schachtel uhrzeit text newsletter karten geschäft kosten korrekturen zeilen tag arbeitsblatt angebot stunden präsentation workshop glückwunsch zahlen frau mann zug team chef ausbildung prüfung schweiz hand maschine schule schüler lernen unterrichtsmaterial berufsschule feuer speicher kalendar märkte arbeitsvertrag bäcker bildbearbeitung wochen passwort kleider maus ordner pfad arbeit gehalt öffnungszeiten spiel stoff holz schreinerei geschenk beruf honigglas liste kundenanfrage rechnungen rechnung startseite absatz bewerbung farben format preis grössen erfolg farbprofil flyer pdf foto veranstaltung vernis­sage plakate bildqualität auflösung beschnitt bilder produktfoto logoentwurf'.replace(/\u00ad/g,'').split(' ');
const nounsMap=new Map(nouns.map(n=>[n,n.charAt(0).toUpperCase()+n.slice(1)]));
for(const [s,n] of Object.entries({ki:'KI',pdf:'PDF',iphone:'iPhone',mac:'Mac',email:'E-Mail',mail:'Mail',excel:'Excel',wordpress:'WordPress',indesign:'InDesign',instagram:'Instagram',photoshop:'Photoshop',app:'App',html:'HTML',css:'CSS',webseite:'Website',webseiten:'Websites',bildi:'Bild',geschäftsbericht:'Geschäftsbericht',flyer:'Flyer',blender:'Blender',produktfoto:'Produktfoto',webdesign:'Webdesign',schweizerdeutsch:'Schweizerdeutsch',homepage:'Homepage',shopify:'Shopify',verkaufen:'verkaufen',firmenwebsite:'Firmenwebsite'}))nounsMap.set(s,n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const punct=s=>/[.!?:…»"“)\]]$/.test(s)||s.includes('\n')?s:s+'.';
const verbs={mach:'Erstelle',mache:'Erstelle',bastle:'Entwickle',schreib:'Schreibe',bau:'Baue',erstell:'Erstelle',gib:'Gib',gestalt:'Gestalte',generier:'Generiere',schau:'Schau',prüf:'Prüfe',erklär:'Erkläre',änder:'Ändere',formulier:'Formuliere',zeichne:'Zeichne',kontrollier:'Kontrolliere',vergleich:'Vergleiche',hilf:'Hilf',korrigier:'Korrigiere',überarbeite:'Überarbeite'};
const commands={slides:'Erstelle',ideas:'Entwickle',summary:'Erstelle',plan:'Plane',site:'Entwirf und entwickle',interaction:'Gestalte',shop:'Entwickle',program:'Entwickle',mail:'Schreibe',text:'Schreibe',quote:'Erstelle',print:'Gestalte',identity:'Gestalte',box:'Gestalte',picture:'Erstelle',product:'Erstelle',pdf:'Prüfe',study:'Untersuche',feedback:'Beurteile',teach:'Erarbeite',learn:'Erkläre',space:'Modelliere',video:'Erstelle'};
const intent = /^(?:[Ee]rstelle?|[Gg]estalte?|[Kk]annst|[Bb]aue?|[Mm]ache?|[Ss]chreibe?|[Ee]ntwickle?|[Ii]ch (?:brauche?|möchte|will|hätte gern)|[Tt]ext|[Ee]in(?:en|e)? |[Pp]rüfe?|[Ee]rkläre?|[Kk]orrigiere?|[Üü]berarbeite)/;
const convert = s => s.split(special).map((p,i)=>i%2?p:p
  .replace(/(?<![\p{L}\d])\p{Ll}{2,}(?![\p{L}\d])/gu,w=>nounsMap.get(w)||w)
  .replace(/\b(a[0-6])\b/g,x=>x.toUpperCase())
  .replace(/\b(?:nicht|nichts) (?:so )?(?:0815|08\/15)\b/gi,'nicht austauschbar')
  .replace(/\b(?:soll|sollte) (?:nicht |kein )?(?:wie |nach )?(?:KI[- ]?)?(?:slop|sloppig)\b/gi,'soll individuell und glaubwürdig')
  .replace(/(?<!\d)(?<=[.!?] )\p{Ll}/gu, (w,i,v)=>/\d\. $/.test(v.slice(0,i))?w:w.toUpperCase())
  .replace(/ {2,}/g,' ')).join('');
function stripWrapper(raw) {
  const original=String(raw||'').trim();
  const core=original.replace(/^(?:(?:kannst du|könntest du) )?(?:(?:mach[e]?|erstell[e]?|gib|schreib[e]?|bau[e]?|formulier[e]?|ich (?:will|möchte|brauch[e]?))\s+)?(?:(?:mir|bitte|mal|für (?:chatgpt|claude|gemini|codex)) +)*(?:(?:ein(?:en|e)?|den|einen richtig)\s+)?(?:(?:gute[nsm]?|perfekte[nsm]?|besten|bessere[ns]?|starken|sauberen|professionelle[ns]?|ausführlichen|genauen|richtig|richtig guten) +)*(?:ki[- ]?)?prompt(?: für (?:chatgpt|claude|gemini|codex))?(?:\s*(?:dafür|für|zu|damit|um|:|,)\s*|\s+-\s+)/i,'')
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
    .replace(/\b(ich|wir) hab\b/gi,'$1 habe').replace(/\b(ich|wir) find\b/gi,'$1 finde')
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
  const token=/^\s*(?:(?:ich |wir )(?:möchten?|möchte|brauch\w*|will|wollen|hätte(?:n)? gern(?:e)?)|(?:brauche?|suche|hätte gern(?:e)?))\s+(?:gerne? )?(?:noch )?(?:einmal )?/i;
  const object=/^(?:(?:ein(?:en|e)?|das|die|den|mein(?:e|en)?|unsere?)\s+)?(?:neue?s? |modern\w* |schöne?\w* |kleine?\w* |besser\w* |professionell\w* |eigenständig\w* |einfache?\w* )*(?:webs\w*|homepage|landingpage|logo|foto|bild|flyer|produkt\w*|app|anwendung|programm|tool|mail|e-mail|angebot|offerte|einladung|brief|plakat|video|film|reel|broschüre|speisekarte|jahresbericht|postkarte|drucksache|präsentation|arbeitsblatt|unterricht\w*|lektion\w*|tabelle|onlineshop|shop|visitenkarte|verpackung|schachtel|animation|konzept|skizze|text|übersicht|teamfoto|schachtel|faltschachtel|animation|auftritt|geschäftsbrief|brief|präsentation|menükarte|3D[- ]?Modell|food-foto|illustration|produktfoto|landingpage|inserat)\b/i;
  if(!intent.test(t) && !object.test(t)) {
    const fixes=[
      [/(?:die |meine |das )?biene (?:auf (?:der|meiner) website )?(?:bewegt sich (?:zu )?ruckelig|ruckelt(?: zu (?:fest|stark))?)[.!]?$/,'Glätte den Flug der Biene auf meiner Website. Auch in engen Kurven soll die Bewegung kontinuierlich bleiben.'],
      [/^(?:die |meine )?mütze (?:auf dem (?:bild|foto) )?(?:sieht|wirkt) (?:so |noch )?(?:aufgesetzt|aufgeklebt|künstlich)(?: aus)?[.!]?$/,'Arbeite die Mütze im vorhandenen Foto so nach, dass sie natürlich auf dem Kopf sitzt.'],
      [/^(?:die |meine )?(?:web)?seite (?:ist )?(?:so |zu )?(?:unübersichtlich|chaotisch|hässlich)[.!]?$/,'Überarbeite die bestehende Seite so, dass der Blick sofort zum wichtigsten Inhalt und zur passenden Handlung findet.'],
      [/^(?:das |mein )?(?:foto|bild) (?:sieht|wirkt) (?:irgendwie |voll |so |noch |zu )?(?:nach ki|künstlich|unecht|wie plastik)(?: aus)?[.!]?$/,'Überarbeite das vorhandene Bild so, dass es wie eine glaubwürdige Aufnahme vor Ort wirkt.']
    ];
    for(const [m,goal] of fixes)if(m.test(s)&&s.match(m).index===0)return goal;
  }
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
    .replace(/\b(?:machen|bauen|schreiben|erstellen)\s*\?$/i,'');
  return punct(cap(convert(t.trim())));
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
  if (k==='pdf' && /nur (?:den |der |das |die |einmal )?(?:beschnitt|anschnitt)|ausschliesslich .*beschnitt/.test(s))
    return ['Begrenze die Prüfung auf die Beschnittzugabe der gelieferten Druckdatei. Falls keine Datei vorliegt, fordere sie an.','Miss jede Seite einzeln und melde fehlende Druckvorgaben.','Nenne nur die betroffenen Kanten mit Seite, Sollwert, Istwert und Abhilfe.'];
  if (k==='pdf' && /bild|foto/.test(s) && /reicht|gross genug|auf[lö]|genügt|auflösung/.test(s) && !/pdf|beschnitt|schrift/.test(s))
    return ['Ermittle aus den tatsächlichen Pixelmassen die effektive Auflösung im gewünschten Endformat. Rechne einen nötigen Bildausschnitt mit ein.', 'Zeige die Rechnung pro Achse. Berücksichtige das Druckverfahren und den Betrachtungsabstand. Frage nach fehlenden Massen.', 'Gib die maximal nutzbare Druckgrösse für den vereinbarten Zielwert an und begründe, ob das Bild dafür reicht.'];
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
  if(k==='print' && /\bnur\b|rest (?:so )?lassen|genau lassen|unverändert/.test(s))
    return ['Passe den bestehenden Entwurf gezielt an. Lass alle ungenannten Elemente an ihrem Platz.','Erhalte Text, Satzspiegel und Verknüpfungen ausserhalb der gewünschten Änderung.', 'Zeige die betroffene Stelle davor und danach in Originalgrösse. Prüfe, ob die Änderung einen Umbruch oder Überlauf erzeugt.'];
  if(k==='site' && /keine? (?:neue )?seite|nur (?:das|die|den)|lediglich|sonst nichts/.test(s))
    return ['Beschränke die Anpassung auf die beschriebene Stelle der bestehenden Website.','Bewahre alle übrigen Inhalte, Links und Funktionen.', 'Vergleiche die betroffene Stelle vorher und nachher am Handy und am Computer.'];
  if(k==='retouch' && /nur (?:den |das |die )?schatten/.test(s))
    return ['Gleiche den Schatten an die übrigen Lichtquellen und die tatsächliche Auflage des Motivs an.','Korrigiere Richtung, Dichte und Kantenweichheit in einer eigenen Maske.','Prüfe, dass sich ausserhalb der Schattenfläche nichts verändert hat.'];
  if(k==='interaction' && !/scroll|maus|finger|app|website|seite|animat|webgl|canvas/.test(s))
    return ['Halte den sichtbaren Auslöser und die Reaktion des Motivs zeitlich stimmig.',how,'Vergleiche Ausgangslage, stärkste Bewegung und Ausklang im selben Ausschnitt. Achte auf Sprünge.'];
  if(k==='other' && /plan|route|reis|wochenende|ausflug|ferien/.test(s))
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
  if(/(?:alles|text|text[e]?|wortlaut) (?:muss |soll )?(?:unverändert|gleich|bleib|genau so)/.test(s) && /umformul|neu (?:schreiben|texten)|kürz\w* (?:den |die )?text/.test(s)) issues.push('ob der Wortlaut unverändert bleiben oder neu formuliert werden soll');
  if(/schwarz[- ]?weiss|einfarbig/.test(s) && /vierfarbig|bunt|mehrfarbig/.test(s)) issues.push('welche Farbvorgabe für welche Fassung gilt');
  return issues[0]? 'Kläre vor der Umsetzung, '+issues.join(' und ')+'.':'';
}
const paragraphs=xs=>[...new Set(xs.filter(Boolean))].join('\n\n');
export function compose(input) {
  const {source='',topic='',brief=false,keep='',context='',options=[],images=[],literal=false}=input;
  const raw=String(source).trim();
  const kind=Object.hasOwn(topics,topic)?topic:infer(raw);
  const availability=optionsFor(kind,raw);
  if (!raw) return {kind,text:'',choices:availability};
  const s=norm(stripWrapper(raw)).replace(omission,' ');
  let goal=literal?raw:polish(raw,kind);
  const query=targeted(kind,s,plans[kind]);
  const extra=specific(kind,s);
  const exclusive=/\bnur (?:den|die|das|einen|eine|dies|einen? einzigen|ein) |ausschliesslich|sonst nichts|unverändert lassen/.test(s);
  const concise=brief || (raw.length>1000) || /(?:ganz )?kurz und (?:knapp|bündig)|(?:nur |einzige )?(?:einen |den )?(?:betreff|einzig\w* satz)|nur (?:einen?|die) zeile/.test(s);
  const need=conflicts(s);
  const add=availability.filter(t=>options.includes(t.label));
  const parts=extra.slice(0,concise||exclusive?1:2);
  if(kind==='retouch' && /nur (?:den |das |die )?schatten/.test(s)) parts.length=0;
  const explanation=detailLine(s,kind);
  if(kind==='pdf' && /beschnitt/.test(s) && exclusive) parts.length=0;
  let [target,work,check]=query;
  if (kind==='site' && parts.length) {
    target='Zeige im ersten Bildschirm, was der Betrieb anbietet und was Besucher hier tun können.';
    work='Führe die wichtigsten Besucherfragen in einer klaren Navigation zusammen. Verwende nur belegte Angaben und halte den Inhalt am Handy gut lesbar.';
    if(/bäck|brot/.test(s)&&!/termine? online|ausschliesslich|nur /.test(s)){
      target='Eröffne die Seite mit einem konkreten Handgriff aus der Backstube und dem Brot, das daraus entsteht.';
      parts[0]='Zeige auf den ersten Blick das Sortiment, die Öffnungszeiten und den Weg zum Laden.';
      work='Setze auf vorhandene Aufnahmen und echte Angaben. Fehlen Sortiment oder Öffnungszeiten, frage danach, bevor du sie einträgst.';
      check='Teste am Handy, ob sich ein konkretes Brot, die Öffnungszeiten und der Weg zum Laden ohne Suchen finden lassen.';
    }
  }
  if(kind==='other' && raw.length<12 && !/\p{N}/u.test(raw)){
    target='Kläre mit einer kurzen Frage, welches Ergebnis ich mit diesem Stichwort erreichen möchte.';work='';check='Biete mir zwei konkrete, unterschiedliche Richtungen an und warte auf meine Wahl.';
  }
  if(/nur (?:ein(?:en)? |den )?betreff/.test(s) && kind==='mail')parts.length=0;
  if(kind==='text'&&/nur .*?fehler|tippfehler/.test(s))parts.length=0;
  if(/(?:keine|ohne|keinerlei) (?:nachfrage|rückfrage|fragen)/.test(s)) {
    if(work.includes('frage gezielt')) work='Nenne fehlende Angaben als offene Punkte und verwende nur belegte Informationen.';
    target=target.replace('fordere sie an','benenne das als offene Voraussetzung');
  }
  if(/nur (?:einen |den )?betreff/.test(s))work='';
  let focus=goal;
  if(kind==='retouch' && goal.startsWith('Arbeite die Mütze'))target='';
  if(kind==='mail'&&/betreff/.test(s)&&exclusive)work='';
  if(kind==='site' && /kontaktformular/.test(s) && !/website für|website erstellen/.test(s)) {
    target='Gestalte ein kompaktes Kontaktformular mit klaren Feldnamen. Frage nur Informationen ab, die für die Antwort erforderlich sind.';
    work='Zeige fehlende Angaben am jeweiligen Feld und erhalte die bereits eingegebenen Werte. Bestätige eine Zustellung erst nach erfolgreicher Übermittlung.';
    check='Teste am Handy und mit der Tastatur einen leeren, einen ungültigen und einen vollständigen Versuch mit Beispieldaten. Versende keine echte Nachricht.';
  }
  if(kind==='site' && /animation|animiert/.test(s) && !/keine? animation|ohne animation/.test(s)) parts.push('Setze Bewegung dort ein, wo sie das Angebot erklärt. Zeige bei reduzierter Bewegung den vollständigen ruhigen Zustand.');
  if(kind==='mail' && /nicht absenden|nur text/.test(s))check='Gib nur den Wortlaut aus.';
  if(/(?:noch )?nichts ändern|keine änderung|nur (?:anschauen|analysieren|an(?:sehen|schauen)|beurteilen|prüfen|empfehlungen)|noch nicht (?:umsetzen|ändern)/.test(s) && !oneOf(kind,['pdf','security','feedback','study'])){
    target='Beurteile den aktuellen Stand ausschliesslich anhand der Vorgaben. Lass sämtliche Dateien und Inhalte unverändert.';
    parts.length=0;work='Erkläre die auffälligste Stelle, ihre konkrete Wirkung und eine mögliche Verbesserung.';check='Gib nur deine Einschätzung und die offenen Punkte aus.';
  }
  if(kind==='site'&&/farbwechsel|farbauswahl|farbe .*wechsel/.test(s))parts.push('Ein Farbwechsel aktualisiert auch die Abbildung des gewählten Produkts.');
  if(/in (?:englisch|english)|auf englisch|english prompt/.test(s) && !/englisch/.test(goal.toLowerCase())) focus+=' Verfasse das Ergebnis auf Englisch.';
  const settings=[context.trim() && 'Einsatz und Zielgruppe\n'+context.trim(),keep.trim() && 'Verbindlich beibehalten\n'+keep.trim(), imageNote(images,kind)];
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
  const details=specific(k,s).slice(0,2);
  let instruction=details.join(' ')||targeted(k,s,plans[k])[0];
  if(s.includes('nur ') && details.length===0) instruction='Beschränke die Anpassung genau auf den genannten Bereich.';
  if(/(?:nichts|noch nicht) (?:ändern|umsetzen)|nur (?:bewerten|prüfen|beurteilen)/.test(s)) instruction='Zeige nur die Befunde und mögliche Ursachen. Warte vor Änderungen auf meine Entscheidung.';
  const target=keep.trim()? 'Behalte Folgendes unverändert\n'+keep.trim():'Lass alles, was von dieser Korrektur unabhängig ist, unverändert.';
  const im=imageNote(images,k);
  return paragraphs(['Korrektur am vorhandenen Ergebnis\n'+polish(note,k), 'Der bisherige Auftrag gilt weiter, soweit die Korrektur ihn nicht ersetzt.\n'+previous.trim(),target,im&&!previous.includes(im)?im:'',instruction,
    'Prüfe nach der Korrektur den genannten Punkt und vergleiche die betroffenen Stellen mit der vorherigen Fassung. Benenne ungeprüfte Punkte.']);
}

// Eigennamen, Zahlen und fest vorgegebene Textstellen werden vor dem Umschreiben gesichert.
for(const n of 'Aufträge Lieferdatum Hotel Leute Hinweis Anfrage Grillabend Menschen Anrede Kurs Licht Dose Burger Betrieb Muster Auftritt Liefertermin Auswahl Briefing Abholung Haus Budget Oberfläche Druckerei Betrieb Marketing Ansicht Erscheinungsbild Webshop Büro Firma Tür Typ Lehrjahr Offerte Deckel Ware Schriften Sicherheitsprüfung Unterschied Beschriftung Betreff Vertretung Chef Umsatz Clips Clip Fassung Porträt Rechner Teilnehmer Eingang Reise Kontrolle Verpackungen Preise Velowerkstatt Radio Visitenkarten Bäckerei Gestaltung Aussenansicht Anmeldefrist Newsletter Gärtner Turnverein Hundeschule Yogaschule Musikschule Werkstatt Schreiner Termin Preisunterschied Farbunterschied Nachlass Rückmeldung Handy Webseite Zugreise Datei Bildschirm Ecke Überschrift Video Papier Goldfolie Weinglas Faltblatt Lieferschein Unterschiede Haut Eistee Bereiche Übergänge Klick Zutat Wort Teich Team Ball Menü Foto Grösse Ausschnitt Schaufenster Flyer Druckerei Folie Mehl Clipart Bücher Haare Wald Adressen Form Film Reel Schriftzug Rot Farbe Übersicht Menü Startseite Licht Glas Schweiz Zürich Luzern Idee Arbeitsprobe Stunden FAQ Satz Bilder Seiten Reihenfolge Datei Inserat Programmheft Druckerei Ablauf Probefahrt Kontaktdaten Maschine Titel Flyer Instagram Seiten Workshop Menü Ergebnis Nachhaltigkeit Saal Platz Tisch Raum Projekt Hintergrund Berechnung Mundart Veränderungen Kunde Bildschirm Excel-Formel Einladung Ausdruck Offertanfrage Finger Anfrage Feste Wein Kosten Zeitpunkt Etikett Handout Bestätigung Mitarbeiter Buchhaltung Künstlerin Studiolicht Illustrator Farbe Schulklasse Stempel Programm Koch Architekturbüro Programmheft Mängel Zeichen Antwort Fehler Linie Dossier Schulung Produktbild Anfragen Preis Geschäftsleitung Event Schilder Werkstatt Ort Film Konzept Restaurant Tisch Kunde Google InDesign Nachkalkulation Logoentwurf Projektdaten Untertitel Velogeschäft Seite Dorfmarkt Schriftgrad Konzert Saal Platz Buchhandlung Name Datum Kundensicht Illustration Kontaktformular Licht Logo Raum Taschen Honig Zubehör Müsliproduzenten Bügel Ziegenkäserei Sommerfest Quartierfest Theater Bestellungen Maske Bilder Schriftarten Kalender Format Lebenslauf Architektur Stand Schatten Verein Flyer Agentur Kantine Kennzahlen Schreiben Sportverein Shop Druckfarben Kurs Arbeiten Vorschläge Ausstellung Schachtel Datum Vortrag Typografie Leistungen Messen Webseite'.split(' ')) if (!nounsMap.has(n.toLowerCase())) nounsMap.set(n.toLowerCase(),n);
function polish(raw,k){
  if(raw.length>630 || /[\n\x60{}]|={2}|\S+@\S+|\w+:\/\//.test(raw))return raw;
  let a=sentence(stripWrapper(raw),k);
  // Wenn keine passende Handlungsform existiert, ist das beobachtete Problem ein ehrlicher erster Satz.
  const protectedText=[...raw.matchAll(/«[^»]*»|„[^“]*“|“[^”]*”|"[^"]*"|\b[\w-]+\.(?:com|ch|de|org|js|html|py|md|css|mp4|txt|ai|pdf|jpg|png|indd|docx|psd|xlsx|svg)\b|(?<!\p{L})[+-]?\d+(?:[’',.:\-/]\d+)*(?:[ \t]?(?:%|CHF|chf|mm|cm|px|pt|dpi|ppi|kg))?/giu)].map(m=>m[0]);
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
    .replace(/^(Wie |Wo |Ist |Reicht |Kann |Was |Womit |Welche |Warum )(.+)\.$/,'$1$2?');
  a=a.split(special).map((str,i)=>i%2?str:clean(str)).join('');
  if(protectedText.some(original=>!a.includes(original) && !(/^(?:0815|08\/15)$/.test(original) && /(?:nicht|nid|nöd|ned) (?:so )?(?:0815|08\/15)\b/i.test(raw)))) return raw;
  return a;
}
