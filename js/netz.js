// Gemeinsame Grundlage für den Abhängigkeitsgraphen: liest daten/abhaengigkeiten.js, folgt den
// Lieferwegen, baut die Karten der Verbindungen mit ihren Belegen und zeichnet den Schichtenplan.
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
  const svgNetz = "http://www.w3.org/2000/svg";

  const svg = (marke, werte) => {
    const knoten = document.createElementNS(svgNetz, marke);
    for (const [schluessel, wert] of Object.entries(werte || {})) knoten.setAttribute(schluessel, wert);
    return knoten;
  };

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
    kasten.append(el("div", "beleg-angaben", angaben.join(" · ")), quellen);
    return kasten;
  }

  // Karte einer Verbindung: Gegenüber, Art, Kreislauf, Summe und aufklappbar die Belege.
  function karte(kante, gegenueber, offen) {
    const kasten = el("details", "verbindung");
    if (offen) kasten.open = true;
    const kopf = el("summary");
    const betragSumme = summe(kante);
    const zahl = el("span", "verbindung-summe", betragSumme !== null ? betrag(betragSumme) + " " + T("netz.bindend") : kante.belege.length + " " + T(kante.belege.length === 1 ? "netz.beleg" : "netz.belege"));
    kopf.append(firmaLink(gegenueber, "verbindung-wer"), el("span", "netz-art " + kante.art, T("netzArt." + kante.art)));
    if (kante.kreis) kopf.append(el("span", "netz-kreis", T("netz.kreislauf")));
    kopf.append(zahl);
    kasten.append(kopf, ...kante.belege.map(belegKnoten));
    return kasten;
  }

  // Zeichnet den Schichtenplan. auswahl: { mitte, firmen: Map, benutzt: Set, ausfall: Boolean, gedimmt: Set }.
  const ART_VERSATZ = { energie: -5, chips: -2, rechner: 2, geld: 6 };
  function pfad(k) {
    const a = firmen.get(k.von);
    const b = firmen.get(k.nach);
    const m = daten.masse;
    const ay = a.y + m.kh / 2 + ART_VERSATZ[k.art];
    const by = b.y + m.kh / 2 + ART_VERSATZ[k.art];
    if (a.schicht < b.schicht) {
      const x1 = a.x + m.kw;
      const halb = (b.x - x1) / 2;
      return "M" + x1 + "," + ay + " C" + (x1 + halb) + "," + ay + " " + (b.x - halb) + "," + by + " " + b.x + "," + by;
    }
    if (a.schicht > b.schicht) {
      const x2 = b.x + m.kw;
      const halb = (a.x - x2) / 2;
      return "M" + a.x + "," + ay + " C" + (a.x - halb) + "," + ay + " " + (x2 + halb) + "," + by + " " + x2 + "," + by;
    }
    const x = a.x + m.kw;
    const bauch = 22 + Math.min(14, Math.abs(by - ay) / 8);
    return "M" + x + "," + ay + " C" + (x + bauch) + "," + ay + " " + (x + bauch) + "," + by + " " + x + "," + by;
  }

  function dicke(k) {
    const betragSumme = summe(k);
    return betragSumme === null ? 1.3 : Math.min(6.5, 1.3 + Math.log10(betragSumme / 1e9 + 1) * 2);
  }

  function planZeichnen(kanten, auswahl, beimWaehlen) {
    const m = daten.masse;
    const bild = svg("svg", { class: "netzplan", viewBox: "0 0 " + m.b + " " + m.h, width: m.b, height: m.h, role: "group", "aria-label": T("netz.planName") });
    if (auswahl.mitte) bild.classList.add("gewaehlt");
    if (auswahl.mitte && auswahl.ausfall) bild.classList.add("ausfall");
    daten.schichten.forEach((schicht, nummer) => {
      const x = m.randX + nummer * m.spalte;
      const zahl = svg("text", { class: "netz-kopfzahl", x, y: 18 });
      zahl.textContent = String(nummer + 1).padStart(2, "0") + " · " + daten.firmen.filter(f => f.schicht === nummer).length;
      const titel = svg("text", { class: "netz-kopfzeile", x, y: 36 });
      titel.textContent = L(schicht.name);
      bild.append(zahl, titel);
    });
    for (const k of kanten) {
      const linie = svg("path", { d: pfad(k), class: "netz-kante " + k.art + (k.kreis ? " kreis" : "") + (auswahl.benutzt.has(k) ? " aktiv" : ""), "stroke-width": dicke(k).toFixed(1) });
      const titel = svg("title");
      titel.textContent = firmen.get(k.von).name + " → " + firmen.get(k.nach).name + " · " + T("netzArt." + k.art);
      linie.append(titel);
      bild.append(linie);
    }
    for (const f of daten.firmen) {
      const mitte = f.id === auswahl.mitte;
      const klassen = ["netz-knoten"];
      if (mitte) klassen.push("mitte", "aktiv");
      else if (auswahl.firmen.has(f.id)) klassen.push("aktiv");
      if (auswahl.gedimmt && auswahl.gedimmt.has(f.id)) klassen.push("gedimmt");
      const gruppe = svg("g", { class: klassen.join(" "), transform: "translate(" + f.x + "," + f.y + ")", tabindex: "0", role: "button", "aria-pressed": String(mitte), "aria-label": f.name + ", " + L(daten.schichten[f.schicht].name) });
      gruppe.dataset.firma = f.id;
      gruppe.append(svg("rect", { width: m.kw, height: m.kh, rx: 2 }));
      const eintrag = f.anbieter ? anbieter.get(f.anbieter) : null;
      let textX = 8;
      if (eintrag && eintrag.logo) {
        gruppe.append(svg("rect", { class: "netz-logogrund", x: 4, y: 4, width: 18, height: 18, rx: 2 }), svg("image", { href: window.Rahmen.wurzel + "assets/anbieter/" + eintrag.logo, x: 5, y: 5, width: 16, height: 16, preserveAspectRatio: "xMidYMid meet" }));
        textX = 27;
      }
      const platz = Math.floor((m.kw - textX - 6) / 6.6);
      const schrift = svg("text", { x: textX, y: m.kh / 2 + 4, lang: "en" });
      schrift.textContent = f.name.length > platz ? f.name.slice(0, platz - 1) + "…" : f.name;
      const titel = svg("title");
      titel.textContent = f.name;
      gruppe.append(schrift, titel);
      const waehlen = () => beimWaehlen(mitte ? null : f.id);
      gruppe.addEventListener("click", waehlen);
      gruppe.addEventListener("keydown", ereignis => {
        if (ereignis.key === "Enter" || ereignis.key === " ") {
          ereignis.preventDefault();
          waehlen();
        }
      });
      bild.append(gruppe);
    }
    return bild;
  }

  // Zeichenerklärung der vier Arten mit Farbe und Strichmuster.
  function strich(art) {
    const zeichen = el("i", "netz-strich " + art);
    zeichen.setAttribute("aria-hidden", "true");
    return zeichen;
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

  return { daten, stand, firmen, anbieter, arten, betrag, summe, monate, sichtbar, folgen, engpaesse, logoVon, firmaLink, belegKnoten, karte, planZeichnen, strich, nennung };
})();
