// Seiten mit Reitern (Technik, Wissen, Finanzen, Neuigkeiten, Methodik): Reiter für die Bausteine und die Tafel,
// in der der gewählte Baustein steht. Jeder Baustein liegt in einer eigenen Datei (js/<seite>-<name>.js) und
// trägt sich in KI_SCHAUBILDER ein.
// Der Platz auf der Seite trägt als id die Kennung des Bereichs.
// In der gebauten Fassung hat jeder Baustein eine eigene Datei (technik-kontext.html), damit
// Suchmaschinen ihn finden; der erste Baustein steht auf der Seite des Bereichs selbst.
// Braucht js/rahmen.js; diese Datei wird nach den Bausteinen geladen.
(() => {
  "use strict";

  const { T, L, el, tafel, bereich } = window.Rahmen;
  const Klang = window.Klang;
  const schaubilder = window.KI_SCHAUBILDER || {};
  const ziel = document.getElementById(bereich.id);
  const vorhanden = bereich.bausteine.filter(baustein => schaubilder[baustein.id]);
  if (!ziel || !vorhanden.length) return;

  const gebaut = window.Rahmen.gebaut;
  // Alte Sprungziele, deren Baustein heute in einem anderen Bereich steht (wissen.html#limits).
  const umzug = (window.KI_UMZUEGE || []).find(eintrag => eintrag.bereich === bereich.id && "#" + eintrag.baustein === window.location.hash);
  if (umzug && umzug.nach !== bereich.datei) {
    window.location.replace(umzug.nach);
    return;
  }
  const ausDatei = new RegExp("^" + bereich.id + "-([a-z0-9]+)\\.html$").exec(window.location.pathname.split("/").pop() || "");
  const ausAdresse = () => decodeURIComponent(window.location.hash.slice(1)) || (gebaut && ausDatei ? ausDatei[1] : "");
  const dateiVon = id => id === vorhanden[0].id ? bereich.datei : bereich.datei.replace(".html", "-" + id + ".html");
  let aktiv = schaubilder[ausAdresse()] ? ausAdresse() : vorhanden[0].id;

  function waehlen(id, vonHand) {
    if (!schaubilder[id]) return;
    if (gebaut && vonHand) {
      window.location.href = dateiVon(id);
      return;
    }
    aktiv = id;
    bauen();
    if (!vonHand) return;
    Klang.doppelton();
    try {
      window.history.replaceState(null, "", "#" + id);
    } catch (_) {
      return;
    }
  }

  function bauen() {
    const reiter = el("div", "reiter");
    reiter.setAttribute("role", "group");
    reiter.setAttribute("aria-label", T("tech.reiter"));
    bereich.bausteine.forEach(baustein => {
      const knopf = el("button");
      knopf.type = "button";
      knopf.textContent = L(baustein.name);
      if (schaubilder[baustein.id]) {
        knopf.setAttribute("aria-pressed", String(baustein.id === aktiv));
        knopf.addEventListener("click", () => waehlen(baustein.id, true));
      } else {
        knopf.disabled = true;
        knopf.title = T("stand.geplant");
      }
      reiter.append(knopf);
    });
    const baustein = bereich.bausteine.find(eintrag => eintrag.id === aktiv);
    const kasten = tafel(L(baustein.name), L(baustein.text));
    const rumpf = el("div", "schaubild-rumpf");
    kasten.append(rumpf);
    ziel.replaceChildren(reiter, kasten);
    schaubilder[aktiv].bauen(rumpf);
    window.Rahmen.unterpunkt(aktiv);
    // Titel und Beschreibung nennen den gewählten Baustein.
    document.title = L(baustein.name) + " · " + L(bereich.name) + " · KI/AI-Netz";
    const beschreibung = document.querySelector('meta[name="description"]');
    if (beschreibung) beschreibung.content = L(baustein.name) + ": " + L(baustein.text) + ". " + L(bereich.text);
  }

  document.addEventListener("sprachwechsel", bauen);
  window.addEventListener("hashchange", () => {
    if (schaubilder[ausAdresse()] && ausAdresse() !== aktiv) waehlen(ausAdresse(), false);
  });
  bauen();
})();
