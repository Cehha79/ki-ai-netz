// Startseite: Suchzeile, Meldungsband, geführter Einstieg, Schichtenplan der Abhängigkeiten mit
// Auswahl, Lage in Zahlen und die Liste aller Firmen.
// Braucht js/rahmen.js, js/hilfen.js, js/finanzen.js, js/neuigkeiten.js und js/netz.js sowie
// daten/anbieter.js, daten/beziehungen.js, daten/modelle.js, daten/finanzen.js und daten/abhaengigkeiten.js.
(() => {
  "use strict";

  const { T, L, el, tafel } = window.Rahmen;
  const Klang = window.Klang;
  const Netz = window.Netz;
  const { datumText, eigenname, sprachkennung } = window.Hilfen;
  const anbieter = window.KI_ANBIETER || [];
  const modelle = window.KI_MODELLE || [];
  const ziel = document.getElementById("start");
  if (!ziel || !Netz || !Netz.daten.firmen.length) return;

  const firmen = Netz.firmen;
  const nachKennung = new Map(anbieter.map(eintrag => [eintrag.id, eintrag]));
  const modi = ["nachbarn", "herkunft", "ausfall"];
  const monate = Netz.monate();
  const zustand = { firma: null, modus: "nachbarn", arten: new Set(Netz.arten), nurKreis: false, bis: null, schritt: null, frage: "" };
  const teile = {};

  // Die Firma im Graphen zu einer Kennung aus der Adresse: Kennung der Firma oder des Anbieters.
  const firmaZu = kennung => firmen.has(kennung) ? kennung : (Netz.daten.firmen.find(f => f.anbieter === kennung) || {}).id || null;

  // ---------- Adresse ----------

  function adresseLesen() {
    const roh = decodeURIComponent(window.location.hash.slice(1));
    if (!roh) return;
    if (!roh.includes("=")) {
      zustand.firma = firmaZu(roh);
      return;
    }
    const werte = new URLSearchParams(roh);
    zustand.firma = firmaZu(werte.get("firma") || "");
    if (modi.includes(werte.get("modus"))) zustand.modus = werte.get("modus");
    if (monate.includes(werte.get("bis"))) zustand.bis = werte.get("bis");
    zustand.nurKreis = werte.get("kreis") === "1";
    const gewaehlt = (werte.get("arten") || "").split(",").filter(art => Netz.arten.includes(art));
    if (gewaehlt.length) zustand.arten = new Set(gewaehlt);
  }

  function adresseSchreiben() {
    const werte = new URLSearchParams();
    if (zustand.firma) werte.set("firma", zustand.firma);
    if (zustand.modus !== "nachbarn") werte.set("modus", zustand.modus);
    if (zustand.bis) werte.set("bis", zustand.bis);
    if (zustand.nurKreis) werte.set("kreis", "1");
    if (zustand.arten.size !== Netz.arten.length) werte.set("arten", [...zustand.arten].join(","));
    const text = werte.toString();
    try {
      window.history.replaceState(null, "", text ? "#" + text : window.location.pathname + window.location.search);
    } catch (_) {
      return;
    }
  }

  // ---------- Auswahl ----------

  function auswahl() {
    const kanten = Netz.sichtbar(zustand);
    const mitte = zustand.firma;
    const gesucht = zustand.frage.toLocaleLowerCase(sprachkennung());
    const gedimmt = new Set(gesucht ? Netz.daten.firmen.filter(f => !f.name.toLocaleLowerCase(sprachkennung()).includes(gesucht)).map(f => f.id) : []);
    if (!mitte) return { kanten, mitte, firmen: new Map(), benutzt: new Set(), ausfall: false, gedimmt };
    if (zustand.modus !== "nachbarn") {
      const weg = Netz.folgen(mitte, zustand.modus === "ausfall", kanten);
      return { kanten, mitte, firmen: weg.firmen, benutzt: weg.benutzt, ausfall: zustand.modus === "ausfall", gedimmt };
    }
    const benutzt = new Set(kanten.filter(k => k.von === mitte || k.nach === mitte));
    const nachbarn = new Map();
    for (const k of benutzt) nachbarn.set(k.von === mitte ? k.nach : k.von, 1);
    return { kanten, mitte, firmen: nachbarn, benutzt, ausfall: false, gedimmt };
  }

  function setzen(teil, mitTon) {
    if (!("schritt" in teil)) zustand.schritt = null;
    Object.assign(zustand, teil);
    zeigen();
    if (mitTon) Klang.doppelton();
  }

  // ---------- Suchzeile ----------

  function werkzeugzeileBauen() {
    const zeile = el("div", "werkzeugzeile");
    const befehl = el("label", "befehl");
    const eingabe = el("input");
    eingabe.type = "search";
    eingabe.id = "suche";
    eingabe.autocomplete = "off";
    eingabe.placeholder = T("netz.suchfeld");
    eingabe.setAttribute("aria-label", T("netz.suchfeld"));
    eingabe.value = zustand.frage;
    eingabe.addEventListener("input", () => {
      zustand.frage = eingabe.value.trim();
      zeigen();
    });
    eingabe.addEventListener("keydown", ereignis => {
      if (ereignis.key === "Enter" && zustand.frage) {
        const gesucht = zustand.frage.toLocaleLowerCase(sprachkennung());
        const erste = Netz.daten.firmen.find(f => f.name.toLocaleLowerCase(sprachkennung()).includes(gesucht));
        if (erste) setzen({ firma: erste.id }, true);
      }
      if (ereignis.key === "Escape") {
        eingabe.value = "";
        zustand.frage = "";
        zeigen();
      }
    });
    befehl.append(el("span", "", "> " + T("start.suche")), eingabe, el("kbd", "", "/"));
    const stand = el("div", "standzeile", T("start.stand") + " ");
    stand.append(el("b", "", datumText(Netz.stand.erzeugt)));
    zeile.append(befehl, stand);
    return zeile;
  }

  // ---------- Meldungsband ----------

  // Die jüngsten Meldungen als laufende Zeile. Meldungen, die sich nur im Geldgeber unterscheiden,
  // stehen zusammen in einem Eintrag.
  function bandBauen() {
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
    const juengste = eintraege.slice(0, 10);
    const band = el("div", "band");
    band.setAttribute("role", "region");
    band.setAttribute("aria-label", T("band.titel"));
    const lauf = el("div", "band-lauf");
    lauf.style.setProperty("--dauer", (juengste.length * 7) + "s");
    // Die Zeile steht zweimal hintereinander, damit der Lauf ohne Sprung von vorn beginnt.
    for (const doppel of [false, true]) {
      for (const eintrag of juengste) {
        const link = el("a", "band-meldung" + (doppel ? " band-doppel" : ""));
        link.href = "neuigkeiten.html#meldungen";
        if (doppel) {
          link.setAttribute("aria-hidden", "true");
          link.tabIndex = -1;
        }
        const marke = el("i");
        marke.style.setProperty("--f", Meldungen.farben[eintrag.meldung.art]);
        link.append(el("time", "", datumText(eintrag.meldung.datum)), marke, eigenname("b", eintrag.von ? eintrag.von.join(", ") + " → " + eintrag.nach : eintrag.firma), el("span", "", eintrag.von ? eintrag.angabe : eintrag.text));
        lauf.append(link);
      }
    }
    const fenster = el("div", "band-fenster");
    fenster.append(lauf);
    const alleMeldungen = el("a", "band-alle", T("band.alle") + " →");
    alleMeldungen.href = "neuigkeiten.html#meldungen";
    band.append(el("span", "band-kopf", T("band.titel")), fenster, alleMeldungen);
    return band;
  }

  // ---------- Geführter Einstieg ----------

  // Vier Schritte, die je einen Zustand des Plans einstellen. Die Zahlen kommen aus den Daten.
  function schritte() {
    const alle = Netz.sichtbar({ arten: new Set(Netz.arten), nurKreis: false, bis: null });
    const liste = [];
    if (firmen.has("nvidia")) liste.push({ zustand: { firma: "nvidia", modus: "ausfall" }, text: T("netz.schritt1").replace("{zahl}", String(Netz.folgen("nvidia", true, alle).firmen.size)) });
    if (firmen.has("anthropic")) liste.push({ zustand: { firma: "anthropic", modus: "nachbarn" }, text: T("netz.schritt2").replace("{zahl}", String(new Set(alle.filter(k => k.nach === "anthropic").map(k => k.von)).size)) });
    liste.push({ zustand: { firma: null, modus: "nachbarn", nurKreis: true }, text: T("netz.schritt3").replace("{zahl}", String(alle.filter(k => k.kreis).length)) });
    liste.push({ zustand: { firma: null, modus: "nachbarn", nurKreis: false }, text: T("netz.schritt4") });
    return liste;
  }

  function einstiegBauen() {
    const kasten = tafel(T("netz.einstieg"), T("netz.einstiegZusatz"));
    kasten.classList.add("einstieg");
    teile.einstiegText = el("p", "einstieg-text");
    teile.einstiegText.setAttribute("aria-live", "polite");
    teile.einstiegKnoepfe = el("div", "umschalter einstieg-schritte");
    teile.einstiegKnoepfe.setAttribute("role", "group");
    teile.einstiegKnoepfe.setAttribute("aria-label", T("netz.einstieg"));
    const liste = schritte();
    liste.forEach((schritt, nummer) => {
      const knopf = el("button", "", String(nummer + 1));
      knopf.type = "button";
      knopf.setAttribute("aria-label", T("netz.schritt") + " " + (nummer + 1));
      knopf.addEventListener("click", () => schrittZeigen(nummer));
      teile.einstiegKnoepfe.append(knopf);
    });
    teile.weiter = el("button", "einstieg-weiter", T("netz.weiter") + " →");
    teile.weiter.type = "button";
    teile.weiter.addEventListener("click", () => schrittZeigen(zustand.schritt === null ? 0 : (zustand.schritt + 1) % liste.length));
    const zeile = el("div", "einstieg-zeile");
    zeile.append(teile.einstiegKnoepfe, teile.einstiegText, teile.weiter);
    kasten.append(zeile);
    return kasten;
  }

  function schrittZeigen(nummer) {
    const schritt = schritte()[nummer];
    setzen(Object.assign({ arten: new Set(Netz.arten), bis: null, nurKreis: false, schritt: nummer }, schritt.zustand), true);
  }

  // ---------- Plan mit Bedienleiste ----------

  function planBauen() {
    const kasten = tafel(T("netz.plan"));
    teile.planZeile = el("small");
    kasten.firstChild.append(teile.planZeile);

    const leiste = el("div", "netz-leiste");
    teile.modi = el("span", "umschalter");
    teile.modi.setAttribute("role", "group");
    teile.modi.setAttribute("aria-label", T("netz.zeigen"));
    for (const modus of modi) {
      const knopf = el("button", "", T("netzModus." + modus));
      knopf.type = "button";
      knopf.title = T("netzModusText." + modus);
      knopf.dataset.modus = modus;
      knopf.addEventListener("click", () => setzen({ modus }, true));
      teile.modi.append(knopf);
    }
    teile.arten = el("span", "netz-arten");
    for (const art of Netz.arten) {
      const feld = el("label", "netz-wahl");
      const haken = el("input");
      haken.type = "checkbox";
      haken.dataset.art = art;
      haken.addEventListener("change", () => {
        const gewaehlt = new Set(zustand.arten);
        if (haken.checked) gewaehlt.add(art);
        else gewaehlt.delete(art);
        setzen({ arten: gewaehlt });
      });
      feld.append(haken, Netz.strich(art), document.createTextNode(T("netzArt." + art)));
      teile.arten.append(feld);
    }
    const kreisFeld = el("label", "netz-wahl");
    teile.kreis = el("input");
    teile.kreis.type = "checkbox";
    teile.kreis.addEventListener("change", () => setzen({ nurKreis: teile.kreis.checked }));
    kreisFeld.append(teile.kreis, document.createTextNode(T("netz.nurKreis")));
    kreisFeld.title = T("netz.kreisText");

    const zeitFeld = el("label", "netz-wahl netz-zeit");
    teile.zeit = el("input");
    teile.zeit.type = "range";
    teile.zeit.min = "0";
    teile.zeit.max = String(monate.length - 1);
    teile.zeit.step = "1";
    teile.zeit.addEventListener("input", () => {
      const nummer = Number(teile.zeit.value);
      setzen({ bis: nummer >= monate.length - 1 ? null : monate[nummer] });
    });
    teile.zeitText = el("b");
    zeitFeld.append(document.createTextNode(T("netz.zeit") + " "), teile.zeit, teile.zeitText);
    zeitFeld.title = T("netz.zeitText");

    const modellFeld = el("label", "netz-wahl netz-modell");
    teile.modell = el("select");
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
      if (firma) setzen({ firma, modus: "herkunft", arten: new Set(Netz.arten), nurKreis: false }, true);
    });
    modellFeld.append(teile.modell);
    teile.modellHinweis = el("span", "netz-modellhinweis");
    teile.modellHinweis.setAttribute("aria-live", "polite");
    leiste.append(teile.modi, teile.arten, kreisFeld, zeitFeld, modellFeld, teile.modellHinweis);

    teile.plan = el("div", "netz-huelle");
    teile.detail = el("div", "rolle netz-detail");
    teile.detail.setAttribute("aria-live", "polite");
    const buehne = el("div", "netz-buehne");
    buehne.append(teile.plan, teile.detail);
    kasten.append(leiste, buehne, el("p", "netz-lesehilfe", T("netz.lesehilfe")));
    return kasten;
  }

  // ---------- Auswahl rechts neben dem Plan ----------

  function zahlenFeld(wert, text) {
    const feld = el("div");
    feld.append(el("b", "", String(wert)), el("span", "", text));
    return feld;
  }

  function detailZeigen(aus) {
    const kanten = aus.kanten;
    if (!aus.mitte) {
      const zahlen = el("div", "zahlen netz-zahlen");
      zahlen.append(
        zahlenFeld(Netz.daten.firmen.length, T("netz.zFirmen")),
        zahlenFeld(kanten.length, T("netz.zVerbindungen")),
        zahlenFeld(kanten.reduce((s, k) => s + k.belege.length, 0), T("netz.zBelege")),
        zahlenFeld(kanten.filter(k => k.kreis).length, T("netz.zKreis"))
      );
      const rang = el("ol", "netz-rang");
      for (const eintrag of Netz.engpaesse(kanten, 10)) {
        const punkt = el("li");
        const knopf = eigenname("button", firmen.get(eintrag.id).name);
        knopf.type = "button";
        knopf.addEventListener("click", () => setzen({ firma: eintrag.id, modus: "ausfall" }, true));
        punkt.append(knopf, el("span", "", eintrag.zahl + " " + T("netz.zFirmen")));
        rang.append(punkt);
      }
      teile.detail.replaceChildren(zahlen, el("h3", "", T("netz.engpaesse")), rang, el("p", "netz-hinweis", T("netz.engpassHinweis")), el("p", "netz-leise", T("netz.anklicken")));
      return;
    }
    const mitte = firmen.get(aus.mitte);
    const nachBetrag = (a, b) => (Netz.summe(b) || 0) - (Netz.summe(a) || 0);
    const hinein = kanten.filter(k => k.nach === mitte.id).sort(nachBetrag);
    const hinaus = kanten.filter(k => k.von === mitte.id).sort(nachBetrag);
    const kopf = el("div", "auswahl-kopf");
    const titel = el("div");
    const zurSeite = el("a", "profil-verweis", T("netz.firmenseite") + " →");
    zurSeite.href = window.Rahmen.firmaAdresse(mitte.id);
    titel.append(eigenname("strong", mitte.name), el("p", "", T("netz.schicht") + ": " + L(Netz.daten.schichten[mitte.schicht].name)), zurSeite);
    const logo = Netz.logoVon(mitte, true);
    kopf.append(...[logo, titel].filter(Boolean));
    const stuecke = [kopf];
    if (zustand.modus !== "nachbarn") {
      const ausfall = zustand.modus === "ausfall";
      const zahlen = el("div", "zahlen netz-zahlen");
      zahlen.append(zahlenFeld(aus.firmen.size, T(ausfall ? "netz.zHaengen" : "netz.zDavor")), zahlenFeld(Math.max(0, ...aus.firmen.values()), T("netz.zStufen")));
      stuecke.push(zahlen, el("p", "netz-hinweis", T(ausfall ? "netz.ausfallHinweis" : "netz.herkunftHinweis")));
      Netz.daten.schichten.forEach((schicht, nummer) => {
        const ids = [...aus.firmen.keys()].filter(id => firmen.get(id).schicht === nummer).sort((a, b) => aus.firmen.get(a) - aus.firmen.get(b));
        if (!ids.length) return;
        const rang = el("ul", "netz-rang");
        for (const id of ids) {
          const punkt = el("li");
          const knopf = eigenname("button", firmen.get(id).name);
          knopf.type = "button";
          knopf.addEventListener("click", () => setzen({ firma: id }, true));
          punkt.append(knopf, el("span", "", T("netz.stufe") + " " + aus.firmen.get(id)));
          rang.append(punkt);
        }
        stuecke.push(el("h3", "", L(schicht.name) + " (" + ids.length + ")"), rang);
      });
    }
    stuecke.push(el("h3", "", T("netz.bekommt") + " (" + hinein.length + ")"));
    stuecke.push(...(hinein.length ? hinein.map(k => Netz.karte(k, k.von, false)) : [el("p", "netz-leise", T("start.keineLeitung"))]));
    stuecke.push(el("h3", "", T("netz.gibt") + " (" + hinaus.length + ")"));
    stuecke.push(...(hinaus.length ? hinaus.map(k => Netz.karte(k, k.nach, false)) : [el("p", "netz-leise", T("start.keineLeitung"))]));
    teile.detail.replaceChildren(...stuecke);
    teile.detail.scrollTop = 0;
  }

  // ---------- Lage und Firmenliste ----------

  function balken(titel, zeilen) {
    const block = el("div");
    block.append(el("h3", "", titel));
    const liste = el("div", "balken");
    const groesster = Math.max(...zeilen.map(zeile => zeile[1]));
    for (const [name, wert, klasse] of zeilen) {
      const bahn = el("i");
      const fuellung = el("u", klasse || "");
      fuellung.style.setProperty("--w", (wert / groesster * 100) + "%");
      bahn.append(fuellung);
      const schild = el("span", "", name);
      schild.title = name;
      liste.append(schild, bahn, el("em", "", String(wert)));
    }
    block.append(liste);
    return block;
  }

  function lageBauen() {
    const kasten = tafel(T("start.lage"), T("start.stand") + " " + datumText(Netz.stand.erzeugt));
    const alle = Netz.daten.kanten;
    const zahlen = el("div", "zahlen");
    for (const [wert, schluessel] of [[Netz.daten.firmen.length, "netz.zFirmen"], [alle.length, "netz.zVerbindungen"], [alle.reduce((s, k) => s + k.belege.length, 0), "netz.zBelege"], [anbieter.length, "zahl.anbieter"], [modelle.length, "zahl.modelle"]]) zahlen.append(zahlenFeld(wert, T(schluessel)));
    const paar = el("div", "balkenpaar");
    paar.append(
      balken(T("netz.nachSchicht"), Netz.daten.schichten.map((schicht, nummer) => [L(schicht.name), Netz.daten.firmen.filter(f => f.schicht === nummer).length, ""])),
      balken(T("netz.nachArt"), Netz.arten.map(art => [T("netzArt." + art), alle.filter(k => k.art === art).length, "netz-fuell " + art]))
    );
    const bild = el("div", "lagebild");
    bild.append(zahlen, paar);
    kasten.append(bild);
    return kasten;
  }

  // Alle Firmen nach Schicht mit Verweis auf ihre Seite: die Textfassung des Plans.
  function listeBauen() {
    const kasten = tafel(T("netz.alleFirmen"), T("netz.alleFirmenZusatz"));
    const rolle = el("div", "rolle netz-firmenliste");
    Netz.daten.schichten.forEach((schicht, nummer) => {
      const gruppe = el("div");
      const liste = el("ul");
      for (const firma of Netz.daten.firmen.filter(f => f.schicht === nummer).sort((a, b) => a.name.localeCompare(b.name))) {
        const punkt = el("li");
        punkt.append(Netz.firmaLink(firma.id));
        liste.append(punkt);
      }
      gruppe.append(el("h3", "", L(schicht.name)), liste);
      rolle.append(gruppe);
    });
    rolle.append(Netz.nennung());
    kasten.append(rolle);
    return kasten;
  }

  // ---------- Ablauf ----------

  function zeigen() {
    const aus = auswahl();
    teile.plan.replaceChildren(Netz.planZeichnen(aus.kanten, aus, id => setzen({ firma: id }, true)));
    detailZeigen(aus);
    for (const knopf of teile.modi.children) knopf.setAttribute("aria-pressed", String(knopf.dataset.modus === zustand.modus));
    for (const haken of teile.arten.querySelectorAll("input")) haken.checked = zustand.arten.has(haken.dataset.art);
    teile.kreis.checked = zustand.nurKreis;
    teile.zeit.value = String(zustand.bis ? monate.indexOf(zustand.bis) : monate.length - 1);
    const monat = zustand.bis || monate[monate.length - 1] || "";
    teile.zeitText.textContent = monat ? monat.slice(5) + "." + monat.slice(0, 4) : "";
    const liste = schritte();
    [...teile.einstiegKnoepfe.children].forEach((knopf, nummer) => knopf.setAttribute("aria-pressed", String(nummer === zustand.schritt)));
    teile.einstiegText.textContent = zustand.schritt === null ? T("netz.einstiegText") : liste[zustand.schritt].text;
    teile.weiter.textContent = (zustand.schritt === null ? T("netz.starten") : T("netz.weiter")) + " →";
    teile.planZeile.replaceChildren(
      document.createTextNode(zustand.firma ? T("start.gewaehlt") + ": " : ""),
      zustand.firma ? eigenname("span", firmen.get(zustand.firma).name) : document.createTextNode(""),
      document.createTextNode((zustand.firma ? " · " : "") + T("netz.zVerbindungen") + ": " + aus.kanten.length)
    );
    adresseSchreiben();
  }

  function bauen() {
    const reihe = el("div", "reihe");
    reihe.append(lageBauen(), listeBauen());
    ziel.replaceChildren(...[werkzeugzeileBauen(), bandBauen(), einstiegBauen(), planBauen(), reihe].filter(Boolean));
    zeigen();
  }

  document.addEventListener("sprachwechsel", bauen);
  document.addEventListener("keydown", ereignis => {
    const feld = document.getElementById("suche");
    if (ereignis.key === "/" && feld && document.activeElement !== feld && !ereignis.target.closest("input, select, textarea")) {
      ereignis.preventDefault();
      feld.focus();
    }
  });
  adresseLesen();
  bauen();
})();
