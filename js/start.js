// Startseite: drei Kennzahlen, geführter Einstieg, das Mosaik der Abhängigkeiten mit Bedienzeile und
// Einzelheiten, die jüngsten Meldungen, die Liste aller Firmen und die offenen Daten.
// Braucht js/rahmen.js, js/hilfen.js, js/finanzen.js, js/neuigkeiten.js und js/netz.js sowie
// daten/anbieter.js, daten/beziehungen.js, daten/modelle.js, daten/finanzen.js und daten/abhaengigkeiten.js.
(() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const Klang = window.Klang;
  const Netz = window.Netz;
  const { datumText, eigenname, sprachkennung } = window.Hilfen;
  const anbieter = window.KI_ANBIETER || [];
  const modelle = window.KI_MODELLE || [];
  const ziel = document.getElementById("start");
  if (!ziel || !Netz || !Netz.daten.firmen.length) return;

  const firmen = Netz.firmen;
  const schichten = Netz.daten.schichten;
  const farbe = Netz.schichtfarbe;
  const nachKennung = new Map(anbieter.map(eintrag => [eintrag.id, eintrag]));
  const modi = ["nachbarn", "herkunft", "ausfall"];
  // Was das Mosaik zeigt: alle Verbindungen, eine Art oder nur die Kreisläufe.
  const wahlen = ["alle", ...Netz.arten, "kreis"];
  const anker = ["einstieg", "meldungen", "firmen", "daten"];
  const monate = Netz.monate();
  const gewicht = Netz.gewichte();
  const zustand = { firma: null, modus: "nachbarn", art: "alle", bis: null, schritt: null, frage: "" };
  const teile = {};
  const steine = new Map();
  const svgNetz = "http://www.w3.org/2000/svg";

  // Die Firma im Graphen zu einer Kennung aus der Adresse: Kennung der Firma oder des Anbieters.
  const firmaZu = kennung => firmen.has(kennung) ? kennung : (Netz.daten.firmen.find(f => f.anbieter === kennung) || {}).id || null;
  const filter = () => ({ arten: new Set(Netz.arten.includes(zustand.art) ? [zustand.art] : Netz.arten), nurKreis: zustand.art === "kreis", bis: zustand.bis });
  const alleKanten = Netz.daten.kanten;
  // Die Firma, an der die meisten anderen hängen, und die Firma mit den meisten Zulieferern und Geldgebern.
  const engpass = Netz.engpaesse(alleKanten, 1)[0] || null;
  const zulauf = new Map();
  for (const k of alleKanten) {
    if (!zulauf.has(k.nach)) zulauf.set(k.nach, new Set());
    zulauf.get(k.nach).add(k.von);
  }
  const meistVersorgt = [...zulauf].sort((a, b) => b[1].size - a[1].size || firmen.get(a[0]).name.localeCompare(firmen.get(b[0]).name))[0] || null;
  // Ein Modus wirkt sofort: Ist keine Firma gewählt, nimmt die Seite ein Beispiel.
  const beispielAbwaerts = firmaZu("nvidia") || (engpass ? engpass.id : null);
  const beispielAufwaerts = firmaZu("anthropic") || (meistVersorgt ? meistVersorgt[0] : null);

  // ---------- Adresse ----------

  function adresseLesen() {
    const roh = decodeURIComponent(window.location.hash.slice(1));
    if (!roh || anker.includes(roh)) return;
    if (!roh.includes("=")) {
      zustand.firma = firmaZu(roh);
      return;
    }
    const werte = new URLSearchParams(roh);
    zustand.firma = firmaZu(werte.get("firma") || "");
    if (modi.includes(werte.get("modus"))) zustand.modus = werte.get("modus");
    if (monate.includes(werte.get("bis"))) zustand.bis = werte.get("bis");
    if (werte.get("kreis") === "1") zustand.art = "kreis";
    else if (Netz.arten.includes(werte.get("arten"))) zustand.art = werte.get("arten");
  }

  function adresseSchreiben() {
    const werte = new URLSearchParams();
    if (zustand.firma) werte.set("firma", zustand.firma);
    if (zustand.modus !== "nachbarn") werte.set("modus", zustand.modus);
    if (zustand.bis) werte.set("bis", zustand.bis);
    if (zustand.art === "kreis") werte.set("kreis", "1");
    else if (zustand.art !== "alle") werte.set("arten", zustand.art);
    const text = werte.toString();
    try {
      window.history.replaceState(null, "", text ? "#" + text : window.location.pathname + window.location.search);
    } catch (_) {
      return;
    }
  }

  // ---------- Auswahl ----------

  // Was hervorgehoben wird: die gewählte Firma mit ihren Nachbarn oder ihrer Kette. Ohne Auswahl
  // zeigt nur die Wahl „Kreisläufe“ Bänder; jeder andere Filter lässt die unbeteiligten Steine zurücktreten.
  function auswahl() {
    const kanten = Netz.sichtbar(filter());
    const mitte = zustand.firma;
    const gesucht = zustand.frage.toLocaleLowerCase(sprachkennung());
    const leise = new Set(gesucht ? Netz.daten.firmen.filter(f => !f.name.toLocaleLowerCase(sprachkennung()).includes(gesucht)).map(f => f.id) : []);
    if (!mitte) {
      const beteiligt = new Map();
      for (const k of kanten) {
        beteiligt.set(k.von, 1);
        beteiligt.set(k.nach, 1);
      }
      if (zustand.art === "kreis") return { kanten, mitte, firmen: beteiligt, benutzt: new Set(kanten), leise };
      if (zustand.art !== "alle" || zustand.bis) for (const f of Netz.daten.firmen) if (!beteiligt.has(f.id)) leise.add(f.id);
      return { kanten, mitte, firmen: new Map(), benutzt: new Set(), leise };
    }
    if (zustand.modus !== "nachbarn") {
      const weg = Netz.folgen(mitte, zustand.modus === "ausfall", kanten);
      return { kanten, mitte, firmen: weg.firmen, benutzt: weg.benutzt, leise };
    }
    const benutzt = new Set(kanten.filter(k => k.von === mitte || k.nach === mitte));
    const nachbarn = new Map();
    for (const k of benutzt) nachbarn.set(k.von === mitte ? k.nach : k.von, 1);
    return { kanten, mitte, firmen: nachbarn, benutzt, leise };
  }

  function setzen(teil, mitTon) {
    if (!("schritt" in teil)) zustand.schritt = null;
    Object.assign(zustand, teil);
    zeigen();
    if (mitTon) Klang.doppelton();
  }

  const knopf = (klasse, text, beimDruck) => {
    const k = el("button", klasse, text);
    k.type = "button";
    k.addEventListener("click", beimDruck);
    return k;
  };

  // ---------- Kennzahlen neben der Überschrift ----------

  function kennzahlenBauen() {
    const titel = document.querySelector(".titel");
    if (!titel) return;
    for (const alt of titel.querySelectorAll(".kennzahlen")) alt.remove();
    const liste = [];
    if (engpass) liste.push([engpass.zahl, T("netz.kz1").replace("{name}", firmen.get(engpass.id).name), { firma: engpass.id, modus: "ausfall" }]);
    if (meistVersorgt) liste.push([meistVersorgt[1].size, T("netz.kz2").replace("{name}", firmen.get(meistVersorgt[0]).name), { firma: meistVersorgt[0], modus: "nachbarn" }]);
    liste.push([alleKanten.filter(k => k.kreis).length, T("netz.kz3"), { firma: null, art: "kreis" }]);
    const reihe = el("div", "kennzahlen");
    for (const [wert, text, zielzustand] of liste) {
      const feld = knopf("kennzahl", undefined, () => {
        setzen(Object.assign({ art: "alle", bis: null }, zielzustand), true);
        teile.abschnitt.scrollIntoView({ block: "start", behavior: window.Rahmen.bewegung() ? "smooth" : "auto" });
      });
      const zahl = el("b", "", String(wert));
      feld.append(zahl, el("span", "", text));
      reihe.append(feld);
      // Die Zahl zählt beim Laden hoch; ohne Bewegung steht sie sofort.
      if (!window.Rahmen.bewegung()) continue;
      const beginn = performance.now();
      const lauf = jetzt => {
        const t = Math.min(1, (jetzt - beginn) / 900);
        zahl.textContent = String(Math.round(wert * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(lauf);
      };
      requestAnimationFrame(lauf);
    }
    titel.append(reihe);
  }

  // ---------- Geführter Einstieg ----------

  // Vier Schritte, die je einen Zustand des Mosaiks einstellen. Die Zahlen kommen aus den Daten.
  function schritte() {
    const liste = [];
    if (firmen.has("nvidia")) liste.push({ zustand: { firma: "nvidia", modus: "ausfall" }, text: T("netz.schritt1").replace("{zahl}", String(Netz.folgen("nvidia", true, alleKanten).firmen.size)) });
    if (firmen.has("anthropic")) liste.push({ zustand: { firma: "anthropic", modus: "nachbarn" }, text: T("netz.schritt2").replace("{zahl}", String(new Set(alleKanten.filter(k => k.nach === "anthropic").map(k => k.von)).size)) });
    liste.push({ zustand: { firma: null, modus: "nachbarn", art: "kreis" }, text: T("netz.schritt3").replace("{zahl}", String(alleKanten.filter(k => k.kreis).length)) });
    liste.push({ zustand: { firma: null, modus: "nachbarn" }, text: T("netz.schritt4") });
    return liste;
  }

  function einstiegBauen() {
    const kasten = el("div", "einstieg");
    kasten.title = T("netz.einstiegText");
    kasten.id = "einstieg";
    teile.einstiegText = el("p", "einstieg-text");
    teile.einstiegText.setAttribute("aria-live", "polite");
    teile.einstiegKnoepfe = el("div", "umschalter");
    teile.einstiegKnoepfe.setAttribute("role", "group");
    teile.einstiegKnoepfe.setAttribute("aria-label", T("netz.einstieg"));
    const liste = schritte();
    liste.forEach((schritt, nummer) => {
      const taste = knopf("", String(nummer + 1), () => schrittZeigen(nummer));
      taste.setAttribute("aria-label", T("netz.schritt") + " " + (nummer + 1));
      teile.einstiegKnoepfe.append(taste);
    });
    teile.weiter = knopf("knopf klein", "", () => schrittZeigen(zustand.schritt === null ? 0 : (zustand.schritt + 1) % liste.length));
    kasten.append(el("p", "etikett", T("netz.einstieg") + " · " + T("netz.einstiegZusatz")), teile.einstiegKnoepfe, teile.weiter);
    return kasten;
  }

  function schrittZeigen(nummer) {
    const schritt = schritte()[nummer];
    setzen(Object.assign({ art: "alle", bis: null, schritt: nummer }, schritt.zustand), true);
  }

  // ---------- Mosaik mit Bedienzeile ----------

  function mosaikBauen() {
    teile.abschnitt = el("section", "mosaik-abschnitt");
    teile.abschnitt.id = "mosaik";

    // Zeile 1: was gezeigt wird.
    teile.modi = el("div", "umschalter");
    teile.modi.setAttribute("role", "group");
    teile.modi.setAttribute("aria-label", T("netz.zeigen"));
    for (const modus of modi) {
      const taste = knopf("", T("netzModus." + modus), () => {
        const teil = { modus };
        if (!zustand.firma) teil.firma = modus === "herkunft" ? beispielAufwaerts : beispielAbwaerts;
        setzen(teil, true);
      });
      taste.title = T("netzModusText." + modus);
      taste.dataset.wert = modus;
      teile.modi.append(taste);
    }
    teile.wahl = el("div", "umschalter");
    teile.wahl.setAttribute("role", "group");
    teile.wahl.setAttribute("aria-label", T("netz.nachArt"));
    for (const art of wahlen) {
      const taste = knopf("", Netz.arten.includes(art) ? T("netzArt." + art) : T("netzWahl." + art), () => setzen({ art }, true));
      if (art === "kreis") taste.title = T("netz.kreisText");
      taste.dataset.wert = art;
      teile.wahl.append(taste);
    }
    const bedienung = el("div", "reihe");
    bedienung.append(teile.modi, teile.wahl);

    // Zeile 2: Modell wählen, Zeit zurückdrehen, geführter Einstieg. Die Suche steht am Ende der ersten Zeile.
    const suche = el("input", "feld");
    suche.type = "search";
    suche.id = "suche";
    suche.autocomplete = "off";
    suche.placeholder = T("netz.suchfeld");
    suche.setAttribute("aria-label", T("netz.suchfeld"));
    suche.value = zustand.frage;
    suche.addEventListener("input", () => {
      zustand.frage = suche.value.trim();
      zeigen();
    });
    suche.addEventListener("keydown", ereignis => {
      if (ereignis.key === "Enter" && zustand.frage) {
        const gesucht = zustand.frage.toLocaleLowerCase(sprachkennung());
        const erste = Netz.daten.firmen.find(f => f.name.toLocaleLowerCase(sprachkennung()).includes(gesucht));
        if (erste) setzen({ firma: erste.id }, true);
      }
      if (ereignis.key === "Escape") {
        suche.value = "";
        zustand.frage = "";
        zeigen();
      }
    });
    teile.modell = el("select", "feld");
    teile.modell.append(new Option(T("netz.modellFrage"), ""));
    for (const eintrag of anbieter) {
      const eigene = modelle.filter(modell => modell.anbieter === eintrag.id);
      if (!eigene.length) continue;
      const gruppe = el("optgroup");
      gruppe.label = eintrag.kurz;
      for (const modell of eigene) gruppe.append(new Option(modell.name, eintrag.id));
      teile.modell.append(gruppe);
    }
    teile.modell.lang = "en";
    teile.modell.setAttribute("aria-label", T("netz.modellFrage"));
    teile.modell.addEventListener("change", () => {
      if (!teile.modell.value) return;
      const firma = firmaZu(teile.modell.value);
      teile.modellHinweis.textContent = firma ? "" : T("netz.modellOhne").replace("{name}", nachKennung.get(teile.modell.value).kurz);
      if (firma) setzen({ firma, modus: "herkunft", art: "alle" }, true);
    });
    teile.modellHinweis = el("span", "mosaik-hinweis");
    teile.modellHinweis.setAttribute("aria-live", "polite");
    const zeitFeld = el("label", "zeitregler");
    zeitFeld.title = T("netz.zeitText");
    teile.zeit = el("input");
    teile.zeit.type = "range";
    teile.zeit.min = "0";
    teile.zeit.max = String(monate.length - 1);
    teile.zeit.step = "1";
    teile.zeit.addEventListener("input", () => {
      const nummer = Number(teile.zeit.value);
      setzen({ bis: nummer >= monate.length - 1 ? null : monate[nummer] });
    });
    teile.zeitText = el("b", "zahl");
    zeitFeld.append(el("span", "", T("netz.zeit")), teile.zeit, teile.zeitText);
    const werkzeuge = el("div", "reihe");
    bedienung.append(suche);
    werkzeuge.append(teile.modell, zeitFeld, einstiegBauen(), teile.modellHinweis);
    const bedienleiste = el("div", "bedienleiste");
    bedienleiste.append(bedienung, werkzeuge, teile.einstiegText);

    teile.hinweis = el("p", "mosaik-hinweis");
    teile.hinweis.setAttribute("aria-live", "polite");

    // Lesehilfe über dem Bild: drei kleine Muster aus echten Steinen.
    const lesehilfe = el("div", "lesehilfe");
    const muster = (klasse, steine, text) => {
      const feld = el("div", "lesehilfe-feld");
      const bild = el("div", "lesehilfe-bild " + klasse);
      bild.setAttribute("aria-hidden", "true");
      for (const [nummer, groesse] of steine) {
        const stein = el("i", "stein " + groesse);
        stein.style.setProperty("--f", farbe(nummer));
        bild.append(stein);
      }
      feld.append(bild, el("p", "", text));
      return feld;
    };
    lesehilfe.append(
      el("p", "etikett", T("netz.lesen1")),
      muster("richtung", [[0, ""], [2, ""], [3, ""], [6, ""], [7, ""]], T("netz.lesen2")),
      muster("groesse", [[3, "gross"], [3, "klein"]], T("netz.lesen3")),
      muster("spalte", [[4, ""], [4, ""], [4, ""]], T("netz.lesen4"))
    );

    // Das Bild: acht Schichten, jede Firma ein Stein.
    teile.mosaik = el("div", "mosaik");
    teile.mosaik.setAttribute("role", "group");
    teile.mosaik.setAttribute("aria-label", T("netz.planName"));
    teile.baender = document.createElementNS(svgNetz, "svg");
    teile.baender.setAttribute("class", "baender");
    teile.baender.setAttribute("aria-hidden", "true");
    teile.baender.setAttribute("preserveAspectRatio", "none");
    teile.mosaik.append(teile.baender);
    steine.clear();
    schichten.forEach((schicht, nummer) => {
      const spalte = el("section", "schicht");
      spalte.style.setProperty("--f", farbe(nummer));
      spalte.setAttribute("aria-label", L(schicht.name));
      const mitglieder = Netz.daten.firmen.filter(f => f.schicht === nummer).sort((a, b) => gewicht.get(b.id) - gewicht.get(a.id) || a.name.localeCompare(b.name));
      const kopf = el("header");
      kopf.append(el("b", "", String(mitglieder.length)), el("span", "", L(schicht.name)), el("small", "", T(mitglieder.length === 1 ? "netz.zFirma" : "netz.zFirmen")));
      const stapel = el("div", "steine");
      const gesamt = mitglieder.reduce((summe, f) => summe + Math.sqrt(gewicht.get(f.id)), 0);
      mitglieder.forEach((firma, zeile) => {
        const stein = knopf("stein", undefined, () => setzen({ firma: zustand.firma === firma.id ? null : firma.id }, true));
        stein.style.flex = Math.max(Math.sqrt(gewicht.get(firma.id)) / gesamt, 0.5 / mitglieder.length) + " 0 auto";
        stein.style.setProperty("--spalte", nummer);
        stein.style.setProperty("--zeile", zeile);
        stein.title = firma.name + " · " + L(schicht.name);
        const zeichen = Netz.logoVon(firma, false);
        if (zeichen) stein.append(zeichen);
        stein.append(eigenname("span", firma.name));
        stapel.append(stein);
        steine.set(firma.id, stein);
      });
      spalte.append(kopf, stapel);
      teile.mosaik.append(spalte);
    });
    const rahmen = el("div", "mosaik-rahmen");
    rahmen.append(teile.mosaik);

    teile.auswahlLeiste = el("div", "auswahl-leiste");
    teile.einzelheiten = el("section", "einzelheiten");
    teile.einzelheiten.id = "einzelheiten";
    teile.einzelheiten.setAttribute("aria-live", "polite");
    teile.abschnitt.append(bedienleiste, teile.hinweis, lesehilfe, rahmen, teile.auswahlLeiste, el("p", "fussnote", T("netz.lesehilfe")), teile.einzelheiten);
    return teile.abschnitt;
  }

  const schmal = () => window.matchMedia("(max-width: 900px)").matches;

  // Die höchste Spalte (alle Namen ausgeschrieben) gibt die Höhe des Mosaiks vor. In den übrigen
  // wachsen die Steine nach ihrem Gewicht. Auf schmalen Ansichten liegen die Schichten untereinander.
  function hoehe() {
    teile.mosaik.style.setProperty("--hoehe", "0px");
    for (const stein of steine.values()) {
      stein.classList.remove("gross", "riesig");
      stein.style.fontSize = "";
    }
    if (schmal()) return;
    const hoechste = Math.max(...[...teile.mosaik.querySelectorAll(".steine")].map(stapel => stapel.scrollHeight));
    teile.mosaik.style.setProperty("--hoehe", Math.max(hoechste, 680) + "px");
    // Große Steine bekommen größere Schrift: Rangfolge auf einen Blick.
    for (const stein of steine.values()) {
      stein.classList.toggle("gross", stein.offsetHeight >= 70 && stein.offsetHeight < 150);
      stein.classList.toggle("riesig", stein.offsetHeight >= 150);
    }
    // Kein Name wird getrennt oder abgeschnitten: Ist ein Wort zu breit, wird die Schrift dieses Steins kleiner.
    for (const stein of steine.values()) {
      const text = stein.querySelector("span:last-child");
      let groesse = parseFloat(window.getComputedStyle(stein).fontSize);
      while (text.scrollWidth > text.clientWidth + 1 && groesse > 11) {
        groesse -= 0.5;
        stein.style.fontSize = groesse + "px";
      }
    }
  }

  // Lage eines Steins im Mosaik, unabhängig von laufenden Bewegungen.
  function ort(id) {
    const stein = steine.get(id);
    let x = 0;
    let y = 0;
    for (let knoten = stein; knoten && knoten !== teile.mosaik; knoten = knoten.offsetParent) {
      x += knoten.offsetLeft;
      y += knoten.offsetTop;
    }
    return { l: x, r: x + stein.offsetWidth, m: y + stein.offsetHeight / 2, h: stein.offsetHeight };
  }

  // Bänder: eines je hervorgehobener Verbindung, in der Farbe der Schicht, aus der geliefert wird.
  // Die Breite folgt der Summe der bindenden Verträge. Geld ist gestrichelt.
  function baenderZeichnen(aus) {
    teile.baender.replaceChildren();
    teile.baender.classList.remove("bereit");
    if (!aus.benutzt.size || schmal()) return;
    teile.baender.setAttribute("viewBox", "0 0 " + teile.mosaik.clientWidth + " " + teile.mosaik.clientHeight);
    const svg = (marke, werte) => {
      const knoten = document.createElementNS(svgNetz, marke);
      for (const [name, wert] of Object.entries(werte)) knoten.setAttribute(name, wert);
      return knoten;
    };
    [...aus.benutzt].sort((a, b) => (Netz.summe(b) || 0) - (Netz.summe(a) || 0)).forEach((k, nummer) => {
      const a = ort(k.von);
      const b = ort(k.nach);
      const von = firmen.get(k.von).schicht;
      const nach = firmen.get(k.nach).schicht;
      let d;
      if (von === nach) {
        const bauch = 16;
        d = "M" + a.r + "," + a.m + " C" + (a.r + bauch) + "," + a.m + " " + (a.r + bauch) + "," + b.m + " " + a.r + "," + b.m;
      } else {
        const x1 = von < nach ? a.r : a.l;
        const x2 = von < nach ? b.l : b.r;
        const halb = (x2 - x1) / 2;
        d = "M" + x1 + "," + a.m + " C" + (x1 + halb) + "," + a.m + " " + (x2 - halb) + "," + b.m + " " + x2 + "," + b.m;
      }
      const betrag = Netz.summe(k);
      const breite = Math.min(Math.max(2.5, betrag ? 2.5 + Math.log10(betrag / 1e9 + 1) * 5.5 : 2.5), Math.min(a.h, b.h, 10));
      const band = svg("path", { d, class: "band-linie " + k.art, stroke: farbe(von), "stroke-width": breite.toFixed(1) });
      teile.baender.append(band);
      band.style.setProperty("--laenge", Math.ceil(band.getTotalLength()));
      band.style.setProperty("--nr", nummer);
      if (k.art !== "geld") teile.baender.append(svg("path", { d, class: "fluss" }));
    });
    requestAnimationFrame(() => teile.baender.classList.add("bereit"));
  }

  // ---------- Einzelheiten unter dem Bild ----------

  function zahlenFeld(wert, text) {
    const feld = el("div");
    feld.append(el("b", "", String(wert)), el("span", "", text));
    return feld;
  }

  // Unter den Belegen einer Verbindung: das Gegenüber im Bild zeigen oder seine Seite öffnen.
  function zeile(k, gegenueber, groesster) {
    const zurSeite = el("a", "knopf klein leise", T("netz.firmenseite") + " →");
    zurSeite.href = window.Rahmen.firmaAdresse(gegenueber);
    const imBild = knopf("knopf klein", T("netz.imBild"), () => {
      setzen({ firma: gegenueber }, true);
      teile.abschnitt.scrollIntoView({ block: "start", behavior: window.Rahmen.bewegung() ? "smooth" : "auto" });
    });
    return Netz.zeile(k, gegenueber, groesster, [imBild, zurSeite], false);
  }

  function einzelheitenZeigen(aus) {
    const leiste = teile.auswahlLeiste;
    if (!aus.mitte) {
      leiste.classList.remove("da");
      leiste.replaceChildren();
      const rang = el("ol", "rangliste");
      for (const eintrag of Netz.engpaesse(aus.kanten, 12)) {
        const punkt = el("li");
        const taste = eigenname("button", firmen.get(eintrag.id).name);
        taste.type = "button";
        taste.addEventListener("click", () => {
          setzen({ firma: eintrag.id, modus: "ausfall" }, true);
          teile.abschnitt.scrollIntoView({ block: "start", behavior: window.Rahmen.bewegung() ? "smooth" : "auto" });
        });
        punkt.style.setProperty("--f", farbe(firmen.get(eintrag.id).schicht));
        punkt.append(el("i"), taste, el("span", "zahl", eintrag.zahl + " " + T(eintrag.zahl === 1 ? "netz.zFirma" : "netz.zFirmen")));
        rang.append(punkt);
      }
      teile.einzelheiten.replaceChildren(el("h2", "", T("netz.engpaesse")), el("p", "einzelheiten-text", T("netz.engpassHinweis")), rang);
      return;
    }
    const mitte = firmen.get(aus.mitte);
    const nachBetrag = (a, b) => (Netz.summe(b) || 0) - (Netz.summe(a) || 0);
    const hinein = aus.kanten.filter(k => k.nach === mitte.id).sort(nachBetrag);
    const hinaus = aus.kanten.filter(k => k.von === mitte.id).sort(nachBetrag);
    const davor = Netz.folgen(mitte.id, false, aus.kanten).firmen.size;
    const danach = Netz.folgen(mitte.id, true, aus.kanten).firmen.size;
    const groesster = Math.max(0, ...[...hinein, ...hinaus].map(k => Netz.summe(k) || 0));
    const spalte = (titel, liste, gegen) => {
      const block = el("div");
      block.append(el("h3", "etikett", titel + " · " + liste.length), ...(liste.length ? liste.map(k => zeile(k, gegen(k), groesster)) : [el("p", "einzelheiten-text", T("start.keineLeitung"))]));
      return block;
    };
    const karte = el("div", "mitte-karte");
    karte.style.setProperty("--f", farbe(mitte.schicht));
    const schild = el("span", "schild");
    schild.append(el("i"), document.createTextNode(L(schichten[mitte.schicht].name)));
    const paar = el("div", "zahlenpaar");
    paar.append(zahlenFeld(davor, T("netz.zDavor")), zahlenFeld(danach, T("netz.zHaengen")));
    const zurSeite = el("a", "knopf klein leise", T("netz.firmenseite") + " →");
    zurSeite.href = window.Rahmen.firmaAdresse(mitte.id);
    const zeichen = Netz.logoVon(mitte, true);
    karte.append(...[zeichen, eigenname("h2", mitte.name), schild, paar].filter(Boolean));
    if (zustand.modus !== "nachbarn") karte.append(el("p", "einzelheiten-text", T(zustand.modus === "ausfall" ? "netz.ausfallHinweis" : "netz.herkunftHinweis")));
    karte.append(zurSeite);
    const dreiteiler = el("div", "dreiteiler");
    dreiteiler.append(spalte(T("netz.bekommt"), hinein, k => k.von), karte, spalte(T("netz.gibt"), hinaus, k => k.nach));
    teile.einzelheiten.replaceChildren(dreiteiler);

    // Die Leiste am unteren Rand nennt die Auswahl, solange die Einzelheiten nicht im Bild sind.
    leiste.style.setProperty("--f", farbe(mitte.schicht));
    leiste.replaceChildren(el("i"), eigenname("b", mitte.name),
      el("span", "", L(schichten[mitte.schicht].name) + " · " + T("netz.leisteText").replace("{davor}", String(davor)).replace("{danach}", String(danach))),
      knopf("knopf klein", T("netz.einzelheiten") + " ↓", () => teile.einzelheiten.scrollIntoView({ block: "start", behavior: window.Rahmen.bewegung() ? "smooth" : "auto" })),
      knopf("knopf klein leise", T("netz.aufheben"), () => setzen({ firma: null }, true)));
    leiste.classList.add("da");
  }

  // ---------- Meldungen, Firmen, Daten ----------

  // Die drei jüngsten Meldungen. Meldungen, die sich nur im Geldgeber unterscheiden, stehen zusammen.
  function meldungenBauen() {
    const Meldungen = window.Meldungen;
    if (!Meldungen) return null;
    const eintraege = [];
    const gruppen = new Map();
    for (const meldung of Meldungen.liste()) {
      if (meldung.firmen.length !== 2) {
        eintraege.push({ meldung, firma: nachKennung.get(meldung.firmen[0]).kurz, text: meldung.text });
        continue;
      }
      const angabe = meldung.text.slice(meldung.text.indexOf(": ") + 2);
      const schluessel = [meldung.datum, meldung.art, meldung.firmen[1], angabe].join("|");
      if (!gruppen.has(schluessel)) {
        const eintrag = { meldung, von: [], nach: nachKennung.get(meldung.firmen[1]).kurz, angabe };
        gruppen.set(schluessel, eintrag);
        eintraege.push(eintrag);
      }
      gruppen.get(schluessel).von.push(nachKennung.get(meldung.firmen[0]).kurz);
    }
    const abschnitt = el("section", "abschnitt");
    abschnitt.id = "meldungen";
    const raster = el("div", "raster drei");
    for (const eintrag of eintraege.slice(0, 3)) {
      const kachel = el("a", "tafel");
      kachel.href = "neuigkeiten.html#meldungen";
      kachel.append(el("time", "pfad", datumText(eintrag.meldung.datum)), eigenname("h3", eintrag.von ? eintrag.von.join(", ") + " → " + eintrag.nach : eintrag.firma), el("p", "", eintrag.von ? eintrag.angabe : eintrag.text));
      raster.append(kachel);
    }
    const alleMeldungen = el("a", "knopf klein leise", T("band.alle") + " →");
    alleMeldungen.href = "neuigkeiten.html#meldungen";
    const kopf = el("div", "abschnitt-kopf");
    kopf.append(el("h2", "", T("band.titel")), alleMeldungen);
    abschnitt.append(kopf, raster);
    return abschnitt;
  }

  // Alle Firmen nach Schicht mit Verweis auf ihre Seite: die Textfassung des Mosaiks.
  function firmenBauen() {
    const abschnitt = el("section", "abschnitt");
    abschnitt.id = "firmen";
    abschnitt.append(el("h2", "", T("netz.alleFirmen")), el("p", "", T("netz.alleFirmenText")), Netz.firmenkacheln());
    return abschnitt;
  }

  function datenBauen() {
    const abschnitt = el("section", "abschnitt");
    abschnitt.id = "daten";
    const zahlen = el("div", "kennzahlen");
    for (const [wert, schluessel] of [[Netz.daten.firmen.length, "netz.zFirmen"], [alleKanten.length, "netz.zVerbindungen"], [alleKanten.reduce((summe, k) => summe + k.belege.length, 0), "netz.zBelege"]]) {
      const feld = el("div", "kennzahl");
      feld.append(el("b", "", String(wert)), el("span", "", T(schluessel)));
      zahlen.append(feld);
    }
    abschnitt.append(el("h2", "", T("netz.datenTitel")), el("p", "", T("start.stand") + " " + datumText(Netz.stand.erzeugt)), zahlen, Netz.nennung());
    return abschnitt;
  }

  // ---------- Ablauf ----------

  function zeigen() {
    const aus = auswahl();
    teile.mosaik.classList.toggle("gewaehlt", Boolean(aus.mitte) || aus.benutzt.size > 0);
    for (const [id, stein] of steine) {
      stein.classList.toggle("mitte", id === aus.mitte);
      stein.classList.toggle("aktiv", aus.firmen.has(id));
      stein.classList.toggle("leise", aus.leise.has(id));
      stein.setAttribute("aria-pressed", String(id === aus.mitte));
    }
    baenderZeichnen(aus);
    einzelheitenZeigen(aus);
    for (const taste of teile.modi.children) taste.setAttribute("aria-pressed", String(taste.dataset.wert === zustand.modus));
    for (const taste of teile.wahl.children) taste.setAttribute("aria-pressed", String(taste.dataset.wert === zustand.art));
    teile.zeit.value = String(zustand.bis ? monate.indexOf(zustand.bis) : monate.length - 1);
    const monat = zustand.bis || monate[monate.length - 1] || "";
    teile.zeitText.textContent = monat ? monat.slice(5) + "." + monat.slice(0, 4) : "";
    const liste = schritte();
    [...teile.einstiegKnoepfe.children].forEach((taste, nummer) => taste.setAttribute("aria-pressed", String(nummer === zustand.schritt)));
    teile.einstiegText.hidden = zustand.schritt === null;
    teile.einstiegText.textContent = zustand.schritt === null ? "" : liste[zustand.schritt].text;
    teile.weiter.textContent = (zustand.schritt === null ? T("netz.starten") : T("netz.weiter")) + " →";

    // Hinweiszeile: ohne Auswahl drei Beispiele, mit Auswahl das Ergebnis in einem Satz.
    teile.hinweis.replaceChildren();
    if (!aus.mitte) {
      teile.hinweis.append(document.createTextNode(T("netz.tippe") + " "));
      for (const id of ["asml", "nvidia", "anthropic"].filter(kennung => firmen.has(kennung))) {
        const taste = eigenname("button", firmen.get(id).name);
        taste.type = "button";
        taste.addEventListener("click", () => setzen({ firma: id }, true));
        teile.hinweis.append(taste, document.createTextNode(" "));
      }
    } else {
      const zahl = zustand.modus === "nachbarn" ? aus.benutzt.size : aus.firmen.size;
      const schluessel = (zahl === 1
        ? { nachbarn: "netz.hinweisDirektEine", herkunft: "netz.hinweisDavorEine", ausfall: "netz.hinweisDanachEine" }
        : { nachbarn: "netz.hinweisDirekt", herkunft: "netz.hinweisDavor", ausfall: "netz.hinweisDanach" })[zustand.modus];
      teile.hinweis.append(document.createTextNode(T(schluessel).replace("{zahl}", String(zahl)).replace("{name}", firmen.get(aus.mitte).name) + " · "), knopf("", T("netz.aufheben"), () => setzen({ firma: null }, true)));
    }
    adresseSchreiben();
  }

  function bauen() {
    kennzahlenBauen();
    ziel.replaceChildren(...[mosaikBauen(), meldungenBauen(), firmenBauen(), datenBauen()].filter(Boolean));
    hoehe();
    zeigen();
  }

  // Sprungziele der Seitenleiste: Die Adresse trägt sonst den Zustand des Mosaiks.
  function zumAnker(kennung) {
    const platz = anker.includes(kennung) ? document.getElementById(kennung) : null;
    if (platz) platz.scrollIntoView({ block: "start" });
    return Boolean(platz);
  }

  document.addEventListener("sprachwechsel", bauen);
  document.addEventListener("keydown", ereignis => {
    const feld = document.getElementById("suche");
    if (ereignis.key === "/" && feld && document.activeElement !== feld && !ereignis.target.closest("input, select, textarea")) {
      ereignis.preventDefault();
      feld.focus();
    }
  });
  window.addEventListener("resize", () => {
    hoehe();
    zeigen();
  });
  window.addEventListener("hashchange", () => {
    if (zumAnker(decodeURIComponent(window.location.hash.slice(1)))) adresseSchreiben();
  });
  const sprungziel = decodeURIComponent(window.location.hash.slice(1));
  adresseLesen();
  bauen();
  zumAnker(sprungziel);
})();
