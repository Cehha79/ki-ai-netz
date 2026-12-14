// Bereich „Abos und Limits“: welche Töpfe es je KI gibt, was bei voller Grenze geht und was nicht veröffentlicht ist.
// Von Hand gepflegt, nur nach den offiziellen Seiten der Anbieter. Preise und Verhältnisse stehen in daten/abos.js.
// toepfe: abos nennt die Abos, bei denen es den Topf gibt; groesse ist die Menge je Abo im Verhältnis zur
// Grundmenge (fehlt sie, ist sie nicht veröffentlicht), grund der Name der Grundmenge, hoechstens heißt „bis zu“.
// fehlt: Text, wenn es den Topf bei einem Abo nicht gibt; fehltJe nennt Ausnahmen je Abo.
// groessen: Zeilen mit Klötzchen (feld aus daten/abos.js, mal = Klötzchen je Einheit). zahlen: eigene Tabelle.
// start: Abo, das beim Öffnen gewählt ist (sonst das günstigste Bezahl-Abo).
// spalten: Überschriften der Abo-Tabelle für fensterText und wocheText; null lässt die Spalte weg.
// vergleich: eine Zeile der Vergleichsseite; je Gefäß „ja“, „nein“ oder „offen“ und ein kurzer Text.
window.KI_LIMITS_STAND = "2026-12-14";

