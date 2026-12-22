// Firmenseite: Kopf mit Kennzahlen, der Platz der Firma in den acht Schichten, links von wem sie
// etwas bekommt, rechts an wen sie etwas gibt, jede Verbindung mit ihren Belegen. Die Firma steht
// in der Adresse: firma.html?id=nvidia, in der gebauten Fassung firma-nvidia.html.
// Braucht js/rahmen.js, js/hilfen.js und js/netz.js sowie daten/anbieter.js und daten/abhaengigkeiten.js.
(() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const Netz = window.Netz;
  const { eigenname, datumText } = window.Hilfen;
  const ziel = document.getElementById("firma");
  if (!ziel || !Netz) return;

  const firmen = Netz.firmen;
  const schichten = Netz.daten.schichten;
  const ausDatei = /firma-([a-z0-9-]+)\.html$/.exec(window.location.pathname);
  const kennung = ausDatei ? ausDatei[1] : new URLSearchParams(window.location.search).get("id") || "";
  const alle = Netz.sichtbar({ arten: new Set(Netz.arten), nurKreis: false, bis: null });

  const verweis = (klasse, text, adresse) => {
    const link = el("a", klasse, text);
    link.href = adresse;
    return link;
  };

  // Ohne gültige Kennung zeigt die Seite das Verzeichnis aller Firmen.
  function verzeichnisBauen() {
    const abschnitt = el("section");
    abschnitt.append(el("h2", "", T("netz.alleFirmen")), el("p", "vorspann-klein", T("netz.alleFirmenText")), Netz.firmenkacheln(), Netz.nennung());
    ziel.replaceChildren(abschnitt);
  }

  // Eine Spalte: die direkten Verbindungen als Zeilen mit Belegen, darunter die weiter entfernten Firmen.
  function spalte(titel, kanten, gegenueber, fern) {
    const block = el("section");
    block.append(el("h2", "", titel), el("p", "etikett", kanten.length + " " + T(kanten.length === 1 ? "firma.verbindung" : "netz.zVerbindungen")));
    const groesster = Math.max(0, ...kanten.map(k => Netz.summe(k) || 0));
    if (kanten.length) {
      block.append(...kanten.map(k => {
        const id = gegenueber(k);
        return Netz.zeile(k, id, groesster, [verweis("knopf klein", T("netz.firmenseite") + " →", window.Rahmen.firmaAdresse(id)), verweis("knopf klein leise", T("firma.imPlan"), "index.html#firma=" + id)], kanten.length <= 3);
      }));
    } else {
      block.append(el("p", "einzelheiten-text", T("start.keineLeitung")));
    }
    if (fern.length) {
      const liste = el("div", "fernliste");
      for (const id of fern.sort((a, b) => firmen.get(a).schicht - firmen.get(b).schicht || firmen.get(a).name.localeCompare(firmen.get(b).name))) {
        const link = Netz.firmaLink(id, "schild");
        link.style.setProperty("--f", Netz.schichtfarbe(firmen.get(id).schicht));
        link.prepend(el("i"));
        liste.append(link);
      }
      block.append(el("p", "etikett fern-titel", T("firma.weiter") + " · " + fern.length), liste);
    }
    return block;
  }

  function bauen() {
    const firma = firmen.get(kennung);
    if (!firma) {
      verzeichnisBauen();
      return;
    }
    // Die Seite trägt die Farbe der Schicht, in der die Firma steht.
    document.body.style.setProperty("--f", Netz.schichtfarbe(firma.schicht));
    const nachBetrag = (a, b) => (Netz.summe(b) || 0) - (Netz.summe(a) || 0);
    const hinein = alle.filter(k => k.nach === firma.id).sort(nachBetrag);
    const hinaus = alle.filter(k => k.von === firma.id).sort(nachBetrag);
    const davor = Netz.folgen(firma.id, false, alle).firmen;
    const danach = Netz.folgen(firma.id, true, alle).firmen;
    const schicht = L(schichten[firma.schicht].name);
    const von = new Set(hinein.map(k => k.von)).size;
    const an = new Set(hinaus.map(k => k.nach)).size;
    const satz = T("firma.satz").replace("{name}", firma.name).replace("{schicht}", schicht)
      .replace("{von}", von === 1 ? T("firma.vonEine") : T("firma.vonMehrere").replace("{zahl}", String(von)))
      .replace("{an}", an === 1 ? T("firma.anEine") : T("firma.anMehrere").replace("{zahl}", String(an)))
      .replace("{haengen}", danach.size === 1 ? T("firma.haengtEine") : T("firma.haengenMehrere").replace("{zahl}", String(danach.size)));

    // Überschrift, Vorspann, Titel und Beschreibung der Seite tragen den Namen der Firma.
    document.getElementById("seitentitel").replaceChildren(eigenname("span", firma.name), document.createTextNode(" "), el("span", "", T("firma.akzent")));
    document.getElementById("seitentitel").firstChild.className = "firmenname";
    document.getElementById("seitentext").textContent = satz;
    document.title = firma.name + " · " + T("firma.titel") + " · KI/AI-Netz";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = satz;

    // Kopf: Logo, Schicht, vier Kennzahlen und die Wege ins Mosaik.
    const kopf = el("section", "firmenkopf");
    const schild = el("span", "schild");
    schild.append(el("i"), document.createTextNode(schicht));
    const zahlen = el("div", "kennzahlen");
    for (const [wert, text] of [[von, T("firma.zVon")], [an, T("firma.zAn")], [davor.size, T("netz.zDavor")], [danach.size, T("netz.zHaengen")]]) {
      const feld = el("div", "kennzahl");
      feld.append(el("b", "", String(wert)), el("span", "", text));
      zahlen.append(feld);
    }
    const wege = el("div", "reihe");
    wege.append(verweis("knopf", T("firma.imPlan") + " →", "index.html#firma=" + firma.id), verweis("knopf leise", T("firma.ausfall") + " →", "index.html#firma=" + firma.id + "&modus=ausfall"));
    const eintrag = firma.anbieter ? Netz.anbieter.get(firma.anbieter) : null;
    if (eintrag) wege.append(verweis("knopf leise", T("profil.oeffnen") + " →", "anbieter.html#" + eintrag.id));
    const zeichen = Netz.logoVon(firma, true);
    const kopfzeile = el("div", "reihe");
    kopfzeile.append(...[zeichen, schild].filter(Boolean));
    kopf.append(kopfzeile);
    if (eintrag) kopf.append(el("p", "vorspann-klein", L(eintrag.portraet)));
    kopf.append(zahlen, wege);

    // Platz in den Schichten: alle acht in ihrer Reihenfolge, die der Firma hervorgehoben.
    const platz = el("section", "abschnitt");
    const leiste = el("div", "schichtleiste");
    schichten.forEach((eine, nummer) => {
      const stein = el("div", "stein" + (nummer === firma.schicht ? " hier" : ""));
      stein.style.setProperty("--f", Netz.schichtfarbe(nummer));
      stein.append(el("span", "", L(eine.name)));
      leiste.append(stein);
    });
    platz.append(el("p", "etikett", T("firma.platz")), leiste);

    const kette = el("div", "zweiteiler abschnitt");
    kette.append(
      spalte(T("netz.bekommt"), hinein, k => k.von, [...davor.keys()].filter(id => !hinein.some(k => k.von === id))),
      spalte(T("netz.gibt"), hinaus, k => k.nach, [...danach.keys()].filter(id => !hinaus.some(k => k.nach === id)))
    );
    const schluss = el("section", "abschnitt");
    schluss.append(el("p", "pfad", T("start.stand") + " " + datumText(Netz.stand.erzeugt)), el("p", "einzelheiten-text", T("netz.engpassHinweis")), Netz.nennung());
    ziel.replaceChildren(kopf, platz, kette, schluss);
  }

  document.addEventListener("sprachwechsel", bauen);
  bauen();
})();
