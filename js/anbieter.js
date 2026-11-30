// Anbieterseite: links das Verzeichnis aller Anbieter, rechts das Profil des gewählten Anbieters.
// Braucht js/rahmen.js und js/hilfen.js sowie daten/anbieter.js, daten/beziehungen.js und daten/modelle.js.
(() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const { logo, verweis, hostname, datumText, zahlText, eigenname, offeneFelder, linien, sprachkennung } = window.Hilfen;
  const Klang = window.Klang;
  const anbieter = window.KI_ANBIETER || [];
  const gruppen = window.KI_GRUPPEN || [];
  const laender = window.KI_LAENDER || {};
  const beziehungen = window.KI_BEZIEHUNGEN || [];
  const modelle = window.KI_MODELLE || [];
  const modellStand = window.KI_MODELLE_STAND || {};
  const ziel = document.getElementById("anbieter");
  if (!ziel || !anbieter.length) return;

  const nachKennung = new Map(anbieter.map(eintrag => [eintrag.id, eintrag]));
  // Ein- und Ausgabearten aus den Modelldaten und der Text, unter dem sie angezeigt werden.
  const artTexte = { text: "art.text", image: "art.bild", video: "art.video", audio: "art.audio", pdf: "art.pdf" };
  const ausAdresse = () => decodeURIComponent(window.location.hash.slice(1));

  let aktiv = nachKennung.has(ausAdresse()) ? ausAdresse() : anbieter[0].id;
  let frage = "";
  let liste = null;
  let trefferZeile = null;
  let profil = null;
  // Jede der fünf Gruppen hat eine Farbe aus css/mosaik.css, in fester Reihenfolge.
  const gruppenfarben = ["blau", "orange", "tuerkis", "gelb", "pink"];
  const gruppenfarbe = gruppe => "var(--" + gruppenfarben[gruppen.indexOf(gruppe) % gruppenfarben.length] + ")";
  const schmal = () => window.matchMedia("(max-width: 1100px)").matches;

  function passt(eintrag) {
    if (!frage) return true;
    const land = laender[eintrag.land] || {};
    const gruppe = gruppen.find(g => g.id === eintrag.gruppe) || { name: {} };
    const text = [eintrag.name, eintrag.kurz, eintrag.produkt, eintrag.spitzenmodell.name, land.de, land.en, land.tr, gruppe.name.de, gruppe.name.en, gruppe.name.tr].join(" ");
    return text.toLocaleLowerCase(sprachkennung()).includes(frage.toLocaleLowerCase(sprachkennung()));
  }

  function listeFuellen() {
    const teile = [];
    let treffer = 0;
    for (const gruppe of gruppen) {
      const mitglieder = anbieter.filter(eintrag => eintrag.gruppe === gruppe.id && passt(eintrag));
      if (!mitglieder.length) continue;
      const kopf = el("h3", "verz-gruppe");
      kopf.style.setProperty("--f", gruppenfarbe(gruppe));
      kopf.append(el("i"), document.createTextNode(L(gruppe.name)), el("em", "", String(mitglieder.length)));
      teile.push(kopf);
      for (const eintrag of mitglieder) {
        treffer++;
        const knopf = el("button", "verz-eintrag");
        knopf.type = "button";
        knopf.dataset.id = eintrag.id;
        knopf.style.setProperty("--f", gruppenfarbe(gruppe));
        knopf.setAttribute("aria-pressed", String(eintrag.id === aktiv));
        const text = el("span");
        text.append(eigenname("b", eintrag.name), el("small", "", L(laender[eintrag.land]) + " · " + eintrag.spitzenmodell.name));
        knopf.append(logo(eintrag, false), text);
        knopf.addEventListener("click", () => waehlen(eintrag.id, true));
        teile.push(knopf);
      }
    }
    if (!treffer) teile.push(el("p", "verz-leer", T("verz.keinTreffer")));
    liste.replaceChildren(...teile);
    trefferZeile.textContent = treffer + " / " + anbieter.length;
  }

  function verzeichnisBauen() {
    const kasten = el("aside", "verzeichnis");
    kasten.setAttribute("aria-label", T("verz.titel"));
    trefferZeile = el("small", "zahl");
    const eingabe = el("input", "feld");
    eingabe.type = "search";
    eingabe.id = "suche";
    eingabe.autocomplete = "off";
    eingabe.placeholder = T("start.suchfeld");
    eingabe.setAttribute("aria-label", T("start.suchfeld"));
    eingabe.value = frage;
    eingabe.addEventListener("input", () => {
      frage = eingabe.value.trim();
      listeFuellen();
    });
    eingabe.addEventListener("keydown", ereignis => {
      if (ereignis.key === "Enter") {
        const erster = liste.querySelector(".verz-eintrag");
        if (erster) waehlen(erster.dataset.id, true);
      }
      if (ereignis.key === "Escape") {
        eingabe.value = "";
        frage = "";
        listeFuellen();
      }
    });
    const kopf = el("div", "verz-kopf");
    kopf.append(el("p", "etikett", T("verz.titel")), trefferZeile);
    liste = el("div", "verz-liste");
    kasten.append(kopf, eingabe, liste);
    listeFuellen();
    return kasten;
  }

  // Abschnitt des Profils: Titel, Zusatz rechts und der Inhalt.
  function abschnitt(titel, zusatz, ...inhalt) {
    const block = el("section", "profil-teil");
    const kopf = el("h3", "", titel);
    if (zusatz) kopf.append(el("small", "", zusatz));
    block.append(kopf, ...inhalt);
    return block;
  }

  function modellTabelle(eigene) {
    const tabelle = el("table", "tabelle");
    const kopfzeile = el("tr");
    for (const [schluessel, rechts] of [["mod.modell", false], ["mod.datum", false], ["mod.kontext", true], ["mod.maxAusgabe", true], ["mod.preisEin", true], ["mod.preisAus", true], ["mod.arten", false]]) {
      const zelle = el("th", rechts ? "rechts" : "", T(schluessel));
      zelle.scope = "col";
      kopfzeile.append(zelle);
    }
    const kopf = el("thead");
    kopf.append(kopfzeile);
    const rumpf = el("tbody");
    const arten = werte => werte.map(wert => T(artTexte[wert] || "art.text")).join(", ");
    for (const modell of eigene) {
      const zeile = el("tr", modell.status === "deprecated" ? "matt" : "");
      const name = el("td");
      name.append(eigenname("b", modell.name));
      if (modell.status) name.append(el("em", "merkmal", T("mod." + modell.status)));
      // Die Merkmale stehen unter dem Namen, damit die Tabelle schmal bleibt.
      const merkmale = el("div");
      for (const [vorhanden, schluessel] of [[modell.denken, "mod.denken"], [modell.werkzeuge, "mod.werkzeuge"], [modell.offeneGewichte, "mod.offeneGewichte"]]) {
        if (vorhanden) merkmale.append(el("em", "merkmal", T(schluessel)));
      }
      zeile.append(
        name,
        el("td", "", datumText(modell.datum) || "–"),
        el("td", "rechts", zahlText(modell.kontext)),
        el("td", "rechts", zahlText(modell.ausgabe)),
        el("td", "rechts", modell.preis ? zahlText(modell.preis.ein, 4) : "–"),
        el("td", "rechts", modell.preis ? zahlText(modell.preis.aus, 4) : "–"),
        el("td", "", arten(modell.eingabeArten) + " → " + arten(modell.ausgabeArten))
      );
      if (merkmale.childElementCount) name.append(merkmale);
      rumpf.append(zeile);
    }
    tabelle.append(kopf, rumpf);
    const huelle = el("div", "tabellenhuelle");
    huelle.append(tabelle);
    return huelle;
  }

  // Belegte Verbindungen zu anderen Anbietern: wer, was, wann und die Quelle.
  function verbindungsliste(eigene) {
    const rumpf = el("ul", "bezugsliste");
    const name = id => {
      const link = eigenname("a", nachKennung.get(id).kurz);
      link.href = "anbieter.html#" + id;
      return link;
    };
    for (const b of eigene) {
      const punkt = el("li");
      punkt.style.setProperty("--f", linien[b.art].farbe);
      const wer = el("b");
      wer.append(name(b.von), document.createTextNode(" → "), name(b.nach));
      const art = el("span", "schild");
      art.append(el("i"), document.createTextNode(T("beziehung." + b.art)));
      const quelle = verweis(b.quelle.url, hostname(b.quelle.url));
      quelle.title = b.quelle.name;
      punkt.append(wer, art, el("p", "", L(b.text) + " · " + datumText(b.datum) + (b.gesichert ? "" : " · " + T("start.ungesichert"))), quelle);
      rumpf.append(punkt);
    }
    return rumpf;
  }

  function profilZeigen() {
    const eintrag = nachKennung.get(aktiv);
    const gruppe = gruppen.find(g => g.id === eintrag.gruppe);
    const modell = eintrag.spitzenmodell;
    const eigeneModelle = modelle.filter(m => m.anbieter === aktiv);
    const eigene = beziehungen.filter(b => b.von === aktiv || b.nach === aktiv);

    // Kopf: Logo, Name, Gruppe und Land als Schilder, Kurzporträt, Wege weiter.
    const kopf = el("header", "profil-kopf");
    const titel = el("div");
    const marken = el("div", "reihe");
    const gruppenSchild = el("span", "schild");
    gruppenSchild.style.setProperty("--f", gruppenfarbe(gruppe));
    gruppenSchild.append(el("i"), document.createTextNode(L(gruppe.name)));
    marken.append(gruppenSchild, el("span", "schild leise", L(laender[eintrag.land])));
    if (eintrag.status !== "unveraendert") marken.append(el("span", "schild leise", T("status." + eintrag.status)));
    const wege = el("div", "reihe");
    const website = verweis(eintrag.web, hostname(eintrag.web) + " ↗");
    website.className = "knopf klein leise";
    const zumBild = el("a", "knopf klein", T("profil.imPlan") + " →");
    zumBild.href = "index.html#firma=" + eintrag.id;
    wege.append(zumBild, website);
    titel.append(eigenname("h2", eintrag.name), marken, el("p", "vorspann-klein", L(eintrag.portraet)), wege);
    kopf.append(logo(eintrag, true), titel);
    const teile = [kopf];
    if (eintrag.hinweis) teile.push(el("p", "hinweis", L(eintrag.hinweis)));

    // Vier Kennzahlen.
    const zahlen = el("div", "kennzahlen");
    const spitze = el("div", "kennzahl text");
    spitze.append(eigenname("b", modell.name), el("span", "", T("feld.spitzenmodell") + " · " + T("art." + modell.art)));
    const feld = (wert, text) => {
      const kachel = el("div", "kennzahl");
      kachel.append(el("b", "", wert), el("span", "", text));
      return kachel;
    };
    zahlen.append(spitze, feld(String(eigeneModelle.length), T("profil.modelle")), feld(String(eigene.length), T("profil.verbindungen")), feld(eintrag.gruendung ? String(eintrag.gruendung) : "–", T("feld.gruendung")));
    teile.push(zahlen);

    const werte = el("dl", "werte");
    const modellText = modell.name + " · " + T("art." + modell.art) + (modell.datum ? " · " + datumText(modell.datum) + (modell.datumBelegt ? "" : " (" + T("start.datumUnsicher") + ")") : "");
    for (const [schluessel, wert] of [
      ["feld.gruppe", L(gruppe.name)],
      ["feld.land", L(laender[eintrag.land])],
      ["feld.sitz", L(eintrag.sitz)],
      ["feld.gruendung", eintrag.gruendung ? String(eintrag.gruendung) : "–"],
      ["feld.produkt", eintrag.produkt || "–"],
      ["feld.spitzenmodell", modellText]
    ]) werte.append(el("dt", "", T(schluessel)), el("dd", "", wert));
    const seite = el("dd");
    seite.append(verweis(eintrag.web, hostname(eintrag.web)));
    const beleg = el("dd");
    beleg.append(verweis(modell.quelle.url, hostname(modell.quelle.url)));
    beleg.title = modell.quelle.name;
    werte.append(el("dt", "", T("feld.website")), seite, el("dt", "", T("feld.modellQuelle")), beleg);
    const stammdaten = [werte];
    const offen = offeneFelder(eintrag);
    if (offen) stammdaten.push(el("p", "profil-notiz", offen));
    teile.push(abschnitt(T("profil.stammdaten"), T("profil.geprueft") + " " + datumText(eintrag.geprueftAm), ...stammdaten));

    teile.push(eigeneModelle.length
      ? abschnitt(T("profil.modelle"), String(eigeneModelle.length), el("p", "profil-notiz", T("profil.modellHinweis") + " " + datumText(modellStand.abgerufenAm) + ". " + T("profil.modellGrenze")), modellTabelle(eigeneModelle))
      : abschnitt(T("profil.modelle"), "0", el("p", "profil-notiz", T("profil.keineModelle"))));

    teile.push(abschnitt(T("profil.verbindungen"), String(eigene.length), eigene.length ? verbindungsliste(eigene) : el("p", "profil-notiz", T("start.keineLeitung"))));

    const quellen = el("ul", "quellenliste");
    for (const quelle of eintrag.quellen) {
      const punkt = el("li");
      // Die Beschreibung der Quelle liegt nur auf Deutsch vor; in den anderen Sprachen steht allein die Adresse.
      punkt.append(verweis(quelle.url, hostname(quelle.url)));
      if (window.Rahmen.sprache() === "de") punkt.append(document.createTextNode(" · " + quelle.name));
      quellen.append(punkt);
    }
    teile.push(abschnitt(T("profil.quellen"), String(eintrag.quellen.length), quellen));
    profil.replaceChildren(...teile);
  }

  function waehlen(id, vonHand) {
    if (!nachKennung.has(id)) return;
    aktiv = id;
    for (const knopf of liste.querySelectorAll(".verz-eintrag")) knopf.setAttribute("aria-pressed", String(knopf.dataset.id === id));
    profilZeigen();
    // In der breiten Ansicht steht das Profil neben dem Verzeichnis, in der schmalen darunter.
    if (schmal()) profil.scrollIntoView({ block: "start" });
    else document.getElementById("inhalt").scrollTop = 0;
    if (!vonHand) return;
    Klang.doppelton();
    try {
      window.history.replaceState(null, "", "#" + id);
    } catch (_) {
      return;
    }
  }

  function bauen() {
    profil = el("article", "profil");
    profil.setAttribute("aria-label", T("profil.titel"));
    const spalten = el("div", "zweispalter");
    spalten.append(verzeichnisBauen(), profil);
    ziel.replaceChildren(spalten);
    profilZeigen();
  }

  document.addEventListener("sprachwechsel", bauen);
  window.addEventListener("hashchange", () => {
    if (nachKennung.has(ausAdresse()) && ausAdresse() !== aktiv) waehlen(ausAdresse(), false);
  });
  document.addEventListener("keydown", ereignis => {
    const feld = document.getElementById("suche");
    if (ereignis.key === "/" && feld && document.activeElement !== feld) {
      ereignis.preventDefault();
      feld.focus();
    }
  });
  bauen();
})();
