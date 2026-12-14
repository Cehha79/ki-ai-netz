// Baut die veröffentlichte Fassung der Website in den Ordner docs/.
// Aufruf im Projektordner:
//   node werkzeuge/bauen.mjs            alle Seiten in drei Sprachen
//   node werkzeuge/bauen.mjs --bilder   zusätzlich das Vorschaubild je Sprache
// Das Werkzeug steuert Chrome ohne Fenster über das DevTools-Protokoll, lädt jede Quellseite je
// Sprache, wartet, bis die Skripte den Inhalt aufgebaut haben, und speichert das fertige HTML.
// So steht der Inhalt im HTML und ist auch ohne JavaScript lesbar (Suchmaschinen, Vorschau beim
// Teilen). Im Browser bauen die Skripte die Seite wie gewohnt neu auf.
// Braucht Node ab Version 22 und Google Chrome. Kein npm, keine fremden Pakete.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ziel = path.join(wurzel, "docs");
// Adresse der veröffentlichten Website. Bei einem Umzug auf eine eigene Domain nur hier ändern.
const BASIS = "https://cehha79.github.io/ki-ai-netz/";
const SPRACHEN = ["en", "de", "tr"];
const LOCALE = { en: "en_GB", de: "de_DE", tr: "tr_TR" };
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9337;
const mitBildern = process.argv.includes("--bilder");
const heute = new Date().toISOString().slice(0, 10);

function laden(datei, name) {
  const window = {};
  new Function("window", fs.readFileSync(path.join(wurzel, datei), "utf8"))(window);
  return window[name];
}

const bereiche = laden("js/bereiche.js", "KI_BEREICHE");
const nebenseiten = laden("js/bereiche.js", "KI_NEBENSEITEN") || [];
const umzuege = laden("js/bereiche.js", "KI_UMZUEGE") || [];
const netz = laden("daten/abhaengigkeiten.js", "KI_NETZ");
const netzStand = laden("daten/abhaengigkeiten.js", "KI_NETZ_STAND");

// Jede Seite: Quelle (Datei und Zusatz zur Adresse) und Name der gebauten Datei.
const seiten = [
  ...[...bereiche, ...nebenseiten].map(b => ({ quelle: b.datei, zusatz: "", datei: b.datei })),
  // Jeder Baustein einer Seite mit Reitern bekommt eine eigene Datei; der erste steht auf der Seite selbst.
  ...bereiche.flatMap(b => b.bausteine.filter(x => x.id).slice(1).map(x => ({ quelle: b.datei, zusatz: "#" + x.id, datei: b.datei.replace(".html", "-" + x.id + ".html") }))),
  ...netz.firmen.map(f => ({ quelle: "firma.html", zusatz: "&id=" + encodeURIComponent(f.id), datei: "firma-" + f.id + ".html" }))
];
const adresse = (sprache, datei) => BASIS + sprache + "/" + (datei === "index.html" ? "" : datei);
const geschrieben = new Set();

function schreiben(datei, inhalt) {
  const ort = path.join(ziel, datei);
  fs.mkdirSync(path.dirname(ort), { recursive: true });
  fs.writeFileSync(ort, inhalt);
  geschrieben.add(path.relative(ziel, ort));
}

function ordnerKopieren(name, auslassen) {
  const kopieren = (von, nach) => {
    fs.mkdirSync(nach, { recursive: true });
    for (const eintrag of fs.readdirSync(von, { withFileTypes: true })) {
      if (eintrag.name === ".DS_Store" || (auslassen || []).includes(eintrag.name)) continue;
      const quelle = path.join(von, eintrag.name);
      const ablage = path.join(nach, eintrag.name);
      if (eintrag.isDirectory()) kopieren(quelle, ablage);
      else {
        fs.copyFileSync(quelle, ablage);
        geschrieben.add(path.relative(ziel, ablage));
      }
    }
  };
  kopieren(path.join(wurzel, name), path.join(ziel, name));
}

// ---------- Chrome fernsteuern ----------

const warte = ms => new Promise(fertig => setTimeout(fertig, ms));
let chrome;
let ws;
let laufend = 0;
const offen = new Map();
const ereignisse = new Map();

function cdp(methode, werte = {}) {
  return new Promise((fertig, abbruch) => {
    const nummer = ++laufend;
    offen.set(nummer, antwort => antwort.error ? abbruch(new Error(methode + ": " + antwort.error.message)) : fertig(antwort.result));
    ws.send(JSON.stringify({ id: nummer, method: methode, params: werte }));
  });
}

