# KI/AI-Netz — Wer hängt in der KI-Branche von wem ab

![Live](https://img.shields.io/badge/Live-cehha79.github.io%2Fki--ai--netz-2f6df6)
![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![Sprachen](https://img.shields.io/badge/Sprachen-DE%20%C2%B7%20EN%20%C2%B7%20TR-2f6df6)
![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-222)
![Build](https://img.shields.io/badge/Build-eigenes%20Skript%2C%20kein%20npm-3fb950)
![Dependencies](https://img.shields.io/badge/Dependencies-0-3fb950)
![Offline](https://img.shields.io/badge/Offline-per%20Doppelklick-3fb950)

Die Website zeigt, welche Firma der KI-Branche von welcher abhängt: Kapital, Maschinen, Fertigung,
Chips, Strom, Rechenzentren, Cloud-Konzerne und Labore als Mosaik in acht Schichten, jede Verbindung mit
Quelle und Datum. Dazu ein Nachschlagewerk zu Anbietern, Modellen, Technik, Wissen und Finanzen,
**in Englisch, Deutsch und Türkisch**. Ein Projekt von **MikaTec**.

> Statische Website in Vanilla HTML, CSS und JavaScript: kein Framework, kein Server, kein npm.
> Die Quellseiten laufen offline per Doppelklick. Für die Veröffentlichung schreibt ein eigenes
> Skript den fertigen Inhalt je Sprache als HTML, damit Suchmaschinen ihn lesen können.

## Ansichten

![Startseite: jede Firma ein farbiger Stein in ihrer Schicht, Größe nach Bedeutung](assets/ansichten/01-start.jpg)

<table>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/14-start-ausfall.jpg" alt="Wer daran hängt: alle Firmen, die an einer gewählten Firma hängen"><br><sub>Wer daran hängt: alle Firmen, die an einer gewählten Firma hängen</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/15-firma.jpg" alt="Firmenseite: von wem eine Firma etwas bekommt und an wen sie etwas gibt"><br><sub>Firmenseite: von wem eine Firma etwas bekommt und an wen sie etwas gibt</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/02-anbieter.jpg" alt="Anbieter: Verzeichnis links, Profil mit Stammdaten, Modellen und Quellen rechts"><br><sub>Anbieter: Verzeichnis links, Profil mit Stammdaten, Modellen und Quellen rechts</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/03-modelle.jpg" alt="Modelle: Katalog mit Filtern und Direktvergleich von bis zu vier Modellen"><br><sub>Modelle: Katalog mit Filtern und Direktvergleich von bis zu vier Modellen</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/04-technik-token.jpg" alt="Technik: wie Text in Token zerlegt wird und was eine Eingabe kostet"><br><sub>Technik: wie Text in Token zerlegt wird und was eine Eingabe kostet</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/05-technik-kontextfenster.jpg" alt="Technik: das Kontextfenster mit Reglern füllen"><br><sub>Technik: das Kontextfenster mit Reglern füllen</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/06-technik-attention.jpg" alt="Technik: worauf ein Wort im Satz achtet"><br><sub>Technik: worauf ein Wort im Satz achtet</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/07-technik-embeddings.jpg" alt="Technik: Bedeutung als Zahlen, mit Karte der Wörter"><br><sub>Technik: Bedeutung als Zahlen, mit Karte der Wörter</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/08-technik-rag.jpg" alt="Technik: nachschlagen vor der Antwort (RAG)"><br><sub>Technik: nachschlagen vor der Antwort (RAG)</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/09-wissen-kostenrechner.jpg" alt="Wissen: Kosten einer Aufgabe je Modell"><br><sub>Wissen: Kosten einer Aufgabe je Modell</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/10-finanzen-bewertungen.jpg" alt="Finanzen: Runden und Bewertungen mit Quelle und Datum"><br><sub>Finanzen: Runden und Bewertungen mit Quelle und Datum</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/11-finanzen-geldgeber.jpg" alt="Finanzen: wer in wen investiert"><br><sub>Finanzen: wer in wen investiert</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="assets/ansichten/12-neuigkeiten-zeitachse.jpg" alt="Neuigkeiten: Meldungen auf einer Zeitachse"><br><sub>Neuigkeiten: Meldungen auf einer Zeitachse</sub></td>
    <td width="50%" valign="top"><img src="assets/ansichten/13-methodik-datenstand.jpg" alt="Methodik: Prüfdatum je Datenart und je Anbieter"><br><sub>Methodik: Prüfdatum je Datenart und je Anbieter</sub></td>
  </tr>
</table>

Die Bilder zeigen den Stand vom 30.11.2026. `node werkzeuge/seiten-pruefen.mjs --ansichten` erneuert sie.

## Die neun Bereiche

| Nr. | Bereich | Inhalt |
|---|---|---|
| 01 | Abhängigkeiten | Mosaik der Abhängigkeiten (Strom, Chips und Maschinen, Rechenleistung, Geld): direkt, woher es kommt, wer daran hängt; Einstieg in vier Schritten, Zeitregler, Einzelheiten mit Belegen, alle Firmen, offene Daten |
| 02 | Anbieter | Verzeichnis mit Profil: Kurzporträt, Spitzenmodell, Quellen, offene Angaben |
| 03 | Modelle | Katalog mit Filtern, Direktvergleich von bis zu vier Modellen, Preis und Kontextfenster, Zeitachse |
| 04 | Abos und Limits | Wie viel ein KI-Abo erlaubt, im Bild erklärt: Grundlagen, Vergleich, neun KIs (Claude, ChatGPT, Gemini, Grok, Copilot, Perplexity, Mistral, DeepSeek, Meta AI), Abrechnung und API |
| 05 | Technik | Acht bedienbare Schaubilder: Token, Kontextfenster, Attention, Diffusion, Embeddings, RAG, Agenten und Werkzeuge, MCP |
| 06 | Wissen | API, Kostenrechner, Glossar |
| 07 | Finanzen | Börsengänge, Bewertungen, Geldgeber, Rechenzentren; nur Tatsachen, keine Anlageberatung |
| 08 | Neuigkeiten | Zeitachse und Liste der Meldungen, Änderungsprotokoll der Website |
| 09 | Methodik | Datenherkunft, Datenstand, Pflege, Grenzen |

Dazu kommen eine Seite je Firma des Graphen (`firma.html`) und die Datenschutzseite `datenschutz.html`.

## Grundsätze

- **Quelle und Datum.** Jede Angabe nennt ihre Quelle und ihr Prüfdatum. Was sich nicht bestätigen
  ließ, steht als offen oder als „nicht bestätigt“ da und wird nicht geschätzt.
- **Näherung bleibt Näherung.** Schaubilder, die nicht messen oder rechnen, sind als Näherung oder
  Veranschaulichung gekennzeichnet; jedes nennt die Grenze seiner Darstellung.
- **Fremde Daten bleiben gekennzeichnet.** Angaben aus dem AI Compute Deal Ledger und von Epoch AI
  stehen laut Quelle und sind nicht einzeln nachgeprüft; eine Stichprobe der größten Verträge ist
  vermerkt. Abgeleitetes (etwa der Hersteller eines Chips) ist als abgeleitet benannt.
- **Keine Rangliste, keine Empfehlung.** Die Website bewertet nicht, welches Modell besser ist. Der
  Bereich Finanzen zeigt keine Kurse und empfiehlt nichts.
- **Datensparsam.** Keine Cookies, keine Werbung, kein Profil. Die Website holt ihre Angaben beim
  Öffnen nicht von fremden Diensten. Einziger Zähler ist das cookielose GoatCounter, das nur auf
  der öffentlichen Website lädt.

## Daten

Die Daten liegen getrennt von der Darstellung in `daten/`:

| Datei | Inhalt | Herkunft |
|---|---|---|
| `anbieter.js` | Anbieter mit Kurzporträt, Spitzenmodell, Quellen | von Hand, Websites und Dokumentation der Anbieter |
| `beziehungen.js` | Beteiligungen, Rechenleistung, Übernahmen | von Hand, Firmenmitteilungen und Presse |
| `netz-eigen.js` | Schichten, Zuordnung der Firmen, eigene Verbindungen (Fertigung, Maschinen), Stichprobe | von Hand, Geschäftsberichte und Mitteilungen der Firmen |
| `abhaengigkeiten.js` | der Abhängigkeitsgraph: Firmen, Verbindungen, Belege | per Skript aus dem [AI Compute Deal Ledger](https://www.regardsofwallstreet.com/data/ai-deals) (Regards of Wallstreet, CC BY 4.0), [Epoch AI, Data on AI data centers](https://epoch.ai/data/data-centers) (CC BY 4.0) und den eigenen Angaben; Lizenzangaben in `daten/LIZENZ-netz.txt` |
| `offen/abhaengigkeiten.json`, `.csv` | der Graph zum Herunterladen (CC BY 4.0) | per Skript, wie oben |
| `modelle.js` | Modelle mit Preisen in US-Dollar je 1 Mio. Token | per Skript von [models.dev](https://models.dev) (MIT-Lizenz, Lizenztext in `daten/LIZENZ-models.dev.txt`) |
| `abos.js`, `limits.js` | Abos mit Preisen, Nutzungsgrenzen je KI, Quellen | von Hand, Preis- und Hilfeseiten der Anbieter |
| `finanzen.js` | Börsenstatus, Runden, Kennzahlen | von Hand, Firmenmitteilungen, Pflichtberichte, Presse |
| `glossar.js` | Fachbegriffe | eigene Texte |
| `protokoll.js`, `methodik.js`, `datenschutz.js` | Änderungsprotokoll, Beschreibung der Datenarten, Datenschutzhinweise | eigene Texte |

Übersetzbare Felder liegen als `{ de, en, tr }` vor; der deutsche Text ist die Vorlage. Die
Neuigkeiten haben keine eigene Datei: Sie entstehen aus den übrigen Daten. Umfang und Prüfdatum
jeder Datenart zeigt die Seite Methodik, berechnet aus den Datendateien.

Die Logos in `assets/anbieter/` sind lokal gespeicherte Originalzeichen der Anbieter. Die Rechte
daran liegen bei den Anbietern; die MIT-Lizenz dieses Repositorys gilt für sie nicht.

## Aufbau

```text
ki-ai-netz/
├── index.html, anbieter.html, modelle.html, abos.html, technik.html,
│   wissen.html, finanzen.html, neuigkeiten.html, methodik.html   ← die neun Bereiche
├── firma.html           ← Seite einer Firma des Graphen (firma.html?id=nvidia)
├── datenschutz.html     ← Datenschutzhinweise
├── css/mosaik.css       ← das Erscheinungsbild „Mosaik“
├── js/                  ← Rahmen, Texte und je Seite eigene Skripte
├── daten/               ← die Datendateien
├── werkzeuge/           ← Prüf-, Pflege- und Bauskripte für Node
├── docs/                ← die gebaute Fassung, die GitHub Pages ausliefert (en/, de/, tr/)
├── assets/anbieter/     ← Logos der Anbieter
├── assets/ansichten/    ← Bildschirmfotos für dieses README
├── LICENSE              ← MIT-Lizenz
└── .nojekyll            ← GitHub Pages liefert die Dateien unverändert aus
```

- `js/bereiche.js` beschreibt die neun Bereiche mit ihren Bausteinen, `js/texte.js` die Texte der
  Oberfläche in drei Sprachen.
- `js/rahmen.js` baut auf jeder Seite Leiste, Kopfzeile und Fußzeile und steuert Sprache, Klang
  und Bewegung. Navigation steht links, der Inhalt rechts; gescrollt wird nur im Inhalt.
- Die Seiten binden klassische Skripte ein, keine Module, damit sie auch per `file://` laufen.
- Texte werden nie als HTML eingesetzt, sondern über `textContent`.
- Im Browser gespeichert werden nur drei Einstellungen: Sprache, Klang und Bewegung. Das helle oder
  dunkle Thema folgt der Einstellung des Geräts und wird nicht gespeichert.
- `js/netz.js` liest den Abhängigkeitsgraphen, folgt den Lieferwegen und wiegt die Firmen;
  `js/start.js` baut daraus das Mosaik, die Bänder entstehen erst bei einer Auswahl.

## Lokal ansehen

```bash
git clone https://github.com/Cehha79/ki-ai-netz.git
# index.html im Browser öffnen. Mehr ist nicht nötig.
```

## Prüfen und pflegen

Sechs Skripte helfen bei Pflege und Veröffentlichung. Sie brauchen [Node](https://nodejs.org) ab
Version 22, zwei davon zusätzlich Google Chrome. Die Website selbst braucht nichts davon.

| Befehl | Was er tut |
|---|---|
| `node werkzeuge/pruefen.js` | prüft Gerüst und Daten: drei Sprachen vollständig, Quellen und Datumsangaben vorhanden, Versionszähler auf allen Seiten gleich |
| `node werkzeuge/modelle-holen.js` | holt die Modell-Liste von models.dev, meldet neue und entfallene Modelle und geänderte Preise, schreibt `daten/modelle.js` |
| `node werkzeuge/links.js` | ruft jede Webadresse aus den Datendateien einmal ab und meldet tote Verweise |
| `node werkzeuge/abhaengigkeiten-holen.js` | holt den AI Compute Deal Ledger und die Rechenzentren von Epoch AI, verbindet sie mit den eigenen Angaben, meldet Neues und Entfallenes, schreibt `daten/abhaengigkeiten.js` und `daten/offen/`; mit `--kopie` aus den gespeicherten Kopien |
| `node werkzeuge/bauen.mjs` | baut die veröffentlichte Fassung nach `docs/`: jede Seite je Sprache als fertiges HTML, dazu Sprachverweise, `sitemap.xml` und Feeds; mit `--bilder` auch die Vorschaubilder |
| `node werkzeuge/seiten-pruefen.mjs` | prüft die gebaute Fassung in zwei Breiten auf Überlauf und Fehler und macht Bildschirmfotos; mit `--hell` im hellen Thema |

Nach jeder Änderung an einer Datei in `css/`, `js/` oder `daten/` wird deren `?v=` auf allen
Seiten hochgezählt, die sie einbinden; sonst zeigt der Browser den alten Stand. Der vorgesehene
Prüfrhythmus steht auf der Seite Methodik unter „Pflege“.

## Veröffentlichung

Auslieferung über **GitHub Pages** aus dem Ordner `docs/` des Hauptzweigs. Die Website ist unter
[cehha79.github.io/ki-ai-netz](https://cehha79.github.io/ki-ai-netz/) erreichbar; jede Seite hat eine
eigene Adresse je Sprache (`/en/`, `/de/`, `/tr/`). Vor jeder Veröffentlichung: `node werkzeuge/bauen.mjs`,
dann `node werkzeuge/pruefen.js`.

## Lizenz

Der Quelltext steht unter der MIT-Lizenz (`LICENSE`). Die Modelldaten stammen von models.dev und
stehen ebenfalls unter MIT-Lizenz. Der Abhängigkeitsgraph beruht auf dem AI Compute Deal Ledger
(Regards of Wallstreet) und auf Epoch AI, beide CC BY 4.0, und steht selbst unter CC BY 4.0. Logos und Namen der Anbieter gehören den jeweiligen Anbietern.

---

Konzept und Umsetzung: © **MikaTec** · [www.mika-tec.com](https://www.mika-tec.com)
