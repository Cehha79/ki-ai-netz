// Abos und Nutzungsgrenzen der Anbieter laut ihren offiziellen Seiten. Von Hand gepflegt.
// preis: US-Dollar je Monat bei monatlicher Zahlung; null heißt: nicht bestätigt.
// fenster und woche: Vielfaches der Nutzung des Pro-Abos desselben Anbieters als Zahl;
// null heißt: kein Verhältnis veröffentlicht; "keins" heißt: diese Grenze gibt es bei dem Abo nicht.
// euro: Preis in Euro je Monat laut deutscher oder europäischer Seite des Anbieters, wenn bekannt.
// menge: Vielfaches der Grundmenge, wenn der Anbieter ein Verhältnis für die ganze Nutzung nennt.
// fensterText und wocheText sagen dasselbe in Worten und stehen in den Tabellen.
window.KI_ABOS_STAND = { geprueftAm: "2026-12-14", waehrung: "USD" };

window.KI_ABOS = [
  {
    anbieter: "anthropic", id: "free", name: "Free", preis: 0, fenster: null, woche: null,
    fensterText: { de: "begrenzt", en: "limited", tr: "sınırlı" },
    wocheText: { de: "begrenzt", en: "limited", tr: "sınırlı" }
  },
  {
    anbieter: "anthropic", id: "pro", name: "Pro", preis: 20, fenster: 1, woche: 1,
    fensterText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" },
    wocheText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" },
    hinweis: { de: "17 USD je Monat bei jährlicher Zahlung (200 USD im Voraus); Fable nur über Usage Credits", en: "USD 17 per month when billed annually (USD 200 up front); Fable only via usage credits", tr: "Yıllık ödemede aylık 17 USD (peşin 200 USD); Fable yalnızca Usage Credits ile" }
  },
  {
    anbieter: "anthropic", id: "max", name: "Max", preis: 100, fenster: 5, woche: 5,
    fensterText: { de: "5 × Pro", en: "5 × Pro", tr: "5 × Pro" },
    wocheText: { de: "5 × Pro", en: "5 × Pro", tr: "5 × Pro" },
    hinweis: { de: "zusätzlich ein eigenes Wochenlimit für Fable; enthält 100 USD API-Guthaben je Monat", en: "plus a separate weekly limit for Fable; includes USD 100 in API credits per month", tr: "ayrıca Fable için ayrı bir haftalık sınır; ayda 100 USD API kredisi içerir" }
  },
  {
    anbieter: "anthropic", id: "ultra", name: "Ultra", preis: 200, fenster: "keins", woche: 10,
    fensterText: { de: "kein Limit, sobald das Konto bestätigt ist", en: "no limit once the account is verified", tr: "hesap doğrulandıktan sonra sınır yok" },
    wocheText: { de: "10 × Pro", en: "10 × Pro", tr: "10 × Pro" },
    hinweis: { de: "zusätzlich ein eigenes Wochenlimit für Fable; enthält 200 USD API-Guthaben je Monat", en: "plus a separate weekly limit for Fable; includes USD 200 in API credits per month", tr: "ayrıca Fable için ayrı bir haftalık sınır; ayda 200 USD API kredisi içerir" }
  },
  {
    anbieter: "openai", id: "chatgptfree", name: "Free", preis: 0, fenster: null, woche: null,
    fensterText: { de: "Work und Codex begrenzt, Zeitraum nicht genannt", en: "Work and Codex limited, period not stated", tr: "Work ve Codex sınırlı, süre belirtilmemiş" },
    wocheText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    hinweis: { de: "Alltags-Textchats ohne festes Limit, mit Schutz vor Missbrauch", en: "Everyday text chats without a fixed limit, with safeguards against abuse", tr: "Günlük metin sohbetlerinde sabit sınır yok, kötüye kullanıma karşı koruma var" }
  },
  {
    anbieter: "openai", id: "chatgptgo", name: "Go", preis: 8, fenster: null, woche: null,
    fensterText: { de: "Work und Codex begrenzt, Zeitraum nicht genannt", en: "Work and Codex limited, period not stated", tr: "Work ve Codex sınırlı, süre belirtilmemiş" },
    wocheText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    hinweis: { de: "Alltags-Textchats ohne festes Limit, mit Schutz vor Missbrauch", en: "Everyday text chats without a fixed limit, with safeguards against abuse", tr: "Günlük metin sohbetlerinde sabit sınır yok, kötüye kullanıma karşı koruma var" }
  },
  {
    anbieter: "openai", id: "plus", name: "Plus", preis: 20, fenster: null, woche: null,
    fensterText: { de: "ja; für Codex schätzt OpenAI je nach Modell 5 bis 3.000 lokale Nachrichten", en: "yes; for Codex, OpenAI estimates 5 to 3,000 local messages depending on the model", tr: "var; Codex için OpenAI modele göre 5 ila 3.000 yerel mesaj tahmin ediyor" },
    wocheText: { de: "kann zusätzlich gelten", en: "may apply in addition", tr: "ek olarak geçerli olabilir" }
  },
  {
    anbieter: "openai", id: "pro100", name: "Pro 100", preis: 100, fenster: "keins", woche: null,
    fensterText: { de: "derzeit keins für Work und Codex", en: "currently none for Work and Codex", tr: "Work ve Codex için şu anda yok" },
    wocheText: { de: "Wochenlimit für GPT-6 Pro im Chat, Zahl nicht veröffentlicht", en: "weekly limit for GPT-6 Pro in chat, number not published", tr: "sohbette GPT-6 Pro için haftalık sınır, sayı yayımlanmadı" },
    hinweis: { de: "enthält 100 USD API-Guthaben je Monat", en: "includes USD 100 in API credits per month", tr: "ayda 100 USD API kredisi içerir" }
  },
  {
    anbieter: "openai", id: "pro200", name: "Pro 200", preis: 200, fenster: "keins", woche: null,
    fensterText: { de: "derzeit keins für Work und Codex", en: "currently none for Work and Codex", tr: "Work ve Codex için şu anda yok" },
    wocheText: { de: "Wochenlimit für GPT-6 Pro im Chat, Zahl nicht veröffentlicht", en: "weekly limit for GPT-6 Pro in chat, number not published", tr: "sohbette GPT-6 Pro için haftalık sınır, sayı yayımlanmadı" },
    hinweis: { de: "Ultrafast nur für GPT-6.2 Sol; enthält 200 USD API-Guthaben je Monat", en: "Ultrafast only for GPT-6.2 Sol; includes USD 200 in API credits per month", tr: "Ultrafast yalnızca GPT-6.2 Sol için; ayda 200 USD API kredisi içerir" }
  },
  {
    anbieter: "openai", id: "pro500", name: "Pro 500", preis: 500, fenster: "keins", woche: null,
    fensterText: { de: "derzeit keins für Work und Codex", en: "currently none for Work and Codex", tr: "Work ve Codex için şu anda yok" },
    wocheText: { de: "Wochenlimit für GPT-6 Pro im Chat, Zahl nicht veröffentlicht", en: "weekly limit for GPT-6 Pro in chat, number not published", tr: "sohbette GPT-6 Pro için haftalık sınır, sayı yayımlanmadı" },
    hinweis: { de: "Ultrafast für mehrere Modelle; enthält 500 USD API-Guthaben je Monat", en: "Ultrafast for several models; includes USD 500 in API credits per month", tr: "Birden çok model için Ultrafast; ayda 500 USD API kredisi içerir" }
  },
  {
    anbieter: "google", id: "geminifree", name: "Free", preis: 0, euro: 0, fenster: null, woche: null, menge: 1,
    fensterText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" },
    wocheText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" }
  },
  {
    anbieter: "google", id: "geminiplus", name: "AI Plus", preis: 4.99, euro: 4.99, fenster: null, woche: null, menge: 2,
    fensterText: { de: "2 × Grundmenge", en: "2 × base amount", tr: "2 × temel miktar" },
    wocheText: { de: "2 × Grundmenge", en: "2 × base amount", tr: "2 × temel miktar" },
    hinweis: { de: "200 Flow-Credits extra im Monat", en: "200 extra Flow credits per month", tr: "ayda 200 ek Flow kredisi" }
  },
  {
    anbieter: "google", id: "geminipro", name: "AI Pro", preis: 19.99, euro: 21.99, fenster: null, woche: null, menge: 4,
    fensterText: { de: "4 × Grundmenge", en: "4 × base amount", tr: "4 × temel miktar" },
    wocheText: { de: "4 × Grundmenge", en: "4 × base amount", tr: "4 × temel miktar" },
    hinweis: { de: "1.000 Flow-Credits extra und 10 USD Google-Cloud-Guthaben im Monat", en: "1,000 extra Flow credits and USD 10 in Google Cloud credits per month", tr: "ayda 1.000 ek Flow kredisi ve 10 USD Google Cloud kredisi" }
  },
  {
    anbieter: "google", id: "geminiultra5", name: "AI Ultra 5x", preis: 99.99, euro: 99.99, fenster: null, woche: null, menge: 20,
    fensterText: { de: "5 × AI Pro", en: "5 × AI Pro", tr: "5 × AI Pro" },
    wocheText: { de: "5 × AI Pro", en: "5 × AI Pro", tr: "5 × AI Pro" },
    hinweis: { de: "10.000 Flow-Credits extra und 40 USD Google-Cloud-Guthaben im Monat", en: "10,000 extra Flow credits and USD 40 in Google Cloud credits per month", tr: "ayda 10.000 ek Flow kredisi ve 40 USD Google Cloud kredisi" }
  },
  {
    anbieter: "google", id: "geminiultra20", name: "AI Ultra 20x", preis: 199.99, euro: 219.99, fenster: null, woche: null, menge: 80,
    fensterText: { de: "20 × AI Pro", en: "20 × AI Pro", tr: "20 × AI Pro" },
    wocheText: { de: "20 × AI Pro", en: "20 × AI Pro", tr: "20 × AI Pro" },
    hinweis: { de: "25.000 Flow-Credits extra und 100 USD Google-Cloud-Guthaben im Monat", en: "25,000 extra Flow credits and USD 100 in Google Cloud credits per month", tr: "ayda 25.000 ek Flow kredisi ve 100 USD Google Cloud kredisi" }
  },
  {
    anbieter: "xai", id: "grokfree", name: "Free", preis: 0, fenster: null, woche: null,
    fensterText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    wocheText: { de: "begrenzt", en: "limited", tr: "sınırlı" }
  },
  {
    anbieter: "xai", id: "grokplus", name: "Plus", preis: 8, fenster: null, woche: null, menge: 1,
    fensterText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    wocheText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" },
    hinweis: { de: "80 USD im Jahr; ohne Grok Bot", en: "USD 80 per year; without Grok Bot", tr: "yıllık 80 USD; Grok Bot yok" }
  },
  {
    anbieter: "xai", id: "grokpremium", name: "Premium", preis: 30, fenster: null, woche: null, menge: 4,
    fensterText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    wocheText: { de: "4 × Plus", en: "4 × Plus", tr: "4 × Plus" },
    hinweis: { de: "300 USD im Jahr", en: "USD 300 per year", tr: "yıllık 300 USD" }
  },
  {
    anbieter: "xai", id: "groksuper", name: "Super", preis: 100, fenster: null, woche: null, menge: 15,
    fensterText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    wocheText: { de: "15 × Plus", en: "15 × Plus", tr: "15 × Plus" },
    hinweis: { de: "1.000 USD im Jahr", en: "USD 1,000 per year", tr: "yıllık 1.000 USD" }
  },
  {
    anbieter: "xai", id: "grokultra", name: "Ultra", preis: 200, fenster: null, woche: null, menge: 50,
    fensterText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    wocheText: { de: "50 × Plus", en: "50 × Plus", tr: "50 × Plus" },
    hinweis: { de: "2.000 USD im Jahr", en: "USD 2,000 per year", tr: "yıllık 2.000 USD" }
  },
  {
    anbieter: "microsoft", id: "copilotpersonal", name: "Personal", preis: 9.99, euro: 10, fenster: null, woche: null,
    fensterText: { de: "Standard, ohne Zahl", en: "standard, no number", tr: "standart, sayı yok" },
    wocheText: { de: "kein Wochenlimit genannt", en: "no weekly limit stated", tr: "haftalık sınır belirtilmemiş" },
    hinweis: { de: "99 Euro im Jahr", en: "EUR 99 per year", tr: "yıllık 99 avro" }
  },
  {
    anbieter: "microsoft", id: "copilotfamily", name: "Family", preis: 12.99, euro: 13, fenster: null, woche: null,
    fensterText: { de: "Standard, ohne Zahl", en: "standard, no number", tr: "standart, sayı yok" },
    wocheText: { de: "kein Wochenlimit genannt", en: "no weekly limit stated", tr: "haftalık sınır belirtilmemiş" },
    hinweis: { de: "129 Euro im Jahr; KI-Funktionen nur für die Person, der das Abo gehört", en: "EUR 129 per year; AI features only for the subscription owner", tr: "yıllık 129 avro; yapay zekâ özellikleri yalnızca abonelik sahibi için" }
  },
  {
    anbieter: "microsoft", id: "copilotpremium", name: "Premium", preis: 19.99, euro: 22, fenster: null, woche: null,
    fensterText: { de: "mehr als Standard, ohne Zahl", en: "more than standard, no number", tr: "standarttan fazla, sayı yok" },
    wocheText: { de: "nur für Cowork (USA und Kanada)", en: "only for Cowork (US and Canada)", tr: "yalnızca Cowork için (ABD ve Kanada)" },
    hinweis: { de: "219 Euro im Jahr", en: "EUR 219 per year", tr: "yıllık 219 avro" }
  },
  {
    anbieter: "microsoft", id: "copilotpro", name: "Pro", preis: 99.99, euro: 110, fenster: null, woche: null,
    fensterText: { de: "höchste Stufe, ohne Zahl", en: "highest level, no number", tr: "en yüksek kademe, sayı yok" },
    wocheText: { de: "höher als bei Premium, nur für Cowork (USA und Kanada)", en: "higher than Premium, only for Cowork (US and Canada)", tr: "Premium'dan yüksek, yalnızca Cowork için (ABD ve Kanada)" },
    hinweis: { de: "nur monatliche Zahlung", en: "monthly billing only", tr: "yalnızca aylık ödeme" }
  },
  {
    anbieter: "perplexity", id: "perplexityfree", name: "Free", preis: 0, euro: 0, fenster: null, woche: null,
    fensterText: { de: "3 Pro-Suchen am Tag", en: "3 Pro searches per day", tr: "günde 3 Pro arama" },
    wocheText: { de: "1 im Monat", en: "1 per month", tr: "ayda 1" }
  },
  {
    anbieter: "perplexity", id: "perplexitypro", name: "Pro", preis: 20, euro: 22, fenster: null, woche: null,
    fensterText: { de: "Wochenmenge, ohne Zahl", en: "weekly amount, no number", tr: "haftalık miktar, sayı yok" },
    wocheText: { de: "Monatsmenge, ohne Zahl", en: "monthly amount, no number", tr: "aylık miktar, sayı yok" },
    hinweis: { de: "200 USD oder 229 Euro im Jahr; Euro laut App Store; Computer mit Wochenmenge", en: "USD 200 or EUR 229 per year; euro price per the App Store; weekly amount for Computer", tr: "yıllık 200 USD veya 229 avro; avro fiyatı App Store'a göre; Computer için haftalık miktar" }
  },
  {
    anbieter: "perplexity", id: "perplexitymax", name: "Max", preis: 200, euro: 229, fenster: null, woche: null,
    fensterText: { de: "größere Wochenmenge, ohne Zahl", en: "larger weekly amount, no number", tr: "daha büyük haftalık miktar, sayı yok" },
    wocheText: { de: "größere Monatsmenge, ohne Zahl", en: "larger monthly amount, no number", tr: "daha büyük aylık miktar, sayı yok" },
    hinweis: { de: "2.000 USD im Jahr; Euro laut App Store; 10.000 Credits im Monat für Computer", en: "USD 2,000 per year; euro price per the App Store; 10,000 credits per month for Computer", tr: "yıllık 2.000 USD; avro fiyatı App Store'a göre; Computer için ayda 10.000 kredi" }
  },
  {
    anbieter: "mistral", id: "mistralfree", name: "Free", preis: 0, euro: 0, fenster: null, woche: null, menge: 1,
    fensterText: { de: "2 Sitzungen Vibe Code Web", en: "2 Vibe Code Web sessions", tr: "2 Vibe Code Web oturumu" },
    wocheText: { de: "Grundmenge", en: "base amount", tr: "temel miktar" }
  },
  {
    anbieter: "mistral", id: "mistralpro", name: "Pro", preis: 14.99, euro: 14.99, fenster: null, woche: null, menge: 6,
    fensterText: { de: "100 Sitzungen Vibe Code Web", en: "100 Vibe Code Web sessions", tr: "100 Vibe Code Web oturumu" },
    wocheText: { de: "Nachrichten bis 6 × Free, Websuche bis 5 × Free", en: "messages up to 6 × Free, web search up to 5 × Free", tr: "mesajlar Free'nin 6 katına, web araması 5 katına kadar" },
    hinweis: { de: "Preis ohne Steuer; eigenes Monatskontingent für die API", en: "price excludes tax; separate monthly allowance for the API", tr: "fiyata vergi dahil değil; API için ayrı aylık kota" }
  },
  {
    anbieter: "deepseek", id: "deepseekchat", name: "Chat", preis: 0, euro: 0, fenster: null, woche: null,
    fensterText: { de: "Tagesgrenze laut Presse, ohne Zahl", en: "daily limit according to press reports, no number", tr: "basına göre günlük sınır, sayı yok" },
    wocheText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" },
    hinweis: { de: "Es gibt kein Bezahl-Abo.", en: "There is no paid plan.", tr: "Ücretli abonelik yok." }
  },
  {
    anbieter: "meta", id: "metafree", name: "Free", preis: 0, euro: 0, fenster: null, woche: null,
    fensterText: { de: "Tageslimit, ohne Zahl", en: "daily limit, no number", tr: "günlük sınır, sayı yok" },
    wocheText: { de: "keine Angabe", en: "not stated", tr: "belirtilmemiş" }
  },
  {
    anbieter: "meta", id: "metacore", name: "Meta One Core", preis: 7.99, euro: 6.99, fenster: null, woche: null,
    fensterText: { de: "kein Tageslimit genannt", en: "no daily limit stated", tr: "günlük sınır belirtilmemiş" },
    wocheText: { de: "mehr Bilder und Videos, ohne Zahl", en: "more images and videos, no number", tr: "daha çok görsel ve video, sayı yok" },
    hinweis: { de: "enthält auch Extras für Instagram, Facebook und WhatsApp", en: "also includes extras for Instagram, Facebook and WhatsApp", tr: "Instagram, Facebook ve WhatsApp için ekstralar da içerir" }
  },
  {
    anbieter: "meta", id: "metapremium", name: "Meta One Premium", preis: 19.99, euro: 20.99, fenster: null, woche: null,
    fensterText: { de: "kein Tageslimit genannt", en: "no daily limit stated", tr: "günlük sınır belirtilmemiş" },
    wocheText: { de: "höchste Stufe, ohne Zahl", en: "highest level, no number", tr: "en yüksek kademe, sayı yok" }
  }
];

// Quellen der Wissensseite; die Quellen der Abos stehen in daten/limits.js. „fuer“ nennt die Bausteine, in denen die Quelle erscheint.
window.KI_ABO_QUELLEN = [
  { anbieter: "anthropic", fuer: ["api"], name: "Pricing (API)", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { anbieter: "anthropic", fuer: ["api"], name: "Rate limits (API)", url: "https://platform.claude.com/docs/en/api/rate-limits" }
];