window.KI_LIMITS = {
  claude: {
    anbieter: "anthropic",
    kurz: { de: "Claude hat zwei Behälter, die sich gleichzeitig füllen: einen Becher für fünf Stunden und ein Fass für die Woche. Browser, Desktop-App, Handy-App und Claude Code füllen dieselben Behälter.", en: "Claude has two containers that fill at the same time: a cup for five hours and a barrel for the week. The browser, the desktop app, the phone app and Claude Code all fill the same containers.", tr: "Claude'da aynı anda dolan iki kap vardır: beş saatlik bir bardak ve haftalık bir fıçı. Tarayıcı, masaüstü uygulaması, telefon uygulaması ve Claude Code aynı kapları doldurur." },
    kennzahlen: [
      { wert: { de: "5 Std.", en: "5 hours", tr: "5 saat" }, text: { de: "ein Becher, ab der ersten Nachricht", en: "one cup, starting with the first message", tr: "bir bardak, ilk mesajla başlar" } },
      { wert: { de: "1 Woche", en: "1 week", tr: "1 hafta" }, text: { de: "ein Fass, geleert zu einem festen Zeitpunkt je Konto", en: "one barrel, emptied at a fixed time per account", tr: "bir fıçı, her hesap için sabit bir zamanda boşalır" } },
      { wert: { de: "1 : 5 : 10", en: "1 : 5 : 10", tr: "1 : 5 : 10" }, text: { de: "Wochenmenge von Pro, Max und Ultra", en: "Weekly amount of Pro, Max and Ultra", tr: "Pro, Max ve Ultra'nın haftalık miktarı" } },
      { wert: { de: "100–200 USD", en: "USD 100–200", tr: "100–200 USD" }, text: { de: "API-Guthaben je Monat bei Max und Ultra", en: "API credit per month with Max and Ultra", tr: "Max ve Ultra ile aylık API kredisi" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["free", "pro", "max"], groesse: { pro: 1, max: 5 }, stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "5-Stunden-Limit", en: "Five-hour limit", tr: "5 saatlik sınır" },
        regel: { de: "Läuft ab der ersten Nachricht. Fünf Stunden später ist er wieder leer.", en: "Starts with the first message. Five hours later it is empty again.", tr: "İlk mesajla başlar. Beş saat sonra yeniden boştur." },
        fehlt: { de: "Bestätigte Ultra-Konten haben kein 5-Stunden-Limit.", en: "Verified Ultra accounts have no five-hour limit.", tr: "Doğrulanmış Ultra hesaplarında 5 saatlik sınır yoktur." }
      },
      {
        art: "fass", ton: "fass", abos: ["free", "pro", "max", "ultra"], groesse: { pro: 1, max: 5, ultra: 10 }, stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Wochenlimit, alle Modelle", en: "Weekly limit, all models", tr: "Haftalık sınır, tüm modeller" },
        regel: { de: "Wird einmal in der Woche geleert, immer am selben Tag zur selben Uhrzeit.", en: "Emptied once a week, always on the same day at the same time.", tr: "Haftada bir kez, hep aynı gün ve aynı saatte boşalır." }
      },
      {
        art: "fass", ton: "zweitfass", klein: true, abos: ["max", "ultra"], stand: 0.35,
        name: { de: "Fable-Fass", en: "Fable barrel", tr: "Fable fıçısı" }, zusatz: { de: "eigenes Wochenlimit für Fable", en: "separate weekly limit for Fable", tr: "Fable için ayrı haftalık sınır" },
        regel: { de: "Gilt zusätzlich, nur für das stärkste Modell. Größe nicht veröffentlicht.", en: "Applies in addition, only to the strongest model. Size not published.", tr: "Ek olarak, yalnızca en güçlü model için geçerlidir. Boyutu yayımlanmamış." },
        fehlt: { de: "Bei diesem Abo nicht enthalten. Bei Pro läuft Fable nur über den Kanister.", en: "Not included in this plan. With Pro, Fable runs only through the canister.", tr: "Bu aboneliğe dahil değil. Pro ile Fable yalnızca bidon üzerinden çalışır." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["pro", "max", "ultra"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Usage Credits, zugekauft", en: "Usage credits, bought separately", tr: "Kullanım kredisi, ayrıca satın alınır" },
        regel: { de: "Springt ein, wenn ein Behälter voll ist. Abgerechnet wird zu API-Preisen.", en: "Steps in when a container is full. Billed at API prices.", tr: "Bir kap dolduğunda devreye girer. API fiyatlarıyla hesaplanır." },
        fehlt: { de: "Nur mit einem Bezahl-Abo.", en: "Only with a paid plan.", tr: "Yalnızca ücretli abonelikle." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: ["max", "ultra"],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        regel: { de: "Max 100, Ultra 200 USD im Monat. Der Rest verfällt zum Ende des Abrechnungsmonats.", en: "Max USD 100, Ultra USD 200 per month. What is left expires at the end of the billing month.", tr: "Ayda Max 100, Ultra 200 USD. Kalan miktar fatura ayının sonunda silinir." },
        fehlt: { de: "Bei diesem Abo nicht enthalten. Die API wird getrennt bezahlt.", en: "Not included in this plan. The API is paid for separately.", tr: "Bu aboneliğe dahil değil. API ayrıca ödenir." }
      }
    ],
    grund: "Pro",
    groessen: [
      { titel: { de: "Ein Becher, fünf Stunden: Ein Klötzchen ist ein voller Pro-Becher.", en: "One cup, five hours: one block is one full Pro cup.", tr: "Bir bardak, beş saat: Bir kare, dolu bir Pro bardağıdır." }, ton: "becher", feld: "fenster", mal: 1, spalten: 10, keins: { de: "kein Becher, es gilt nur das Fass", en: "no cup, only the barrel applies", tr: "bardak yok, yalnızca fıçı geçerli" } },
      { titel: { de: "Ein Fass, eine Woche, im selben Maß", en: "One barrel, one week, on the same scale", tr: "Bir fıçı, bir hafta, aynı ölçekte" }, ton: "fass", feld: "woche", mal: 10, spalten: 25 }
    ],
    groessenNotiz: { de: "Veröffentlicht ist das Verhältnis 1 : 5 : 10 je Woche. Dass zehn volle Becher in ein Fass passen, ist eine Annahme für dieses Bild.", en: "The published ratio is 1 : 5 : 10 per week. That ten full cups fit into one barrel is an assumption made for this picture.", tr: "Yayımlanan oran haftada 1 : 5 : 10'dur. Bir fıçıya on dolu bardak sığması bu resim için yapılmış bir varsayımdır." },
    spalten: { fenster: { de: "Je 5 Stunden", en: "Per 5 hours", tr: "5 saatte" }, woche: { de: "Je Woche", en: "Per week", tr: "Haftada" } },
    vergleich: {
      becher: ["ja", { de: "5 Stunden, außer bei Ultra", en: "5 hours, except Ultra", tr: "5 saat, Ultra hariç" }], fass: ["ja", { de: "Woche", en: "Week", tr: "Hafta" }],
      kanister: ["ja", { de: "Usage Credits", en: "Usage credits", tr: "Kullanım kredisi" }], zaehler: ["ja", { de: "Max 100, Ultra 200 USD im Monat", en: "Max USD 100, Ultra USD 200 per month", tr: "Ayda Max 100, Ultra 200 USD" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Becher und Fass füllen sich. Das kostet nichts extra.", en: "Cup and barrel fill up. This costs nothing extra.", tr: "Bardak ve fıçı dolar. Bunun ek ücreti yoktur." } },
      { ton: "voll", titel: { de: "Ein Behälter ist voll", en: "A container is full", tr: "Bir kap doldu" }, text: { de: "Ohne Kanister ist jetzt Pause, egal welcher der beiden voll ist.", en: "Without a canister there is now a pause, whichever of the two is full.", tr: "Bidon yoksa, hangisi dolmuş olursa olsun artık ara verilir." } },
      { ton: "kanister", titel: { de: "Der Kanister zahlt", en: "The canister pays", tr: "Bidon öder" }, text: { de: "Mit Usage Credits geht es weiter. Claude zeigt „Now using credits“.", en: "With usage credits you carry on. Claude shows “Now using credits”.", tr: "Kullanım kredisiyle devam edilir. Claude “Now using credits” yazısını gösterir." } },
      { ton: "fass", titel: { de: "Zurück ins Abo", en: "Back to the plan", tr: "Aboneliğe dönüş" }, text: { de: "Die Behälter werden zur gewohnten Zeit geleert. Danach läuft es wieder über das Abo.", en: "The containers are emptied at their usual time. After that the plan covers the work again.", tr: "Kaplar her zamanki saatinde boşalır. Sonra iş yeniden abonelikle yürür." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Der Becher ist nach fünf Stunden leer, das Fass zum festen Zeitpunkt der Woche.", en: "The cup is empty after five hours, the barrel at its fixed time of the week.", tr: "Bardak beş saat sonra, fıçı haftanın sabit zamanında boşalır." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Die größeren Grenzen gelten sofort.", en: "The larger limits apply at once.", tr: "Daha büyük sınırlar hemen geçerli olur." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }],
      [{ de: "Usage Credits (Kanister)", en: "Usage credits (canister)", tr: "Kullanım kredisi (bidon)" }, { de: "Vorher unter Settings › Usage einschalten und eine Monatsgrenze setzen.", en: "Switch them on beforehand under Settings › Usage and set a monthly limit.", tr: "Önceden Settings › Usage altında aç ve aylık bir sınır koy." }, { de: "nach Verbrauch, zu API-Preisen", en: "by consumption, at API prices", tr: "tüketime göre, API fiyatlarıyla" }],
      [{ de: "Limit Reset", en: "Limit reset", tr: "Limit reset" }, { de: "Gibt es nur gelegentlich als Angebot. Leert je nach Art den Becher, das Fass oder den Fable-Anteil sofort.", en: "Only offered from time to time. Depending on the type, it empties the cup, the barrel or the Fable share at once.", tr: "Yalnızca ara sıra sunulur. Türüne göre bardağı, fıçıyı veya Fable payını hemen boşaltır." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }]
    ],
    wissen: [
      { de: "Gekaufte Usage Credits verfallen in der Regel 12 Monate nach dem Kauf. Das gilt für Käufe ab dem 7. Dezember 2026, ältere verfallen nicht.", en: "Purchased usage credits usually expire 12 months after purchase. This applies to purchases from 7 December 2026; older ones do not expire.", tr: "Satın alınan kullanım kredileri genellikle 12 ay sonra silinir. Bu, 7 Aralık 2026'dan sonraki alımlar için geçerlidir; daha eskiler silinmez." },
      { de: "Usage Credits werden nicht erstattet, auch nicht bei einer Kündigung. Nutzen lassen sie sich nur mit einem aktiven Bezahl-Abo.", en: "Usage credits are not refunded, not even when you cancel. They can only be used with an active paid plan.", tr: "Kullanım kredileri iade edilmez, iptalde de. Yalnızca etkin bir ücretli abonelikle kullanılabilir." },
      { de: "Das API-Guthaben ist ein eigener Topf. Es bezahlt weder Claude Code noch Usage Credits.", en: "The API credit is a container of its own. It pays for neither Claude Code nor usage credits.", tr: "API kredisi ayrı bir kaptır. Ne Claude Code'u ne de kullanım kredilerini öder." },
      { de: "Das API-Guthaben kommt nicht von allein: Es wird nach sieben Tagen im Abo einmal unter Settings › Billing abgerufen.", en: "The API credit does not come by itself: after seven days on the plan you claim it once under Settings › Billing.", tr: "API kredisi kendiliğinden gelmez: Abonelikte yedi gün geçince Settings › Billing altında bir kez talep edilir." }
    ],
    offen: [
      { de: "Wie viele Nachrichten oder Token in einen Becher oder ein Fass passen, nennt Anthropic nicht. Veröffentlicht sind nur Verhältnisse.", en: "Anthropic does not say how many messages or tokens fit into a cup or a barrel. Only ratios are published.", tr: "Anthropic bir bardağa veya fıçıya kaç mesaj ya da token sığdığını belirtmez. Yalnızca oranlar yayımlanmıştır." },
      { de: "Für das kostenlose Abo gibt es kein Verhältnis, nur das Wort „begrenzt“.", en: "For the free plan there is no ratio, only the word “limited”.", tr: "Ücretsiz abonelik için oran yoktur, yalnızca “sınırlı” sözü vardır." },
      { de: "Wie groß das Fable-Fass ist, steht nirgends.", en: "How large the Fable barrel is is not stated anywhere.", tr: "Fable fıçısının ne kadar büyük olduğu hiçbir yerde yazmaz." }
    ],
    ansehen: { de: "Den eigenen Stand zeigt Settings › Usage, samt Zeitpunkt der nächsten Leerung.", en: "Settings › Usage shows your own level, including the time of the next reset.", tr: "Kendi durumunu, bir sonraki boşalma zamanıyla birlikte Settings › Usage gösterir." },
    quellen: [
      { anbieter: "anthropic", name: "Plans & pricing", url: "https://claude.com/pricing" },
      { anbieter: "anthropic", name: "How do usage and length limits work?", url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work" },
      { anbieter: "anthropic", name: "What is the Max plan?", url: "https://support.claude.com/en/articles/11049741-what-is-the-max-plan" },
      { anbieter: "anthropic", name: "What is the Ultra plan?", url: "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan" },
      { anbieter: "anthropic", name: "Manage usage credits for paid Claude plans", url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans" },
      { anbieter: "anthropic", name: "Monthly API credits for Max, Ultra, and Team plans", url: "https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans" },
      { anbieter: "anthropic", name: "What is a limit reset?", url: "https://support.claude.com/en/articles/17007452-what-is-a-limit-reset" }
    ]
  },

  chatgpt: {
    anbieter: "openai",
    start: "plus",
    kurz: { de: "Gewöhnliche Textchats haben kein festes Limit, nur einen Schutz vor Missbrauch. Gezählt wird bei den schweren Arbeiten: Work und Codex teilen sich ein Kontingent, die stärksten Modelle und Werkzeuge haben eigene Grenzen.", en: "Ordinary text chats have no fixed limit, only protection against abuse. What counts is the heavy work: Work and Codex share one allowance, and the strongest models and tools have limits of their own.", tr: "Sıradan metin sohbetlerinde sabit bir sınır yoktur, yalnızca kötüye kullanıma karşı koruma vardır. Sayılan, ağır işlerdir: Work ve Codex ortak bir kotayı paylaşır, en güçlü modeller ve araçların kendi sınırları vardır." },
    kennzahlen: [
      { wert: { de: "ohne Limit", en: "no limit", tr: "sınırsız" }, text: { de: "Textchats für den Alltag, mit Schutz vor Missbrauch", en: "Everyday text chats, with protection against abuse", tr: "Günlük metin sohbetleri, kötüye kullanıma karşı korumayla" } },
      { wert: { de: "5 Std.", en: "5 hours", tr: "5 saat" }, text: { de: "Fenster für Work und Codex bei Plus, bei Pro derzeit keins", en: "Window for Work and Codex with Plus; currently none with Pro", tr: "Plus'ta Work ve Codex penceresi; Pro'da şu anda yok" } },
      { wert: { de: "12 Monate", en: "12 months", tr: "12 ay" }, text: { de: "halten gekaufte Credits", en: "is how long purchased credits last", tr: "satın alınan krediler geçerli kalır" } },
      { wert: { de: "100–500 USD", en: "USD 100–500", tr: "100–500 USD" }, text: { de: "API-Guthaben je Monat bei Pro", en: "API credit per month with Pro", tr: "Pro ile aylık API kredisi" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["plus"], stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "5-Stunden-Limit, Work und Codex", en: "Five-hour limit, Work and Codex", tr: "5 saatlik sınır, Work ve Codex" },
        regel: { de: "Lokale Aufgaben und Aufgaben in der Cloud füllen denselben Becher.", en: "Local tasks and cloud tasks fill the same cup.", tr: "Yerel görevler ve buluttaki görevler aynı bardağı doldurur." },
        fehlt: { de: "Pro hat derzeit kein 5-Stunden-Limit für Work und Codex.", en: "Pro currently has no five-hour limit for Work and Codex.", tr: "Pro'da Work ve Codex için şu anda 5 saatlik sınır yok." },
        fehltJe: {
          chatgptfree: { de: "Work und Codex sind begrenzt. In welchem Zeitraum, nennt OpenAI nicht.", en: "Work and Codex are limited. OpenAI does not say over which period.", tr: "Work ve Codex sınırlıdır. OpenAI hangi süre için olduğunu belirtmez." },
          chatgptgo: { de: "Work und Codex sind begrenzt. In welchem Zeitraum, nennt OpenAI nicht.", en: "Work and Codex are limited. OpenAI does not say over which period.", tr: "Work ve Codex sınırlıdır. OpenAI hangi süre için olduğunu belirtmez." }
        }
      },
      {
        art: "fass", ton: "fass", abos: ["plus", "pro100", "pro200", "pro500"], stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Wochenlimit, Work und Codex", en: "Weekly limit, Work and Codex", tr: "Haftalık sınır, Work ve Codex" },
        regel: { de: "Kann zusätzlich gelten. Wie groß es ist, steht nur im eigenen Konto.", en: "May apply in addition. Its size is shown only in your own account.", tr: "Ek olarak geçerli olabilir. Boyutu yalnızca kendi hesabında görünür." },
        fehlt: { de: "Für dieses Abo nennt OpenAI kein Wochenlimit.", en: "OpenAI states no weekly limit for this plan.", tr: "OpenAI bu abonelik için haftalık sınır belirtmiyor." }
      },
      {
        art: "fass", ton: "zweitfass", klein: true, abos: ["pro100", "pro200", "pro500"], stand: 0.35,
        name: { de: "Pro-Modell-Fass", en: "Pro model barrel", tr: "Pro modeli fıçısı" }, zusatz: { de: "eigenes Wochenlimit für GPT-6 Pro", en: "separate weekly limit for GPT-6 Pro", tr: "GPT-6 Pro için ayrı haftalık sınır" },
        regel: { de: "Zählt Nachrichten im Chat, getrennt von Work und Codex. Zahl nicht veröffentlicht.", en: "Counts messages in chat, separate from Work and Codex. Number not published.", tr: "Sohbetteki mesajları sayar, Work ve Codex'ten ayrıdır. Sayı yayımlanmamış." },
        fehlt: { de: "GPT-6 Pro im Chat gehört zu den Pro-Abos.", en: "GPT-6 Pro in chat belongs to the Pro plans.", tr: "Sohbette GPT-6 Pro, Pro aboneliklerine aittir." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["plus", "pro100", "pro200", "pro500"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Credits, zugekauft", en: "Credits, bought separately", tr: "Kredi, ayrıca satın alınır" },
        regel: { de: "Verlängert Codex, Work, Word, Excel und PowerPoint, aber nicht jedes Modell im Chat.", en: "Extends Codex, Work, Word, Excel and PowerPoint, but not every model in chat.", tr: "Codex, Work, Word, Excel ve PowerPoint'i uzatır, ama sohbetteki her modeli değil." },
        fehlt: { de: "Credits gibt es hier erst für einen kleinen Teil der Konten.", en: "So far only a small share of accounts can buy credits here.", tr: "Burada kredi şimdilik hesapların yalnızca küçük bir bölümüne açık." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: ["pro100", "pro200", "pro500"],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        regel: { de: "So viel US-Dollar im Monat, wie das Abo kostet. Der Rest verfällt zum Ende des Abrechnungsmonats.", en: "As many US dollars per month as the plan costs. What is left expires at the end of the billing month.", tr: "Aboneliğin fiyatı kadar aylık ABD doları. Kalan miktar fatura ayının sonunda silinir." },
        fehlt: { de: "Bei diesem Abo nicht enthalten. Die API wird getrennt bezahlt.", en: "Not included in this plan. The API is paid for separately.", tr: "Bu aboneliğe dahil değil. API ayrıca ödenir." }
      }
    ],
    zahlen: {
      titel: { de: "Wie viel passt bei Plus in einen Becher?", en: "How much fits into one cup with Plus?", tr: "Plus'ta bir bardağa ne kadar sığar?" },
      koepfe: [{ de: "Modell", en: "Model", tr: "Model" }, { de: "Lokale Nachrichten je 5 Stunden (Schätzung von OpenAI)", en: "Local messages per 5 hours (estimate by OpenAI)", tr: "5 saatte yerel mesaj (OpenAI tahmini)" }],
      zeilen: [["GPT-6.3 Astra", "18–150"], ["GPT-6.2 Astra", "6–50"], ["GPT-6.2 Sol", "17–180"], ["GPT-6.1 Terra", "35–285"], ["GPT-6 Sol", "15–150"], ["GPT-6 Luna", { de: "350–3.000", en: "350–3,000", tr: "350–3.000" }]],
      notiz: { de: "Die Spanne ist groß, weil kurze Aufgaben wenig und lange viel verbrauchen. Für die Pro-Abos gibt es keine solche Schätzung.", en: "The range is wide because short tasks use little and long ones use a lot. There is no such estimate for the Pro plans.", tr: "Aralık geniştir, çünkü kısa görevler az, uzun görevler çok tüketir. Pro abonelikleri için böyle bir tahmin yoktur." }
    },
    spalten: { fenster: { de: "Je 5 Stunden (Work und Codex)", en: "Per 5 hours (Work and Codex)", tr: "5 saatte (Work ve Codex)" }, woche: { de: "Je Woche", en: "Per week", tr: "Haftada" } },
    vergleich: {
      becher: ["ja", { de: "5 Stunden, nur Plus", en: "5 hours, Plus only", tr: "5 saat, yalnızca Plus" }], fass: ["ja", { de: "Woche, kann zusätzlich gelten", en: "Week, may apply in addition", tr: "Hafta, ek olarak geçerli olabilir" }],
      kanister: ["ja", { de: "Credits", en: "Credits", tr: "Kredi" }], zaehler: ["ja", { de: "Pro: 100 bis 500 USD im Monat", en: "Pro: USD 100 to 500 per month", tr: "Pro: ayda 100 ila 500 USD" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Work und Codex füllen das gemeinsame Kontingent.", en: "Work and Codex fill the shared allowance.", tr: "Work ve Codex ortak kotayı doldurur." } },
      { ton: "voll", titel: { de: "Das Kontingent ist voll", en: "The allowance is used up", tr: "Kota doldu" }, text: { de: "Work und Codex machen Pause. Der Alltagschat läuft weiter.", en: "Work and Codex pause. Everyday chat carries on.", tr: "Work ve Codex ara verir. Günlük sohbet sürer." } },
      { ton: "kanister", titel: { de: "Credits zahlen", en: "Credits pay", tr: "Kredi öder" }, text: { de: "Vorhandene Credits werden ohne weitere Nachfrage benutzt.", en: "Existing credits are used without asking again.", tr: "Var olan krediler yeniden sorulmadan kullanılır." } },
      { ton: "fass", titel: { de: "Zurück ins Abo", en: "Back to the plan", tr: "Aboneliğe dönüş" }, text: { de: "Nach der Leerung läuft es wieder über das Kontingent des Abos.", en: "After the reset, the plan's allowance covers the work again.", tr: "Boşalmadan sonra iş yeniden aboneliğin kotasıyla yürür." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Den Zeitpunkt der nächsten Leerung zeigt ChatGPT unter Settings › Usage.", en: "ChatGPT shows the time of the next reset under Settings › Usage.", tr: "ChatGPT bir sonraki boşalma zamanını Settings › Usage altında gösterir." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Kleineres Modell", en: "Smaller model", tr: "Daha küçük model" }, { de: "GPT-6 Luna verbraucht viel weniger als Astra oder Sol.", en: "GPT-6 Luna uses far less than Astra or Sol.", tr: "GPT-6 Luna, Astra veya Sol'dan çok daha az tüketir." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Credits (Kanister)", en: "Credits (canister)", tr: "Kredi (bidon)" }, { de: "Unter Settings › Usage kaufen, falls das Konto es anbietet.", en: "Buy them under Settings › Usage if your account offers it.", tr: "Hesabın sunuyorsa Settings › Usage altında satın al." }, { de: "nach Verbrauch, je Modell verschieden", en: "by consumption, differs by model", tr: "tüketime göre, modele göre değişir" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Pro hat mehr Kontingent und derzeit kein 5-Stunden-Limit.", en: "Pro has a larger allowance and currently no five-hour limit.", tr: "Pro'nun kotası daha büyüktür ve şu anda 5 saatlik sınırı yoktur." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Schneller heißt teurer: Fast verbraucht das Kontingent 2- bis 2,5-mal so schnell, Ultrafast 6- bis 8-mal.", en: "Faster means more expensive: Fast uses up the allowance 2 to 2.5 times as quickly, Ultrafast 6 to 8 times.", tr: "Daha hızlı, daha pahalı demektir: Fast kotayı 2 ila 2,5 kat, Ultrafast 6 ila 8 kat hızlı tüketir." },
      { de: "Gekaufte Credits verfallen 12 Monate nach dem Kauf und werden in der Regel nicht erstattet.", en: "Purchased credits expire 12 months after purchase and are usually not refunded.", tr: "Satın alınan krediler 12 ay sonra silinir ve genellikle iade edilmez." },
      { de: "Das API-Guthaben gibt es bei Pro ab dem siebten Tag. Es muss einmal abgerufen und mit einer API-Organisation verknüpft werden.", en: "With Pro, the API credit is available from the seventh day. You have to claim it once and link it to an API organization.", tr: "API kredisi Pro'da yedinci günden itibaren alınabilir. Bir kez talep edilmesi ve bir API organizasyonuna bağlanması gerekir." },
      { de: "Bilder, Datei-Uploads und Datenanalyse haben je eigene Grenzen. Ist eine erreicht, gehen die anderen weiter.", en: "Images, file uploads and data analysis each have their own limit. When one is reached, the others carry on.", tr: "Görseller, dosya yüklemeleri ve veri analizinin ayrı sınırları vardır. Birine ulaşılınca diğerleri sürer." }
    ],
    offen: [
      { de: "Wie viele Nachrichten mit GPT-6 Pro in eine Woche passen, nennt OpenAI nicht.", en: "OpenAI does not say how many GPT-6 Pro messages fit into a week.", tr: "OpenAI bir haftaya kaç GPT-6 Pro mesajı sığdığını belirtmez." },
      { de: "Für das Wochenlimit von Work und Codex gibt es keine Zahl.", en: "There is no number for the weekly limit of Work and Codex.", tr: "Work ve Codex'in haftalık sınırı için sayı yoktur." },
      { de: "Wann der Schutz vor Missbrauch im Alltagschat greift, steht nirgends.", en: "When the protection against abuse takes effect in everyday chat is not stated anywhere.", tr: "Günlük sohbette kötüye kullanım korumasının ne zaman devreye girdiği hiçbir yerde yazmaz." }
    ],
    ansehen: { de: "Settings › Usage in ChatGPT oder Usage & Billing in der Codex-App.", en: "Settings › Usage in ChatGPT, or Usage & Billing in the Codex app.", tr: "ChatGPT'de Settings › Usage veya Codex uygulamasında Usage & Billing." },
    quellen: [
      { anbieter: "openai", name: "ChatGPT pricing", url: "https://chatgpt.com/de-DE/pricing" },
      { anbieter: "openai", name: "About ChatGPT Pro tiers", url: "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers" },
      { anbieter: "openai", name: "Pricing (Work and Codex)", url: "https://learn.chatgpt.com/docs/pricing" },
      { anbieter: "openai", name: "Using Credits for Flexible Usage in ChatGPT", url: "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans" },
      { anbieter: "openai", name: "ChatGPT Free Tier FAQ", url: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
      { anbieter: "openai", name: "API credits for ChatGPT subscribers", url: "https://developers.openai.com/api/docs/guides/chatgpt-api-credits" }
    ]
  },

  gemini: {
    anbieter: "google",
    kurz: { de: "Gemini arbeitet wie Claude mit Becher und Fass. Gezählt wird der Rechenaufwand: Eine schwere Frage an ein großes Modell füllt mehr als eine leichte. Flow und Antigravity haben eigene Töpfe.", en: "Like Claude, Gemini works with a cup and a barrel. What counts is computing effort: a hard question to a large model fills more than an easy one. Flow and Antigravity have containers of their own.", tr: "Gemini de Claude gibi bardak ve fıçıyla çalışır. Sayılan, işlem yüküdür: Büyük bir modele sorulan zor bir soru, kolay bir sorudan daha çok doldurur. Flow ve Antigravity'nin kendi kapları vardır." },
    kennzahlen: [
      { wert: { de: "5 Std.", en: "5 hours", tr: "5 saat" }, text: { de: "ein Becher, bis das Wochenlimit erreicht ist", en: "one cup, until the weekly limit is reached", tr: "bir bardak, haftalık sınıra ulaşılana kadar" } },
      { wert: { de: "1 Woche", en: "1 week", tr: "1 hafta" }, text: { de: "ein Fass über allem", en: "one barrel above everything", tr: "hepsinin üstünde bir fıçı" } },
      { wert: { de: "1 : 2 : 4", en: "1 : 2 : 4", tr: "1 : 2 : 4" }, text: { de: "Free, AI Plus und AI Pro; Ultra hat das 5- oder 20-Fache von AI Pro", en: "Free, AI Plus and AI Pro; Ultra has 5 or 20 times AI Pro", tr: "Free, AI Plus ve AI Pro; Ultra, AI Pro'nun 5 veya 20 katı" } },
      { wert: { de: "50 am Tag", en: "50 a day", tr: "Günde 50" }, text: { de: "Flow-Credits für alle, auch ohne Abo", en: "Flow credits for everyone, even without a plan", tr: "Flow kredisi herkese, aboneliksiz de" } }
    ],
    grund: "Free",
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["geminifree", "geminiplus", "geminipro", "geminiultra5", "geminiultra20"],
        groesse: { geminifree: 1, geminiplus: 2, geminipro: 4, geminiultra5: 20, geminiultra20: 80 }, stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "5-Stunden-Limit", en: "Five-hour limit", tr: "5 saatlik sınır" },
        regel: { de: "Wird alle fünf Stunden geleert, solange im Fass noch Platz ist.", en: "Emptied every five hours as long as there is room in the barrel.", tr: "Fıçıda yer oldukça her beş saatte bir boşalır." }
      },
      {
        art: "fass", ton: "fass", abos: ["geminifree", "geminiplus", "geminipro", "geminiultra5", "geminiultra20"],
        groesse: { geminifree: 1, geminiplus: 2, geminipro: 4, geminiultra5: 20, geminiultra20: 80 }, stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Wochenlimit", en: "Weekly limit", tr: "Haftalık sınır" },
        regel: { de: "Ist es voll, hilft auch ein leerer Becher nicht.", en: "Once it is full, even an empty cup does not help.", tr: "Dolduğunda boş bir bardak da işe yaramaz." }
      },
      {
        art: "becher", ton: "zweitfass", abos: ["geminifree", "geminiplus", "geminipro", "geminiultra5", "geminiultra20"], stand: 0.35,
        name: { de: "Flow-Becher", en: "Flow cup", tr: "Flow bardağı" }, zusatz: { de: "Videos und Bilder in Google Flow", en: "Videos and images in Google Flow", tr: "Google Flow'da video ve görseller" },
        regel: { de: "50 Credits am Tag für alle. Bezahl-Abos bekommen im Monat 200 bis 25.000 dazu.", en: "50 credits a day for everyone. Paid plans get 200 to 25,000 more per month.", tr: "Herkese günde 50 kredi. Ücretli abonelikler ayda 200 ila 25.000 kredi daha alır." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["geminipro", "geminiultra5", "geminiultra20"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "AI Credits, zugekauft", en: "AI credits, bought separately", tr: "AI kredisi, ayrıca satın alınır" },
        regel: { de: "Gilt für Gemini, Flow und Antigravity. Abgerechnet wird zu API-Preisen.", en: "Works for Gemini, Flow and Antigravity. Billed at API prices.", tr: "Gemini, Flow ve Antigravity için geçerlidir. API fiyatlarıyla hesaplanır." },
        fehlt: { de: "Für Gemini nur mit AI Pro oder AI Ultra.", en: "For Gemini only with AI Pro or AI Ultra.", tr: "Gemini için yalnızca AI Pro veya AI Ultra ile." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: ["geminipro", "geminiultra5", "geminiultra20"],
        name: { de: "Cloud-Guthaben", en: "Cloud credit", tr: "Bulut kredisi" }, zusatz: { de: "für API und Google Cloud", en: "for the API and Google Cloud", tr: "API ve Google Cloud için" },
        regel: { de: "10, 40 oder 100 USD im Monat. Jede Gutschrift gilt 12 Monate.", en: "USD 10, 40 or 100 per month. Each credit is valid for 12 months.", tr: "Ayda 10, 40 veya 100 USD. Her kredi 12 ay geçerlidir." },
        fehlt: { de: "Kein Guthaben, aber die API hat eine kostenlose Stufe.", en: "No credit, but the API has a free tier.", tr: "Kredi yok, ama API'nin ücretsiz bir kademesi var." }
      }
    ],
    groessen: [
      { titel: { de: "Ein Klötzchen ist die Menge ohne Abo. Das Verhältnis gilt für Becher und Fass.", en: "One block is the amount without a plan. The ratio applies to cup and barrel.", tr: "Bir kare, aboneliksiz miktardır. Oran bardak ve fıçı için geçerlidir." }, ton: "fass", feld: "menge", mal: 1, spalten: 25 }
    ],
    groessenNotiz: { de: "Google nennt 2-mal und 4-mal die Grundmenge sowie 5- und 20-mal AI Pro. Für Ultra ist das hier auf die Grundmenge umgerechnet: 20 und 80.", en: "Google states 2 and 4 times the base amount, and 5 and 20 times AI Pro. For Ultra this is converted to the base amount here: 20 and 80.", tr: "Google, temel miktarın 2 ve 4 katını, AI Pro'nun ise 5 ve 20 katını belirtir. Ultra için bu, burada temel miktara çevrilmiştir: 20 ve 80." },
    spalten: { fenster: { de: "Je 5 Stunden und je Woche", en: "Per 5 hours and per week", tr: "5 saatte ve haftada" }, woche: null },
    vergleich: {
      becher: ["ja", { de: "5 Stunden", en: "5 hours", tr: "5 saat" }], fass: ["ja", { de: "Woche", en: "Week", tr: "Hafta" }],
      kanister: ["ja", { de: "AI Credits, ab AI Pro", en: "AI credits, from AI Pro", tr: "AI kredisi, AI Pro'dan itibaren" }], zaehler: ["ja", { de: "Google Cloud: 10 bis 100 USD im Monat", en: "Google Cloud: USD 10 to 100 per month", tr: "Google Cloud: ayda 10 ila 100 USD" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Becher und Fass füllen sich nach Rechenaufwand.", en: "Cup and barrel fill according to computing effort.", tr: "Bardak ve fıçı işlem yüküne göre dolar." } },
      { ton: "voll", titel: { de: "Ein Behälter ist voll", en: "A container is full", tr: "Bir kap doldu" }, text: { de: "Die großen Modelle machen Pause.", en: "The large models pause.", tr: "Büyük modeller ara verir." } },
      { ton: "zaehler", titel: { de: "Flash-Lite springt ein", en: "Flash-Lite steps in", tr: "Flash-Lite devreye girer" }, text: { de: "Mit einem Bezahl-Abo geht das Gespräch mit dem kleinen Modell weiter.", en: "With a paid plan the conversation continues with the small model.", tr: "Ücretli abonelikte sohbet küçük modelle sürer." } },
      { ton: "fass", titel: { de: "Wieder frei", en: "Free again", tr: "Yeniden serbest" }, text: { de: "Nach der Leerung stehen alle Modelle des Abos wieder bereit.", en: "After the reset all models of the plan are available again.", tr: "Boşalmadan sonra aboneliğin tüm modelleri yeniden hazırdır." } }
    ],
    moeglichkeiten: [
      [{ de: "Mit Flash-Lite weiter", en: "Continue with Flash-Lite", tr: "Flash-Lite ile devam" }, { de: "Geht mit jedem Google-AI-Abo. Das Modell ist kleiner.", en: "Possible with every Google AI plan. The model is smaller.", tr: "Her Google AI aboneliğiyle mümkün. Model daha küçüktür." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Fünf Stunden beim Becher, bis zur neuen Woche beim Fass.", en: "Five hours for the cup, until the new week for the barrel.", tr: "Bardakta beş saat, fıçıda yeni haftaya kadar." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "AI Credits (Kanister)", en: "AI credits (canister)", tr: "AI kredisi (bidon)" }, { de: "Pakete zu 500, 2.500, 5.000 oder 20.000 Credits, nur mit AI Pro und AI Ultra.", en: "Packs of 500, 2,500, 5,000 or 20,000 credits, only with AI Pro and AI Ultra.", tr: "500, 2.500, 5.000 veya 20.000 kredilik paketler, yalnızca AI Pro ve AI Ultra ile." }, { de: "Preis zeigt erst der Kaufvorgang", en: "The price is shown only at checkout", tr: "Fiyat ancak satın alma sırasında görünür" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Mehr Menge in Becher und Fass.", en: "A larger amount in cup and barrel.", tr: "Bardakta ve fıçıda daha büyük miktar." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Zwei verschiedene Guthaben: AI Credits verlängern die Apps, Google-Cloud-Guthaben bezahlt die API. Sie lassen sich nicht tauschen.", en: "Two different credits: AI credits extend the apps, Google Cloud credit pays for the API. They cannot be exchanged.", tr: "İki ayrı kredi: AI kredisi uygulamaları uzatır, Google Cloud kredisi API'yi öder. Birbirine çevrilemezler." },
      { de: "Antigravity, das Programmierwerkzeug, hat ein eigenes Kontingent. Mit AI Pro und Ultra leert es sich alle fünf Stunden bis zum Wochenlimit, ohne Bezahl-Abo wöchentlich.", en: "Antigravity, the coding tool, has its own allowance. With AI Pro and Ultra it resets every five hours up to the weekly limit, without a paid plan weekly.", tr: "Programlama aracı Antigravity'nin kendi kotası vardır. AI Pro ve Ultra'da haftalık sınıra kadar her beş saatte bir, ücretli abonelik yoksa haftada bir yenilenir." },
      { de: "Das Cloud-Guthaben muss in AI Studio abgerufen werden.", en: "The cloud credit has to be claimed in AI Studio.", tr: "Bulut kredisinin AI Studio'da talep edilmesi gerekir." },
      { de: "Gekaufte AI Credits können verfallen. Die Frist steht beim Kauf.", en: "Purchased AI credits can expire. The period is stated at purchase.", tr: "Satın alınan AI kredileri silinebilir. Süre, satın alma sırasında yazar." }
    ],
    offen: [
      { de: "Wie viele Fragen die Grundmenge erlaubt, nennt Google nicht.", en: "Google does not say how many questions the base amount allows.", tr: "Google temel miktarın kaç soruya izin verdiğini belirtmez." },
      { de: "Die Preise der Credit-Pakete stehen auf keiner öffentlichen Seite, die wir gefunden haben.", en: "The prices of the credit packs are not on any public page we have found.", tr: "Kredi paketlerinin fiyatları, bulduğumuz hiçbir açık sayfada yazmıyor." },
      { de: "Google behält sich vor, Grenzen ohne Ankündigung zu ändern.", en: "Google reserves the right to change limits without notice.", tr: "Google, sınırları önceden bildirmeden değiştirme hakkını saklı tutar." }
    ],
    ansehen: { de: "In den Gemini-Apps unter Settings › Usage limits.", en: "In the Gemini apps under Settings › Usage limits.", tr: "Gemini uygulamalarında Settings › Usage limits altında." },
    quellen: [
      { anbieter: "google", name: "Gemini Apps limits & upgrades", url: "https://support.google.com/gemini/answer/16275805?hl=en" },
      { anbieter: "google", name: "Google AI plans (Germany)", url: "https://gemini.google/de/subscriptions/" },
      { anbieter: "google", name: "Purchase Google AI credits", url: "https://support.google.com/googleone/answer/17103110?hl=en" },
      { anbieter: "google", name: "Manage your Google Flow credits", url: "https://support.google.com/flow/answer/16526234?hl=en" },
      { anbieter: "google", name: "Google AI plans in AI Studio", url: "https://aistudio.google.com/docs/google-ai-plans.md" },
      { anbieter: "google", name: "Antigravity Plans", url: "https://antigravity.google/docs/plans" }
    ]
  },

  grok: {
    anbieter: "xai",
    kurz: { de: "Bei Grok gibt es nur ein Fass für die Woche. Grok, Grok Build und Grok Bot trinken alle daraus. Das Abo heißt „The X Subscription“ und gilt zugleich für X.", en: "Grok has just one barrel for the week. Grok, Grok Build and Grok Bot all drink from it. The plan is called “The X Subscription” and covers X as well.", tr: "Grok'ta hafta için tek bir fıçı vardır. Grok, Grok Build ve Grok Bot hepsi ondan içer. Aboneliğin adı “The X Subscription”dır ve X için de geçerlidir." },
    kennzahlen: [
      { wert: { de: "1 Woche", en: "1 week", tr: "1 hafta" }, text: { de: "ein gemeinsames Fass für alles", en: "one shared barrel for everything", tr: "her şey için ortak bir fıçı" } },
      { wert: { de: "1 : 4 : 15 : 50", en: "1 : 4 : 15 : 50", tr: "1 : 4 : 15 : 50" }, text: { de: "Plus, Premium, Super und Ultra", en: "Plus, Premium, Super and Ultra", tr: "Plus, Premium, Super ve Ultra" } },
      { wert: { de: "kein Becher", en: "no cup", tr: "bardak yok" }, text: { de: "ein Stundenlimit nennt der Anbieter nicht", en: "the provider states no hourly limit", tr: "sağlayıcı saatlik sınır belirtmiyor" } },
      { wert: { de: "365 Tage", en: "365 days", tr: "365 gün" }, text: { de: "hält zugekauftes Guthaben", en: "is how long purchased credit lasts", tr: "satın alınan kredi geçerli kalır" } }
    ],
    grund: "Plus",
    toepfe: [
      {
        art: "becher", ton: "becher", abos: [],
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "kurzes Zeitfenster", en: "short time window", tr: "kısa zaman penceresi" },
        fehlt: { de: "Ein Limit je Stunde oder Tag nennt der Anbieter nicht.", en: "The provider states no limit per hour or day.", tr: "Sağlayıcı saatlik veya günlük sınır belirtmiyor." }
      },
      {
        art: "fass", ton: "fass", abos: ["grokfree", "grokplus", "grokpremium", "groksuper", "grokultra"],
        groesse: { grokplus: 1, grokpremium: 4, groksuper: 15, grokultra: 50 }, stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "gemeinsame Wochenmenge", en: "shared weekly amount", tr: "ortak haftalık miktar" },
        regel: { de: "Gilt für die eigenen Grok-Modelle. Den Tag der Leerung zeigt die Seite Usage.", en: "Applies to Grok's own models. The Usage page shows the day of the reset.", tr: "Grok'un kendi modelleri için geçerlidir. Boşalma gününü Usage sayfası gösterir." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["grokplus", "grokpremium", "groksuper", "grokultra"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Prepaid-Guthaben", en: "Prepaid credit", tr: "Ön ödemeli kredi" },
        regel: { de: "Zahlt, wenn das Fass voll ist, und immer für fremde Modelle in Grok Build.", en: "Pays when the barrel is full, and always for third-party models in Grok Build.", tr: "Fıçı dolduğunda öder, Grok Build'deki yabancı modeller için ise her zaman." },
        fehlt: { de: "Guthaben beschreibt der Anbieter nur für Bezahl-Abos.", en: "The provider describes credit only for paid plans.", tr: "Sağlayıcı krediyi yalnızca ücretli abonelikler için anlatıyor." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: [],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        fehlt: { de: "In keinem Abo enthalten. Die API wird getrennt bezahlt.", en: "Not included in any plan. The API is paid for separately.", tr: "Hiçbir aboneliğe dahil değil. API ayrıca ödenir." }
      }
    ],
    groessen: [
      { titel: { de: "Ein Klötzchen ist die Wochenmenge von Plus.", en: "One block is the weekly amount of Plus.", tr: "Bir kare, Plus'ın haftalık miktarıdır." }, ton: "fass", feld: "menge", mal: 1, spalten: 25 }
    ],
    groessenNotiz: { de: "Die Verhältnisse nennt der Anbieter selbst. Wie viel die Menge von Plus ist, steht nirgends.", en: "The ratios come from the provider itself. How much the Plus amount is is not stated anywhere.", tr: "Oranları sağlayıcının kendisi belirtir. Plus miktarının ne kadar olduğu hiçbir yerde yazmaz." },
    spalten: { fenster: null, woche: { de: "Je Woche", en: "Per week", tr: "Haftada" } },
    vergleich: {
      becher: ["nein", { de: "keiner genannt", en: "none stated", tr: "belirtilmemiş" }], fass: ["ja", { de: "Woche, ein Fass für alles", en: "Week, one barrel for everything", tr: "Hafta, her şey için tek fıçı" }],
      kanister: ["ja", { de: "Prepaid-Guthaben", en: "Prepaid credit", tr: "Ön ödemeli kredi" }], zaehler: ["nein", { de: "API getrennt", en: "API separate", tr: "API ayrı" }]
    },
    voll: [
      { ton: "fass", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Alle Grok-Programme füllen dasselbe Fass.", en: "All Grok programs fill the same barrel.", tr: "Tüm Grok programları aynı fıçıyı doldurur." } },
      { ton: "voll", titel: { de: "Das Fass ist voll", en: "The barrel is full", tr: "Fıçı doldu" }, text: { de: "Ohne Guthaben ist Pause bis zur nächsten Woche.", en: "Without credit there is a pause until next week.", tr: "Kredi yoksa gelecek haftaya kadar ara verilir." } },
      { ton: "kanister", titel: { de: "Guthaben zahlt", en: "Credit pays", tr: "Kredi öder" }, text: { de: "Mit Prepaid-Guthaben geht es zu API-Preisen weiter.", en: "With prepaid credit you carry on at API prices.", tr: "Ön ödemeli krediyle API fiyatlarından devam edilir." } },
      { ton: "fass", titel: { de: "Neue Woche", en: "New week", tr: "Yeni hafta" }, text: { de: "Das Fass ist leer. Restliches Guthaben bleibt stehen.", en: "The barrel is empty. Remaining credit stays.", tr: "Fıçı boştur. Kalan kredi durur." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Bis zum Tag der nächsten Leerung.", en: "Until the day of the next reset.", tr: "Bir sonraki boşalma gününe kadar." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Guthaben aufladen (Kanister)", en: "Top up credit (canister)", tr: "Kredi yüklemek (bidon)" }, { de: "Einmalig oder automatisch. Eine Monatsgrenze lässt sich selbst setzen.", en: "Once or automatically. You can set a monthly limit yourself.", tr: "Bir kez veya otomatik. Aylık sınırı kendin koyabilirsin." }, { de: "nach Verbrauch, zu API-Preisen", en: "by consumption, at API prices", tr: "tüketime göre, API fiyatlarıyla" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Eine deutlich größere Wochenmenge.", en: "A much larger weekly amount.", tr: "Çok daha büyük bir haftalık miktar." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Fremde Modelle in Grok Build, etwa Claude oder GPT, sind nie im Abo enthalten. Sie zahlt immer das Guthaben.", en: "Third-party models in Grok Build, such as Claude or GPT, are never included in the plan. Credit always pays for them.", tr: "Grok Build'deki yabancı modeller, örneğin Claude veya GPT, hiçbir zaman aboneliğe dahil değildir. Onları hep kredi öder." },
      { de: "Automatisches Aufladen lässt sich ausschalten. Schon gekauftes Guthaben bleibt, bis es verbraucht ist oder verfällt.", en: "Automatic top-up can be switched off. Credit already bought stays until it is used up or expires.", tr: "Otomatik yükleme kapatılabilir. Satın alınmış kredi, tükenene veya süresi dolana kadar kalır." },
      { de: "Ältere Abos laufen weiter. Bei ihnen wird monatlich statt wöchentlich geleert.", en: "Older plans continue. They are reset monthly instead of weekly.", tr: "Eski abonelikler sürer. Onlarda boşalma haftalık değil aylıktır." }
    ],
    offen: [
      { de: "Für das kostenlose Angebot steht nur „begrenzt“ da.", en: "For the free offer it only says “limited”.", tr: "Ücretsiz sürüm için yalnızca “sınırlı” yazar." },
      { de: "Eine absolute Menge für Plus gibt es nicht.", en: "There is no absolute amount for Plus.", tr: "Plus için mutlak bir miktar yoktur." },
      { de: "Preise in Euro haben wir auf keiner offiziellen Seite gefunden.", en: "We found no euro prices on any official page.", tr: "Hiçbir resmî sayfada avro fiyatı bulamadık." }
    ],
    ansehen: { de: "grok.com/dashboard/usage zeigt den Verbrauch, den Tag der Leerung und das Guthaben.", en: "grok.com/dashboard/usage shows consumption, the day of the reset and the credit.", tr: "grok.com/dashboard/usage tüketimi, boşalma gününü ve krediyi gösterir." },
    quellen: [
      { anbieter: "xai", name: "The X Subscription: Pricing", url: "https://docs.grok.com/x-subscription/pricing" },
      { anbieter: "xai", name: "Usage limits", url: "https://docs.grok.com/build/agents-window/help/models-and-usage/usage-limits" },
      { anbieter: "xai", name: "Prepaid balance and automatic top-ups", url: "https://docs.grok.com/x-subscription/prepaid-balance" },
      { anbieter: "xai", name: "Plans", url: "https://grok.com/pricing" }
    ]
  },

  copilot: {
    anbieter: "microsoft",
    kurz: { de: "Copilot steckt in den Microsoft-365-Abos. Statt eines großen Fasses gibt es viele kleine: Fast jede Funktion hat ihre eigene Grenze, und Microsoft beschreibt sie nur in Worten.", en: "Copilot is part of the Microsoft 365 plans. Instead of one large barrel there are many small ones: almost every feature has its own limit, and Microsoft describes them only in words.", tr: "Copilot, Microsoft 365 aboneliklerinin içindedir. Tek büyük fıçı yerine birçok küçük kap vardır: Neredeyse her özelliğin kendi sınırı vardır ve Microsoft bunları yalnızca sözle anlatır." },
    kennzahlen: [
      { wert: { de: "je Funktion", en: "per feature", tr: "özellik başına" }, text: { de: "eine eigene Grenze, ohne Zahlen", en: "a limit of its own, without numbers", tr: "ayrı bir sınır, sayısız" } },
      { wert: { de: "1 Monat", en: "1 month", tr: "1 ay" }, text: { de: "Zeitraum der enthaltenen Credits", en: "Period of the included credits", tr: "Dahil olan kredilerin süresi" } },
      { wert: { de: "7 Tage", en: "7 days", tr: "7 gün" }, text: { de: "Wochenlimit nur für Cowork, bisher USA und Kanada", en: "Weekly limit only for Cowork, so far in the US and Canada", tr: "Haftalık sınır yalnızca Cowork için, şimdilik ABD ve Kanada'da" } },
      { wert: { de: "1 Person", en: "1 person", tr: "1 kişi" }, text: { de: "auch bei Family: KI nur für die Person, der das Abo gehört", en: "with Family too: AI only for the person who owns the plan", tr: "Family'de de: yapay zekâ yalnızca abonelik sahibine" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["copilotpersonal", "copilotfamily", "copilotpremium", "copilotpro"], stand: 0.45,
        name: { de: "Viele Becher", en: "Many cups", tr: "Birçok bardak" }, zusatz: { de: "Grenze je Funktion", en: "Limit per feature", tr: "Özellik başına sınır" },
        regel: { de: "Voice, Vision oder Bilder: Ist ein Becher voll, gehen die anderen weiter.", en: "Voice, Vision or images: when one cup is full, the others carry on.", tr: "Voice, Vision veya görseller: Bir bardak dolunca diğerleri sürer." }
      },
      {
        art: "fass", ton: "fass", abos: ["copilotpersonal", "copilotfamily", "copilotpremium", "copilotpro"], stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Credits im Monat", en: "Credits per month", tr: "Aylık kredi" },
        regel: { de: "Enthaltene Menge für KI in Word, Excel, Designer, Paint und weiteren Apps.", en: "Included amount for AI in Word, Excel, Designer, Paint and other apps.", tr: "Word, Excel, Designer, Paint ve diğer uygulamalardaki yapay zekâ için dahil olan miktar." }
      },
      {
        art: "fass", ton: "zweitfass", klein: true, abos: ["copilotpremium", "copilotpro"], stand: 0.35,
        name: { de: "Wochenfass", en: "Weekly barrel", tr: "Haftalık fıçı" }, zusatz: { de: "nur Cowork, später auch Code", en: "only Cowork, later also Code", tr: "yalnızca Cowork, sonra Code da" },
        regel: { de: "Wird alle sieben Tage geleert. Bisher nur in den USA und Kanada.", en: "Emptied every seven days. So far only in the US and Canada.", tr: "Her yedi günde bir boşalır. Şimdilik yalnızca ABD ve Kanada'da." },
        fehlt: { de: "Cowork gehört zu Premium und Pro.", en: "Cowork belongs to Premium and Pro.", tr: "Cowork, Premium ve Pro'ya aittir." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["copilotpremium", "copilotpro"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Copilot Credits, zugekauft", en: "Copilot Credits, bought separately", tr: "Copilot Credits, ayrıca satın alınır" },
        regel: { de: "Nur in den USA zu kaufen und nur für Cowork, später auch für Code.", en: "Sold only in the US and only for Cowork, later also for Code.", tr: "Yalnızca ABD'de ve yalnızca Cowork için satılır, sonra Code için de." },
        fehlt: { de: "Nur mit Premium oder Pro in den USA.", en: "Only with Premium or Pro in the US.", tr: "Yalnızca ABD'de Premium veya Pro ile." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: [],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        fehlt: { de: "In keinem dieser Abos genannt.", en: "Not mentioned in any of these plans.", tr: "Bu aboneliklerin hiçbirinde belirtilmemiş." }
      }
    ],
    zahlen: {
      titel: { de: "Welche Funktion hat wie viel Platz?", en: "Which feature has how much room?", tr: "Hangi özelliğin ne kadar yeri var?" },
      koepfe: [{ de: "Funktion", en: "Feature", tr: "Özellik" }, { de: "Personal und Family", en: "Personal and Family", tr: "Personal ve Family" }, { de: "Premium", en: "Premium", tr: "Premium" }, { de: "Pro", en: "Pro", tr: "Pro" }],
      zeilen: [
        ["Chat", { de: "umfangreich", en: "extensive", tr: "geniş" }, { de: "umfangreich", en: "extensive", tr: "geniş" }, { de: "umfangreich", en: "extensive", tr: "geniş" }],
        ["Voice, Vision", { de: "Standard", en: "standard", tr: "standart" }, { de: "mehr", en: "more", tr: "daha çok" }, { de: "am meisten", en: "most", tr: "en çok" }],
        [{ de: "Bilder, Audio Overview", en: "Images, Audio Overview", tr: "Görseller, Audio Overview" }, { de: "Standard", en: "standard", tr: "standart" }, { de: "umfangreich", en: "extensive", tr: "geniş" }, { de: "umfangreich", en: "extensive", tr: "geniş" }],
        ["Researcher, Analyst", { de: "nicht enthalten", en: "not included", tr: "dahil değil" }, { de: "umfangreich", en: "extensive", tr: "geniş" }, { de: "umfangreich", en: "extensive", tr: "geniş" }],
        ["Cowork", { de: "nicht enthalten", en: "not included", tr: "dahil değil" }, { de: "umfangreich", en: "extensive", tr: "geniş" }, { de: "umfangreich", en: "extensive", tr: "geniş" }]
      ],
      notiz: { de: "So steht es auf der Hilfeseite von Microsoft, dort in Worten wie „Standard usage“ und „Extensive usage“. Die Preisseite nennt für Pro auch bei Chat und Bildern die höchste Stufe. Zahlen gibt es nicht.", en: "This is how Microsoft's help page puts it, in words such as “Standard usage” and “Extensive usage”. For Pro, the pricing page also names the highest level for chat and images. There are no numbers.", tr: "Microsoft'un yardım sayfasında böyle yazar; “Standard usage” ve “Extensive usage” gibi sözlerle. Fiyat sayfası Pro için sohbet ve görsellerde de en yüksek kademeyi belirtir. Sayı yoktur." }
    },
    spalten: { fenster: { de: "Grenze je Funktion (Voice, Vision)", en: "Limit per feature (Voice, Vision)", tr: "Özellik başına sınır (Voice, Vision)" }, woche: { de: "Je Woche", en: "Per week", tr: "Haftada" } },
    vergleich: {
      becher: ["ja", { de: "je Funktion, ohne Zahlen", en: "per feature, without numbers", tr: "özellik başına, sayısız" }], fass: ["ja", { de: "Monat", en: "Month", tr: "Ay" }],
      kanister: ["offen", { de: "Copilot Credits, nur USA", en: "Copilot Credits, US only", tr: "Copilot Credits, yalnızca ABD" }], zaehler: ["nein", { de: "nicht genannt", en: "not mentioned", tr: "belirtilmemiş" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Jede Funktion füllt ihren eigenen Becher.", en: "Each feature fills its own cup.", tr: "Her özellik kendi bardağını doldurur." } },
      { ton: "voll", titel: { de: "Eine Funktion ist voll", en: "One feature is full", tr: "Bir özellik doldu" }, text: { de: "Copilot zeigt eine Meldung. Nur diese Funktion macht Pause.", en: "Copilot shows a message. Only this feature pauses.", tr: "Copilot bir mesaj gösterir. Yalnızca bu özellik ara verir." } },
      { ton: "zaehler", titel: { de: "Andere gehen weiter", en: "Others carry on", tr: "Diğerleri sürer" }, text: { de: "Der Chat läuft weiter, wenn zum Beispiel Vision voll ist.", en: "Chat carries on when, for example, Vision is full.", tr: "Örneğin Vision dolduğunda sohbet sürer." } },
      { ton: "fass", titel: { de: "Wieder frei", en: "Free again", tr: "Yeniden serbest" }, text: { de: "Nach dem Zeitraum der Funktion ist wieder Platz.", en: "There is room again after the feature's period.", tr: "Özelliğin süresi geçince yeniden yer açılır." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Die Meldung von Cowork nennt Tag und Uhrzeit der Leerung.", en: "The message in Cowork states the day and time of the reset.", tr: "Cowork'teki mesaj boşalma gününü ve saatini belirtir." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Von Premium auf Pro steigt auch das Wochenlimit.", en: "From Premium to Pro the weekly limit also rises.", tr: "Premium'dan Pro'ya geçince haftalık sınır da artar." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }],
      [{ de: "Copilot Credits (Kanister)", en: "Copilot Credits (canister)", tr: "Copilot Credits (bidon)" }, { de: "In Deutschland nicht zu kaufen.", en: "Not sold in Germany.", tr: "Almanya'da satılmıyor." }, { de: "einmaliger Kauf, nur USA", en: "one-time purchase, US only", tr: "tek seferlik alım, yalnızca ABD" }]
    ],
    wissen: [
      { de: "In Deutschland heißt Personal „Microsoft 365 Single“. Pro gibt es nur mit monatlicher Zahlung.", en: "In Germany, Personal is called “Microsoft 365 Single”. Pro is available with monthly billing only.", tr: "Personal'ın Almanya'daki adı “Microsoft 365 Single”dır. Pro yalnızca aylık ödemeyle sunulur." },
      { de: "Erreicht eine laufende Aufgabe in Cowork das Wochenlimit, wird sie nicht fertig.", en: "If a running task in Cowork reaches the weekly limit, it does not finish.", tr: "Cowork'te süren bir görev haftalık sınıra ulaşırsa tamamlanmaz." },
      { de: "Copilot Credits verfallen nach der Frist, die beim Kauf genannt ist, und werden in der Regel nicht erstattet.", en: "Copilot Credits expire after the period stated at purchase and are usually not refunded.", tr: "Copilot Credits, satın alırken belirtilen süre sonunda silinir ve genellikle iade edilmez." },
      { de: "GitHub Copilot für Programmierer ist ein anderes Produkt mit eigenen Abos.", en: "GitHub Copilot for developers is a different product with its own plans.", tr: "Programcılar için GitHub Copilot, kendi abonelikleri olan ayrı bir üründür." }
    ],
    offen: [
      { de: "Wie oft sich eine Funktion nutzen lässt, nennt Microsoft nicht.", en: "Microsoft does not say how often a feature can be used.", tr: "Microsoft bir özelliğin ne sıklıkta kullanılabileceğini belirtmez." },
      { de: "Wie viele Credits im Monat enthalten sind, steht nicht auf der Übersichtsseite.", en: "The overview page does not say how many credits are included per month.", tr: "Ayda kaç kredinin dahil olduğu genel bakış sayfasında yazmaz." },
      { de: "Wann Cowork nach Deutschland kommt und wann Code erscheint, ist offen.", en: "When Cowork will come to Germany and when Code will appear is open.", tr: "Cowork'ün Almanya'ya ne zaman geleceği ve Code'un ne zaman çıkacağı belli değil." }
    ],
    ansehen: { de: "Im Microsoft-Konto unter Dienste und Abonnements, für Cowork in der Copilot-App unter Settings › Usage.", en: "In the Microsoft account under Services & subscriptions; for Cowork in the Copilot app under Settings › Usage.", tr: "Microsoft hesabında Services & subscriptions altında; Cowork için Copilot uygulamasında Settings › Usage altında." },
    quellen: [
      { anbieter: "microsoft", name: "Copilot: pricing for individuals", url: "https://www.microsoft.com/de-de/copilot/pricing/individuals" },
      { anbieter: "microsoft", name: "AI credits and limits for Microsoft 365 subscriptions", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions" },
      { anbieter: "microsoft", name: "Understand your AI usage and Copilot Credits", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/understand-copilot-credits-microsoft-365" }
    ]
  },

  perplexity: {
    anbieter: "perplexity",
    kurz: { de: "Perplexity ist eine Suchmaschine mit KI. Ihr Fass hat einen kleinen Ablauf: Deep Research und Datei-Uploads werden nicht auf einen Schlag wieder frei, sondern nach und nach.", en: "Perplexity is a search engine with AI. Its barrel has a small drain: Deep Research and file uploads do not become free all at once, but bit by bit.", tr: "Perplexity, yapay zekâlı bir arama motorudur. Fıçısının küçük bir musluğu vardır: Deep Research ve dosya yüklemeleri bir anda değil, azar azar yeniden açılır." },
    kennzahlen: [
      { wert: { de: "3 am Tag", en: "3 a day", tr: "Günde 3" }, text: { de: "Pro-Suchen ohne Abo", en: "Pro searches without a plan", tr: "Aboneliksiz Pro arama" } },
      { wert: { de: "gleitend", en: "rolling", tr: "kademeli" }, text: { de: "Deep Research und Uploads werden nach und nach frei", en: "Deep Research and uploads become free bit by bit", tr: "Deep Research ve yüklemeler azar azar yeniden açılır" } },
      { wert: { de: "10.000", en: "10,000", tr: "10.000" }, text: { de: "Credits im Monat bei Max, nur für Computer", en: "credits per month with Max, only for Computer", tr: "Max ile aylık kredi, yalnızca Computer için" } },
      { wert: { de: "100 = 1 USD", en: "100 = USD 1", tr: "100 = 1 USD" }, text: { de: "Wert der Credits", en: "Value of the credits", tr: "Kredilerin değeri" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["perplexityfree"], stand: 0.67,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "Pro-Suchen am Tag", en: "Pro searches per day", tr: "Günlük Pro arama" },
        regel: { de: "Drei Pro-Suchen am Tag. Die einfache Suche geht weiter.", en: "Three Pro searches a day. Basic search carries on.", tr: "Günde üç Pro arama. Basit arama sürer." },
        fehlt: { de: "Bei Pro und Max gilt für Pro-Suchen eine Wochenmenge.", en: "With Pro and Max, a weekly amount applies to Pro searches.", tr: "Pro ve Max'te Pro aramalar için haftalık bir miktar geçerlidir." }
      },
      {
        art: "fass", ton: "fass", tropft: true, abos: ["perplexityfree", "perplexitypro", "perplexitymax"], stand: 0.6,
        name: { de: "Tropfendes Fass", en: "Dripping barrel", tr: "Damlayan fıçı" }, zusatz: { de: "Deep Research, Uploads", en: "Deep Research, uploads", tr: "Deep Research, yüklemeler" },
        regel: { de: "Was lange genug her ist, läuft unten ab: ein Upload nach etwa einer Woche.", en: "What is old enough drains away at the bottom: an upload after about a week.", tr: "Yeterince eskiyen alttan akıp gider: bir yükleme yaklaşık bir hafta sonra." }
      },
      {
        art: "fass", ton: "zweitfass", klein: true, abos: ["perplexitypro", "perplexitymax"], stand: 0.35,
        name: { de: "Computer-Fass", en: "Computer barrel", tr: "Computer fıçısı" }, zusatz: { de: "Assistent für ganze Aufgaben", en: "Assistant for whole tasks", tr: "Bütün görevler için asistan" },
        regel: { de: "Pro: eine Wochenmenge, neu nach sieben Tagen. Max: 10.000 Credits im Monat.", en: "Pro: a weekly amount, new after seven days. Max: 10,000 credits per month.", tr: "Pro: haftalık bir miktar, yedi gün sonra yenilenir. Max: ayda 10.000 kredi." },
        fehlt: { de: "Manche kostenlosen Konten dürfen Computer ein paar Mal ausprobieren.", en: "Some free accounts may try Computer a few times.", tr: "Bazı ücretsiz hesaplar Computer'ı birkaç kez deneyebilir." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["perplexitypro", "perplexitymax"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Credits, zugekauft", en: "Credits, bought separately", tr: "Kredi, ayrıca satın alınır" },
        regel: { de: "Verlängert nur Computer. Die gewöhnliche Suche braucht keine Credits.", en: "Extends only Computer. Ordinary search needs no credits.", tr: "Yalnızca Computer'ı uzatır. Sıradan arama kredi gerektirmez." },
        fehlt: { de: "Credits gehören zu den Bezahl-Abos.", en: "Credits belong to the paid plans.", tr: "Krediler ücretli aboneliklere aittir." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: [],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        fehlt: { de: "In keinem Abo enthalten. Die API wird getrennt bezahlt.", en: "Not included in any plan. The API is paid for separately.", tr: "Hiçbir aboneliğe dahil değil. API ayrıca ödenir." }
      }
    ],
    zahlen: {
      titel: { de: "Was kostet eine Aufgabe in Computer?", en: "What does a task in Computer cost?", tr: "Computer'da bir görev ne tutar?" },
      koepfe: [{ de: "Aufgabe", en: "Task", tr: "Görev" }, { de: "Credits (Beispiele von Perplexity)", en: "Credits (examples by Perplexity)", tr: "Kredi (Perplexity'nin örnekleri)" }],
      zeilen: [
        [{ de: "Kurze Auskunft", en: "Quick fact", tr: "Kısa bilgi" }, "15–70"],
        [{ de: "Bericht mit Recherche", en: "Report with research", tr: "Araştırmalı rapor" }, "350–950"],
        [{ de: "Auswertung mit Schaubildern", en: "Analysis with charts", tr: "Grafikli değerlendirme" }, { de: "2.400–9.800", en: "2,400–9,800", tr: "2.400–9.800" }],
        [{ de: "Ganze App", en: "Entire app", tr: "Bütün bir uygulama" }, { de: "ab 15.000", en: "from 15,000", tr: "15.000'den başlar" }]
      ],
      notiz: { de: "100 Credits sind 1 USD wert. Die Spannen sind Beispiele, keine Zusage.", en: "100 credits are worth USD 1. The ranges are examples, not a promise.", tr: "100 kredi 1 USD değerindedir. Aralıklar örnektir, taahhüt değildir." }
    },
    spalten: { fenster: { de: "Pro-Suchen", en: "Pro searches", tr: "Pro aramalar" }, woche: { de: "Deep Research", en: "Deep Research", tr: "Deep Research" } },
    vergleich: {
      becher: ["ja", { de: "Tag, nur Free", en: "Day, Free only", tr: "Gün, yalnızca Free" }], fass: ["ja", { de: "Woche und Monat, teils gleitend", en: "Week and month, partly rolling", tr: "Hafta ve ay, kısmen kademeli" }],
      kanister: ["ja", { de: "Credits, nur für Computer", en: "Credits, only for Computer", tr: "Kredi, yalnızca Computer için" }], zaehler: ["nein", { de: "API getrennt", en: "API separate", tr: "API ayrı" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Die Suche arbeitet", en: "Search does the work", tr: "Arama çalışır" }, text: { de: "Pro-Suchen laufen von selbst, solange die Menge reicht.", en: "Pro searches run by themselves as long as the amount lasts.", tr: "Pro aramalar, miktar yettiği sürece kendiliğinden çalışır." } },
      { ton: "voll", titel: { de: "Pro-Suche ist voll", en: "Pro search is used up", tr: "Pro arama doldu" }, text: { de: "Nur die gründliche Suche macht Pause.", en: "Only the thorough search pauses.", tr: "Yalnızca ayrıntılı arama ara verir." } },
      { ton: "zaehler", titel: { de: "Einfache Suche", en: "Basic search", tr: "Basit arama" }, text: { de: "Die gewöhnliche Suche geht weiter.", en: "Ordinary search carries on.", tr: "Sıradan arama sürer." } },
      { ton: "fass", titel: { de: "Wieder frei", en: "Free again", tr: "Yeniden serbest" }, text: { de: "Deep Research und Uploads kommen nach und nach zurück, Computer nach sieben Tagen.", en: "Deep Research and uploads come back bit by bit, Computer after seven days.", tr: "Deep Research ve yüklemeler azar azar, Computer yedi gün sonra geri gelir." } }
    ],
    moeglichkeiten: [
      [{ de: "Einfach suchen", en: "Search simply", tr: "Basitçe aramak" }, { de: "Ohne Pro-Suche weiterarbeiten.", en: "Keep working without Pro search.", tr: "Pro arama olmadan çalışmaya devam et." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Etwas warten", en: "Wait a little", tr: "Biraz beklemek" }, { de: "Bei Deep Research und Uploads entsteht laufend wieder Platz.", en: "With Deep Research and uploads, room keeps opening up.", tr: "Deep Research ve yüklemelerde sürekli yeniden yer açılır." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Credits (Kanister)", en: "Credits (canister)", tr: "Kredi (bidon)" }, { de: "Nur für Computer. Automatisches Nachfüllen ist zu Beginn aus.", en: "Only for Computer. Automatic refill is off at the start.", tr: "Yalnızca Computer için. Otomatik yükleme başlangıçta kapalıdır." }, { de: "100 Credits je 1 USD", en: "USD 1 per 100 credits", tr: "100 kredi 1 USD" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Max hat die größten Mengen.", en: "Max has the largest amounts.", tr: "En büyük miktarlar Max'tedir." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Das Computer-Fass von Pro beginnt mit der ersten Nutzung und leert sich sieben Tage später. Der Wochentag kann sich also verschieben.", en: "The Computer barrel of Pro starts with the first use and empties seven days later. So the day of the week can shift.", tr: "Pro'nun Computer fıçısı ilk kullanımla başlar ve yedi gün sonra boşalır. Yani haftanın günü kayabilir." },
      { de: "Ein neuer Abrechnungsmonat macht Deep Research nicht wieder frei. Es zählt nur, wie lange die Nutzung her ist.", en: "A new billing month does not free Deep Research. Only how long ago it was used counts.", tr: "Yeni fatura ayı Deep Research'ü yeniden açmaz. Yalnızca kullanımın üzerinden ne kadar geçtiği sayılır." },
      { de: "Gekaufte Credits verfallen, wenn Computer ein Jahr lang nicht genutzt wird. Monatliche Credits verfallen am Ende des Monats.", en: "Purchased credits expire if Computer is not used for a year. Monthly credits expire at the end of the month.", tr: "Computer bir yıl kullanılmazsa satın alınan krediler silinir. Aylık krediler ay sonunda silinir." },
      { de: "In der App kosten 5.000 Credits 60 Euro und 25.000 Credits 300 Euro.", en: "In the app (Germany), 5,000 credits cost EUR 60 and 25,000 credits EUR 300.", tr: "Uygulamada (Almanya) 5.000 kredi 60 avro, 25.000 kredi 300 avrodur." }
    ],
    offen: [
      { de: "Für Pro und Max nennt Perplexity nur „durchschnittliche“ und „fortgeschrittene“ Nutzung, keine Zahlen.", en: "For Pro and Max, Perplexity speaks only of “average” and “advanced” use, without numbers.", tr: "Perplexity, Pro ve Max için yalnızca “ortalama” ve “ileri” kullanımdan söz eder, sayı vermez." },
      { de: "Ob die Wochenmenge der Pro-Suchen auf einmal oder nach und nach frei wird, steht dort nicht.", en: "It does not say whether the weekly amount of Pro searches becomes free all at once or bit by bit.", tr: "Haftalık Pro arama miktarının bir anda mı yoksa azar azar mı açıldığı orada yazmaz." }
    ],
    ansehen: { de: "Computer und Credits stehen auf der Seite Usage im Konto. Für Uploads gibt es derzeit keine Anzeige.", en: "Computer and credits are shown on the Usage page of the account. There is currently no display for uploads.", tr: "Computer ve krediler hesaptaki Usage sayfasında görünür. Yüklemeler için şu anda bir gösterge yoktur." },
    quellen: [
      { anbieter: "perplexity", name: "Which Perplexity Subscription Plan is right for you?", url: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you" },
      { anbieter: "perplexity", name: "How credits work on Perplexity", url: "https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity" },
      { anbieter: "perplexity", name: "What is Deep Research?", url: "https://www.perplexity.ai/help-center/en/articles/10738684-what-is-research-mode" },
      { anbieter: "perplexity", name: "File Uploads", url: "https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads" },
      { anbieter: "perplexity", name: "Perplexity Max", url: "https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max" },
      { anbieter: "perplexity", name: "App Store (Germany): in-app purchases", url: "https://apps.apple.com/de/app/perplexity-fragen-sie-etwas/id1668000334" }
    ]
  },

  mistral: {
    anbieter: "mistral",
    kurz: { de: "Der Assistent von Mistral heißt Vibe, früher Le Chat. Das Bezahl-Abo hat zwei getrennte Fässer: eines für Vibe und eines für die API.", en: "Mistral's assistant is called Vibe, formerly Le Chat. The paid plan has two separate barrels: one for Vibe and one for the API.", tr: "Mistral'in asistanının adı Vibe'dır, eskiden Le Chat idi. Ücretli abonelikte iki ayrı fıçı vardır: biri Vibe, biri API için." },
    kennzahlen: [
      { wert: { de: "bis 6 ×", en: "up to 6 ×", tr: "6 kata kadar" }, text: { de: "so viele Nachrichten bei Pro wie bei Free", en: "as many messages with Pro as with Free", tr: "Pro'da Free'ye göre mesaj sayısı" } },
      { wert: { de: "1 Monat", en: "1 month", tr: "1 ay" }, text: { de: "Zeitraum beider Fässer", en: "Period of both barrels", tr: "İki fıçının süresi" } },
      { wert: { de: "2 oder 100", en: "2 or 100", tr: "2 veya 100" }, text: { de: "Sitzungen Vibe Code Web am Tag", en: "Vibe Code Web sessions per day", tr: "günlük Vibe Code Web oturumu" } },
      { wert: { de: "im Voraus", en: "in advance", tr: "önceden" }, text: { de: "zahlt man zusätzliches Guthaben", en: "is how you pay for extra credit", tr: "ek kredi böyle ödenir" } }
    ],
    grund: "Free",
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["mistralfree", "mistralpro"], stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "Vibe Code Web, je Tag", en: "Vibe Code Web, per day", tr: "Vibe Code Web, günlük" },
        regel: { de: "2 Sitzungen am Tag ohne Abo, 100 mit Pro. Eine Sitzung dauert höchstens 24 Stunden.", en: "2 sessions a day without a plan, 100 with Pro. A session lasts 24 hours at most.", tr: "Aboneliksiz günde 2, Pro ile 100 oturum. Bir oturum en çok 24 saat sürer." }
      },
      {
        art: "fass", ton: "fass", abos: ["mistralfree", "mistralpro"], groesse: { mistralfree: 1, mistralpro: 6 }, hoechstens: true, stand: 0.6,
        name: { de: "Vibe-Fass", en: "Vibe barrel", tr: "Vibe fıçısı" }, zusatz: { de: "Monatsmenge für den Assistenten", en: "Monthly amount for the assistant", tr: "Asistan için aylık miktar" },
        regel: { de: "Nachrichten, Suche und Bilder in Browser und App.", en: "Messages, search and images in the browser and the app.", tr: "Tarayıcıda ve uygulamada mesajlar, arama ve görseller." }
      },
      {
        art: "fass", ton: "zweitfass", klein: true, abos: ["mistralpro"], stand: 0.35,
        name: { de: "API-Fass", en: "API barrel", tr: "API fıçısı" }, zusatz: { de: "eigene Monatsmenge für die API", en: "separate monthly amount for the API", tr: "API için ayrı aylık miktar" },
        regel: { de: "Auch fremde Programmierwerkzeuge füllen dieses Fass. Größe nicht veröffentlicht.", en: "Third-party coding tools fill this barrel too. Size not published.", tr: "Başka firmaların programlama araçları da bu fıçıyı doldurur. Boyutu yayımlanmamış." },
        fehlt: { de: "Free enthält nur Vibe, keine API-Menge.", en: "Free includes only Vibe, no API amount.", tr: "Free yalnızca Vibe'ı içerir, API miktarı yoktur." }
      },
      {
        art: "kanister", ton: "kanister", abos: ["mistralpro"], stand: 0.7,
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Prepaid-Credits", en: "Prepaid credits", tr: "Ön ödemeli kredi" },
        regel: { de: "Verlängert Vibe Code und die API, wenn „Pay-as-you-go“ (Zahlen nach Verbrauch) eingeschaltet ist.", en: "Extends Vibe Code and the API when “Pay-as-you-go” (paying by consumption) is switched on.", tr: "“Pay-as-you-go” (tüketime göre ödeme) açıksa Vibe Code'u ve API'yi uzatır." },
        fehlt: { de: "Ob sich auch ohne Abo Guthaben für Vibe nutzen lässt, ist nicht eindeutig beschrieben.", en: "Whether credit for Vibe can also be used without a plan is not clearly described.", tr: "Vibe kredisinin aboneliksiz de kullanılıp kullanılamayacağı açıkça anlatılmıyor." }
      }
    ],
    groessen: [
      { titel: { de: "Nachrichten: Ein Klötzchen ist die Menge von Free.", en: "Messages: one block is the amount of Free.", tr: "Mesajlar: Bir kare, Free'nin miktarıdır." }, ton: "fass", feld: "menge", mal: 1, spalten: 10 }
    ],
    groessenNotiz: { de: "Mistral schreibt „bis zu 6 ×“. Es kann also auch weniger sein. Für die Websuche gilt bis zu 5 ×.", en: "Mistral writes “up to 6 ×”, so it can be less. For web search it is up to 5 ×.", tr: "Mistral “6 kata kadar” yazar, yani daha az da olabilir. Web araması için 5 kata kadardır." },
    spalten: { fenster: { de: "Je Tag", en: "Per day", tr: "Günde" }, woche: { de: "Je Monat", en: "Per month", tr: "Ayda" } },
    vergleich: {
      becher: ["ja", { de: "Tag, Vibe Code Web", en: "Day, Vibe Code Web", tr: "Gün, Vibe Code Web" }], fass: ["ja", { de: "Monat", en: "Month", tr: "Ay" }],
      kanister: ["ja", { de: "Prepaid-Credits", en: "Prepaid credits", tr: "Ön ödemeli kredi" }], zaehler: ["ja", { de: "Pro: eigene API-Menge, ohne Zahl", en: "Pro: separate API amount, no number", tr: "Pro: ayrı API miktarı, sayı yok" }]
    },
    voll: [
      { ton: "fass", titel: { de: "Das Abo arbeitet", en: "The plan does the work", tr: "Abonelik çalışır" }, text: { de: "Vibe und API füllen je ihr eigenes Fass.", en: "Vibe and the API each fill their own barrel.", tr: "Vibe ve API kendi fıçılarını doldurur." } },
      { ton: "voll", titel: { de: "Ein Fass ist voll", en: "One barrel is full", tr: "Bir fıçı doldu" }, text: { de: "Nur dieser Bereich macht Pause, der andere läuft weiter.", en: "Only this area pauses, the other carries on.", tr: "Yalnızca bu alan ara verir, diğeri sürer." } },
      { ton: "kanister", titel: { de: "Credits zahlen", en: "Credits pay", tr: "Kredi öder" }, text: { de: "Mit Pay-as-you-go geht es bis zur eigenen Monatsgrenze weiter.", en: "With Pay-as-you-go you carry on up to your own monthly limit.", tr: "Pay-as-you-go ile kendi aylık sınırına kadar devam edilir." } },
      { ton: "fass", titel: { de: "Neuer Monat", en: "New month", tr: "Yeni ay" }, text: { de: "Beide Fässer sind wieder leer.", en: "Both barrels are empty again.", tr: "İki fıçı da yeniden boştur." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Bis zum nächsten Abrechnungsmonat, bei Vibe Code Web bis zum nächsten Tag.", en: "Until the next billing month; with Vibe Code Web until the next day.", tr: "Bir sonraki fatura ayına, Vibe Code Web'de ertesi güne kadar." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Pay-as-you-go (Kanister)", en: "Pay-as-you-go (canister)", tr: "Pay-as-you-go (bidon)" }, { de: "Erst Guthaben kaufen, dann im Admin Panel einschalten. Eine Monatsgrenze ist möglich.", en: "Buy credit first, then switch it on in the Admin Panel. A monthly limit is possible.", tr: "Önce kredi al, sonra Admin Panel'de aç. Aylık sınır konabilir." }, { de: "nach Verbrauch", en: "by consumption", tr: "tüketime göre" }],
      [{ de: "Höheres Abo", en: "Higher plan", tr: "Daha yüksek abonelik" }, { de: "Von Free auf Pro.", en: "From Free to Pro.", tr: "Free'den Pro'ya." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Die Preise stehen ohne Steuer da. In Deutschland kommt die Mehrwertsteuer dazu.", en: "Prices are shown without tax. In Germany, VAT is added.", tr: "Fiyatlar vergisiz yazılmıştır. Almanya'da KDV eklenir." },
      { de: "Nach einer Kündigung fällt das eigene Konto auf Free zurück.", en: "After cancelling, your account goes back to Free.", tr: "İptalden sonra hesabın Free'ye döner." }
    ],
    offen: [
      { de: "Absolute Mengen für Nachrichten nennt Mistral nicht, nur „bis zu“-Verhältnisse.", en: "Mistral gives no absolute amounts for messages, only “up to” ratios.", tr: "Mistral mesajlar için mutlak miktar vermez, yalnızca “... kata kadar” oranları verir." },
      { de: "Wie groß das API-Fass von Pro ist, steht nicht auf der Preisseite.", en: "The pricing page does not say how large the API barrel of Pro is.", tr: "Pro'nun API fıçısının ne kadar büyük olduğu fiyat sayfasında yazmaz." }
    ],
    ansehen: { de: "Im Admin Panel unter Usage (admin.mistral.ai).", en: "In the Admin Panel under Usage (admin.mistral.ai).", tr: "Admin Panel'de Usage altında (admin.mistral.ai)." },
    quellen: [
      { anbieter: "mistral", name: "Pricing", url: "https://mistral.ai/pricing" },
      { anbieter: "mistral", name: "Subscriptions", url: "https://docs.mistral.ai/admin/billing-usage/subscriptions" },
      { anbieter: "mistral", name: "Vibe Code Web: Limits and lifecycle", url: "https://docs.mistral.ai/vibe/code/web/limits-and-lifecycle" }
    ]
  },

  deepseek: {
    anbieter: "deepseek",
    kurz: { de: "DeepSeek hat kein Abo. Der Chat ist kostenlos, die API läuft über Guthaben im Voraus. Seit November 2026 berichten Nutzer von einer Tagesgrenze im Chat.", en: "DeepSeek has no plan. Chat is free, the API runs on credit paid in advance. Since November 2026 users have reported a daily limit in chat.", tr: "DeepSeek'in aboneliği yoktur. Sohbet ücretsizdir, API önceden yüklenen krediyle çalışır. Kasım 2026'dan beri kullanıcılar sohbette günlük bir sınırdan söz ediyor." },
    kennzahlen: [
      { wert: { de: "0 USD", en: "USD 0", tr: "0 USD" }, text: { de: "Chat in Browser und App", en: "Chat in the browser and the app", tr: "Tarayıcıda ve uygulamada sohbet" } },
      { wert: { de: "kein Abo", en: "no plan", tr: "abonelik yok" }, text: { de: "mehr Menge lässt sich im Chat nicht kaufen", en: "more cannot be bought in chat", tr: "sohbette daha fazlası satın alınamaz" } },
      { wert: { de: "halber Preis", en: "half price", tr: "yarı fiyat" }, text: { de: "API außerhalb der Spitzenzeit", en: "API outside peak hours", tr: "Yoğun saatler dışında API" } },
      { wert: { de: "ohne Frist", en: "no expiry", tr: "süresiz" }, text: { de: "aufgeladenes API-Guthaben verfällt nicht", en: "topped-up API credit does not expire", tr: "yüklenen API kredisi silinmez" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["deepseekchat"], stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "Tagesgrenze im Chat", en: "Daily limit in chat", tr: "Sohbette günlük sınır" },
        regel: { de: "Nur aus Presseberichten bekannt. DeepSeek selbst nennt keine Zahl.", en: "Known only from press reports. DeepSeek itself gives no number.", tr: "Yalnızca basın haberlerinden biliniyor. DeepSeek kendisi sayı vermiyor." }
      },
      {
        art: "fass", ton: "fass", abos: [],
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Woche oder Monat", en: "Week or month", tr: "Hafta veya ay" },
        fehlt: { de: "Ein Wochen- oder Monatslimit ist nicht bekannt.", en: "No weekly or monthly limit is known.", tr: "Haftalık veya aylık bir sınır bilinmiyor." }
      },
      {
        art: "kanister", ton: "kanister", abos: [],
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "Guthaben für den Chat", en: "Credit for chat", tr: "Sohbet için kredi" },
        fehlt: { de: "Für den Chat gibt es nichts zu kaufen.", en: "There is nothing to buy for chat.", tr: "Sohbet için satın alınacak bir şey yok." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: ["deepseekchat"],
        name: { de: "API-Zähler", en: "API meter", tr: "API sayacı" }, zusatz: { de: "eigenes Konto, Guthaben im Voraus", en: "separate account, credit in advance", tr: "ayrı hesap, önceden kredi" },
        regel: { de: "Getrennt vom Chat. Jedes Token wird vom aufgeladenen Guthaben abgezogen.", en: "Separate from chat. Every token is deducted from the topped-up credit.", tr: "Sohbetten ayrıdır. Her token yüklenen krediden düşülür." }
      }
    ],
    zahlen: {
      titel: { de: "Was kostet die API?", en: "What does the API cost?", tr: "API ne tutar?" },
      koepfe: [{ de: "Modell", en: "Model", tr: "Model" }, { de: "Lesen, Nebenzeit", en: "Reading, off-peak", tr: "Okuma, sakin saat" }, { de: "Schreiben, Nebenzeit", en: "Writing, off-peak", tr: "Yazma, sakin saat" }, { de: "Spitzenzeit", en: "Peak", tr: "Yoğun saat" }],
      zeilen: [["Flash", { de: "0,15 USD", en: "0.15 USD", tr: "0,15 USD" }, { de: "0,60 USD", en: "0.60 USD", tr: "0,60 USD" }, { de: "doppelter Preis", en: "double price", tr: "iki kat fiyat" }], ["V4 Pro", { de: "0,66 USD", en: "0.66 USD", tr: "0,66 USD" }, { de: "1,98 USD", en: "1.98 USD", tr: "1,98 USD" }, { de: "doppelter Preis", en: "double price", tr: "iki kat fiyat" }]],
      notiz: { de: "Je 1 Million Token. Spitzenzeit ist Montag bis Freitag von 01:00 bis 04:00 und 06:00 bis 10:00 Uhr UTC, in Deutschland im Winter also 2 bis 5 und 7 bis 11 Uhr. Chinesische Feiertage zählen als Nebenzeit.", en: "Per 1 million tokens. Peak hours are Monday to Friday, 01:00 to 04:00 and 06:00 to 10:00 UTC, in Germany in winter 2 to 5 and 7 to 11 o'clock in the morning. Chinese public holidays count as off-peak.", tr: "1 milyon token başına. Yoğun saatler pazartesiden cumaya 01:00–04:00 ve 06:00–10:00 UTC'dir, yani Türkiye saatiyle 04:00–07:00 ve 09:00–13:00. Çin'deki resmî tatiller sakin saat sayılır." }
    },
    spalten: { fenster: { de: "Je Tag", en: "Per day", tr: "Günde" }, woche: null },
    vergleich: {
      becher: ["offen", { de: "Tag, nur laut Presse", en: "Day, only according to the press", tr: "Gün, yalnızca basına göre" }], fass: ["nein", { de: "keins bekannt", en: "none known", tr: "bilinmiyor" }],
      kanister: ["nein", { de: "kein Zukauf im Chat", en: "nothing to buy in chat", tr: "sohbette satın alma yok" }], zaehler: ["nein", { de: "API getrennt", en: "API separate", tr: "API ayrı" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Der Chat arbeitet", en: "Chat does the work", tr: "Sohbet çalışır" }, text: { de: "Kostenlos, ohne Abo.", en: "Free, without a plan.", tr: "Ücretsiz, aboneliksiz." } },
      { ton: "voll", titel: { de: "Tagesgrenze erreicht", en: "Daily limit reached", tr: "Günlük sınıra ulaşıldı" }, text: { de: "Laut Presse erscheint ein Hinweis auf ausgelastete Server.", en: "According to the press, a notice about busy servers appears.", tr: "Basına göre sunucuların yoğun olduğuna dair bir uyarı çıkar." } },
      { ton: "zaehler", titel: { de: "API als Ausweg", en: "API as a way out", tr: "Çıkış yolu olarak API" }, text: { de: "Wer ein eigenes Programm nutzt, zahlt dort nach Verbrauch.", en: "Anyone using their own program pays there by consumption.", tr: "Kendi programını kullanan, orada tüketime göre öder." } },
      { ton: "becher", titel: { de: "Nächster Tag", en: "Next day", tr: "Ertesi gün" }, text: { de: "Der Chat ist wieder frei.", en: "Chat is free to use again.", tr: "Sohbet yeniden açıktır." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Bis zum nächsten Tag.", en: "Until the next day.", tr: "Ertesi güne kadar." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "API benutzen", en: "Use the API", tr: "API'yi kullanmak" }, { de: "Braucht ein eigenes Konto, Guthaben und ein Programm, das die API anspricht.", en: "Needs a separate account, credit and a program that talks to the API.", tr: "Ayrı bir hesap, kredi ve API'ye bağlanan bir program gerekir." }, { de: "nach Verbrauch", en: "by consumption", tr: "tüketime göre" }]
    ],
    wissen: [
      { de: "Die Modelle sind offen. Wer passende Technik hat, kann sie auch selbst betreiben, dann ohne Limit.", en: "The models are open. Anyone with suitable hardware can run them on their own, then without a limit.", tr: "Modeller açıktır. Uygun donanımı olan onları kendisi de çalıştırabilir, o zaman sınır olmaz." },
      { de: "Nebenzeit heißt halber Preis. Große Aufträge lassen sich gut auf den Abend legen.", en: "Off-peak means half price. Large jobs are well placed in the evening (German time).", tr: "Sakin saat, yarı fiyat demektir. Büyük işler akşam saatlerine bırakılabilir." }
    ],
    offen: [
      { de: "Die Höhe der Tagesgrenze ist nirgends offiziell veröffentlicht.", en: "The size of the daily limit is not officially published anywhere.", tr: "Günlük sınırın büyüklüğü hiçbir yerde resmî olarak yayımlanmamış." },
      { de: "Ob ein Bezahl-Abo kommt, ist nicht bekannt.", en: "Whether a paid plan will come is not known.", tr: "Ücretli bir abonelik gelip gelmeyeceği bilinmiyor." }
    ],
    ansehen: { de: "Für den Chat gibt es keine Anzeige. Das API-Guthaben steht auf platform.deepseek.com.", en: "There is no display for chat. The API credit is shown on platform.deepseek.com.", tr: "Sohbet için gösterge yoktur. API kredisi platform.deepseek.com adresinde görünür." },
    quellen: [
      { anbieter: "deepseek", name: "Models & Pricing (API)", url: "https://api-docs.deepseek.com/quick_start/pricing" },
      { anbieter: "deepseek", name: "DeepSeek FAQ", url: "https://static.deepseek.com/faq/index.html?lang=en" },
      { anbieter: "deepseek", name: "Yicai, 17 Nov 2026 (press report)", url: "https://www.yicaiglobal.com/news/deepseek-sets-new-limits-for-free-users-due-to-insufficient-computing-power" }
    ]
  },

  metaai: {
    anbieter: "meta",
    kurz: { de: "Meta AI ist im Alltag kostenlos, in WhatsApp, Instagram, Facebook und der eigenen App. Meta One ist ein Paket für alle Apps zusammen und erlaubt mehr Bilder und Videos.", en: "Meta AI is free for everyday use, in WhatsApp, Instagram, Facebook and its own app. Meta One is one package for all the apps and allows more images and videos.", tr: "Meta AI günlük kullanımda ücretsizdir; WhatsApp, Instagram, Facebook ve kendi uygulamasında. Meta One tüm uygulamalar için tek pakettir ve daha çok görsel ve videoya izin verir." },
    kennzahlen: [
      { wert: { de: "0 USD", en: "USD 0", tr: "0 USD" }, text: { de: "für den Alltag, laut Meta bleibt das so", en: "for everyday use; Meta says it stays that way", tr: "günlük kullanım için; Meta'ya göre böyle kalacak" } },
      { wert: { de: "1 Tag", en: "1 day", tr: "1 gün" }, text: { de: "Zeitraum des kostenlosen Limits", en: "Period of the free limit", tr: "Ücretsiz sınırın süresi" } },
      { wert: { de: "1 Monat", en: "1 month", tr: "1 ay" }, text: { de: "Zeitraum mit Meta One Core oder Premium", en: "Period with Meta One Core or Premium", tr: "Meta One Core veya Premium ile süre" } },
      { wert: { de: "keine Zahlen", en: "no numbers", tr: "sayı yok" }, text: { de: "Meta beschreibt die Mengen nur in Worten", en: "Meta describes the amounts only in words", tr: "Meta miktarları yalnızca sözle anlatır" } }
    ],
    toepfe: [
      {
        art: "becher", ton: "becher", abos: ["metafree"], stand: 0.45,
        name: { de: "Becher", en: "Cup", tr: "Bardak" }, zusatz: { de: "Tageslimit ohne Abo", en: "Daily limit without a plan", tr: "Aboneliksiz günlük sınır" },
        regel: { de: "Ist er voll, hilft Warten oder ein Abo. Zahlen nennt Meta nicht.", en: "When it is full, waiting or a plan helps. Meta gives no numbers.", tr: "Dolunca beklemek veya abonelik gerekir. Meta sayı vermez." },
        fehlt: { de: "Mit Meta One gilt eine Menge je Abrechnungsmonat.", en: "With Meta One, an amount per billing month applies.", tr: "Meta One'da fatura ayı başına bir miktar geçerlidir." }
      },
      {
        art: "fass", ton: "fass", abos: ["metacore", "metapremium"], stand: 0.6,
        name: { de: "Fass", en: "Barrel", tr: "Fıçı" }, zusatz: { de: "Menge im Abrechnungsmonat", en: "Amount per billing month", tr: "Fatura ayı başına miktar" },
        regel: { de: "Leert sich mit jedem neuen Abrechnungsmonat. Premium hat mehr als Core.", en: "Empties with each new billing month. Premium has more than Core.", tr: "Her yeni fatura ayında boşalır. Premium'da Core'dan fazlası vardır." },
        fehlt: { de: "Ohne Abo gilt nur das Tageslimit.", en: "Without a plan only the daily limit applies.", tr: "Aboneliksiz yalnızca günlük sınır geçerlidir." }
      },
      {
        art: "kanister", ton: "kanister", abos: [],
        name: { de: "Kanister", en: "Canister", tr: "Bidon" }, zusatz: { de: "zugekauftes Guthaben", en: "credit bought separately", tr: "ayrıca satın alınan kredi" },
        fehlt: { de: "Ein Zukauf für Meta AI ist nicht beschrieben.", en: "No extra purchase for Meta AI is described.", tr: "Meta AI için ek satın alma anlatılmıyor." }
      },
      {
        art: "zaehler", ton: "zaehler", abos: [],
        name: { de: "API-Guthaben", en: "API credit", tr: "API kredisi" }, zusatz: { de: "für eigene Programme", en: "for your own programs", tr: "kendi programların için" },
        fehlt: { de: "In Meta One nicht genannt. Die Meta Model API wird getrennt bezahlt.", en: "Not mentioned in Meta One. The Meta Model API is paid for separately.", tr: "Meta One'da belirtilmemiş. Meta Model API ayrıca ödenir." }
      }
    ],
    spalten: { fenster: { de: "Je Tag", en: "Per day", tr: "Günde" }, woche: { de: "Je Abrechnungsmonat", en: "Per billing month", tr: "Fatura ayında" } },
    vergleich: {
      becher: ["ja", { de: "Tag, nur Free", en: "Day, Free only", tr: "Gün, yalnızca Free" }], fass: ["ja", { de: "Monat, mit Abo", en: "Month, with a plan", tr: "Ay, abonelikle" }],
      kanister: ["nein", { de: "keiner beschrieben", en: "none described", tr: "anlatılmıyor" }], zaehler: ["nein", { de: "API getrennt", en: "API separate", tr: "API ayrı" }]
    },
    voll: [
      { ton: "becher", titel: { de: "Meta AI arbeitet", en: "Meta AI does the work", tr: "Meta AI çalışır" }, text: { de: "Alltagsfragen sind kostenlos.", en: "Everyday questions are free.", tr: "Günlük sorular ücretsizdir." } },
      { ton: "voll", titel: { de: "Das Limit ist erreicht", en: "The limit is reached", tr: "Sınıra ulaşıldı" }, text: { de: "Das Tageslimit oder die Monatsmenge ist verbraucht.", en: "The daily limit or the monthly amount is used up.", tr: "Günlük sınır veya aylık miktar tükendi." } },
      { ton: "zaehler", titel: { de: "Meta One", en: "Meta One", tr: "Meta One" }, text: { de: "Ein Abo erhöht die Mengen, auch für Bilder und Videos.", en: "A plan raises the amounts, for images and videos too.", tr: "Abonelik miktarları artırır, görsel ve videolar için de." } },
      { ton: "becher", titel: { de: "Wieder frei", en: "Free again", tr: "Yeniden serbest" }, text: { de: "Kostenlos nach der Tagesgrenze, mit Abo zum nächsten Abrechnungsmonat.", en: "Free of charge after the daily limit resets, with a plan at the next billing month.", tr: "Ücretsiz kullanımda günlük sınır yenilenince, abonelikte bir sonraki fatura ayında." } }
    ],
    moeglichkeiten: [
      [{ de: "Warten", en: "Wait", tr: "Beklemek" }, { de: "Ohne Abo bis zur Leerung des Tageslimits, mit Abo bis zum nächsten Abrechnungsmonat.", en: "Without a plan until the daily limit resets, with a plan until the next billing month.", tr: "Aboneliksiz günlük sınır yenilenene kadar, abonelikle bir sonraki fatura ayına kadar." }, { de: "nichts", en: "nothing", tr: "ücretsiz" }],
      [{ de: "Meta One", en: "Meta One", tr: "Meta One" }, { de: "Core oder Premium für mehr Bilder und Videos.", en: "Core or Premium for more images and videos.", tr: "Daha çok görsel ve video için Core veya Premium." }, { de: "Preis des Abos", en: "Price of the plan", tr: "Aboneliğin fiyatı" }]
    ],
    wissen: [
      { de: "Die Menge gilt für alle Profile in der Kontenübersicht zusammen. Was übrig bleibt, verfällt am Ende des Abrechnungsmonats.", en: "The amount applies to all profiles in the Accounts Center together. What is left expires at the end of the billing month.", tr: "Miktar, hesap merkezindeki tüm profiller için birlikte geçerlidir. Kalan, fatura ayının sonunda silinir." },
      { de: "Laut Hilfeseite ist Meta One noch nicht überall verfügbar. Was angeboten wird, hängt von Land und Konto ab.", en: "According to the help page, Meta One is not yet available everywhere. What is offered depends on country and account.", tr: "Yardım sayfasına göre Meta One henüz her yerde yok. Sunulanlar ülkeye ve hesaba göre değişir." },
      { de: "Instagram Plus, WhatsApp Plus und Facebook Plus gibt es auch einzeln. Sie ändern die App, nicht die Menge bei Meta AI.", en: "Instagram Plus, WhatsApp Plus and Facebook Plus are also sold separately. They change the app, not the amount in Meta AI.", tr: "Instagram Plus, WhatsApp Plus ve Facebook Plus ayrı ayrı da alınabilir. Uygulamayı değiştirirler, Meta AI'daki miktarı değil." },
      { de: "Muse Code, das Programmierwerkzeug von Meta, ist ein eigenes Produkt mit eigenem Abo.", en: "Muse Code, Meta's coding tool, is a separate product with its own plan.", tr: "Meta'nın programlama aracı Muse Code, kendi aboneliği olan ayrı bir üründür." }
    ],
    offen: [
      { de: "Wie viele Bilder oder Videos Core und Premium erlauben, nennt Meta nicht.", en: "Meta does not say how many images or videos Core and Premium allow.", tr: "Meta, Core ve Premium'un kaç görsel veya videoya izin verdiğini belirtmez." },
      { de: "Zu welcher Uhrzeit sich das Tageslimit leert, ist nicht beschrieben.", en: "At what time of day the daily limit resets is not described.", tr: "Günlük sınırın saat kaçta yenilendiği anlatılmıyor." }
    ],
    ansehen: { de: "Eine Anzeige des Verbrauchs haben wir bei Meta AI nicht gefunden.", en: "We found no usage display in Meta AI.", tr: "Meta AI'da bir tüketim göstergesi bulamadık." },
    quellen: [
      { anbieter: "meta", name: "Manage the AI usage of your Meta One plan", url: "https://www.meta.com/de-de/help/artificial-intelligence/1831790234178989/" },
      { anbieter: "meta", name: "Introducing Meta One", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/" },
      { anbieter: "meta", name: "Meta One: prices in euros", url: "https://about.fb.com/news/2026/09/presentation-de-meta-one-un-service-dabonnement-offrant-davantage-de-fonctionnalites-et-dia-pour-creer-se-connecter-et-se-demarquer/" },
      { anbieter: "meta", name: "Model API: Pricing and rate limits", url: "https://dev.meta.ai/docs/pricing-rate-limits" }
    ]
  }
};

// Quellen des Bausteins „Abrechnung und API“.
window.KI_GUTHABEN_QUELLEN = [
  { anbieter: "anthropic", name: "API credits for Max, Ultra, and Team plans", url: "https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers" },
  { anbieter: "anthropic", name: "Use Claude Code with your Pro, Max, or Ultra plan", url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan" },
  { anbieter: "openai", name: "API credits for ChatGPT subscribers", url: "https://developers.openai.com/api/docs/guides/chatgpt-api-credits" },
  { anbieter: "google", name: "Google AI plans in AI Studio", url: "https://aistudio.google.com/docs/google-ai-plans.md" },
  { anbieter: "mistral", name: "Subscriptions", url: "https://docs.mistral.ai/admin/billing-usage/subscriptions" }
];
