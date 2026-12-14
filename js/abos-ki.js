// Seiten je KI im Bereich „Abos und Limits“: Töpfe im Bild, Größenvergleich, Abos mit Preis, was bei voller
// Grenze geht, offene Angaben und Quellen. Alle Seiten haben denselben Aufbau; die Inhalte stehen in
// daten/limits.js, Preise und Verhältnisse in daten/abos.js.
// Braucht js/rahmen.js, js/hilfen.js und js/limits-bilder.js sowie daten/anbieter.js.
(() => {
  "use strict";

  const { L, el } = window.Rahmen;
  const { zahlText, datumText, eigenname, logo, tabelle, quellenliste } = window.Hilfen;
  const Bilder = window.LimitBilder;
  const Klang = window.Klang;
  const anbieter = new Map((window.KI_ANBIETER || []).map(eintrag => [eintrag.id, eintrag]));
  const waehrung = (window.KI_ABOS_STAND || {}).waehrung || "USD";
  // Texte in Tabellen sind Eigennamen (Zeichenkette) oder Texte je Sprache.
  const wort = wert => typeof wert === "string" ? wert : L(wert);

  function seite(angaben) {
    const firma = anbieter.get(angaben.anbieter);
    const abos = (window.KI_ABOS || []).filter(abo => abo.anbieter === angaben.anbieter);
    // Bleibt beim Sprachwechsel erhalten. Zu Beginn das Abo aus „start“, sonst das günstigste Bezahl-Abo.
    const stand = { abo: angaben.start || (abos.find(abo => abo.preis > 0) || abos[0]).id };
    // Das größte Verhältnis bestimmt, wie stark die Gefäße wachsen; so bleiben alle Seiten gleich hoch.
    const groesstes = Math.max(2, ...angaben.toepfe.flatMap(topf => Object.values(topf.groesse || {})));
    const vielfaches = (zahl, hoechstens) => zahl === 1 ? L({ de: "Grundmenge", en: "Base amount", tr: "Temel miktar" }) : (hoechstens ? L({ de: "bis zu", en: "up to", tr: "en çok" }) + " " : "") + zahl + " × " + angaben.grund;

    function bauen(ziel) {
      const abschnitt = text => el("h3", "", L(text));
      const kopf = el("div", "lb-kopf");
      const name = el("div");
      name.append(eigenname("b", firma.name), el("p", "erklaerung", L(angaben.kurz)));
      kopf.append(logo(firma, true), name);
      const kennzahlen = el("div", "kennzahlen");
      for (const eintrag of angaben.kennzahlen) {
        const kachel = el("div", "kennzahl text");
        kachel.append(el("b", "", L(eintrag.wert)), el("span", "", L(eintrag.text)));
        kennzahlen.append(kachel);
      }

      // Töpfe: Die Höhe eines Gefäßes wächst mit dem Verhältnis zur Grundmenge, gedämpft, damit alles ins Bild passt.
      const karten = el("div", "lb-karten");
      const wahl = el("div", "umschalter");
      function toepfeZeigen() {
        for (const knopf of wahl.children) knopf.setAttribute("aria-pressed", String(knopf.value === stand.abo));
        karten.replaceChildren(...angaben.toepfe.map(topf => {
          const da = topf.abos.includes(stand.abo);
          const faktor = topf.groesse && topf.groesse[stand.abo];
          const grund = topf.art === "becher" ? 70 : topf.klein ? 110 : topf.art === "fass" ? 110 : 130;
          const hoehe = Math.round(grund * (faktor ? 1 + Math.log2(faktor) / Math.log2(groesstes) * 0.6 : 1));
          const karte = Bilder.karte({
            art: topf.art, ton: topf.ton, tropft: topf.tropft, hoehe, stand: da ? topf.stand : 0, klasse: da ? "" : "fehlt",
            name: L(topf.name), zusatz: L(topf.zusatz), regel: L(da ? topf.regel : (topf.fehltJe || {})[stand.abo] || topf.fehlt)
          });
          if (da && topf.groesse) karte.querySelector(".lb-zusatz").after(el("em", "lb-faktor", faktor ? vielfaches(faktor, topf.hoechstens) : L({ de: "Größe nicht veröffentlicht", en: "Size not published", tr: "Boyutu yayımlanmamış" })));
          return karte;
        }));
      }
      for (const abo of abos) {
        const knopf = eigenname("button", abo.name);
        knopf.type = "button";
        knopf.value = abo.id;
        knopf.addEventListener("click", () => {
          stand.abo = abo.id;
          Klang.doppelton();
          toepfeZeigen();
        });
        wahl.append(knopf);
      }
      toepfeZeigen();

      // Klötzchen: nur dort, wo der Anbieter Verhältnisse veröffentlicht.
      const groessen = [];
      if (angaben.groessen) {
        groessen.push(abschnitt({ de: "Wie groß ist das im Vergleich?", en: "How large is that in comparison?", tr: "Karşılaştırınca ne kadar büyük?" }));
        for (const gruppe of angaben.groessen) {
          const zeilen = abos.map(abo => {
            const zahl = abo[gruppe.feld];
            const bekannt = typeof zahl === "number";
            const worte = gruppe.feld === "fenster" ? abo.fensterText : abo.wocheText;
            return {
              name: eigenname("b", abo.name), ton: gruppe.ton, anzahl: bekannt ? zahl * gruppe.mal : null,
              zusatz: bekannt ? vielfaches(zahl, angaben.toepfe.some(topf => topf.hoechstens)) : L(worte),
              statt: L(zahl === "keins" ? gruppe.keins : { de: "nicht veröffentlicht", en: "not published", tr: "yayımlanmamış" })
            };
          });
          groessen.push(el("p", "lb-zwischen", L(gruppe.titel)), Bilder.kloetze(zeilen, gruppe.spalten));
        }
        groessen.push(el("p", "notiz", L(angaben.groessenNotiz)));
      }
      if (angaben.zahlen) groessen.push(
        abschnitt(angaben.zahlen.titel),
        tabelle("lb-schmal", angaben.zahlen.koepfe.map(L), angaben.zahlen.zeilen.map(zeile => ({ zellen: zeile.map(wort) }))),
        el("p", "notiz", L(angaben.zahlen.notiz)));

      const mitEuro = abos.some(abo => typeof abo.euro === "number" && abo.euro > 0);
      const betrag = (zahl, einheit) => typeof zahl === "number" ? zahlText(zahl, 2) + " " + einheit : "–";
      const spaltenliste = [
        [{ de: "Abo", en: "Plan", tr: "Abonelik" }, abo => eigenname("b", abo.name)],
        [{ de: "Preis je Monat", en: "Price per month", tr: "Aylık fiyat" }, abo => abo.preis === null ? L({ de: "nicht bestätigt", en: "not confirmed", tr: "doğrulanmadı" }) : betrag(abo.preis, waehrung)],
        mitEuro && [{ de: "In Euro", en: "In euros", tr: "Avro olarak" }, abo => betrag(abo.euro, "€")],
        angaben.spalten.fenster && [angaben.spalten.fenster, abo => L(abo.fensterText)],
        angaben.spalten.woche && [angaben.spalten.woche, abo => L(abo.wocheText)],
        [{ de: "Hinweis", en: "Note", tr: "Not" }, abo => abo.hinweis ? L(abo.hinweis) : "–"]
      ].filter(Boolean);
      const preise = tabelle(mitEuro ? "abos mit-euro" : "abos", spaltenliste.map(([kopf]) => L(kopf)), abos.map(abo => ({ zellen: spaltenliste.map(([, zelle]) => zelle(abo)) })));
      const liste = eintraege => {
        const knoten = el("ul", "lb-liste");
        for (const eintrag of eintraege) knoten.append(el("li", "", L(eintrag)));
        return knoten;
      };
      const links = el("div");
      links.append(abschnitt({ de: "Gut zu wissen", en: "Good to know", tr: "Bilmekte yarar var" }), liste(angaben.wissen));
      const rechts = el("div");
      rechts.append(abschnitt({ de: "Was nicht veröffentlicht ist", en: "What is not published", tr: "Yayımlanmayanlar" }), liste(angaben.offen));
      const spalten = el("div", "zwei");
      spalten.append(links, rechts);
      const ansehen = el("p", "hinweis");
      ansehen.append(el("b", "", L({ de: "Eigener Stand: ", en: "Your own level: ", tr: "Kendi durumun: " })), L(angaben.ansehen));

      ziel.replaceChildren(
        kopf, kennzahlen,
        abschnitt({ de: "Die Töpfe im Bild", en: "The containers in pictures", tr: "Kaplar resimle" }), wahl, karten,
        el("p", "notiz", L(angaben.groessen ? { de: "Größere Gefäße stehen für größere Mengen, aber nicht maßstäblich. Die Füllstände sind Beispiele. Der genaue Vergleich steht darunter.", en: "Larger containers stand for larger amounts, but not to scale. The fill levels are examples. The exact comparison is below.", tr: "Büyük kaplar daha büyük miktarları gösterir, ama ölçekli değildir. Doluluk düzeyleri örnektir. Kesin karşılaştırma aşağıdadır." } : { de: "Die Größen und Füllstände sind Beispiele, denn der Anbieter nennt keine Verhältnisse.", en: "The sizes and fill levels are examples, because the provider states no ratios.", tr: "Boyutlar ve doluluk düzeyleri örnektir, çünkü sağlayıcı oran belirtmez." })),
        ...groessen,
        abschnitt({ de: "Abos und Preise", en: "Plans and prices", tr: "Abonelikler ve fiyatlar" }), preise,
        el("p", "notiz", L({ de: "Geprüft am", en: "Checked on", tr: "Kontrol tarihi:" }) + " " + datumText(window.KI_LIMITS_STAND) + ". " + L({ de: "Preise bei monatlicher Zahlung, je nach Land kommt Steuer dazu.", en: "Prices with monthly billing; tax is added depending on the country.", tr: "Aylık ödemede fiyatlar; ülkeye göre vergi eklenir." })),
        abschnitt({ de: "Wenn ein Behälter voll ist", en: "When a container is full", tr: "Bir kap dolduğunda" }),
        Bilder.ablauf(angaben.voll.map(schritt => ({ ton: schritt.ton, titel: L(schritt.titel), text: L(schritt.text) }))),
        tabelle("drei", [L({ de: "Möglichkeit", en: "Option", tr: "Seçenek" }), L({ de: "Was passiert", en: "What happens", tr: "Ne olur" }), L({ de: "Kosten", en: "Cost", tr: "Maliyet" })], angaben.moeglichkeiten.map(zeile => ({ zellen: zeile.map(L) }))),
        ansehen, spalten,
        abschnitt({ de: "Quellen", en: "Sources", tr: "Kaynaklar" }), quellenliste(angaben.quellen, anbieter));
    }

    return { bauen };
  }

  window.KI_SCHAUBILDER = window.KI_SCHAUBILDER || {};
  for (const [kennung, angaben] of Object.entries(window.KI_LIMITS || {})) window.KI_SCHAUBILDER[kennung] = seite(angaben);
})();
