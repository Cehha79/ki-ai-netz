// Baustein „Abrechnung und API“: Abo und API als zwei getrennte Töpfe, wer welche Arbeit bezahlt, Guthaben im Abo,
// sicherer Umgang mit dem Schlüssel und ein Rechner, der Abo-Preis und API-Kosten gegenüberstellt.
// Braucht js/rahmen.js, js/hilfen.js und js/limits-bilder.js sowie daten/anbieter.js, daten/abos.js und daten/modelle.js.
window.KI_SCHAUBILDER = window.KI_SCHAUBILDER || {};
window.KI_SCHAUBILDER.guthaben = (() => {
  "use strict";

  const { T, L, el } = window.Rahmen;
  const { zahlText, eigenname, tabelle, quellenliste } = window.Hilfen;
  const Bilder = window.LimitBilder;
  const Klang = window.Klang;
  const anbieter = new Map((window.KI_ANBIETER || []).map(eintrag => [eintrag.id, eintrag]));
  const waehrung = (window.KI_ABOS_STAND || {}).waehrung || "USD";
  const modelle = (window.KI_MODELLE || []).filter(modell => modell.preis && modell.preis.ein > 0 && modell.preis.aus > 0 && modell.status !== "deprecated");
  const rechenAbos = (window.KI_ABOS || []).filter(abo => abo.preis > 0 && modelle.some(modell => modell.anbieter === abo.anbieter));

  // Welche Arbeit aus welchem Topf bezahlt wird.
  const arbeiten = [
    { name: { de: "Chat im Browser oder in der App", en: "Chat in the browser or the app", tr: "Tarayıcıda veya uygulamada sohbet" }, topf: "abo", text: { de: "Das läuft über das Abo. Die API hat damit nichts zu tun.", en: "This runs through the plan. The API has nothing to do with it.", tr: "Bu, abonelikle yürür. API'nin bununla ilgisi yoktur." } },
    { name: { de: "Programmierhilfe, angemeldet mit dem Abo", en: "Coding assistant, signed in with the plan", tr: "Abonelikle giriş yapılmış programlama yardımcısı" }, topf: "abo", text: { de: "Claude Code oder Codex mit Abo-Anmeldung füllen Becher und Fass des Abos.", en: "Claude Code or Codex, signed in with the plan, fill the plan's cup and barrel.", tr: "Abonelikle giriş yapılan Claude Code veya Codex, aboneliğin bardağını ve fıçısını doldurur." } },
    { name: { de: "Dieselbe Programmierhilfe mit API-Schlüssel", en: "The same coding assistant with an API key", tr: "Aynı programlama yardımcısı, API anahtarıyla" }, topf: "api", text: { de: "Eine häufige Falle: Mit einem API-Schlüssel zählt jedes Token extra, auch wenn ein Abo besteht.", en: "A common trap: with an API key every token is charged extra, even if you have a plan.", tr: "Sık düşülen bir tuzak: API anahtarıyla, aboneliğin olsa bile her token ayrıca ücretlendirilir." } },
    { name: { de: "Ein eigenes Programm", en: "A program of your own", tr: "Kendi programın" }, topf: "api", text: { de: "Eigene Programme sprechen die API an. Bezahlt wird vom API-Guthaben.", en: "Your own programs talk to the API. API credit pays for them.", tr: "Kendi programların API'ye bağlanır. Ödeme API kredisinden yapılır." } },
    { name: { de: "Weiterarbeiten nach vollem Limit", en: "Carrying on after the limit is full", tr: "Sınır dolduktan sonra devam etmek" }, topf: "kanister", text: { de: "Der Kanister zahlt, also zugekaufte Credits. Er gehört zum Abo, nicht zur API.", en: "The canister pays, that is, credits you have bought. It belongs to the plan, not to the API.", tr: "Bidon, yani satın alınan kredi öder. API'ye değil, aboneliğe aittir." } }
  ];
  const toepfe = [
    { id: "abo", art: "fass", ton: "fass", stand: 0.6, hoehe: 150, name: { de: "Das Abo", en: "The plan", tr: "Abonelik" }, zusatz: { de: "fester Preis im Monat", en: "fixed price per month", tr: "aylık sabit fiyat" }, regel: { de: "Nutzung bis zur Grenze. Danach Pause, es fallen keine weiteren Kosten an.", en: "Use up to the limit. Then a pause; there are no further costs.", tr: "Sınıra kadar kullanım. Sonra ara; başka maliyet çıkmaz." } },
    { id: "kanister", art: "kanister", ton: "kanister", stand: 0.7, hoehe: 130, name: { de: "Der Kanister", en: "The canister", tr: "Bidon" }, zusatz: { de: "Credits zum Abo", en: "Credits for the plan", tr: "Aboneliğe ek kredi" }, regel: { de: "Verlängert das Abo, wenn die Grenze erreicht ist. Kostet nach Verbrauch.", en: "Extends the plan when the limit is reached. Costs by consumption.", tr: "Sınıra ulaşılınca aboneliği uzatır. Tüketime göre ücretlidir." } },
    { id: "api", art: "zaehler", ton: "zaehler", hoehe: 140, name: { de: "Die API", en: "The API", tr: "API" }, zusatz: { de: "eigenes Konto, eigene Rechnung", en: "separate account, separate bill", tr: "ayrı hesap, ayrı fatura" }, regel: { de: "Kein Festpreis. Jedes Token wird gezählt, wie Wasser über einen Zähler.", en: "No fixed price. Every token is counted, like water through a meter.", tr: "Sabit fiyat yok. Her token, sayaçtan geçen su gibi sayılır." } }
  ];
  const guthaben = [
    ["Claude", { de: "Max 100 USD, Ultra 200 USD", en: "Max USD 100, Ultra USD 200", tr: "Max 100 USD, Ultra 200 USD" }, { de: "ja, zum Ende des Abrechnungsmonats", en: "yes, at the end of the billing month", tr: "evet, fatura ayının sonunda" }, { de: "Settings › Billing, nach 7 Tagen im Abo", en: "Settings › Billing, after 7 days on the plan", tr: "Settings › Billing, abonelikte 7 gün sonra" }],
    ["ChatGPT", { de: "Pro 100, 200 oder 500 USD", en: "Pro USD 100, 200 or 500", tr: "Pro 100, 200 veya 500 USD" }, { de: "ja, zum Ende des Abrechnungsmonats", en: "yes, at the end of the billing month", tr: "evet, fatura ayının sonunda" }, { de: "Settings › Billing, nach 7 Tagen im Abo", en: "Settings › Billing, after 7 days on the plan", tr: "Settings › Billing, abonelikte 7 gün sonra" }],
    ["Gemini", { de: "AI Pro 10 USD, AI Ultra 40 oder 100 USD", en: "AI Pro USD 10, AI Ultra USD 40 or 100", tr: "AI Pro 10 USD, AI Ultra 40 veya 100 USD" }, { de: "jede Gutschrift gilt 12 Monate", en: "each credit is valid for 12 months", tr: "her kredi 12 ay geçerlidir" }, { de: "Google AI Studio", en: "Google AI Studio", tr: "Google AI Studio" }],
    ["Mistral", { de: "Pro: eigene Monatsmenge für die API, ohne Zahl", en: "Pro: separate monthly amount for the API, no number", tr: "Pro: API için ayrı aylık miktar, sayı yok" }, { de: "wird monatlich erneuert", en: "renewed monthly", tr: "her ay yenilenir" }, { de: "gehört zum Abo", en: "part of the plan", tr: "aboneliğin parçası" }]
  ];
  const abruf = [
    { ton: "fass", titel: { de: "Abo haben", en: "Have a plan", tr: "Abonelik sahibi ol" }, text: { de: "Das passende Abo muss sieben Tage bestehen.", en: "The matching plan must have been running for seven days.", tr: "Uygun abonelik yedi gündür sürüyor olmalı." } },
    { ton: "zaehler", titel: { de: "API-Konto anlegen", en: "Create an API account", tr: "API hesabı aç" }, text: { de: "Die API hat eine eigene Verwaltung, getrennt vom Chat.", en: "The API has its own administration, separate from chat.", tr: "API'nin sohbetten ayrı, kendi yönetimi vardır." } },
    { ton: "becher", titel: { de: "Beides verknüpfen", en: "Link the two", tr: "İkisini bağla" }, text: { de: "In den Einstellungen des Abos das Guthaben abrufen und das API-Konto auswählen.", en: "Claim the credit in the plan's settings and choose the API account.", tr: "Aboneliğin ayarlarında krediyi talep et ve API hesabını seç." } },
    { ton: "kanister", titel: { de: "Jeden Monat neu", en: "New every month", tr: "Her ay yeniden" }, text: { de: "Das Guthaben kommt ab jetzt von allein. Was übrig ist, verfällt.", en: "From now on the credit comes by itself. What is left over expires.", tr: "Kredi artık kendiliğinden gelir. Artan miktar silinir." } }
  ];
  const schluessel = [
    [{ de: "Was ist ein API-Schlüssel?", en: "What is an API key?", tr: "API anahtarı nedir?" }, { de: "Eine lange Zeichenfolge, die wie eine Bankkarte ohne PIN wirkt: Wer sie hat, gibt fremdes Geld aus.", en: "A long string of characters that works like a bank card without a PIN: whoever has it spends someone else's money.", tr: "PIN'siz banka kartı gibi çalışan uzun bir karakter dizisi: Elinde olan, başkasının parasını harcar." }],
    [{ de: "Nur einmal sichtbar", en: "Visible only once", tr: "Yalnızca bir kez görünür" }, { de: "Die meisten Anbieter zeigen den Schlüssel nur beim Erstellen. Gleich in einen Passwortspeicher oder den Schlüsselbund legen.", en: "Most providers show the key only when it is created. Put it straight into a password manager or keychain.", tr: "Çoğu sağlayıcı anahtarı yalnızca oluştururken gösterir. Hemen bir parola yöneticisine veya anahtar zincirine koy." }],
    [{ de: "Nie in den Code", en: "Never in the code", tr: "Asla kodun içine yazma" }, { de: "Ein Programm liest ihn aus dem Schlüsselbund oder aus einer Umgebungsvariablen, also einem Wert außerhalb des Programms.", en: "A program reads it from the keychain or from an environment variable, a value kept outside the program.", tr: "Program onu anahtar zincirinden veya bir ortam değişkeninden, yani programın dışındaki bir değerden okur." }],
    [{ de: "Je Programm einer", en: "One per program", tr: "Her programa bir tane" }, { de: "Dann lässt sich einer sperren, ohne dass alles andere stillsteht.", en: "Then you can block one without everything else stopping.", tr: "Böylece her şey durmadan biri iptal edilebilir." }],
    [{ de: "Grenze setzen", en: "Set a limit", tr: "Sınır koy" }, { de: "Eine Ausgabengrenze im API-Konto begrenzt den Schaden, wenn etwas schiefgeht.", en: "A spending limit in the API account contains the damage if something goes wrong.", tr: "API hesabındaki harcama sınırı, bir şey ters giderse zararı azaltır." }],
    [{ de: "Verraten? Sofort sperren", en: "Exposed? Block it at once", tr: "Açığa mı çıktı? Hemen iptal et" }, { de: "Stand er in einem Chat, Bild oder öffentlichen Ordner, im API-Konto löschen und einen neuen anlegen.", en: "If it was in a chat, a picture or a public folder, delete it in the API account and create a new one.", tr: "Bir sohbette, resimde veya herkese açık klasörde yer aldıysa API hesabında sil ve yenisini oluştur." }]
  ];
  const quellen = window.KI_GUTHABEN_QUELLEN || [];

  // Bleibt beim Sprachwechsel erhalten. Mengen in Millionen Token je Monat.
  const stand = { arbeit: 0, abo: "max", modell: "", ein: 100, aus: 20 };

  // Rechner: dieselbe Menge über die API, verglichen mit dem festen Preis eines Abos.
  function rechner() {
    const kasten = el("div", "zwei");
    const auswahl = (text, eintraege, wert, tun) => {
      const feld = el("select");
      // Enthält nur Eigennamen und Zahlen; ohne diese Kennzeichnung macht die türkische Großschreibung aus i ein İ.
      feld.lang = "en";
      feld.setAttribute("aria-label", text);
      for (const [kennung, name] of eintraege) {
        const punkt = el("option", "", name);
        punkt.value = kennung;
        feld.append(punkt);
      }
      feld.value = wert;
      feld.addEventListener("change", () => {
        Klang.ton(660, 0.3);
        tun(feld.value);
      });
      const zeile = el("div", "filterzeile schlicht");
      zeile.append(feld);
      return zeile;
    };

    function zeichnen() {
      const abo = rechenAbos.find(eintrag => eintrag.id === stand.abo) || rechenAbos[0];
      const passend = modelle.filter(modell => modell.anbieter === abo.anbieter);
      if (!passend.some(modell => modell.id === stand.modell)) stand.modell = passend[0].id;
      const aboWahl = auswahl(T("abr.spAbo"), rechenAbos.map(eintrag => [eintrag.id, anbieter.get(eintrag.anbieter).name + " " + eintrag.name + " · " + zahlText(eintrag.preis, 2) + " " + waehrung]), abo.id, wert => {
        stand.abo = wert;
        zeichnen();
      });
      const modellWahl = auswahl(T("ktx.modell"), passend.map(modell => [modell.id, modell.name + " · " + zahlText(modell.preis.ein, 2) + " / " + zahlText(modell.preis.aus, 2) + " " + waehrung]), stand.modell, wert => {
        stand.modell = wert;
        rechnen();
      });
      const regler = (text, feld, hoechstens, schritt) => {
        const zeile = el("label", "regler");
        const kopf = el("span", "regler-kopf", T(text));
        const anzeige = el("b");
        kopf.append(anzeige);
        const schieber = el("input");
        Object.assign(schieber, { type: "range", min: "0", max: String(hoechstens), step: String(schritt), value: String(stand[feld]) });
        schieber.addEventListener("input", () => {
          stand[feld] = Number(schieber.value);
          rechnen();
        });
        zeile.append(kopf, schieber);
        return { zeile, zeigen: () => { anzeige.textContent = zahlText(stand[feld]) + " " + T("abr.mio"); } };
      };
      const regelEin = regler("abr.ein", "ein", 1000, 5);
      const regelAus = regler("abr.aus", "aus", 200, 1);
      const balken = el("div", "balken geld");
      const zeile = (text, farbe) => {
        const bahn = el("i");
        const fuellung = el("u");
        fuellung.style.setProperty("--f", window.Rahmen.farbe(farbe));
        bahn.append(fuellung);
        const wert = el("em");
        balken.append(el("span", "", T(text)), bahn, wert);
        return { fuellung, wert };
      };
      const balkenAbo = zeile("abr.balkenAbo", "orange");
      const balkenApi = zeile("abr.balkenApi", "violett");
      const meldung = el("p", "fenstermeldung");
      meldung.setAttribute("aria-live", "polite");

      function rechnen() {
        const modell = passend.find(eintrag => eintrag.id === stand.modell);
        // Die Mengen stehen in Millionen Token, die Preise gelten je Million Token.
        const api = stand.ein * modell.preis.ein + stand.aus * modell.preis.aus;
        const mass = Math.max(api, abo.preis);
        balkenAbo.fuellung.style.setProperty("--w", abo.preis / mass * 100 + "%");
        balkenApi.fuellung.style.setProperty("--w", api / mass * 100 + "%");
        balkenAbo.wert.textContent = zahlText(abo.preis, 2) + " " + waehrung;
        balkenApi.wert.textContent = zahlText(api, 2) + " " + waehrung;
        regelEin.zeigen();
        regelAus.zeigen();
        meldung.textContent = T(stand.ein + stand.aus === 0 ? "abr.meldungLeer" : api > abo.preis ? "abr.meldungTeurer" : "abr.meldungGuenstiger");
      }

      const links = el("div");
      links.append(aboWahl, modellWahl, regelEin.zeile, regelAus.zeile);
      const rechts = el("div");
      rechts.append(balken, meldung, el("p", "notiz", L({ de: "Die Rechnung vergleicht nur Preise, ohne Rabatte, Cache und Steuern. Ob ein Abo diese Menge überhaupt erlaubt, veröffentlichen die Anbieter nicht. Modellpreise laut models.dev.", en: "The calculation compares prices only, without discounts, caching and taxes. Providers do not publish whether a plan allows this amount at all. Model prices from models.dev.", tr: "Hesap yalnızca fiyatları karşılaştırır; indirim, önbellek ve vergi yoktur. Bir aboneliğin bu miktara izin verip vermediğini sağlayıcılar yayımlamaz. Model fiyatları models.dev'den." })));
      kasten.replaceChildren(links, rechts);
      rechnen();
    }
    zeichnen();
    return kasten;
  }

  function bauen(ziel) {
    const abschnitt = text => el("h3", "", L(text));
    const wahl = el("div", "lb-arbeiten");
    const karten = el("div", "lb-karten");
    const kartenJeTopf = new Map(toepfe.map(topf => [topf.id, Bilder.karte({ ...topf, name: L(topf.name), zusatz: L(topf.zusatz), regel: L(topf.regel) })]));
    karten.append(...kartenJeTopf.values());
    const meldung = el("p", "lb-meldung");
    meldung.setAttribute("aria-live", "polite");
    function zeigen() {
      const arbeit = arbeiten[stand.arbeit];
      [...wahl.children].forEach((knopf, stelle) => knopf.setAttribute("aria-pressed", String(stelle === stand.arbeit)));
      for (const [id, karte] of kartenJeTopf) karte.classList.toggle("lb-ruht", id !== arbeit.topf);
      meldung.className = "lb-meldung ton-" + toepfe.find(topf => topf.id === arbeit.topf).ton;
      meldung.textContent = L(arbeit.text);
    }
    arbeiten.forEach((arbeit, stelle) => {
      const knopf = el("button", "lb-taste");
      knopf.type = "button";
      knopf.append(el("b", "", L(arbeit.name)));
      knopf.addEventListener("click", () => {
        stand.arbeit = stelle;
        Klang.ton(660, 0.3);
        zeigen();
      });
      wahl.append(knopf);
    });

    const regeln = el("div", "lb-kacheln drei");
    for (const [titel, text] of schluessel) {
      const kachel = el("div", "lb-kachel");
      kachel.append(el("b", "", L(titel)), el("p", "", L(text)));
      regeln.append(kachel);
    }

    ziel.replaceChildren(
      abschnitt({ de: "Wer zahlt das?", en: "Who pays for what?", tr: "Bunu kim öder?" }),
      el("p", "erklaerung", L({ de: "Abo und API sind zwei getrennte Kassen. API steht für Programmierschnittstelle: der Zugang, über den eigene Programme ein KI-Modell benutzen. Wähle eine Arbeit und sieh, welcher Topf sie bezahlt.", en: "Plan and API are two separate purses. API stands for application programming interface: the access through which your own programs use an AI model. Choose a job and see which container pays for it.", tr: "Abonelik ve API iki ayrı kasadır. API, uygulama programlama arayüzü demektir: kendi programlarının bir yapay zekâ modelini kullandığı erişim. Bir iş seç ve onu hangi kabın ödediğini gör." })),
      wahl, karten, meldung,
      abschnitt({ de: "API-Guthaben, das im Abo steckt", en: "API credit that comes with the plan", tr: "Abonelikle gelen API kredisi" }),
      tabelle("guthaben", [L({ de: "KI", en: "AI", tr: "Yapay zekâ" }), L({ de: "Guthaben im Monat", en: "Credit per month", tr: "Aylık kredi" }), L({ de: "Verfällt es?", en: "Does it expire?", tr: "Süresi doluyor mu?" }), L({ de: "Wo abrufen?", en: "Where to claim it?", tr: "Nereden alınır?" })], guthaben.map(zeile => ({ zellen: zeile.map((wert, stelle) => stelle === 0 ? eigenname("b", wert) : typeof wert === "string" ? wert : L(wert)) }))),
      el("p", "notiz", L({ de: "Bei den anderen fünf KIs haben wir kein API-Guthaben im Abo gefunden.", en: "For the other five AIs we found no API credit in the plan.", tr: "Diğer beş yapay zekâda abonelikle gelen API kredisi bulamadık." })),
      abschnitt({ de: "So kommt das Guthaben ins API-Konto", en: "How the credit gets into the API account", tr: "Kredi API hesabına nasıl gelir" }),
      Bilder.ablauf(abruf.map(schritt => ({ ton: schritt.ton, titel: L(schritt.titel), text: L(schritt.text) }))),
      el("p", "notiz", L({ de: "So ist es bei Claude und ChatGPT. Das Guthaben bezahlt keine Arbeit in Claude Code oder Codex, sondern eigene Programme.", en: "This is how it works with Claude and ChatGPT. The credit does not pay for work in Claude Code or Codex, but for your own programs.", tr: "Claude ve ChatGPT'de böyledir. Kredi, Claude Code veya Codex'teki işi değil, kendi programlarını öder." })),
      abschnitt({ de: "Den API-Schlüssel sicher aufbewahren", en: "Keep the API key safe", tr: "API anahtarını güvenle sakla" }), regeln,
      abschnitt({ de: "Abo oder API: Was wäre günstiger?", en: "Plan or API: which would be cheaper?", tr: "Abonelik mi API mi: Hangisi daha ucuz olurdu?" }), rechner(),
      abschnitt({ de: "Quellen", en: "Sources", tr: "Kaynaklar" }), quellenliste(quellen, anbieter));
    zeigen();
  }

  return { bauen };
})();
