// Baut den Abhängigkeitsgraphen und schreibt daten/abhaengigkeiten.js.
// Aufruf im Projektordner:
//   node werkzeuge/abhaengigkeiten-holen.js           holt beide Datensätze aus dem Internet
//   node werkzeuge/abhaengigkeiten-holen.js --kopie   liest die gespeicherten Kopien in werkzeuge/kopien/
// Quellen: AI Compute Deal Ledger (Regards of Wallstreet, CC BY 4.0), Epoch AI „Data on AI data
// centers“ (CC BY 4.0), dazu die eigenen Angaben aus daten/beziehungen.js und daten/netz-eigen.js.
// Das Werkzeug berechnet auch die Lage der Firmen im Schichtenplan; die Website zeichnet nur.
"use strict";

const fs = require("fs");
const path = require("path");

const wurzel = path.join(__dirname, "..");
const kopien = path.join(__dirname, "kopien");
const ziel = path.join(wurzel, "daten", "abhaengigkeiten.js");
const QUELLEN = {
  ledger: { adresse: "https://www.regardsofwallstreet.com/data/ai-deals.json", datei: "ai-deals.json" },
  epoch: { adresse: "https://epoch.ai/data/data_centers/data_centers.csv", datei: "data_centers.csv" }
};
const ausKopie = process.argv.includes("--kopie");

function laden(datei, name) {
  const window = {};
  new Function("window", fs.readFileSync(path.join(wurzel, datei), "utf8"))(window);
  return window[name];
}

async function holen(quelle) {
  const ablage = path.join(kopien, quelle.datei);
  if (ausKopie) return fs.readFileSync(ablage, "utf8");
  const antwort = await fetch(quelle.adresse, { headers: { "User-Agent": "Mozilla/5.0 (Datenabgleich)" } });
  if (!antwort.ok) throw new Error(quelle.adresse + " antwortet mit " + antwort.status);
  const text = await antwort.text();
  fs.mkdirSync(kopien, { recursive: true });
  fs.writeFileSync(ablage, text);
  return text;
}

// Liest eine CSV-Datei mit Anführungszeichen und Zeilenumbrüchen in Feldern.
function csvLesen(text) {
  const zeilen = [];
  let zeile = [];
  let feld = "";
  let inAnfuehrung = false;
  const t = text.replace(/^﻿/, "");
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (inAnfuehrung) {
      if (c === '"' && t[i + 1] === '"') { feld += '"'; i += 1; }
      else if (c === '"') inAnfuehrung = false;
      else feld += c;
    } else if (c === '"') inAnfuehrung = true;
    else if (c === ",") { zeile.push(feld); feld = ""; }
    else if (c === "\n") { zeile.push(feld); zeilen.push(zeile); zeile = []; feld = ""; }
    else if (c !== "\r") feld += c;
  }
  if (feld !== "" || zeile.length) { zeile.push(feld); zeilen.push(zeile); }
  const kopf = zeilen.shift();
  return zeilen.filter(z => z.length > 1).map(z => Object.fromEntries(kopf.map((k, i) => [k, z[i] || ""])));
}

const eigen = laden("daten/netz-eigen.js", "KI_NETZ_EIGEN");
const beziehungen = laden("daten/beziehungen.js", "KI_BEZIEHUNGEN");
const beziehungenStand = laden("daten/beziehungen.js", "KI_BEZIEHUNGEN_STAND");
const anbieter = laden("daten/anbieter.js", "KI_ANBIETER");
const anbieterNach = new Map(anbieter.map(a => [a.id, a]));
const schichtNummer = new Map(eigen.schichten.map((s, i) => [s.id, i]));