function einmal(methode, frist) {
  return new Promise((fertig, abbruch) => {
    const zeit = setTimeout(() => abbruch(new Error("Zeit abgelaufen beim Warten auf " + methode)), frist);
    ereignisse.set(methode, werte => {
      clearTimeout(zeit);
      ereignisse.delete(methode);
      fertig(werte);
    });
  });
}

async function chromeStarten() {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), "ki-ai-netz-bau-"));
  chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--remote-debugging-port=" + PORT, "--user-data-dir=" + profil, "--window-size=1600,1000", "about:blank"], { stdio: "ignore" });
  let seite;
  for (let versuch = 0; versuch < 60 && !seite; versuch += 1) {
    try {
      seite = (await (await fetch("http://127.0.0.1:" + PORT + "/json")).json()).find(t => t.type === "page");
    } catch (_) {
      await warte(200);
    }
  }
  if (!seite) throw new Error("Chrome antwortet nicht. Ist Google Chrome installiert?");
  ws = new WebSocket(seite.webSocketDebuggerUrl);
  await new Promise(fertig => ws.addEventListener("open", fertig));
  ws.addEventListener("message", nachricht => {
    const m = JSON.parse(nachricht.data);
    if (m.id && offen.has(m.id)) {
      offen.get(m.id)(m);
      offen.delete(m.id);
    } else if (m.method && ereignisse.has(m.method)) ereignisse.get(m.method)(m.params);
  });
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  // Gebaut und fotografiert wird im dunklen Thema, dem Erscheinungsbild der Website.
  // Ohne Bewegung bauen: Zahlen, die beim Laden hochzählen, stehen so mit ihrem Endwert im HTML.
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }, { name: "prefers-reduced-motion", value: "reduce" }] });
}

async function aufrufen(datei, zusatz, sprache) {
  // Erst auf eine leere Seite: Ändert sich an der Adresse nur der Teil nach #, lädt Chrome sonst nicht neu.
  const leer = einmal("Page.loadEventFired", 20000);
  await cdp("Page.navigate", { url: "about:blank" });
  await leer;
  const geladen = einmal("Page.loadEventFired", 20000);
  await cdp("Page.navigate", { url: pathToFileURL(path.join(wurzel, datei)).href + "?lang=" + sprache + zusatz });
  await geladen;
  // Zwei Bilder abwarten: Danach haben alle Skripte ihren Inhalt eingesetzt.
  await cdp("Runtime.evaluate", { expression: "new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)))", awaitPromise: true });
}

async function auswerten(funktion, werte) {
  const antwort = await cdp("Runtime.evaluate", { expression: "(" + funktion.toString() + ")(" + JSON.stringify(werte) + ")", returnByValue: true, awaitPromise: true });
  if (antwort.exceptionDetails) throw new Error(antwort.exceptionDetails.exception ? antwort.exceptionDetails.exception.description : antwort.exceptionDetails.text);
  return antwort.result.value;
}

// ---------- Läuft in der Seite: macht aus dem aufgebauten Dokument die gebaute Fassung ----------

