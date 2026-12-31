# Better Prompt

[**Web-App öffnen**](https://noruschen.github.io/Better-Prompt-Web/)

Schreib in deinen eigenen Worten, was du brauchst. Better Prompt bereitet daraus einen Auftrag vor, den du bearbeiten und in einen KI-Chat kopieren kannst.

![Seerose und Schriftzug von Better Prompt](docs/art/vorschau.png)

## So geht es

1. Gib einen Satz ein oder probiere eines der Beispiele aus. Unter «Vorgaben ergänzen» kannst du festhalten, was unverändert bleiben soll.
2. Wähle «Prompt erstellen». Wenn die App den falschen Schwerpunkt gewählt hat, ändere ihn direkt über dem Ergebnis. Im Textfeld kannst du jeden Satz selbst bearbeiten.
3. Kopiere den Auftrag in deine KI. Für eine zweite Runde öffnest du «Ergebnis nachbessern» und schreibst dazu, was dich noch stört.

Mit ⌘ + Enter auf dem Mac oder Strg + Enter erstellst du den Prompt auch per Tastatur.

## Wie die Webfassung arbeitet

Die App nutzt lokale Sprachregeln, kleine Wörterbücher und Fachtexte. Sie erkennt unter anderem Aufgaben für Websites, Bilder, Drucksachen, Offerten, Unterricht und Weiterbildung. Sie kann mehrdeutige Angaben missverstehen. Prüfe besonders Namen, Daten, Preise und Verneinungen vor dem Kopieren. «Meinen Wortlaut unverändert übernehmen» bewahrt die gesamte Eingabe im Auftrag.

Die Web-App startet kein KI-Modell und braucht weder Konto noch API-Schlüssel. Sie erstellt einen Textauftrag. Wenn du ihn später in einem anderen Dienst verwendest, gelten dort dessen Konditionen.

Du kannst bis zu zwei Bilder lokal nebeneinander im selben Ausschnitt vergleichen. Die App verwendet deren Abmessungen. Das Motiv beurteilst du selbst. Beim Kopieren wird nur der Prompt übernommen. Die Bilddateien legst du bei deiner KI separat dazu. Für eine Druckprüfung benötigt die ausführende Person oder KI die Datei und die Vorgaben der Druckerei.

## Speicherung

Die App übermittelt Eingaben und Bilder an keinen Dienst. Nur auf deinen Wunsch speichert sie Texte, Vorgaben und ausgewählte Optionen im lokalen Browserspeicher. Das Lesezeichen legt einen Eintrag an. Wenn du eine gespeicherte Fassung bearbeitest und erneut speicherst, bleibt die frühere erhalten. Auf einem gemeinsam genutzten Gerät sind gespeicherte Einträge im gleichen Browserprofil zugänglich.

Es gibt keine geräteübergreifende Synchronisierung. Über «Als Textdatei» kannst du einen Prompt mitnehmen. Beim Laden der Website verarbeitet GitHub Pages die üblichen Zugriffsdaten. [Hinweise zum Hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## Für die Weiterentwicklung

Die statische Website liegt vollständig in `docs/`. Ein lokaler Server genügt. Mit installiertem Python 3 und Node.js kannst du so starten und testen.

```sh
node --test tests/*.test.js
node werkzeuge/aktualisieren.mjs --check
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Öffne danach im Browser die Adresse `http://127.0.0.1:8080/`. Nach Änderungen an JavaScript oder CSS aktualisiert `node werkzeuge/aktualisieren.mjs` die Integritätswerte der Einstiegsdateien. GitHub Pages verwendet den Zweig `main` und den Ordner `/docs`. Für das Projekt sind keine Laufzeitpakete nötig.

## Schriften

Die Website liefert [Figtree](https://fonts.google.com/specimen/Figtree) und [Marcellus](https://fonts.google.com/specimen/Marcellus) lokal aus. Für die Schriftdateien gilt die SIL Open Font License 1.1. [Lizenz für Figtree](docs/fonts/figtree-OFL.txt) · [Lizenz für Marcellus](docs/fonts/marcellus-OFL.txt).