function kennung(roh) {
  const sauber = String(roh).replace(/#\w+/g, "").trim().toLowerCase();
  const schluessel = sauber.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return eigen.gleich[sauber] || eigen.gleich[schluessel] || schluessel;
}

const firmen = new Map();
function firma(id, name, schichtVorschlag) {
  if (!firmen.has(id)) {
    const fest = eigen.firmen[id] || {};
    const eintrag = { id, name: fest.name || name, schicht: schichtNummer.get(fest.schicht || schichtVorschlag) };
    if (eintrag.schicht === undefined) throw new Error("Schicht unbekannt für " + id);
    const anbieterId = fest.anbieter || (anbieterNach.has(id) ? id : null);
    if (anbieterId) eintrag.anbieter = anbieterId;
    firmen.set(id, eintrag);
  }
  return firmen.get(id);
}

const kanten = new Map();
function kante(von, nach, art) {
  const schluessel = von + ">" + nach + ">" + art;
  if (!kanten.has(schluessel)) kanten.set(schluessel, { von, nach, art, kreis: false, belege: [] });
  return kanten.get(schluessel);
}

const ausgelassen = { ungenannt: 0, abgeloest: 0, ohneAbnehmer: 0 };
const hostname = adresse => {
  try { return new URL(adresse).hostname.replace(/^www\./, ""); } catch (_) { return adresse; }
};

// ---------- AI Compute Deal Ledger ----------

const LEDGER_SCHICHT = { financier: "kapital", chipmaker: "chips", hardware: "chips", provider: "rechenzentren", hyperscaler: "cloud", ai_lab: "labore" };
const LEDGER_ART = { cloud_services: "rechner", capacity_lease: "rechner", build_contract: "rechner", chip_purchase: "chips", compute_equity: "geld", backstop_guarantee: "geld" };

function ledgerLesen(ledger) {
  const nach = new Map(ledger.entities.map(e => [e.id, e]));
  for (const vertrag of ledger.deals) {
    if (vertrag.status === "superseded") { ausgelassen.abgeloest += 1; continue; }
    const rolle = r => vertrag.parties.filter(p => p.role === r).map(p => p.entity);
    const abnehmer = rolle("buyer");
    const beleg = {
      h: "ledger",
      typ: vertrag.deal_type,
      notiz: String(vertrag.notes || "").slice(0, 240),
      wert: vertrag.value && typeof vertrag.value.amount_usd === "number" ? vertrag.value.amount_usd : null,
      mw: vertrag.capacity && vertrag.capacity.mw_it ? vertrag.capacity.mw_it : null,
      datum: vertrag.announced || null,
      status: vertrag.status,
      quellen: vertrag.sources.map(q => ({ n: hostname(q.url), u: q.url, a: q.type === "primary" ? "primaer" : "presse" }))
    };
    // Ergebnis der eigenen Stichprobe: bestätigte Verträge tragen das Prüfdatum, abweichende keinen Betrag.
    if (eigen.stichprobe.bestaetigt.includes(vertrag.id)) beleg.stichprobe = eigen.stichprobe.geprueftAm;
    if (eigen.stichprobe.abweichend[vertrag.id]) {
      beleg.wert = null;
      beleg.abweichung = eigen.stichprobe.abweichend[vertrag.id];
    }
    if (eigen.hinweise[vertrag.id]) beleg.hinweis = eigen.hinweise[vertrag.id];
    const paare = [];
    for (const lieferant of rolle("provider")) for (const b of abnehmer) paare.push([lieferant, b, LEDGER_ART[vertrag.deal_type]]);
    for (const geldgeber of rolle("financier")) for (const b of abnehmer) paare.push([geldgeber, b, "geld"]);
    if (!paare.length) { ausgelassen.ohneAbnehmer += 1; continue; }
    for (const [von, zu, art] of paare) {
      const a = nach.get(von);
      const b = nach.get(zu);
      if (a.kind === "undisclosed" || b.kind === "undisclosed") { ausgelassen.ungenannt += 1; continue; }
      const vonId = kennung(von);
      const zuId = kennung(zu);
      if (vonId === zuId) continue;
      firma(vonId, a.name, LEDGER_SCHICHT[a.kind]);
      firma(zuId, b.name, LEDGER_SCHICHT[b.kind]);
      const k = kante(vonId, zuId, art);
      k.belege.push(beleg);
      if (vertrag.flags && vertrag.flags.circular) k.kreis = true;
    }
  }
}

// ---------- Epoch AI: Rechenzentren ----------

const VERTRAUEN = { confident: "sicher", likely: "wahrscheinlich", speculative: "spekulativ" };
const RANG = { sicher: 0, ohne: 1, wahrscheinlich: 2, spekulativ: 3 };
// Der Hersteller steht nicht im Datensatz; er ist aus der Bezeichnung des Chips abgeleitet.
const CHIP_HERSTELLER = [[/^(B\d|H\d|A\d|R\d)/, "nvidia", "NVIDIA"], [/^Ascend/, "huawei", "Huawei"]];

function liste(feld) {
  return String(feld).split(",").map(s => s.trim()).filter(Boolean).map(s => {
    const marke = /#(\w+)/.exec(s);
    return { name: s.replace(/#\w+/g, "").trim(), vertrauen: marke ? VERTRAUEN[marke[1]] || "ohne" : "ohne" };
  });
}
const schwaecher = (a, b) => RANG[a] >= RANG[b] ? a : b;

function epochLesen(zentren) {
  for (const z of zentren) {
    const quellen = [...String(z["Selected Sources"]).matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)].slice(0, 3).map(m => ({ n: m[1].slice(0, 70), u: m[2] }));
    const mw = Number(z["Current power (MW)"]) || null;
    const beleg = (rolle, vertrauen, mehr) => Object.assign({ h: "epoch", rolle, rz: z.Name, land: z.Country || null, mw, vertrauen, quellen }, mehr || {});
    for (const b of liste(z.Owner)) {
      const bId = kennung(b.name);
      firma(bId, b.name, "rechenzentren");
      for (const n of liste(z.Users)) {
        const nId = kennung(n.name);
        if (nId === bId) continue;
        firma(nId, n.name, "labore");
        kante(bId, nId, "rechner").belege.push(beleg("nutzt", schwaecher(b.vertrauen, n.vertrauen)));
      }
      for (const e of liste(z["Energy companies"])) {
        const eId = kennung(e.name);
        if (eId === bId) continue;
        firma(eId, e.name, "strom");
        kante(eId, bId, "energie").belege.push(beleg("strom", b.vertrauen));
      }
      for (const g of liste(z.Investors)) {
        const gId = kennung(g.name);
        if (gId === bId) continue;
        firma(gId, g.name, "kapital");
        kante(gId, bId, "geld").belege.push(beleg("geld", b.vertrauen));
      }
      const hersteller = new Map();
      for (const chip of liste(z["All chip types"])) {
        const treffer = CHIP_HERSTELLER.find(([muster]) => muster.test(chip.name));
        if (!treffer || treffer[1] === bId) continue;
        if (!hersteller.has(treffer[1])) hersteller.set(treffer[1], { name: treffer[2], typen: [] });
        hersteller.get(treffer[1]).typen.push(chip.name);
      }
      for (const [hId, h] of hersteller) {
        firma(hId, h.name, "chips");
        kante(hId, bId, "chips").belege.push(beleg("chips", "abgeleitet", { chips: h.typen.join(", ") }));
      }
    }
  }
}

// ---------- Eigene Verbindungen ----------

function eigeneLesen() {
  const SCHICHT = { geld: ["kapital", "labore"], rechner: ["rechenzentren", "labore"], uebernahme: ["labore", "labore"], chips: ["fertigung", "chips"], energie: ["strom", "rechenzentren"] };
  const alle = [
    ...beziehungen.map(b => Object.assign({}, b, { stand: beziehungenStand.geprueftAm })),
    ...eigen.kanten.map(b => Object.assign({}, b, { stand: eigen.geprueftAm }))
  ];
  for (const b of alle) {
    const vonId = kennung(b.von);
    const zuId = kennung(b.nach);
    if (vonId === zuId) continue;
    const name = id => anbieterNach.has(id) ? anbieterNach.get(id).kurz || anbieterNach.get(id).name : id;
    firma(vonId, name(b.von), SCHICHT[b.art][0]);
    firma(zuId, name(b.nach), SCHICHT[b.art][1]);
    const beleg = { h: "eigen", text: b.text, datum: b.datum || null, gesichert: Boolean(b.gesichert), geprueftAm: b.stand, quellen: [{ n: b.quelle.name, u: b.quelle.url }] };
    if (b.art === "uebernahme") beleg.uebernahme = true;
    kante(vonId, zuId, b.art === "uebernahme" ? "geld" : b.art).belege.push(beleg);
  }
}

// ---------- Kreisläufe und Lage ----------

// Kreislauf: Zwischen zwei Firmen fließt Geld als Beteiligung und zugleich eine Lieferung.
function kreiseMarkieren(alle) {
  const paare = art => new Set(alle.filter(art).flatMap(k => [k.von + ">" + k.nach, k.nach + ">" + k.von]));
  const liefer = paare(k => k.art !== "geld");
  const geld = paare(k => k.art === "geld");
  for (const k of alle) {
    const paar = k.von + ">" + k.nach;
    if ((k.art === "geld" && liefer.has(paar)) || (k.art !== "geld" && geld.has(paar))) k.kreis = true;
  }
}

const MASS = { kw: 116, kh: 26, luecke: 9, spalte: 152, randX: 20, randY: 64 };

// Ordnet die Firmen jeder Spalte nach dem Schwerpunkt ihrer Nachbarn, damit sich wenige Linien kreuzen.
function lageBerechnen(alle) {
  const spalten = eigen.schichten.map(() => []);
  for (const f of firmen.values()) spalten[f.schicht].push(f);
  const nachbarn = new Map([...firmen.keys()].map(id => [id, []]));
  for (const k of alle) { nachbarn.get(k.von).push(k.nach); nachbarn.get(k.nach).push(k.von); }
  const platz = new Map();
  for (const spalte of spalten) {
    spalte.sort((a, b) => nachbarn.get(b.id).length - nachbarn.get(a.id).length || a.id.localeCompare(b.id));
    spalte.forEach((f, i) => platz.set(f.id, (i + 0.5) / spalte.length));
  }
  for (let lauf = 0; lauf < 24; lauf += 1) {
    for (const spalte of spalten) {
      const zielWert = new Map(spalte.map(f => {
        const andere = nachbarn.get(f.id).filter(id => firmen.get(id).schicht !== f.schicht);
        return [f.id, andere.length ? andere.reduce((s, id) => s + platz.get(id), 0) / andere.length : platz.get(f.id)];
      }));
      spalte.sort((a, b) => zielWert.get(a.id) - zielWert.get(b.id) || a.id.localeCompare(b.id));
      spalte.forEach((f, i) => platz.set(f.id, (i + 0.5) / spalte.length));
    }
  }
  const hoechste = Math.max(...spalten.map(s => s.length));
  spalten.forEach((spalte, s) => {
    const versatz = (hoechste - spalte.length) * (MASS.kh + MASS.luecke) / 2;
    spalte.forEach((f, i) => {
      f.x = MASS.randX + s * MASS.spalte;
      f.y = Math.round(MASS.randY + versatz + i * (MASS.kh + MASS.luecke));
    });
  });
  return {
    b: MASS.randX * 2 + (eigen.schichten.length - 1) * MASS.spalte + MASS.kw + 44,
    h: MASS.randY + hoechste * (MASS.kh + MASS.luecke) + 24,
    kw: MASS.kw, kh: MASS.kh, spalte: MASS.spalte, randX: MASS.randX
  };
}

// ---------- Offene Daten zum Herunterladen ----------

// Schreibt den Graphen als JSON und als CSV (eine Zeile je Beleg) nach daten/offen/.
function offeneDatenSchreiben(netz, stand) {
  const ordner = path.join(wurzel, "daten", "offen");
  fs.mkdirSync(ordner, { recursive: true });
  const schicht = nummer => netz.schichten[nummer].name.en;
  const offen = {
    name: "KI/AI-Netz: dependencies in the AI industry",
    licence: "CC BY 4.0, https://creativecommons.org/licenses/by/4.0/",
    attribution: [
      "KI/AI-Netz, MikaTec",
      "AI Compute Deal Ledger, Regards of Wallstreet, https://www.regardsofwallstreet.com/data/ai-deals (CC BY 4.0)",
      "Epoch AI, Data on AI data centers, https://epoch.ai/data/data-centers (CC BY 4.0)"
    ],
    note: "Records with origin 'ledger' or 'epoch' are shown as stated by their source and were not verified one by one. Chip makers on 'epoch' records are derived from the chip type. Not investment advice.",
    generated: stand.erzeugt,
    sources_as_of: { ledger: stand.ledger, epoch: stand.epoch, own: stand.eigen },
    layers: netz.schichten.map(s => s.name.en),
    companies: netz.firmen.map(f => ({ id: f.id, name: f.name, layer: schicht(f.schicht) })),
    connections: netz.kanten.map(k => ({
      from: k.von, to: k.nach, type: { energie: "power", chips: "chips", rechner: "compute", geld: "money" }[k.art], circular: k.kreis,
      records: k.belege.map(b => b.h === "ledger"
        ? { origin: "ledger", deal_type: b.typ, amount_usd: b.wert, mw: b.mw, date: b.datum, status: b.status, sources: b.quellen.map(q => q.u) }
        : b.h === "epoch"
          ? { origin: "epoch", role: { nutzt: "user", strom: "power", geld: "investor", chips: "chips" }[b.rolle], data_centre: b.rz, country: b.land, mw: b.mw, confidence: { sicher: "confident", wahrscheinlich: "likely", spekulativ: "speculative", ohne: "unrated", abgeleitet: "derived from chip type" }[b.vertrauen], sources: b.quellen.map(q => q.u) }
          : { origin: "own", text: b.text.en, date: b.datum, checked_at_source: b.gesichert, sources: b.quellen.map(q => q.u) })
    }))
  };
  fs.writeFileSync(path.join(ordner, "abhaengigkeiten.json"), JSON.stringify(offen, null, 1) + "\n");
  const feld = wert => wert === null || wert === undefined ? "" : /[",\n]/.test(String(wert)) ? '"' + String(wert).replace(/"/g, '""') + '"' : String(wert);
  const zeilen = [["from", "to", "type", "circular", "origin", "detail", "amount_usd", "mw", "date", "status_or_confidence", "source"].join(",")];
  for (const k of offen.connections) {
    for (const b of k.records) {
      const detail = b.origin === "ledger" ? b.deal_type : b.origin === "epoch" ? b.role + ": " + b.data_centre : b.text;
      const status = b.origin === "ledger" ? b.status : b.origin === "epoch" ? b.confidence : b.checked_at_source ? "checked at source" : "press or not checked directly";
      zeilen.push([k.from, k.to, k.type, k.circular, b.origin, detail, b.amount_usd, b.mw, b.date, status, b.sources[0]].map(feld).join(","));
    }
  }
  fs.writeFileSync(path.join(ordner, "abhaengigkeiten.csv"), zeilen.join("\n") + "\n");
}

// ---------- Ablauf ----------

function vergleichen(neu) {
  if (!fs.existsSync(ziel)) return;
  let alt;
  try { alt = laden("daten/abhaengigkeiten.js", "KI_NETZ"); } catch (_) { return; }
  if (!alt) return;
  const schluessel = k => k.von + " → " + k.nach + " (" + k.art + ")";
  const melden = (titel, liste) => { if (liste.length) console.log(titel + " (" + liste.length + "): " + liste.slice(0, 25).join("; ") + (liste.length > 25 ? " …" : "")); };
  const altFirmen = new Set(alt.firmen.map(f => f.id));
  const neuFirmen = new Set(neu.firmen.map(f => f.id));
  melden("Neue Firmen", [...neuFirmen].filter(id => !altFirmen.has(id)));
  melden("Entfallene Firmen", [...altFirmen].filter(id => !neuFirmen.has(id)));
  const altKanten = new Map(alt.kanten.map(k => [schluessel(k), k.belege.length]));
  const neuKanten = new Map(neu.kanten.map(k => [schluessel(k), k.belege.length]));
  melden("Neue Verbindungen", [...neuKanten.keys()].filter(s => !altKanten.has(s)));
  melden("Entfallene Verbindungen", [...altKanten.keys()].filter(s => !neuKanten.has(s)));
  melden("Geänderte Zahl der Belege", [...neuKanten].filter(([s, n]) => altKanten.has(s) && altKanten.get(s) !== n).map(([s, n]) => s + ": " + altKanten.get(s) + " → " + n));
}

async function lauf() {
  const ledger = JSON.parse(await holen(QUELLEN.ledger));
  for (const id of Object.keys(eigen.hinweise)) {
    if (!ledger.deals.some(vertrag => vertrag.id === id)) console.log("Hinweis ohne Vertrag im Ledger: " + id);
  }
  const zentren = csvLesen(await holen(QUELLEN.epoch));
  ledgerLesen(ledger);
  epochLesen(zentren);
  eigeneLesen();
  const alle = [...kanten.values()].sort((a, b) => a.von.localeCompare(b.von) || a.nach.localeCompare(b.nach) || a.art.localeCompare(b.art));
  kreiseMarkieren(alle);
  const masse = lageBerechnen(alle);
  const netz = {
    schichten: eigen.schichten,
    masse,
    ausgelassen,
    firmen: [...firmen.values()].sort((a, b) => a.schicht - b.schicht || a.y - b.y),
    kanten: alle
  };
  vergleichen(netz);
  const heute = new Date().toISOString().slice(0, 10);
  const epochTag = ausKopie ? fs.statSync(path.join(kopien, QUELLEN.epoch.datei)).mtime.toISOString().slice(0, 10) : heute;
  const stand = { erzeugt: heute, ledger: ledger.last_updated, epoch: epochTag, eigen: eigen.geprueftAm, beziehungen: beziehungenStand.geprueftAm };
  const zeilen = liste2 => "[\n" + liste2.map(e => "    " + JSON.stringify(e)).join(",\n") + "\n  ]";
  const text = [
    "// Abhängigkeitsgraph der KI-Branche: Firmen in Schichten, Verbindungen und ihre Belege.",
    "// Erzeugt von werkzeuge/abhaengigkeiten-holen.js. Nicht von Hand ändern; eigene Angaben stehen",
    "// in daten/netz-eigen.js und daten/beziehungen.js.",
    "// Quellen: AI Compute Deal Ledger, Regards of Wallstreet (CC BY 4.0); Epoch AI, Data on AI data",
    "// centers (CC BY 4.0); eigene Angaben. Lizenztexte in daten/LIZENZ-netz.txt.",
    "// Beleg h: \"ledger\" (Vertrag aus dem Ledger), \"epoch\" (Rechenzentrum laut Epoch AI), \"eigen\" (selbst belegt).",
    "window.KI_NETZ_STAND = " + JSON.stringify(stand) + ";",
    "window.KI_NETZ = {",
    "  schichten: " + zeilen(netz.schichten) + ",",
    "  masse: " + JSON.stringify(netz.masse) + ",",
    "  ausgelassen: " + JSON.stringify(netz.ausgelassen) + ",",
    "  firmen: " + zeilen(netz.firmen) + ",",
    "  kanten: " + zeilen(netz.kanten),
    "};",
    ""
  ].join("\n");
  fs.writeFileSync(ziel, text);
  offeneDatenSchreiben(netz, stand);
  const jeArt = {};
  for (const k of alle) jeArt[k.art] = (jeArt[k.art] || 0) + 1;
  console.log("Firmen: " + netz.firmen.length + " · Verbindungen: " + alle.length + " · Belege: " + alle.reduce((s, k) => s + k.belege.length, 0) + " · in einem Kreislauf: " + alle.filter(k => k.kreis).length);
  console.log("Je Art: " + Object.entries(jeArt).map(([a, n]) => a + " " + n).join(", "));
  console.log("Je Schicht: " + eigen.schichten.map((s, i) => s.name.de + " " + netz.firmen.filter(f => f.schicht === i).length).join(" · "));
  console.log("Nicht im Graphen: " + ausgelassen.ungenannt + " Vertragsseiten mit ungenanntem Partner, " + ausgelassen.abgeloest + " abgelöste Verträge, " + ausgelassen.ohneAbnehmer + " ohne Abnehmer.");
  console.log("Geschrieben: daten/abhaengigkeiten.js (Stand Ledger " + stand.ledger + ", Epoch " + stand.epoch + ")");
}

lauf().catch(fehler => {
  console.error("Abbruch: " + fehler.message);
  process.exit(1);
});
