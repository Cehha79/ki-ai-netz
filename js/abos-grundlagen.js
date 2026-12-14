// Baustein „So funktionieren Limits“: ein Hahn speist Becher und Fass, der Kanister springt ein.
// Zeigt das Prinzip zum Ausprobieren, eine Beispielwoche und was viel verbraucht.
// Alle Mengen sind erfunden und stehen so auf der Seite.
// Braucht js/rahmen.js, js/hilfen.js und js/limits-bilder.js.
window.KI_SCHAUBILDER = window.KI_SCHAUBILDER || {};
window.KI_SCHAUBILDER.grundlagen = (() => {
  "use strict";

  const { L, el } = window.Rahmen;
  const Bilder = window.LimitBilder;
  const Klang = window.Klang;

  // Annahme: In das Fass passen zehn volle Becher, in den Kanister acht.
  const groesse = { becher: 1, fass: 10, kanister: 8 };
  const anfragen = [
    { name: { de: "Kurze Frage", en: "Short question", tr: "Kısa soru" }, zusatz: { de: "wenig", en: "little", tr: "az" }, menge: 0.05 },
    { name: { de: "Normale Aufgabe", en: "Normal task", tr: "Normal görev" }, zusatz: { de: "mittel", en: "medium", tr: "orta" }, menge: 0.25 },
    { name: { de: "Großer Auftrag mit Helfern", en: "Large job with helper agents", tr: "Yardımcı ajanlarla büyük iş" }, zusatz: { de: "viel", en: "a lot", tr: "çok" }, menge: 0.8 }
  ];
  const meldungen = {
    bereit: ["", { de: "Bereit. Drück oben auf eine Anfrage und sieh, wie sich beide Behälter füllen.", en: "Ready. Press a request above and watch both containers fill.", tr: "Hazır. Yukarıdan bir istek seç ve iki kabın nasıl dolduğunu gör." }],
    laeuft: ["", { de: "Die Anfrage läuft. Dieselbe Menge fließt in den Becher und in das Fass.", en: "The request is running. The same amount flows into the cup and the barrel.", tr: "İstek çalışıyor. Bardağa ve fıçıya aynı miktar akıyor." }],
    becherVoll: ["voll", { de: "Der Becher ist voll. Pause, bis die fünf Stunden vorbei sind, auch wenn im Fass noch Platz ist.", en: "The cup is full. Pause until the five hours are over, even if there is still room in the barrel.", tr: "Bardak doldu. Fıçıda yer olsa bile beş saat geçene kadar ara." }],
    fassVoll: ["voll", { de: "Das Fass ist voll. Pause bis zur neuen Woche, egal wie leer der Becher ist.", en: "The barrel is full. Pause until the new week, however empty the cup is.", tr: "Fıçı doldu. Bardak ne kadar boş olursa olsun yeni haftaya kadar ara." }],
    kanister: ["geld", { de: "Ein Behälter ist voll, der Kanister zahlt. Die Arbeit geht weiter und kostet extra.", en: "A container is full, the canister pays. Work continues and costs extra.", tr: "Bir kap doldu, bidon ödüyor. İş sürer ve ek ücret tutar." }],
    kanisterLeer: ["voll", { de: "Auch der Kanister ist leer. Jetzt hilft nur warten oder nachkaufen.", en: "The canister is empty too. Now only waiting or buying more helps.", tr: "Bidon da boş. Artık yalnızca beklemek veya yeniden satın almak işe yarar." }],
    geleert: ["", { de: "Fünf Stunden sind vorbei. Der Becher ist leer, das Fass ist so voll wie vorher.", en: "Five hours have passed. The cup is empty, the barrel is as full as before.", tr: "Beş saat geçti. Bardak boş, fıçı önceki kadar dolu." }],
    geleertVoll: ["voll", { de: "Der Becher ist wieder leer. Es hilft nichts, denn das Fass ist voll.", en: "The cup is empty again. It does not help, because the barrel is full.", tr: "Bardak yeniden boş. Ama işe yaramaz, çünkü fıçı dolu." }],
    woche: ["", { de: "Neue Woche. Becher und Fass sind leer, der Kanister bleibt, wie er war.", en: "New week. Cup and barrel are empty, the canister stays as it was.", tr: "Yeni hafta. Bardak ve fıçı boş, bidon olduğu gibi kaldı." }],
    angeschlossen: ["", { de: "Der Kanister ist angeschlossen. Er wird erst angezapft, wenn ein Behälter voll ist.", en: "The canister is connected. It is only tapped when a container is full.", tr: "Bidon bağlı. Ancak bir kap dolduğunda kullanılır." }],
    abgehaengt: ["", { de: "Ohne Kanister ist Pause, sobald ein Behälter voll ist.", en: "Without a canister there is a pause as soon as a container is full.", tr: "Bidon yoksa bir kap dolar dolmaz ara verilir." }]
  };
  const tage = [
    { name: { de: "Mo", en: "Mon", tr: "Pzt" }, becher: [100, 80] },
    { name: { de: "Di", en: "Tue", tr: "Sal" }, becher: [100, 100, 20] },
    { name: { de: "Mi", en: "Wed", tr: "Çar" }, becher: [90, 60] },
    { name: { de: "Do", en: "Thu", tr: "Per" }, becher: [100, 100, 50] },
    { name: { de: "Fr", en: "Fri", tr: "Cum" }, becher: [100, 100], gesperrt: true },
    { name: { de: "Sa", en: "Sat", tr: "Cmt" }, becher: [], gesperrt: true },
    { name: { de: "So", en: "Sun", tr: "Paz" }, becher: [], gesperrt: true }
  ];
  const verbrauch = [
    { stufe: 1, titel: { de: "Kurze Frage", en: "Short question", tr: "Kısa soru" }, text: { de: "Eine Frage, eine kurze Antwort.", en: "One question, one short answer.", tr: "Bir soru, kısa bir yanıt." } },
    { stufe: 3, titel: { de: "Lange Unterhaltung", en: "Long conversation", tr: "Uzun sohbet" }, text: { de: "Die KI liest bei jeder Antwort den bisherigen Verlauf mit.", en: "For every answer the AI reads the conversation so far again.", tr: "Yapay zekâ her yanıtta önceki konuşmayı yeniden okur." } },
    { stufe: 3, titel: { de: "Große Dateien", en: "Large files", tr: "Büyük dosyalar" }, text: { de: "Jede gelesene Zeile zählt mit.", en: "Every line that is read counts.", tr: "Okunan her satır sayılır." } },
    { stufe: 3, titel: { de: "Mehr Denkzeit", en: "More thinking time", tr: "Daha çok düşünme süresi" }, text: { de: "Längeres Nachdenken heißt mehr Token, also mehr Wortteile.", en: "Longer thinking means more tokens, that is, more pieces of words.", tr: "Daha uzun düşünme, daha çok token, yani daha çok sözcük parçası demektir." } },
    { stufe: 4, titel: { de: "Werkzeuge und Webseiten", en: "Tools and web pages", tr: "Araçlar ve web sayfaları" }, text: { de: "Suche und Abrufe bringen viel Text mit.", en: "Searches and page requests bring in a lot of text.", tr: "Aramalar ve sayfa çağrıları çok metin getirir." } },
    { stufe: 5, titel: { de: "Helfer-Agenten", en: "Helper agents", tr: "Yardımcı ajanlar" }, text: { de: "Jeder Helfer liest und schreibt selbst. Mehrere zugleich vervielfachen den Verbrauch.", en: "Each helper reads and writes for itself. Several at once multiply consumption.", tr: "Her yardımcı kendisi okur ve yazar. Birkaçı aynı anda tüketimi katlar." } }
  ];
  const rund = wert => Math.round(wert * 1000) / 1000;

  // Bleibt beim Sprachwechsel erhalten.
  const stand = { becher: 0.45, fass: 6, kanister: 8, an: false, fenster: 1, meldung: "bereit" };

  function bauen(ziel) {
    const szene = Bilder.szene();
    const meldung = el("p", "lb-meldung");
    meldung.setAttribute("aria-live", "polite");
    const prozent = (menge, ganze) => Math.round(menge / ganze * 100) + " %";
    const schild = (ton, name, zusatz) => {
      const kasten = el("div", "lb-schild ton-" + ton);
      const wert = el("em");
      kasten.append(el("b", "", L(name)), el("span", "", L(zusatz)), wert);
      return { kasten, wert };
    };
    const schilder = {
      becher: schild("becher", { de: "Becher", en: "Cup", tr: "Bardak" }, { de: "kurzes Zeitfenster, meist 5 Stunden", en: "short time window, usually 5 hours", tr: "kısa pencere, genellikle 5 saat" }),
      fass: schild("fass", { de: "Fass", en: "Barrel", tr: "Fıçı" }, { de: "langes Zeitfenster, meist eine Woche", en: "long time window, usually one week", tr: "uzun pencere, genellikle bir hafta" }),
      kanister: schild("kanister", { de: "Kanister", en: "Canister", tr: "Bidon" }, { de: "zugekauftes Guthaben", en: "credit bought separately", tr: "ayrıca satın alınan kredi" })
    };

    function zeigen() {
      for (const name of ["becher", "fass", "kanister"]) {
        const anteil = stand[name] / groesse[name];
        const voll = name !== "kanister" && anteil >= 1;
        szene.stellen(name, anteil, prozent(stand[name], groesse[name]), voll ? "voll" : "");
        schilder[name].wert.textContent = name === "kanister" && !stand.an ? L({ de: "nicht angeschlossen", en: "not connected", tr: "bağlı değil" }) : prozent(stand[name], groesse[name]) + (voll ? " · " + L({ de: "voll", en: "full", tr: "dolu" }) : "");
        schilder[name].kasten.classList.toggle("voll", voll);
      }
      szene.kanisterAn(stand.an);
      const [klasse, text] = meldungen[stand.meldung];
      meldung.className = "lb-meldung" + (klasse ? " " + klasse : "");
      meldung.textContent = L(text);
    }

    // Was ins Abo passt, läuft in beide Behälter. Den Rest zahlt der Kanister, wenn er angeschlossen ist.
    function fragen(menge) {
      const frei = Math.max(0, Math.min(groesse.becher - stand.becher, groesse.fass - stand.fass));
      const ausAbo = Math.min(menge, frei);
      const rest = rund(menge - ausAbo);
      const ausKanister = stand.an ? Math.min(rest, stand.kanister) : 0;
      stand.becher = rund(stand.becher + ausAbo);
      stand.fass = rund(stand.fass + ausAbo);
      stand.kanister = rund(stand.kanister - ausKanister);
      const fassVoll = stand.fass >= groesse.fass;
      const becherVoll = stand.becher >= groesse.becher;
      if (ausKanister > 0) stand.meldung = "kanister";
      else if (stand.an && rest > 0) stand.meldung = "kanisterLeer";
      else if (fassVoll) stand.meldung = "fassVoll";
      else if (becherVoll) stand.meldung = "becherVoll";
      else stand.meldung = "laeuft";
      szene.fliessen([ausAbo > 0 ? "abo" : "", ausKanister > 0 ? "kanister" : ""].filter(Boolean));
      Klang.ton(ausAbo > 0 || ausKanister > 0 ? 880 : 220, 0.35);
      zeigen();
    }

    const taste = (text, zusatz, klasse, tun) => {
      const knopf = el("button", "lb-taste" + (klasse ? " " + klasse : ""));
      knopf.type = "button";
      knopf.append(el("b", "", L(text)), el("span", "", L(zusatz)));
      knopf.addEventListener("click", tun);
      return knopf;
    };
    const tasten = el("div", "lb-tasten");
    for (const anfrage of anfragen) tasten.append(taste(anfrage.name, anfrage.zusatz, "", () => fragen(anfrage.menge)));
    const zeit = el("div", "lb-tasten");
    zeit.append(
      taste({ de: "5 Stunden später", en: "5 hours later", tr: "5 saat sonra" }, { de: "leert den Becher", en: "empties the cup", tr: "bardağı boşaltır" }, "ton-becher", () => {
        stand.becher = 0;
        stand.fenster++;
        stand.meldung = stand.fass >= groesse.fass ? "geleertVoll" : "geleert";
        Klang.ton(660, 0.3);
        zeigen();
      }),
      taste({ de: "Neue Woche", en: "New week", tr: "Yeni hafta" }, { de: "leert Becher und Fass", en: "empties cup and barrel", tr: "bardağı ve fıçıyı boşaltır" }, "ton-fass", () => {
        Object.assign(stand, { becher: 0, fass: 0, fenster: 1, meldung: "woche" });
        Klang.ton(990, 0.3);
        zeigen();
      }));
    const kanisterKnopf = taste({ de: "Kanister anschließen", en: "Connect the canister", tr: "Bidonu bağla" }, { de: "springt ein, wenn etwas voll ist", en: "steps in when something is full", tr: "bir şey dolunca devreye girer" }, "ton-kanister", () => {
      stand.an = !stand.an;
      if (stand.an) stand.kanister = groesse.kanister;
      stand.meldung = stand.an ? "angeschlossen" : "abgehaengt";
      kanisterKnopf.setAttribute("aria-pressed", String(stand.an));
      Klang.doppelton();
      zeigen();
    });
    kanisterKnopf.setAttribute("aria-pressed", String(stand.an));
    zeit.append(kanisterKnopf);

    const abschnitt = text => el("h3", "", L(text));
    const schilderreihe = el("div", "lb-schilder");
    schilderreihe.append(schilder.becher.kasten, schilder.fass.kasten, schilder.kanister.kasten);
    const buehne = el("div", "lb-szenenkasten");
    buehne.append(szene.bild, schilderreihe);

    const regel = el("p", "hinweis");
    regel.append(el("b", "", L({ de: "Die eine Regel, die alles erklärt: ", en: "The one rule that explains everything: ", tr: "Her şeyi açıklayan tek kural: " })), L({ de: "Ist einer der beiden Behälter voll, ist Pause. Ein leerer Becher hilft nicht, wenn das Fass voll ist. Ein halb leeres Fass hilft nicht, wenn der Becher gerade voll ist.", en: "If either container is full, there is a pause. An empty cup does not help when the barrel is full. A half-empty barrel does not help when the cup is full right now.", tr: "İki kaptan biri doluysa ara verilir. Fıçı doluysa boş bardak işe yaramaz. Bardak o anda doluysa yarı boş fıçı işe yaramaz." }));

    const karten = el("div", "lb-karten vier");
    karten.append(
      Bilder.karte({ art: "becher", stand: 0.5, hoehe: 110, name: L({ de: "Becher", en: "Cup", tr: "Bardak" }), zusatz: L({ de: "Stunden oder Tag", en: "Hours or day", tr: "Saatler veya gün" }), regel: L({ de: "Klein und schnell wieder leer. Er verhindert, dass jemand in kurzer Zeit alles auf einmal verbraucht.", en: "Small and quickly empty again. It keeps anyone from using everything up in a short time.", tr: "Küçüktür ve çabuk boşalır. Birinin kısa sürede her şeyi tüketmesini önler." }) }),
      Bilder.karte({ art: "fass", stand: 0.65, hoehe: 170, name: L({ de: "Fass", en: "Barrel", tr: "Fıçı" }), zusatz: L({ de: "Woche oder Monat", en: "Week or month", tr: "Hafta veya ay" }), regel: L({ de: "Groß und selten leer. Es verhindert, dass jemand rund um die Uhr Becher an Becher reiht.", en: "Large and rarely empty. It keeps anyone from lining up cup after cup around the clock.", tr: "Büyüktür ve seyrek boşalır. Birinin gece gündüz bardak üstüne bardak doldurmasını önler." }) }),
      Bilder.karte({ art: "kanister", stand: 0.75, hoehe: 150, name: L({ de: "Kanister", en: "Canister", tr: "Bidon" }), zusatz: L({ de: "zugekauftes Guthaben", en: "credit bought separately", tr: "ayrıca satın alınan kredi" }), regel: L({ de: "Kostet extra. Er wird erst angezapft, wenn ein Behälter des Abos voll ist.", en: "Costs extra. It is only tapped when a container of the plan is full.", tr: "Ek ücret tutar. Ancak aboneliğin bir kabı dolduğunda kullanılır." }) }),
      Bilder.karte({ art: "zaehler", hoehe: 150, name: L({ de: "Zähler", en: "Meter", tr: "Sayaç" }), zusatz: L({ de: "API, für eigene Programme", en: "API, for your own programs", tr: "API, kendi programların için" }), regel: L({ de: "Wie eine Wasseruhr: Jedes Token wird einzeln bezahlt. Er hat mit den Behältern des Abos nichts zu tun.", en: "Like a water meter: every token is paid for individually. It has nothing to do with the containers of the plan.", tr: "Su sayacı gibidir: Her token tek tek ödenir. Aboneliğin kaplarıyla ilgisi yoktur." }) }));

    const annahme = text => el("p", "notiz", L(text));
    ziel.replaceChildren(
      abschnitt({ de: "Ein Wasserhahn, zwei Behälter", en: "One tap, two containers", tr: "Bir musluk, iki kap" }),
      el("p", "erklaerung", L({ de: "Jede Anfrage an eine KI ist wie Wasser aus einem Hahn. Dasselbe Wasser läuft gleichzeitig in beide Behälter.", en: "Every request to an AI is like water from a tap. The same water runs into both containers at once.", tr: "Yapay zekâya yapılan her istek, musluktan akan su gibidir. Aynı su iki kaba birden akar." })),
      tasten, buehne, meldung, zeit,
      annahme({ de: "Die Mengen sind erfunden. Sie zeigen das Verhalten, nicht die echten Größen. Angenommen ist, dass zehn volle Becher in das Fass passen.", en: "The amounts are made up. They show the behaviour, not the real sizes. The assumption is that ten full cups fit into the barrel.", tr: "Miktarlar uydurmadır. Gerçek boyutları değil, davranışı gösterir. Fıçıya on dolu bardak sığdığı varsayılmıştır." }),
      regel,
      abschnitt({ de: "Vier Gefäße, die auf jeder Seite wiederkehren", en: "Four containers that appear on every page", tr: "Her sayfada karşına çıkan dört kap" }), karten,
      abschnitt({ de: "So läuft eine Woche ab", en: "How a week plays out", tr: "Bir hafta nasıl geçer" }),
      Bilder.woche(tage.map(tag => ({ ...tag, name: L(tag.name) })), {
        becher: [L({ de: "Becher", en: "Cup", tr: "Bardak" }), L({ de: "je Gefäß ein 5-Stunden-Fenster", en: "one five-hour window per cup", tr: "her bardak bir 5 saatlik pencere" })],
        fass: [L({ de: "Fass", en: "Barrel", tr: "Fıçı" }), L({ de: "Stand am Abend", en: "Level in the evening", tr: "Akşamki seviye" })],
        gesperrt: L({ de: "Pause", en: "Pause", tr: "Ara" })
      }, 1000),
      el("p", "erklaerung", L({ de: "Von Montag bis Donnerstag wird jeder Becher nach fünf Stunden wieder leer, das Fass steigt aber immer weiter. Am Freitag läuft es voll. Am Wochenende gäbe es frische Becher, trotzdem geht nichts mehr, bis das Fass geleert wird.", en: "From Monday to Thursday every cup is empty again after five hours, but the barrel keeps rising. On Friday it is full. At the weekend there would be fresh cups, yet nothing works until the barrel is emptied.", tr: "Pazartesiden perşembeye her bardak beş saat sonra yeniden boşalır, ama fıçı hep yükselir. Cuma günü dolar. Hafta sonu yeni bardaklar olurdu, yine de fıçı boşalana kadar hiçbir şey çalışmaz." })),
      annahme({ de: "Beispielwoche mit erfundenen Werten.", en: "Example week with made-up values.", tr: "Uydurma değerlerle örnek hafta." }),
      abschnitt({ de: "Gemessen wird Menge, nicht Zeit", en: "Amount is measured, not time", tr: "Süre değil, miktar ölçülür" }),
      el("p", "erklaerung", L({ de: "Die Uhr bestimmt nur, wann geleert wird. Voll wird ein Behälter durch die Menge an Text, die eine KI liest und schreibt. Eine Stunde ruhiges Fragen kann weniger verbrauchen als zehn Minuten mit mehreren Helfern.", en: "The clock only decides when a container is emptied. It is filled by the amount of text an AI reads and writes. An hour of calm questions can use less than ten minutes with several helpers.", tr: "Saat yalnızca ne zaman boşalacağını belirler. Kabı dolduran, yapay zekânın okuduğu ve yazdığı metin miktarıdır. Bir saat sakin sakin soru sormak, birkaç yardımcıyla on dakikadan az tüketebilir." })),
      Bilder.punktekacheln(verbrauch.map(eintrag => ({ stufe: eintrag.stufe, titel: L(eintrag.titel), text: L(eintrag.text) }))),
      annahme({ de: "Die Punkte zeigen nur die Richtung, keine gemessenen Werte.", en: "The dots show only the direction, not measured values.", tr: "Noktalar yalnızca yönü gösterir, ölçülmüş değer değildir." }));
    zeigen();
  }

  return { bauen };
})();