function abzug(w) {
  const d = document;
  const h = d.documentElement;
  if (h.dataset.fehler) return { fehler: h.dataset.fehler };
  h.lang = w.sprache;
  h.dataset.sprache = w.sprache;
  // Was nur zur Laufzeit gehört, kommt nicht in die gebaute Datei.
  for (const fremd of d.querySelectorAll('script[src^="http"]')) fremd.remove();
  // Gemeinsame Dateien liegen eine Ebene über dem Sprachordner.
  const hoch = wert => /^(https?:|data:|mailto:|#|\.\.\/)/.test(wert) ? wert : "../" + wert;
  for (const e of d.querySelectorAll("script[src]")) e.setAttribute("src", hoch(e.getAttribute("src")));
  for (const e of d.querySelectorAll('link[rel="stylesheet"][href]')) e.setAttribute("href", hoch(e.getAttribute("href")));
  for (const e of d.querySelectorAll("img[src]")) e.setAttribute("src", hoch(e.getAttribute("src")));
  for (const e of d.querySelectorAll("image[href]")) e.setAttribute("href", hoch(e.getAttribute("href")));
  for (const e of d.querySelectorAll('a[href^="daten/"], a[href^="assets/"]')) e.setAttribute("href", hoch(e.getAttribute("href")));
  // Die Adresse der Seite steht im Dateinamen; ein Rest aus der Quelladresse würde sie überstimmen.
  // Verweise auf Firmenseiten zeigen auf die gebauten Dateien.
  for (const e of d.querySelectorAll('a[href^="firma.html?id="]')) e.setAttribute("href", "firma-" + decodeURIComponent(e.getAttribute("href").slice(14)) + ".html");
  // Angaben für Suchmaschinen und für die Vorschau beim Teilen.
  const kopf = d.head;
  const beschreibung = d.querySelector('meta[name="description"]').content;
  const neu = (marke, werte) => {
    const knoten = d.createElement(marke);
    for (const [name, wert] of Object.entries(werte)) knoten.setAttribute(name, wert);
    kopf.append(d.createTextNode("  "), knoten, d.createTextNode("\n"));
  };
  neu("link", { rel: "canonical", href: w.adressen[w.sprache] });
  for (const [sprache, ort] of Object.entries(w.adressen)) neu("link", { rel: "alternate", hreflang: sprache, href: ort });
  neu("link", { rel: "alternate", hreflang: "x-default", href: w.ohneSprache });
  neu("link", { rel: "alternate", type: "application/atom+xml", title: "KI/AI-Netz", href: w.feed });
  neu("meta", { property: "og:type", content: "website" });
  neu("meta", { property: "og:site_name", content: "KI/AI-Netz" });
  neu("meta", { property: "og:title", content: d.title });
  neu("meta", { property: "og:description", content: beschreibung });
  neu("meta", { property: "og:url", content: w.adressen[w.sprache] });
  neu("meta", { property: "og:locale", content: w.locale });
  neu("meta", { property: "og:image", content: w.bild });
  neu("meta", { property: "og:image:width", content: "1200" });
  neu("meta", { property: "og:image:height", content: "630" });
  neu("meta", { name: "twitter:card", content: "summary_large_image" });
  neu("meta", { name: "theme-color", content: "#0a0b08" });
  if (w.daten) {
    const angaben = d.createElement("script");
    angaben.type = "application/ld+json";
    angaben.textContent = JSON.stringify(w.daten.map(eintrag => Object.assign({}, eintrag, eintrag["@type"] === "Dataset" ? { description: beschreibung } : {})));
    kopf.append(d.createTextNode("  "), angaben, d.createTextNode("\n"));
  }
  return { html: "<!doctype html>\n" + h.outerHTML + "\n", titel: d.title };
}

// Läuft auf der Neuigkeitenseite: liefert die jüngsten Meldungen für den Feed.
function meldungenLesen() {
  return window.Meldungen.liste().slice(0, 40).map(m => ({ datum: m.datum, text: m.text, firmen: m.firmen, quelle: m.quelle ? m.quelle.url : "" }));
}

// ---------- Dateien außerhalb der Sprachordner ----------

const maskieren = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Seite ohne Sprache: leitet zur gespeicherten oder zur Sprache des Browsers weiter und nennt
// alle drei Fassungen als gewöhnliche Verweise. Alte Adressen (anbieter.html, ?lang=tr) bleiben so gültig.
function weiche(datei, titel) {
  const pfad = sprache => sprache + "/" + (datei === "index.html" ? "" : datei);
  const namen = { en: "English", de: "Deutsch", tr: "Türkçe" };
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + maskieren(titel) + "</title>",
    '  <link rel="canonical" href="' + adresse("en", datei) + '">',
    ...SPRACHEN.map(s => '  <link rel="alternate" hreflang="' + s + '" href="' + adresse(s, datei) + '">'),
    '  <link rel="alternate" hreflang="x-default" href="' + BASIS + (datei === "index.html" ? "" : datei) + '">',
    "  <style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#0a0b08;color:#d8dbc9;font:16px/1.6 system-ui,sans-serif}main{padding:24px;text-align:center}a{color:#ffb000;margin:0 10px}h1{font-size:20px;letter-spacing:1px}</style>",
    "  <script>",
    "    // Sprache: aus der Adresse (?lang=), sonst die zuletzt gewählte, sonst die des Browsers, sonst Englisch.",
    "    (function () {",
    '      var sprachen = ["en", "de", "tr"];',
    '      var wahl = new URLSearchParams(location.search).get("lang");',
    '      try { if (sprachen.indexOf(wahl) < 0) wahl = localStorage.getItem("kiatlas-lang"); } catch (fehler) { wahl = null; }',
    '      if (sprachen.indexOf(wahl) < 0) wahl = (navigator.language || "en").slice(0, 2).toLowerCase();',
    '      if (sprachen.indexOf(wahl) < 0) wahl = "en";',
    '      location.replace(wahl + "/' + (datei === "index.html" ? "" : datei) + '" + location.hash);',
    "    })();",
    "  </script>",
    "</head>",
    "<body>",
    "  <main>",
    "    <h1>KI/AI-Netz</h1>",
    "    <p>" + SPRACHEN.map(s => '<a href="' + pfad(s) + '" hreflang="' + s + '" lang="' + s + '">' + namen[s] + "</a>").join("") + "</p>",
    "  </main>",
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

// Seite eines Bausteins, der umgezogen ist: leitet innerhalb derselben Sprache zur heutigen Seite weiter,
// damit alte Verweise und Suchtreffer nicht ins Leere führen. Sie steht nicht in der Sitemap.
function weiterleitung(sprache, nach) {
  const text = { en: "This page has moved:", de: "Diese Seite ist umgezogen:", tr: "Bu sayfa taşındı:" }[sprache];
  return [
    "<!doctype html>",
    '<html lang="' + sprache + '">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta http-equiv="refresh" content="0; url=' + nach + '">',
    "  <title>KI/AI-Netz</title>",
    '  <link rel="canonical" href="' + adresse(sprache, nach) + '">',
    "</head>",
    "<body>",
    "  <p>" + text + ' <a href="' + nach + '">' + adresse(sprache, nach) + "</a></p>",
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function sitemap() {
  const zeilen = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  for (const seite of seiten) {
    for (const sprache of SPRACHEN) {
      zeilen.push("  <url>", "    <loc>" + adresse(sprache, seite.datei) + "</loc>", "    <lastmod>" + heute + "</lastmod>");
      for (const andere of SPRACHEN) zeilen.push('    <xhtml:link rel="alternate" hreflang="' + andere + '" href="' + adresse(andere, seite.datei) + '"/>');
      zeilen.push("  </url>");
    }
  }
  zeilen.push("</urlset>", "");
  return zeilen.join("\n");
}

function feed(sprache, meldungen, namen) {
  const titel = { en: "KI/AI-Netz: news", de: "KI/AI-Netz: Meldungen", tr: "KI/AI-Netz: haberler" }[sprache];
  const eintraege = meldungen.map((m, nummer) => [
    "  <entry>",
    "    <id>" + BASIS + "meldung/" + m.datum + "/" + m.firmen.join("-") + "/" + nummer + "</id>",
    "    <title>" + maskieren(m.firmen.length === 1 ? (namen.get(m.firmen[0]) || m.firmen[0]) + ": " + m.text : m.text) + "</title>",
    "    <updated>" + m.datum + "T00:00:00Z</updated>",
    '    <link rel="alternate" href="' + adresse(sprache, "neuigkeiten.html") + '"/>',
    m.quelle ? '    <link rel="related" href="' + maskieren(m.quelle) + '"/>' : null,
    "  </entry>"
  ].filter(Boolean).join("\n"));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="' + sprache + '">',
    "  <id>" + adresse(sprache, "neuigkeiten.html") + "</id>",
    "  <title>" + titel + "</title>",
    "  <updated>" + (meldungen[0] ? meldungen[0].datum : heute) + "T00:00:00Z</updated>",
    "  <author><name>KI/AI-Netz</name></author>",
    '  <link rel="self" href="' + BASIS + sprache + '/feed.xml"/>',
    '  <link rel="alternate" href="' + adresse(sprache, "index.html") + '"/>',
    ...eintraege,
    "</feed>",
    ""
  ].join("\n");
}

// ---------- Ablauf ----------

async function lauf() {
  fs.mkdirSync(ziel, { recursive: true });
  ordnerKopieren("css");
  ordnerKopieren("js");
  ordnerKopieren("daten", ["netz-eigen.js"]);
  ordnerKopieren("assets");
  // Ohne --bilder bleiben die vorhandenen Vorschaubilder stehen und gelten als Teil dieses Laufs.
  if (!mitBildern) for (const sprache of SPRACHEN) if (fs.existsSync(path.join(ziel, "assets", "vorschau-" + sprache + ".jpg"))) geschrieben.add(path.join("assets", "vorschau-" + sprache + ".jpg"));
  schreiben(".nojekyll", "");

  await chromeStarten();
  const anbieter = laden("daten/anbieter.js", "KI_ANBIETER");
  const namen = new Map(anbieter.map(a => [a.id, a.kurz || a.name]));
  const datensatz = sprache => [
    { "@context": "https://schema.org", "@type": "WebSite", name: "KI/AI-Netz", url: adresse(sprache, "index.html"), inLanguage: sprache },
    {
      "@context": "https://schema.org", "@type": "Dataset", name: "KI/AI-Netz: dependencies in the AI industry",
      url: adresse(sprache, "index.html"), license: "https://creativecommons.org/licenses/by/4.0/", dateModified: netzStand.erzeugt,
      creator: { "@type": "Organization", name: "MikaTec", url: "https://www.mika-tec.com" },
      isBasedOn: ["https://www.regardsofwallstreet.com/data/ai-deals", "https://epoch.ai/data/data-centers"],
      distribution: [
        { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: BASIS + "daten/offen/abhaengigkeiten.json" },
        { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: BASIS + "daten/offen/abhaengigkeiten.csv" }
      ]
    }
  ];
  let zahl = 0;
  for (const sprache of SPRACHEN) {
    for (const seite of seiten) {
      await aufrufen(seite.quelle, seite.zusatz, sprache);
      const ergebnis = await auswerten(abzug, {
        sprache,
        locale: LOCALE[sprache],
        adressen: Object.fromEntries(SPRACHEN.map(s => [s, adresse(s, seite.datei)])),
        ohneSprache: BASIS + (seite.datei === "index.html" ? "" : seite.datei),
        feed: BASIS + sprache + "/feed.xml",
        bild: BASIS + "assets/vorschau-" + sprache + ".jpg",
        daten: seite.datei === "index.html" ? datensatz(sprache) : null
      });
      if (ergebnis.fehler) throw new Error(seite.datei + " (" + sprache + ") meldet einen Fehler: " + ergebnis.fehler);
      schreiben(path.join(sprache, seite.datei), ergebnis.html);
      zahl += 1;
      if (seite.datei === "neuigkeiten.html") {
        await aufrufen(seite.quelle, seite.zusatz, sprache);
        schreiben(path.join(sprache, "feed.xml"), feed(sprache, await auswerten(meldungenLesen, null), namen));
      }
    }
    if (mitBildern) {
      await cdp("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
      await aufrufen("index.html", "", sprache);
      await warte(600);
      const bild = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 86 });
      schreiben(path.join("assets", "vorschau-" + sprache + ".jpg"), Buffer.from(bild.data, "base64"));
      await cdp("Emulation.clearDeviceMetricsOverride");
    }
    console.log(sprache + ": " + seiten.length + " Seiten");
  }

  const alle = [...bereiche, ...nebenseiten];
  for (const b of alle) schreiben(b.datei, weiche(b.datei, b.id === "start" ? "KI/AI-Netz" : b.name.en + " · KI/AI-Netz"));
  // Aus abos.html#guthaben wird der Name der gebauten Datei: abos-guthaben.html.
  for (const u of umzuege) for (const sprache of SPRACHEN) schreiben(path.join(sprache, u.bereich + "-" + u.baustein + ".html"), weiterleitung(sprache, u.nach.replace(/\.html#(.+)$/, "-$1.html")));
  schreiben("404.html", weiche("index.html", "KI/AI-Netz · 404").replace("<h1>KI/AI-Netz</h1>", "<h1>KI/AI-Netz · 404</h1>").replace(/\n {2}<script>[\s\S]*?<\/script>/, '\n  <meta name="robots" content="noindex">').replace(/href="(en|de|tr)\//g, 'href="' + new URL(BASIS).pathname + "$1/"));
  schreiben("sitemap.xml", sitemap());
  schreiben("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + BASIS + "sitemap.xml\n");

  // Dateien in docs/, die dieser Lauf nicht geschrieben hat, werden nur gemeldet, nie gelöscht.
  const reste = [];
  const suchen = ordner => {
    for (const eintrag of fs.readdirSync(ordner, { withFileTypes: true })) {
      const ort = path.join(ordner, eintrag.name);
      if (eintrag.isDirectory()) suchen(ort);
      else if (eintrag.name !== ".DS_Store" && !geschrieben.has(path.relative(ziel, ort))) reste.push(path.relative(ziel, ort));
    }
  };
  suchen(ziel);
  console.log("Gebaut: " + zahl + " Seiten in " + SPRACHEN.length + " Sprachen nach docs/, dazu " + alle.length + " Weichen und " + (umzuege.length * SPRACHEN.length) + " Weiterleitungen, sitemap.xml mit " + (seiten.length * SPRACHEN.length) + " Adressen, 3 Feeds.");
  if (reste.length) console.log("Nicht von diesem Lauf (von Hand prüfen, nichts gelöscht): " + reste.join(", "));
}

lauf().then(() => 0, fehler => {
  console.error("Abbruch: " + fehler.message);
  return 1;
}).then(async code => {
  try {
    if (ws) await Promise.race([cdp("Browser.close"), warte(1500)]);
  } catch (_) {
    code = code || 0;
  }
  if (chrome) chrome.kill();
  process.exit(code);
});
