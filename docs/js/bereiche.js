// Die neun Bereiche der Website mit ihren Bausteinen, in Deutsch, Englisch und Türkisch.
// Aus dieser einen Liste entstehen die Navigation, die Seitentitel und die Reiter.
// gruppe: Abschnitt der Seitenleiste (Reihenfolge in KI_LEISTENGRUPPEN). umfang: Zahl in der Leiste, wo sie nicht die
// Zahl der Bausteine ist (Firmen, Anbieter, Modelle); werkzeuge/pruefen.js gleicht sie mit den Daten ab.
// stand: "geplant" oder "fertig". Bausteine mit id haben ein eigenes Schaubild und in der gebauten Fassung eine eigene Datei;
// Bausteine mit anker sind Sprungziele auf der Seite des Bereichs. Beide erscheinen als Unterpunkte der Seitenleiste.
window.KI_LEISTENGRUPPEN = ["ueberblick", "nachschlagen", "verstehen"];

window.KI_BEREICHE = [
  {
    id: "start",
    datei: "index.html",
    gruppe: "ueberblick",
    umfang: 80,
    name: { de: "Abhängigkeiten", en: "Dependencies", tr: "Bağımlılıklar" },
    titel: { de: "Wer hängt in der KI-Branche", en: "Who depends on whom", tr: "Yapay zekâda kim" },
    akzent: { de: "von wem ab?", en: "in AI?", tr: "kime bağımlı?" },
    text: {
      de: "Strom, Chips, Rechenleistung und Geld: welche Firma der KI-Branche von welcher abhängt. Jede Verbindung mit Quelle und Datum.",
      en: "Power, chips, computing capacity and money: which company in the AI industry depends on which. Every connection with source and date.",
      tr: "Elektrik, çipler, işlem gücü ve para: yapay zekâ sektöründe hangi şirket hangisine bağımlı. Her bağlantı kaynağı ve tarihiyle."
    },
    bausteine: [
      {
        name: { de: "Mosaik", en: "Mosaic", tr: "Mozaik" },
        text: { de: "Firmen als Steine in acht Schichten von Kapital bis Labor, Verbindungen mit Belegen", en: "Companies as stones in eight layers from capital to lab, connections with evidence", tr: "Sermayeden laboratuvara sekiz katmanda taş olarak şirketler, kanıtlı bağlantılar" },
        stand: "fertig"
      },
      {
        anker: "einstieg",
        name: { de: "Einstieg in vier Schritten", en: "Introduction in four steps", tr: "Dört adımda giriş" },
        text: { de: "Vier Schritte durch das Mosaik", en: "Four steps through the mosaic", tr: "Mozaikte dört adım" },
        stand: "fertig"
      },
      {
        anker: "meldungen",
        name: { de: "Meldungen", en: "News", tr: "Haberler" },
        text: { de: "Die drei jüngsten Meldungen", en: "The three latest news items", tr: "Son üç haber" },
        stand: "fertig"
      },
      {
        anker: "firmen",
        name: { de: "Alle Firmen", en: "All companies", tr: "Tüm şirketler" },
        text: { de: "Jede Firma mit ihrer eigenen Seite, nach Schicht", en: "Every company with its own page, by layer", tr: "Her şirket kendi sayfasıyla, katmana göre" },
        stand: "fertig"
      },
      {
        anker: "daten",
        name: { de: "Offene Daten", en: "Open data", tr: "Açık veri" },
        text: { de: "Der ganze Graph zum Herunterladen, Herkunft und Lizenz", en: "The whole graph for download, origin and licence", tr: "Tüm grafik indirilebilir, köken ve lisans" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "anbieter",
    datei: "anbieter.html",
    gruppe: "nachschlagen",
    umfang: 40,
    name: { de: "Anbieter", en: "Providers", tr: "Sağlayıcılar" },
    titel: { de: "Anbieter", en: "Providers", tr: "Sağlayıcılar" },
    akzent: { de: "und ihre Verbindungen", en: "and their connections", tr: "ve bağlantıları" },
    text: {
      de: "Wer die Modelle baut, wer Chips und Rechenzentren liefert und wie die Firmen zusammenhängen.",
      en: "Who builds the models, who supplies chips and data centres, and how the companies are connected.",
      tr: "Modelleri kim geliştiriyor, çipleri ve veri merkezlerini kim sağlıyor, şirketler birbirine nasıl bağlı."
    },
    bausteine: [
      {
        name: { de: "Verzeichnis", en: "Directory", tr: "Dizin" },
        text: { de: "Alle Anbieter in fünf Gruppen", en: "All providers in five groups", tr: "Beş grupta tüm sağlayıcılar" },
        stand: "fertig"
      },
      {
        name: { de: "Profil", en: "Profile", tr: "Profil" },
        text: { de: "Kurzporträt, Herkunft, Gründung, offizielle Links", en: "Short portrait, origin, founding year, official links", tr: "Kısa tanıtım, köken, kuruluş yılı, resmî bağlantılar" },
        stand: "fertig"
      },
      {
        name: { de: "Modelle des Anbieters", en: "The provider's models", tr: "Sağlayıcının modelleri" },
        text: { de: "Aktuelle Modelle mit Preis und Kontextfenster", en: "Current models with price and context window", tr: "Güncel modeller, fiyat ve bağlam penceresiyle" },
        stand: "fertig"
      },
      {
        name: { de: "Verbindungen", en: "Connections", tr: "Bağlantılar" },
        text: { de: "Geld, Rechenleistung und Übernahmen mit Quelle", en: "Money, computing power and acquisitions with source", tr: "Para, işlem gücü ve satın almalar, kaynağıyla" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "modelle",
    datei: "modelle.html",
    gruppe: "nachschlagen",
    umfang: 305,
    name: { de: "Modelle", en: "Models", tr: "Modeller" },
    titel: { de: "Modelle", en: "Models", tr: "Modeller" },
    akzent: { de: "im Vergleich", en: "compared", tr: "karşılaştırmalı" },
    text: {
      de: "Welche Modelle es gibt, was sie kosten und was sie können.",
      en: "Which models exist, what they cost and what they can do.",
      tr: "Hangi modeller var, ne kadar tutuyor ve neler yapabiliyor."
    },
    bausteine: [
      {
        anker: "katalog",
        name: { de: "Katalog", en: "Catalogue", tr: "Katalog" },
        text: { de: "Alle Modelle mit Filter nach Anbieter, Art und Status", en: "All models, filtered by provider, type and status", tr: "Tüm modeller; sağlayıcı, tür ve duruma göre filtre" },
        stand: "fertig"
      },
      {
        anker: "vergleich",
        name: { de: "Direktvergleich", en: "Side-by-side comparison", tr: "Yan yana karşılaştırma" },
        text: { de: "Mehrere Modelle nebeneinander", en: "Several models side by side", tr: "Birkaç model yan yana" },
        stand: "fertig"
      },
      {
        anker: "diagramm",
        name: { de: "Preis und Leistung", en: "Price and performance", tr: "Fiyat ve performans" },
        text: { de: "Diagramm aus Preis und Kontextfenster", en: "Chart of price and context window", tr: "Fiyat ve bağlam penceresi grafiği" },
        stand: "fertig"
      },
      {
        anker: "zeitachse",
        name: { de: "Zeitachse", en: "Timeline", tr: "Zaman çizelgesi" },
        text: { de: "Veröffentlichungen in zeitlicher Folge", en: "Releases in chronological order", tr: "Yayınlar zaman sırasıyla" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "abos",
    datei: "abos.html",
    gruppe: "nachschlagen",
    name: { de: "Abos und Limits", en: "Plans and limits", tr: "Abonelikler ve sınırlar" },
    titel: { de: "Abos und Limits", en: "Plans and limits", tr: "Abonelikler ve sınırlar" },
    akzent: { de: "im Bild erklärt", en: "explained in pictures", tr: "resimle anlatım" },
    text: {
      de: "Wie viel ein KI-Abo erlaubt, wann die Grenze wieder frei wird und was danach geht.",
      en: "How much an AI plan allows, when the limit resets and what you can do after that.",
      tr: "Bir yapay zekâ aboneliği ne kadarına izin verir, sınır ne zaman sıfırlanır ve sonrasında ne yapılabilir."
    },
    bausteine: [
      {
        id: "grundlagen",
        name: { de: "So funktionieren Limits", en: "How limits work", tr: "Sınırlar nasıl işler" },
        text: { de: "Becher, Fass und Kanister im Bild", en: "Cup, barrel and canister in pictures", tr: "Bardak, fıçı ve bidon resimle" },
        stand: "fertig"
      },
      {
        id: "vergleich",
        name: { de: "Vergleich", en: "Comparison", tr: "Karşılaştırma" },
        text: { de: "Neun KIs nebeneinander", en: "Nine AIs side by side", tr: "Dokuz yapay zekâ yan yana" },
        stand: "fertig"
      },
      {
        id: "claude",
        name: { de: "Claude", en: "Claude", tr: "Claude" },
        text: { de: "Abos und Grenzen von Claude", en: "Claude plans and limits", tr: "Claude abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "chatgpt",
        name: { de: "ChatGPT", en: "ChatGPT", tr: "ChatGPT" },
        text: { de: "Abos und Grenzen von ChatGPT", en: "ChatGPT plans and limits", tr: "ChatGPT abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "gemini",
        name: { de: "Gemini", en: "Gemini", tr: "Gemini" },
        text: { de: "Abos und Grenzen von Gemini", en: "Gemini plans and limits", tr: "Gemini abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "grok",
        name: { de: "Grok", en: "Grok", tr: "Grok" },
        text: { de: "Abos und Grenzen von Grok", en: "Grok plans and limits", tr: "Grok abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "copilot",
        name: { de: "Copilot", en: "Copilot", tr: "Copilot" },
        text: { de: "Abos und Grenzen von Copilot", en: "Copilot plans and limits", tr: "Copilot abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "perplexity",
        name: { de: "Perplexity", en: "Perplexity", tr: "Perplexity" },
        text: { de: "Abos und Grenzen von Perplexity", en: "Perplexity plans and limits", tr: "Perplexity abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "mistral",
        name: { de: "Mistral", en: "Mistral", tr: "Mistral" },
        text: { de: "Abos und Grenzen von Mistral", en: "Mistral plans and limits", tr: "Mistral abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "deepseek",
        name: { de: "DeepSeek", en: "DeepSeek", tr: "DeepSeek" },
        text: { de: "Abos und Grenzen von DeepSeek", en: "DeepSeek plans and limits", tr: "DeepSeek abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "metaai",
        name: { de: "Meta AI", en: "Meta AI", tr: "Meta AI" },
        text: { de: "Abos und Grenzen von Meta AI", en: "Meta AI plans and limits", tr: "Meta AI abonelikleri ve sınırları" },
        stand: "fertig"
      },
      {
        id: "guthaben",
        name: { de: "Abrechnung und API", en: "Billing and API", tr: "Faturalama ve API" },
        text: { de: "Abo und API-Guthaben als getrennte Töpfe", en: "Subscription and API credits as separate budgets", tr: "Abonelik ve API kredisi ayrı bütçeler olarak" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "technik",
    datei: "technik.html",
    gruppe: "verstehen",
    name: { de: "Technik", en: "Technology", tr: "Teknoloji" },
    titel: { de: "Technik", en: "Technology", tr: "Teknoloji" },
    akzent: { de: "zum Anfassen", en: "hands-on", tr: "uygulamalı" },
    text: {
      de: "Wie ein Sprachmodell arbeitet, gezeigt an Schaubildern, die du selbst bedienst.",
      en: "How a language model works, shown in diagrams you operate yourself.",
      tr: "Bir dil modelinin nasıl çalıştığı, kendi kullandığın şemalarla."
    },
    bausteine: [
      {
        id: "token",
        name: { de: "Token", en: "Tokens", tr: "Token" },
        text: { de: "Wie Text in Bausteine zerlegt wird", en: "How text is split into pieces", tr: "Metin nasıl parçalara ayrılır" },
        stand: "fertig"
      },
      {
        id: "kontext",
        name: { de: "Kontextfenster", en: "Context window", tr: "Bağlam penceresi" },
        text: { de: "Wie viel ein Modell auf einmal im Blick hat", en: "How much a model can take in at once", tr: "Bir model aynı anda ne kadarını görebilir" },
        stand: "fertig"
      },
      {
        id: "attention",
        name: { de: "Attention", en: "Attention", tr: "ATTENTION (dikkat)" },
        text: { de: "Wie ein Modell Wörter zueinander gewichtet", en: "How a model weighs words against each other", tr: "Bir model kelimeleri birbirine göre nasıl ağırlıklandırır" },
        stand: "fertig"
      },
      {
        id: "diffusion",
        name: { de: "Diffusion", en: "Diffusion", tr: "Difüzyon" },
        text: { de: "Wie aus Rauschen ein Bild wird", en: "How noise turns into an image", tr: "Gürültüden nasıl görüntü oluşur" },
        stand: "fertig"
      },
      {
        id: "embeddings",
        name: { de: "Embeddings", en: "Embeddings", tr: "EMBEDDING" },
        text: { de: "Wie Bedeutung zu Zahlen wird", en: "How meaning becomes numbers", tr: "Anlam nasıl sayılara dönüşür" },
        stand: "fertig"
      },
      {
        id: "rag",
        name: { de: "RAG", en: "RAG", tr: "RAG" },
        text: { de: "Wie ein Modell vor der Antwort in Dokumenten nachschlägt", en: "How a model looks things up in documents before answering", tr: "Bir model yanıt vermeden önce belgelere nasıl bakar" },
        stand: "fertig"
      },
      {
        id: "agenten",
        name: { de: "Agenten und Werkzeuge", en: "Agents and tools", tr: "Ajanlar ve araçlar" },
        text: { de: "Wie ein Modell in Schritten arbeitet und Programme aufruft", en: "How a model works in steps and calls programs", tr: "Bir model nasıl adım adım çalışır ve programları çağırır" },
        stand: "fertig"
      },
      {
        id: "mcp",
        name: { de: "MCP", en: "MCP", tr: "MCP" },
        text: { de: "Wie Modelle über eine gemeinsame Schnittstelle an Werkzeuge kommen", en: "How models reach tools through a shared interface", tr: "Modeller ortak bir arayüzle araçlara nasıl ulaşır" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "wissen",
    datei: "wissen.html",
    gruppe: "verstehen",
    name: { de: "Wissen", en: "Knowledge", tr: "Bilgi" },
    titel: { de: "Wissen", en: "Knowledge", tr: "Bilgi" },
    akzent: { de: "für die Praxis", en: "for practice", tr: "pratik için" },
    text: {
      de: "Wie eigene Programme ein KI-Modell über die Schnittstelle (API) nutzen, was das kostet und was die Fachbegriffe bedeuten.",
      en: "How your own programs use an AI model through the programming interface (API), what that costs and what the technical terms mean.",
      tr: "Kendi programlarının bir yapay zekâ modelini API üzerinden nasıl kullandığı, bunun maliyeti ve teknik terimlerin anlamı."
    },
    bausteine: [
      {
        id: "api",
        name: { de: "API", en: "API", tr: "API" },
        text: { de: "Schlüssel, Aufruf und Kosten je Token", en: "Keys, calls and cost per token", tr: "Anahtar, çağrı ve token başına maliyet" },
        stand: "fertig"
      },
      {
        id: "kostenrechner",
        name: { de: "Kostenrechner", en: "Cost calculator", tr: "Maliyet hesaplayıcı" },
        text: { de: "Was eine Aufgabe bei welchem Modell kostet", en: "What a task costs with which model", tr: "Bir görev hangi modelde ne kadar tutar" },
        stand: "fertig"
      },
      {
        id: "glossar",
        name: { de: "Glossar", en: "Glossary", tr: "Sözlük" },
        text: { de: "Fachbegriffe kurz erklärt", en: "Technical terms explained briefly", tr: "Teknik terimler kısaca" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "finanzen",
    datei: "finanzen.html",
    gruppe: "nachschlagen",
    name: { de: "Finanzen", en: "Finance", tr: "Finans" },
    titel: { de: "Finanzen", en: "Finance", tr: "Finans" },
    akzent: { de: "mit Quelle und Datum", en: "with source and date", tr: "kaynak ve tarihle" },
    text: {
      de: "Börsengänge, Bewertungen und Geldgeber der KI-Anbieter. Nur Tatsachen, keine Anlageberatung.",
      en: "IPOs, valuations and investors of AI providers. Facts only, no investment advice.",
      tr: "Yapay zekâ sağlayıcılarının halka arzları, değerlemeleri ve yatırımcıları. Yalnızca olgular, yatırım tavsiyesi değildir."
    },
    bausteine: [
      {
        id: "boerse",
        name: { de: "Börsengänge", en: "IPOs", tr: "Halka arzlar" },
        text: { de: "Wer an der Börse ist und wer es plant", en: "Who is listed and who plans to be", tr: "Kim borsada, kim planlıyor" },
        stand: "fertig"
      },
      {
        id: "bewertungen",
        name: { de: "Bewertungen", en: "Valuations", tr: "Değerlemeler" },
        text: { de: "Finanzierungsrunden und Firmenwerte", en: "Funding rounds and company values", tr: "Yatırım turları ve şirket değerleri" },
        stand: "fertig"
      },
      {
        id: "geldgeber",
        name: { de: "Geldgeber", en: "Investors", tr: "Yatırımcılar" },
        text: { de: "Wer in wen investiert", en: "Who invests in whom", tr: "Kim kime yatırım yapıyor" },
        stand: "fertig"
      },
      {
        id: "rechenzentren",
        name: { de: "Rechenzentren", en: "Data centres", tr: "Veri merkezleri" },
        text: { de: "Große Verträge und Investitionsausgaben", en: "Major contracts and capital spending", tr: "Büyük sözleşmeler ve yatırım harcamaları" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "neuigkeiten",
    datei: "neuigkeiten.html",
    gruppe: "ueberblick",
    name: { de: "Neuigkeiten", en: "News", tr: "Haberler" },
    titel: { de: "Neuigkeiten", en: "News", tr: "Haberler" },
    akzent: { de: "mit Quelle", en: "with sources", tr: "kaynağıyla" },
    text: {
      de: "Was sich bei Anbietern und Modellen geändert hat, in zeitlicher Folge.",
      en: "What has changed among providers and models, in chronological order.",
      tr: "Sağlayıcılarda ve modellerde neler değişti, zaman sırasıyla."
    },
    bausteine: [
      {
        id: "zeitachse",
        name: { de: "Zeitachse", en: "Timeline", tr: "Zaman çizelgesi" },
        text: { de: "Meldungen auf einer Achse", en: "News on a timeline", tr: "Haberler bir eksen üzerinde" },
        stand: "fertig"
      },
      {
        id: "meldungen",
        name: { de: "Meldungen", en: "News items", tr: "Haber kayıtları" },
        text: { de: "Jede Meldung mit Datum und Originalquelle", en: "Every item with date and original source", tr: "Her haber tarihi ve asıl kaynağıyla" },
        stand: "fertig"
      },
      {
        id: "protokoll",
        name: { de: "Änderungsprotokoll", en: "Change log", tr: "Değişiklik günlüğü" },
        text: { de: "Was an dieser Seite geändert wurde", en: "What has changed on this site", tr: "Bu sitede neler değişti" },
        stand: "fertig"
      }
    ]
  },
  {
    id: "methodik",
    datei: "methodik.html",
    gruppe: "verstehen",
    name: { de: "Methodik", en: "Method", tr: "Yöntem" },
    titel: { de: "Methodik", en: "Method", tr: "Yöntem" },
    akzent: { de: "und Datenherkunft", en: "and data sources", tr: "ve veri kaynakları" },
    text: {
      de: "Woher die Angaben stammen, wie alt sie sind und wie sie gepflegt werden.",
      en: "Where the figures come from, how old they are and how they are maintained.",
      tr: "Bilgiler nereden geliyor, ne kadar eski ve nasıl güncelleniyor."
    },
    bausteine: [
      {
        id: "herkunft",
        name: { de: "Datenherkunft", en: "Data sources", tr: "Veri kaynakları" },
        text: { de: "Quellen je Datenart", en: "Sources per type of data", tr: "Veri türüne göre kaynaklar" },
        stand: "fertig"
      },
      {
        id: "stand",
        name: { de: "Datenstand", en: "Data status", tr: "Veri durumu" },
        text: { de: "Prüfdatum je Angabe", en: "Review date for each figure", tr: "Her bilgi için kontrol tarihi" },
        stand: "fertig"
      },
      {
        id: "pflege",
        name: { de: "Pflege", en: "Maintenance", tr: "Güncelleme" },
        text: { de: "Was wann geprüft wird", en: "What is checked and when", tr: "Ne, ne zaman kontrol edilir" },
        stand: "fertig"
      },
      {
        id: "grenzen",
        name: { de: "Grenzen", en: "Limitations", tr: "Sınırlar" },
        text: { de: "Was diese Seite nicht leistet", en: "What this site does not provide", tr: "Bu sitenin sunmadıkları" },
        stand: "fertig"
      }
    ]
  }
];

// Seiten außerhalb der neun Bereiche. Sie stehen nicht in der Seitenleiste und haben keine
// Bausteine; Titel, Akzent und Vorspann sind aufgebaut wie bei einem Bereich.
// eltern: Bereich, zu dem die Seite gehört; die Leiste kennzeichnet ihn, der Pfad nennt ihn.
window.KI_NEBENSEITEN = [
  {
    id: "firma",
    datei: "firma.html",
    eltern: "start",
    name: { de: "Firma", en: "Company", tr: "Şirket" },
    titel: { de: "Firmen", en: "Companies", tr: "Şirketler" },
    akzent: { de: "und ihre Abhängigkeiten", en: "and their dependencies", tr: "ve bağımlılıkları" },
    text: {
      de: "Von wem eine Firma der KI-Branche Strom, Chips, Rechenleistung oder Geld bekommt und an wen sie etwas gibt. Jede Verbindung mit Quelle.",
      en: "From whom a company in the AI industry gets power, chips, computing capacity or money, and to whom it gives something. Every connection with its source.",
      tr: "Yapay zekâ sektöründeki bir şirketin elektriği, çipleri, işlem gücünü veya parayı kimden aldığı ve kime verdiği. Her bağlantı kaynağıyla."
    },
    bausteine: []
  },
  {
    id: "datenschutz",
    datei: "datenschutz.html",
    name: { de: "Datenschutz", en: "Privacy", tr: "Gizlilik" },
    titel: { de: "Datenschutz", en: "Privacy", tr: "Gizlilik" },
    akzent: { de: "dieser Website", en: "on this website", tr: "bu sitede" },
    text: {
      de: "Datenschutzhinweise für die Website KI/AI-Netz, ein Projekt von MikaTec.",
      en: "Privacy notice for the KI/AI-Netz website, a project by MikaTec.",
      tr: "MikaTec projesi olan KI/AI-Netz sitesinin gizlilik bildirimi."
    },
    bausteine: []
  }
];

// Bausteine, die es unter ihrer alten Adresse nicht mehr gibt. nach: heutige Adresse in den Quellseiten.
// js/reiter.js leitet alte Sprungziele (wissen.html#limits) weiter, werkzeuge/bauen.mjs baut für die alten Dateien
// (wissen-abrechnung.html) eine Seite, die weiterleitet. „api“ steht heute auf der Seite des Bereichs selbst.
window.KI_UMZUEGE = [
  { bereich: "wissen", baustein: "limits", nach: "abos.html" },
  { bereich: "wissen", baustein: "abrechnung", nach: "abos.html#guthaben" },
  { bereich: "wissen", baustein: "api", nach: "wissen.html" }
];
