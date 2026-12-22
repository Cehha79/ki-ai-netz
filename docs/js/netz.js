// Gemeinsame Grundlage für den Abhängigkeitsgraphen: liest daten/abhaengigkeiten.js, folgt den
// Lieferwegen, wiegt die Firmen für das Mosaik und baut die Zeilen der Verbindungen mit ihren Belegen.
// Startseite (js/start.js) und Firmenseite (js/firma.js) nutzen diese Datei.
// Braucht js/rahmen.js, js/hilfen.js, daten/anbieter.js und daten/abhaengigkeiten.js.
window.Netz = (() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const { datumText, zahlText, eigenname, verweis } = window.Hilfen;
  const daten = window.KI_NETZ || { schichten: [], masse: {}, ausgelassen: {}, firmen: [], kanten: [] };
  const stand = window.KI_NETZ_STAND || {};
  const firmen = new Map(daten.firmen.map(f => [f.id, f]));
  const anbieter = new Map((window.KI_ANBIETER || []).map(a => [a.id, a]));
  const arten = ["energie", "chips", "rechner", "geld"];
  // Jede Schicht hat eine der acht Farben aus css/mosaik.css, in fester Reihenfolge.
  const farbnamen = ["blau", "orange", "tuerkis", "gelb", "pink", "gruen", "violett", "rot"];
  const schichtfarbe = nummer => "var(--" + farbnamen[nummer % farbnamen.length] + ")";

  // Schreibt einen Betrag in US-Dollar als Milliarden oder Millionen in der gewählten Sprache.
  function betrag(wert) {
    if (typeof wert !== "number") return "";
    return wert >= 1e9 ? T("netz.betragMrd").replace("{zahl}", zahlText(wert / 1e9, 1)) : T("netz.betragMio").replace("{zahl}", zahlText(wert / 1e6, 0));
  }

  // Summiert nur bindende Verträge. Absichtserklärungen und Rahmenverträge stehen einzeln in den Belegen.
  function summe(kante) {
    const werte = kante.belege.filter(b => b.status === "binding" && typeof b.wert === "number").map(b => b.wert);
    return werte.length ? werte.reduce((a, b) => a + b, 0) : null;
  }

  // Alle Monate, in denen ein datierter Beleg liegt: Grundlage des Zeitreglers.
  function monate() {
    const alle = new Set();
    for (const k of daten.kanten) for (const b of k.belege) if (b.datum) alle.add(b.datum.slice(0, 7));
    return [...alle].sort();
  }

  // Wählt die Verbindungen nach Art, Kreislauf und Zeit. Belege ohne Datum (Rechenzentren laut
  // Epoch AI) bleiben immer stehen; datierte Belege nach dem gewählten Monat fallen weg.
  function sichtbar(filter) {
    const liste = [];
    for (const k of daten.kanten) {
      if (!filter.arten.has(k.art) || (filter.nurKreis && !k.kreis)) continue;
      if (!filter.bis) {
        liste.push(k);
        continue;
      }
      const belege = k.belege.filter(b => !b.datum || b.datum.slice(0, 7) <= filter.bis);
      if (belege.length) liste.push(Object.assign({}, k, { belege }));
    }
    return liste;
  }

  // Folgt den Lieferwegen (ohne Geld) von links nach rechts durch die Schichten und sammelt die
  // erreichten Firmen mit ihrer Stufe. Verbindungen gegen die Schichtrichtung zählen nicht weiter:
  // Wer einem Chiphersteller Rechenleistung vermietet, von dem hängen nicht dessen Kunden ab.
  function folgen(start, vorwaerts, kanten) {
    const erreicht = new Map([[start, 0]]);
    const benutzt = new Set();
    const schlange = [start];
    while (schlange.length) {
      const jetzt = schlange.shift();
      for (const k of kanten) {
        if (k.art === "geld" || firmen.get(k.von).schicht >= firmen.get(k.nach).schicht) continue;
        if ((vorwaerts ? k.von : k.nach) !== jetzt) continue;
        const ziel = vorwaerts ? k.nach : k.von;
        benutzt.add(k);
        if (!erreicht.has(ziel)) {
          erreicht.set(ziel, erreicht.get(jetzt) + 1);
          schlange.push(ziel);
        }
      }
    }
    erreicht.delete(start);
    return { firmen: erreicht, benutzt };
  }

  // Die Firmen, an denen die meisten anderen hängen.
  function engpaesse(kanten, anzahl) {
    return daten.firmen
      .map(f => ({ id: f.id, zahl: folgen(f.id, true, kanten).firmen.size }))
      .filter(x => x.zahl > 0)
      .sort((a, b) => b.zahl - a.zahl || firmen.get(a.id).name.localeCompare(firmen.get(b.id).name))
      .slice(0, anzahl);
  }

  // Logo einer Firma, wenn sie zu den Anbietern der Website gehört.
  function logoVon(firma, gross) {
    const eintrag = firma.anbieter ? anbieter.get(firma.anbieter) : null;
    return eintrag ? window.Hilfen.logo(eintrag, gross) : null;
  }

  function firmaLink(id, klasse) {
    const link = eigenname("a", firmen.get(id).name);
    if (klasse) link.className = klasse;
    link.href = window.Rahmen.firmaAdresse(id);
    return link;
  }

  // Ein Beleg: was er sagt, woher er stammt, wie sicher er ist und seine Quellen.
  function belegKnoten(b) {
    const kasten = el("div", "beleg");
    const aussage = el("p");
    const angaben = [T("netzHerkunft." + b.h)];
    if (b.h === "ledger") {
      aussage.append(el("b", "", T("netzTyp." + b.typ) + ". "));
      const notiz = el("span", "", b.notiz + (b.notiz.length >= 240 ? " …" : ""));
      notiz.lang = "en";
      aussage.append(notiz);
      if (typeof b.wert === "number") angaben.push(betrag(b.wert));
      if (b.mw) angaben.push(zahlText(b.mw) + " MW");
      if (b.datum) angaben.push(datumText(b.datum));
      angaben.push(T("netzStatus." + b.status));
      if (b.stichprobe) angaben.push(T("netz.stichprobe") + " " + datumText(b.stichprobe));
    } else if (b.h === "epoch") {
      const ort = el("span", "", b.rz + (b.land ? " (" + b.land + ")" : ""));
      ort.lang = "en";
      aussage.append(document.createTextNode(T("netzEpoch." + b.rolle) + " "), ort);
      if (b.chips) aussage.append(document.createTextNode(" · " + b.chips + " · " + T("netz.epochAbgeleitet")));
      if (b.mw) angaben.push(zahlText(b.mw) + " MW");
      angaben.push(T("netzVertrauen." + b.vertrauen));
    } else {
      aussage.textContent = (b.uebernahme ? T("beziehung.uebernahme") + ". " : "") + L(b.text);
      if (b.datum) angaben.push(datumText(b.datum));
      angaben.push(b.gesichert ? T("netz.geprueft") + " " + datumText(b.geprueftAm) : T("start.ungesichert"));
    }
    const quellen = el("div", "beleg-quellen");
    for (const q of b.quellen) {
      if (!/^https?:\/\//.test(q.u)) continue;
      const link = verweis(q.u, q.n);
      link.lang = "en";
      if (q.a) link.title = T("netzQuelle." + q.a);
      quellen.append(link);
    }
    kasten.append(aussage);
    if (b.abweichung) kasten.append(el("p", "beleg-abweichung", L(b.abweichung)));
    if (b.hinweis) kasten.append(el("p", "beleg-abweichung", L(b.hinweis)));
    kasten.append(el("div", "beleg-angaben", angaben.join(" · ")), quellen);
    return kasten;
  }

  // Eine Verbindung als Zeile mit Balken; aufgeklappt zeigt sie ihre Belege mit den Quellen.
  // groesster: höchste Summe der Liste, an ihr misst sich der Balken. fuss: Knöpfe und Verweise unter den Belegen.
  function zeile(kante, gegenueber, groesster, fuss, offen) {
    const firma = firmen.get(gegenueber);
    const kasten = el("details", "messdetail");
    if (offen) kasten.open = true;
    kasten.style.setProperty("--f", schichtfarbe(firma.schicht));
    const kopf = el("summary", "messzeile");
    const betragSumme = summe(kante);
    const belege = kante.belege.length + " " + T(kante.belege.length === 1 ? "netz.beleg" : "netz.belege");
    const balken = el("u");
    balken.style.setProperty("--w", betragSumme && groesster ? Math.max(4, betragSumme / groesster * 100) + "%" : "0%");
    kopf.append(el("i"), eigenname("b", firma.name), el("em", "", betragSumme !== null ? betrag(betragSumme) + " " + T("netz.bindend") : belege), balken,
      el("small", "", [T("netzArt." + kante.art), kante.kreis ? T("netz.kreislauf") : "", L(daten.schichten[firma.schicht].name), betragSumme !== null ? belege : ""].filter(Boolean).join(" · ")));
    const unten = el("div", "reihe messdetail-fuss");
    unten.append(...fuss);
    kasten.append(kopf, ...kante.belege.map(belegKnoten), unten);
    return kasten;
  }

  // Alle Firmen als Kacheln, je Schicht eine Reihe: links der Kopfstein der Schicht, rechts jede
  // Firma mit Logo und der Zahl ihrer Verbindungen. Jede Kachel führt zur Seite der Firma.
  function firmenkacheln() {
    const reihen = el("div", "schichtreihen");
    daten.schichten.forEach((schicht, nummer) => {
      const mitglieder = daten.firmen.filter(f => f.schicht === nummer).sort((a, b) => a.name.localeCompare(b.name));
      const reihe = el("section", "schichtreihe");
      reihe.style.setProperty("--f", schichtfarbe(nummer));
      reihe.setAttribute("aria-label", L(schicht.name));
      const kopf = el("div", "stein schichtkopf");
      kopf.append(el("b", "", String(mitglieder.length)), el("span", "", L(schicht.name)));
      const raster = el("div", "kachelraster");
      for (const firma of mitglieder) {
        const zahl = daten.kanten.filter(k => k.von === firma.id || k.nach === firma.id).length;
        const kachel = el("a", "firmenkachel");
        kachel.href = window.Rahmen.firmaAdresse(firma.id);
        const zeichen = logoVon(firma, false) || el("i", "punkt");
        const text = el("span");
        text.append(eigenname("b", firma.name), el("small", "", zahl + " " + T(zahl === 1 ? "firma.verbindung" : "netz.zVerbindungen")));
        kachel.append(zeichen, text);
        raster.append(kachel);
      }
      reihe.append(kopf, raster);
      reihen.append(reihe);
    });
    return reihen;
  }

  // Gewicht einer Firma für die Größe ihres Steins: wie viele Firmen an ihr hängen und wie viele
  // Verbindungen sie hat. Gerechnet wird mit allen Verbindungen, damit das Bild beim Filtern ruhig bleibt.
  function gewichte() {
    return new Map(daten.firmen.map(f => [f.id, 1 + folgen(f.id, true, daten.kanten).firmen.size * 0.9 + daten.kanten.filter(k => k.von === f.id || k.nach === f.id).length * 0.5]));
  }

  // Hinweis auf die fremden Datensätze mit der verlangten Nennung.
  function nennung() {
    const absatz = el("p", "netz-nennung");
    const ledger = verweis("https://www.regardsofwallstreet.com/data/ai-deals", "AI Compute Deal Ledger, Regards of Wallstreet");
    const epoch = verweis("https://epoch.ai/data/data-centers", "Epoch AI, Data on AI data centers");
    const lizenz = verweis("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0");
    for (const link of [ledger, epoch, lizenz]) link.lang = "en";
    absatz.append(
      document.createTextNode(T("netz.nennung1") + " "), ledger, document.createTextNode(" (" + T("netz.standVom") + " " + datumText(stand.ledger) + "), "),
      epoch, document.createTextNode(" (" + T("netz.abgerufen") + " " + datumText(stand.epoch) + "), " + T("netz.nennung2") + " "), lizenz,
      document.createTextNode(". " + T("netz.nennung3").replace("{ungenannt}", String(daten.ausgelassen.ungenannt || 0)).replace("{abgeloest}", String(daten.ausgelassen.abgeloest || 0)) + " " + T("netz.offeneDaten") + ": ")
    );
    // Der ganze Graph zum Herunterladen, unter derselben Lizenz wie seine Quellen.
    for (const [name, datei] of [["JSON", "abhaengigkeiten.json"], ["CSV", "abhaengigkeiten.csv"]]) {
      const link = el("a", "", name);
      link.href = window.Rahmen.wurzel + "daten/offen/" + datei;
      link.download = "ki-ai-netz-" + datei;
      absatz.append(link, document.createTextNode(name === "JSON" ? " · " : " (CC BY 4.0)"));
    }
    return absatz;
  }

  return { daten, stand, firmen, anbieter, arten, betrag, summe, monate, sichtbar, folgen, engpaesse, logoVon, firmaLink, belegKnoten, zeile, firmenkacheln, gewichte, schichtfarbe, nennung };
})();
