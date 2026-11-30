// Firmenseite: eine Firma in der Mitte, links von wem sie etwas bekommt, rechts an wen sie etwas
// gibt, jede Verbindung mit ihren Belegen. Die Firma steht in der Adresse: firma.html?id=nvidia,
// in der gebauten Fassung firma-nvidia.html.
// Braucht js/rahmen.js, js/hilfen.js und js/netz.js sowie daten/anbieter.js und daten/abhaengigkeiten.js.
(() => {
  "use strict";

  const { T, L, el, tafel } = window.Rahmen;
  const Netz = window.Netz;
  const { eigenname } = window.Hilfen;
  const ziel = document.getElementById("firma");
  if (!ziel || !Netz) return;

  const firmen = Netz.firmen;
  const ausDatei = /firma-([a-z0-9-]+)\.html$/.exec(window.location.pathname);
  const kennung = ausDatei ? ausDatei[1] : new URLSearchParams(window.location.search).get("id") || "";
  const alle = Netz.sichtbar({ arten: new Set(Netz.arten), nurKreis: false, bis: null });

  function zahlenFeld(wert, text) {
    const feld = el("div");
    feld.append(el("b", "", String(wert)), el("span", "", text));
    return feld;
  }

  // Ohne gültige Kennung zeigt die Seite das Verzeichnis aller Firmen.
  function verzeichnisBauen() {
    const kasten = tafel(T("netz.alleFirmen"), T("netz.alleFirmenZusatz"));
    const rolle = el("div", "netz-firmenliste");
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
    ziel.replaceChildren(kasten);
  }

  function spalte(titel, kanten, gegenueber, fern) {
    const block = el("section", "kette-spalte");
    block.append(el("h3", "", titel + " (" + kanten.length + ")"));
    if (kanten.length) block.append(...kanten.map(k => Netz.karte(k, gegenueber(k), kanten.length <= 3)));
    else block.append(el("p", "netz-leise", T("start.keineLeitung")));
    if (fern.length) {
      const weiter = el("p", "netz-leise kette-fern", T("firma.weiter") + ": ");
      fern.forEach((id, nummer) => weiter.append(document.createTextNode(nummer ? ", " : ""), Netz.firmaLink(id)));
      block.append(weiter);
    }
    return block;
  }

  function bauen() {
    const firma = firmen.get(kennung);
    if (!firma) {
      verzeichnisBauen();
      return;
    }
    const nachBetrag = (a, b) => (Netz.summe(b) || 0) - (Netz.summe(a) || 0);
    const hinein = alle.filter(k => k.nach === firma.id).sort(nachBetrag);
    const hinaus = alle.filter(k => k.von === firma.id).sort(nachBetrag);
    const davor = Netz.folgen(firma.id, false, alle).firmen;
    const danach = Netz.folgen(firma.id, true, alle).firmen;
    const schicht = L(Netz.daten.schichten[firma.schicht].name);
    const satz = T("firma.satz").replace("{name}", firma.name).replace("{schicht}", schicht)
      .replace("{von}", String(new Set(hinein.map(k => k.von)).size)).replace("{an}", String(new Set(hinaus.map(k => k.nach)).size))
      .replace("{haengen}", String(danach.size));

    // Überschrift, Vorspann, Titel und Beschreibung der Seite tragen den Namen der Firma.
    const zeiger = el("i", "zeiger");
    zeiger.setAttribute("aria-hidden", "true");
    document.getElementById("seitentitel").replaceChildren(eigenname("span", firma.name), document.createTextNode(" "), el("span", "", T("firma.akzent")), zeiger);
    document.getElementById("seitentitel").firstChild.className = "firmenname";
    document.getElementById("seitentext").textContent = satz;
    document.title = firma.name + " · " + T("firma.titel") + " · KI/AI-Netz";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = satz;

    const mitte = el("div", "kette-mitte");
    const kopf = el("div", "auswahl-kopf");
    const titel = el("div");
    titel.append(eigenname("strong", firma.name), el("p", "", T("netz.schicht") + ": " + schicht));
    kopf.append(...[Netz.logoVon(firma, true), titel].filter(Boolean));
    const zahlen = el("div", "zahlen netz-zahlen");
    zahlen.append(zahlenFeld(davor.size, T("netz.zDavor")), zahlenFeld(danach.size, T("netz.zHaengen")));
    const verweise = el("p", "kette-verweise");
    const imPlan = el("a", "profil-verweis", T("firma.imPlan") + " →");
    imPlan.href = "index.html#firma=" + firma.id;
    const ausfall = el("a", "profil-verweis", T("firma.ausfall") + " →");
    ausfall.href = "index.html#firma=" + firma.id + "&modus=ausfall";
    verweise.append(imPlan, ausfall);
    mitte.append(kopf, zahlen, verweise);
    const eintrag = firma.anbieter ? Netz.anbieter.get(firma.anbieter) : null;
    if (eintrag) {
      const profil = el("a", "profil-verweis", T("profil.oeffnen") + " →");
      profil.href = "anbieter.html#" + eintrag.id;
      mitte.append(el("p", "kette-portraet", L(eintrag.portraet)), profil);
    }
    mitte.append(el("p", "kette-pfeile", "← " + T("firma.woher") + " · " + T("firma.wohin") + " →"));

    const kette = el("div", "kette");
    kette.append(
      spalte(T("netz.bekommt"), hinein, k => k.von, [...davor.keys()].filter(id => !hinein.some(k => k.von === id))),
      mitte,
      spalte(T("netz.gibt"), hinaus, k => k.nach, [...danach.keys()].filter(id => !hinaus.some(k => k.nach === id)))
    );
    const kasten = tafel(T("firma.kette"), T("start.stand") + " " + window.Hilfen.datumText(Netz.stand.erzeugt));
    kasten.append(kette, el("p", "netz-hinweis", T("netz.engpassHinweis")), Netz.nennung());
    ziel.replaceChildren(kasten);
  }

  document.addEventListener("sprachwechsel", bauen);
  bauen();
})();
