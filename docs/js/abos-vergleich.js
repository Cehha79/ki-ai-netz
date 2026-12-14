// Baustein „Vergleich“: alle KIs nebeneinander, je Gefäß ein Bild mit kurzem Text, dazu die Preise als Leiter.
// Inhalte aus daten/limits.js und daten/abos.js.
// Braucht js/rahmen.js, js/hilfen.js und js/limits-bilder.js sowie daten/anbieter.js.
window.KI_SCHAUBILDER = window.KI_SCHAUBILDER || {};
window.KI_SCHAUBILDER.vergleich = (() => {
  "use strict";

  const { L, el } = window.Rahmen;
  const { zahlText, eigenname, logo } = window.Hilfen;
  const Bilder = window.LimitBilder;
  const Klang = window.Klang;
  const anbieter = new Map((window.KI_ANBIETER || []).map(eintrag => [eintrag.id, eintrag]));
  const bereich = window.KI_BEREICHE.find(eintrag => eintrag.id === "abos");
  const kis = Object.entries(window.KI_LIMITS || {}).map(([id, angaben]) => ({
    id, angaben, firma: anbieter.get(angaben.anbieter),
    name: L(bereich.bausteine.find(baustein => baustein.id === id).name),
    abos: (window.KI_ABOS || []).filter(abo => abo.anbieter === angaben.anbieter)
  }));
  const gefaesse = [
    { art: "becher", name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "Stunden oder Tag", en: "Hours or day", tr: "Saatler veya gün" }, hoehe: 46 },
    { art: "fass", name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Woche oder Monat", en: "Week or month", tr: "Hafta veya ay" }, hoehe: 60 },
    { art: "kanister", name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Guthaben zum Nachkaufen", en: "Credit you can buy", tr: "Sonradan alınan kredi" }, hoehe: 52 },
    { art: "zaehler", name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "im Abo enthalten", en: "included in the plan", tr: "aboneliğe dahil" }, hoehe: 52 }
  ];
  const waehrung = (window.KI_ABOS_STAND || {}).waehrung || "USD";
  // Bleibt beim Sprachwechsel erhalten. Leer heißt: alle zeigen.
  const stand = { gefaess: "" };

  function bauen(ziel) {
    const abschnitt = text => el("h3", "", L(text));
    const kiName = ki => {
      const verweis = el("a", "lb-ki");
      verweis.href = "#" + ki.id;
      verweis.append(logo(ki.firma), eigenname("b", ki.name));
      return verweis;
    };

    // Filter: nur KIs, die ein bestimmtes Gefäß haben.
    const wahl = el("div", "umschalter");
    const filter = [["", { de: "Alle neun", en: "All nine", tr: "Dokuzu da" }], ["becher", { de: "mit Becher", en: "with cup", tr: "bardaklı" }], ["fass", { de: "mit Fass", en: "with barrel", tr: "fıçılı" }], ["kanister", { de: "mit Kanister", en: "with canister", tr: "bidonlu" }], ["zaehler", { de: "mit API-Guthaben", en: "with API credit", tr: "API kredili" }]];
    const gitter = el("div", "lb-matrix");
    const anzahl = el("p", "notiz");
    anzahl.setAttribute("aria-live", "polite");
    function zeigen() {
      for (const knopf of wahl.children) knopf.setAttribute("aria-pressed", String(knopf.value === stand.gefaess));
      const passend = kis.filter(ki => !stand.gefaess || ki.angaben.vergleich[stand.gefaess][0] === "ja");
      const kopf = gefaesse.map(gefaess => {
        const zelle = el("div", "lb-mkopf", L(gefaess.name));
        zelle.append(el("small", "", L(gefaess.zusatz)));
        return zelle;
      });
      gitter.replaceChildren(el("div"), ...kopf, ...passend.flatMap(ki => [kiName(ki), ...gefaesse.map(gefaess => {
        const [da, text] = ki.angaben.vergleich[gefaess.art];
        const tropft = ki.angaben.toepfe.some(topf => topf.art === gefaess.art && topf.tropft);
        const zelle = el("div", "lb-mzelle " + (da === "ja" ? "" : "fehlt"));
        zelle.append(Bilder.gefaess(gefaess.art, { hoehe: gefaess.hoehe, tropft, stand: da === "ja" ? 0.55 : 0, klasse: da === "ja" ? "" : "fehlt" }), el("span", "", L(text)));
        return zelle;
      })]));
      anzahl.textContent = passend.length + " " + L({ de: "von", en: "of", tr: "/" }) + " " + kis.length + ". " + L({ de: "Gestrichelt heißt: gibt es nicht, ist nicht bestätigt oder gilt nicht in Deutschland. Ein Klick auf den Namen öffnet die Seite der KI.", en: "Dashed means: does not exist, is not confirmed or does not apply in Germany. Click a name to open the page of that AI.", tr: "Kesik çizgi şu demektir: yok, doğrulanmamış veya Almanya'da geçerli değil. Ada tıklayınca o yapay zekânın sayfası açılır." });
    }
    for (const [wert, text] of filter) {
      const knopf = el("button", "", L(text));
      knopf.type = "button";
      knopf.value = wert;
      knopf.addEventListener("click", () => {
        stand.gefaess = wert;
        Klang.doppelton();
        zeigen();
      });
      wahl.append(knopf);
    }
    const huelle = el("div", "planhuelle");
    huelle.append(gitter);

    // Preisleiter: jedes Abo ein Schild, von links nach rechts teurer.
    const leiter = el("div", "lb-leiter");
    const stufe = preis => preis === 0 ? 0 : preis < 15 ? 1 : preis < 50 ? 2 : preis < 150 ? 3 : 4;
    const stufen = [{ de: "kostenlos", en: "free", tr: "ücretsiz" }, { de: "bis 15 USD", en: "up to USD 15", tr: "15 USD'ye kadar" }, { de: "15 bis 50 USD", en: "USD 15 to 50", tr: "15 ila 50 USD" }, { de: "um 100 USD", en: "around USD 100", tr: "100 USD dolayında" }, { de: "ab 200 USD", en: "from USD 200", tr: "200 USD ve üstü" }];
    leiter.append(el("div"), ...stufen.map(text => el("div", "lb-mkopf", L(text))));
    for (const ki of kis) {
      const felder = stufen.map(() => el("div", "lb-lzelle"));
      for (const abo of ki.abos) {
        const schild = el("span", "lb-preis");
        schild.append(eigenname("b", abo.name), abo.preis ? zahlText(abo.preis, 2) + " " + waehrung : "0");
        felder[stufe(abo.preis)].append(schild);
      }
      leiter.append(kiName(ki), ...felder);
    }
    const leiterhuelle = el("div", "planhuelle");
    leiterhuelle.append(leiter);

    const lehren = el("div", "lb-kacheln");
    for (const [titel, text] of [
      [{ de: "Nur Verhältnisse", en: "Only ratios", tr: "Yalnızca oranlar" }, { de: "Die meisten Anbieter sagen „4-mal so viel“, aber nicht, wovon. Mengen verschiedener KIs lassen sich deshalb nicht vergleichen.", en: "Most providers say “4 times as much”, but not of what. That is why amounts of different AIs cannot be compared.", tr: "Çoğu sağlayıcı “4 kat” der, ama neyin katı olduğunu söylemez. Bu yüzden farklı yapay zekâların miktarları karşılaştırılamaz." }],
      [{ de: "Gleicher Preis, anderes Maß", en: "Same price, different measure", tr: "Aynı fiyat, farklı ölçü" }, { de: "Ein Abo für 20 USD zählt beim einen Nachrichten, beim anderen Rechenaufwand. Der Preis sagt nichts über die Menge.", en: "A USD 20 plan counts messages with one provider and computing effort with another. The price says nothing about the amount.", tr: "20 USD'lik abonelik bir sağlayıcıda mesajları, diğerinde işlem yükünü sayar. Fiyat, miktar hakkında bir şey söylemez." }],
      [{ de: "Guthaben ist nicht gleich Guthaben", en: "Credit is not always the same credit", tr: "Her kredi aynı kredi değildir" }, { de: "Ein Kanister verlängert die App des Anbieters. API-Guthaben bezahlt eigene Programme. Das eine ersetzt das andere nicht.", en: "A canister extends the provider's app. API credit pays for your own programs. One does not replace the other.", tr: "Bidon, sağlayıcının uygulamasını uzatır. API kredisi kendi programlarını öder. Biri diğerinin yerini tutmaz." }]
    ]) {
      const kachel = el("div", "lb-kachel");
      kachel.append(el("b", "", L(titel)), el("p", "", L(text)));
      lehren.append(kachel);
    }

    ziel.replaceChildren(
      abschnitt({ de: "Wer hat welches Gefäß?", en: "Who has which container?", tr: "Kimde hangi kap var?" }), wahl, huelle, anzahl,
      abschnitt({ de: "Was kostet es im Monat?", en: "What does it cost per month?", tr: "Aylık maliyeti ne?" }), leiterhuelle,
      el("p", "notiz", L({ de: "Listenpreise in US-Dollar bei monatlicher Zahlung, je nach Land kommt Steuer dazu. Euro-Preise stehen auf den Seiten der KIs, soweit bekannt.", en: "List prices in US dollars with monthly billing; tax is added depending on the country. Euro prices are on the pages of the AIs where known.", tr: "Aylık ödemede ABD doları liste fiyatları; ülkeye göre vergi eklenir. Avro fiyatları, biliniyorsa yapay zekâların sayfalarındadır." })),
      abschnitt({ de: "Was sich nicht vergleichen lässt", en: "What cannot be compared", tr: "Karşılaştırılamayanlar" }), lehren);
    zeigen();
  }

  return { bauen };
})();
