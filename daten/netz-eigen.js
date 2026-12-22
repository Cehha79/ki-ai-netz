// Von Hand gepflegte Angaben für den Abhängigkeitsgraphen: die Schichten, die Zuordnung der Firmen
// und eigene Verbindungen, die in den fremden Datensätzen fehlen (vor allem Fertigung und Ausrüstung).
// Aus dieser Datei, daten/beziehungen.js und den Datensätzen von Epoch AI und dem AI Compute Deal
// Ledger erzeugt werkzeuge/abhaengigkeiten-holen.js die Datei daten/abhaengigkeiten.js.
// Die Website bindet diese Datei nicht ein. Nach jeder Änderung das Werkzeug neu laufen lassen.
window.KI_NETZ_EIGEN = {
  // Tag, an dem die eigenen Verbindungen unten zuletzt gegen ihre Quellen geprüft wurden.
  geprueftAm: "2026-11-30",

  // Stichprobe: die 15 größten bindenden Verträge des AI Compute Deal Ledger, Betrag und Parteien an
  // einer Quelle nachgelesen (Pflichtmeldung, Mitteilung der Firma oder Presse). Kennungen wie im Ledger.
  // abweichend: Der Betrag wird nicht gezeigt, der Text erklärt, warum.
  stichprobe: {
    geprueftAm: "2026-11-30",
    bestaetigt: [
      "sb-energy-contracted-backlog-2026-09", "openai-oracle-stargate-2025-09", "anthropic-broadcom-tpu-leases-2026",
      "anthropic-google-csp-hosting-2026-03", "spacex-anthropic-compute-arrangements-2026-10", "anthropic-aws-commitment-2026-04",
      "nvidia-openai-sb-energy-ohio-2026-08", "qualcomm-amazon-custom-silicon-2026-09", "anthropic-azure-commitment-2025-11",
      "nscale-anthropic-monarch-lease-2026-08", "anthropic-lambda-cloud-2026-08", "spacex-google-colossus2-2026-06",
      "amazon-anthropic-investment-2026-04", "meta-coreweave-expansion-2026-04"
    ],
    abweichend: {
      "sb-energy-contracted-backlog-2026-09": {
        de: "Gesamtbestand aller Verträge von SB Energy: rund 439 Mrd. USD und 8,8 GW. Davon entfallen rund 8,0 GW auf OpenAI, der Rest auf SoftBank. Eine Aufteilung des Betrags auf die beiden Kunden nennt die Quelle nicht, deshalb zählt er bei keiner der Verbindungen.",
        en: "Total backlog of all SB Energy contracts: about USD 439 billion and 8.8 GW. About 8.0 GW of it is for OpenAI, the rest for SoftBank. The source does not split the amount between the two customers, so it is not counted for either connection.",
        tr: "SB Energy'nin tüm sözleşmelerinin toplamı: yaklaşık 439 milyar USD ve 8,8 GW. Bunun yaklaşık 8,0 GW'ı OpenAI'a, kalanı SoftBank'a ait. Kaynak, tutarın iki müşteri arasındaki dağılımını belirtmiyor; bu nedenle tutar iki bağlantının hiçbirinde sayılmıyor."
      },
      "msft-nvda-anthropic-investment-2025-11": {
        de: "Laut gemeinsamer Mitteilung: Microsoft bis zu 5 Mrd. USD, NVIDIA bis zu 10 Mrd. USD. Die Mitteilung belegt keine Auszahlung.",
        en: "According to the joint announcement: Microsoft up to USD 5 billion, NVIDIA up to USD 10 billion. The announcement does not confirm any payment.",
        tr: "Ortak açıklamaya göre Microsoft en fazla 5 milyar USD, NVIDIA en fazla 10 milyar USD yatırım taahhüt etti. Açıklama, ödeme yapıldığını doğrulamıyor."
      },
      "stargate-framework-2025-01": {
        de: "Laut Mitteilung vom 21.01.2025 will das gemeinsame Unternehmen Stargate über vier Jahre 500 Mrd. USD investieren. Das ist eine Absicht für das ganze Programm. Wie viel davon auf SoftBank, Oracle und MGX entfällt, nennt die Mitteilung nicht, deshalb zählt der Betrag bei keiner der Verbindungen. Auch die im Ledger genannte Leistung von 10.000 MW gilt dem ganzen Programm.",
        en: "According to the announcement of 21 January 2025, the joint company Stargate intends to invest USD 500 billion over four years. This is an intention for the whole programme. The announcement does not say how much of it falls to SoftBank, Oracle and MGX, so the amount is not counted for any of the connections. The capacity of 10,000 MW named in the Ledger also refers to the whole programme.",
        tr: "21 Ocak 2025 tarihli açıklamaya göre ortak şirket Stargate dört yılda 500 milyar USD yatırım yapmayı amaçlıyor. Bu, programın tamamı için bir niyettir. Açıklama, bunun ne kadarının SoftBank, Oracle ve MGX'e düştüğünü belirtmiyor; bu nedenle tutar bağlantıların hiçbirinde sayılmıyor. Ledger'da belirtilen 10.000 MW'lık güç de programın tamamı içindir."
      },
      "meta-oracle-cloud-2025-10": {
        de: "Stichprobe vom 30.11.2026: Die Quelle belegt den Vertrag, aber keinen Betrag. Die im Ledger genannten 20 Mrd. USD stehen dort nur als Pressebericht über Gespräche und werden deshalb nicht gezeigt.",
        en: "Sample check of 30 November 2026: the source confirms the contract but no amount. The USD 20 billion named in the Ledger appear there only as a press report on talks and are therefore not shown.",
        tr: "30.11.2026 örnek kontrolü: Kaynak sözleşmeyi doğruluyor ancak tutar belirtmiyor. Ledger'da geçen 20 milyar USD orada yalnızca görüşmelere dair bir basın haberi olarak yer alıyor ve bu nedenle gösterilmiyor."
      }
    }
  },

  // Neuere Entwicklungen zu Verträgen des Ledgers, die am Beleg stehen. Der Betrag bleibt. Kennungen wie im
  // Ledger. Bei jedem Abruf prüfen, ob der Hinweis noch stimmt.
  hinweise: {
    "nscale-anthropic-monarch-lease-2026-08": {
      de: "Stand 12.12.2026: Nscale fährt den Bau des Rechenzentrums in West Virginia seit Dezember 2026 herunter und unterbricht ihn, weil die Finanzierung noch fehlt. Der Vertrag ist nicht gekündigt.",
      en: "As of 12 December 2026: Nscale has been winding down and pausing construction of the data centre in West Virginia since December 2026 because financing is not yet in place. The contract has not been terminated.",
      tr: "12.12.2026 itibarıyla: Nscale, finansman henüz sağlanamadığı için Batı Virginia'daki veri merkezinin inşaatını Aralık 2026'dan beri yavaşlatıp durduruyor. Sözleşme feshedilmedi."
    }
  },

  // Die Schichten von links nach rechts: Maschinen, Chips, Strom und Rechenleistung fließen in dieser
  // Richtung. Der Strom steht direkt vor den Rechenzentren, die ihn beziehen.
  schichten: [
    { id: "kapital", name: { de: "Kapital", en: "Capital", tr: "Sermaye" } },
    { id: "ausruestung", name: { de: "Maschinen", en: "Equipment", tr: "Makineler" } },
    { id: "fertigung", name: { de: "Fertigung", en: "Manufacturing", tr: "Üretim" } },
    { id: "chips", name: { de: "Chips und Server", en: "Chips and servers", tr: "Çipler ve sunucular" } },
    { id: "strom", name: { de: "Strom", en: "Power", tr: "Elektrik" } },
    { id: "rechenzentren", name: { de: "Rechenzentren", en: "Data centres", tr: "Veri merkezleri" } },
    { id: "cloud", name: { de: "Cloud-Konzerne", en: "Cloud groups", tr: "Bulut şirketleri" } },
    { id: "labore", name: { de: "Labore und Plattformen", en: "Labs and platforms", tr: "Laboratuvarlar ve platformlar" } }
  ],

  // Dieselbe Firma unter verschiedenen Namen in den Quellen: Schreibweise → Kennung im Graphen.
  gleich: {
    "google deepmind": "google",
    "spacex": "spacexai",
    "xai": "spacexai",
    "mistral ai": "mistral",
    "reflection-ai": "reflection",
    "reflection ai": "reflection",
    "qwen": "alibaba",
    "tsmc partners": "tsmc",
    "sk hynix": "sk-hynix",
    "samsung electronics": "samsung"
  },

  // Feste Angaben je Firma. schicht: Kennung aus der Liste oben; name: Schreibweise im Graphen;
  // anbieter: Kennung in daten/anbieter.js, wenn sie von der Kennung im Graphen abweicht.
  firmen: {
    softbank: { schicht: "kapital", name: "SoftBank" },
    mgx: { schicht: "kapital" },
    blackstone: { schicht: "kapital" },
    tsmc: { schicht: "fertigung", name: "TSMC" },
    asml: { schicht: "ausruestung", name: "ASML" },
    samsung: { schicht: "fertigung", name: "Samsung Electronics" },
    "sk-hynix": { schicht: "fertigung", name: "SK hynix" },
    micron: { schicht: "fertigung", name: "Micron" },
    intel: { schicht: "chips", name: "Intel" },
    "hon-hai": { schicht: "fertigung", name: "Hon Hai (Foxconn)" },
    wistron: { schicht: "fertigung", name: "Wistron" },
    fabrinet: { schicht: "fertigung", name: "Fabrinet" },
    nvidia: { schicht: "chips", name: "NVIDIA" },
    amd: { schicht: "chips", name: "AMD" },
    broadcom: { schicht: "chips" },
    cerebras: { schicht: "chips" },
    qualcomm: { schicht: "chips" },
    huawei: { schicht: "chips" },
    cisco: { schicht: "chips" },
    spacexai: { schicht: "rechenzentren", name: "SpaceX / xAI", anbieter: "xai" },
    coreweave: { schicht: "rechenzentren" },
    g42: { schicht: "rechenzentren" },
    core42: { schicht: "rechenzentren" },
    google: { schicht: "cloud", name: "Google" },
    microsoft: { schicht: "cloud" },
    amazon: { schicht: "cloud" },
    oracle: { schicht: "cloud" },
    meta: { schicht: "cloud" },
    ibm: { schicht: "cloud", name: "IBM" },
    bytedance: { schicht: "cloud" },
    alibaba: { schicht: "cloud", anbieter: "qwen" },
    tencent: { schicht: "cloud" },
    openai: { schicht: "labore" },
    anthropic: { schicht: "labore" },
    cohere: { schicht: "labore" },
    reflection: { schicht: "labore", name: "Reflection AI" },
    mistral: { schicht: "labore", name: "Mistral AI" },
    cursor: { schicht: "labore", name: "Grok Build (Cursor)" },
    "together-ai": { schicht: "labore" },
    reve: { schicht: "labore" }
  },

  // Eigene Verbindungen. art: "chips" (Lieferung von Chips, Bauteilen oder Maschinen), "rechner",
  // "energie" oder "geld". Jede trägt Quelle und Datum der Quelle; gesichert: false heißt, die
  // Quelle ist ein Pressebericht oder ließ sich nicht direkt abrufen.
  // Fertigung und Maschinen: am 30.11.2026 aus den Geschäftsberichten und Mitteilungen der Firmen belegt.
  // Nicht belegbar und deshalb nicht eingetragen: TSMC → Google (TPU), TSMC → Amazon (Trainium).
  kanten: [
    {
      von: "tsmc", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Fertigung der Halbleiterscheiben (Wafer) für NVIDIA-Chips", en: "Foundry production of NVIDIA's semiconductor wafers", tr: "NVIDIA çipleri için yonga plakası (wafer) üretimi" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "samsung", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Fertigung von Halbleiterscheiben (Wafer) als zweiter Auftragsfertiger", en: "Foundry production of semiconductor wafers (second foundry)", tr: "İkinci dökümhane olarak yonga plakası üretimi" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "samsung", nach: "nvidia", art: "chips", datum: "2025-10-30", gesichert: true,
      text: { de: "Lieferung von HBM-Speicher (HBM3E, HBM4)", en: "Supply of HBM memory (HBM3E, HBM4)", tr: "HBM bellek tedariki (HBM3E, HBM4)" },
      quelle: { name: "NVIDIA: press release „NVIDIA and Samsung Build AI Factory to Transform Global Intelligent Manufacturing“", url: "https://nvidianews.nvidia.com/news/samsung-ai-factory" }
    },
    {
      von: "sk-hynix", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Lieferung von Speicherchips", en: "Supply of memory chips", tr: "Bellek çipi tedariki" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "sk-hynix", nach: "nvidia", art: "chips", datum: "2026-07-24", gesichert: true,
      text: { de: "Langfristige Partnerschaft für KI-Speicher einschließlich HBM", en: "Long-term partnership for AI memory including HBM", tr: "HBM dahil yapay zekâ belleği için uzun vadeli ortaklık" },
      quelle: { name: "NVIDIA and SK Group: press release „SK Group and NVIDIA Expand Strategic Partnership Across AI Factories and Next-Generation Memory“", url: "https://nvidianews.nvidia.com/news/sk-group-and-nvidia-expand-strategic-partnership-across-ai-factories-and-next-generation-memory" }
    },
    {
      von: "micron", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Lieferung von Speicherchips", en: "Supply of memory chips", tr: "Bellek çipi tedariki" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "micron", nach: "nvidia", art: "chips", datum: "2026-03-16", gesichert: true,
      text: { de: "HBM4-Speicher für die Plattform NVIDIA Vera Rubin", en: "HBM4 memory for the NVIDIA Vera Rubin platform", tr: "NVIDIA Vera Rubin platformu için HBM4 bellek" },
      quelle: { name: "Micron: press release, 16 March 2026", url: "https://investors.micron.com/news/press-release/2026/Micron-in-High-Volume-Production-of-HBM4-Designed-for-NVIDIA-Vera-Rubin-PCIe-Gen6-SSD-and-SOCAMM2-03-16-2026/default.aspx" }
    },
    {
      von: "tsmc", nach: "amd", art: "chips", datum: "2026-02-04", gesichert: true,
      text: { de: "Fertigung der Wafer für HPC-, FPGA- und SoC-Produkte", en: "Wafer production for HPC, FPGA and adaptive SoC products", tr: "HPC, FPGA ve SoC ürünleri için yonga plakası üretimi" },
      quelle: { name: "AMD: Form 10-K, fiscal 2025", url: "https://www.sec.gov/Archives/edgar/data/2488/000000248826000018/amd-20251227.htm" }
    },
    {
      von: "tsmc", nach: "broadcom", art: "chips", datum: "2025-12-18", gesichert: true,
      text: { de: "Ausgelagerte Wafer-Fertigung (Front-End)", en: "Outsourced front-end wafer manufacturing", tr: "Dışarıya verilen yonga plakası üretimi (ön uç)" },
      quelle: { name: "Broadcom: Form 10-K, fiscal 2025", url: "https://www.sec.gov/Archives/edgar/data/1730168/000173016825000121/avgo-20251102.htm" }
    },
    {
      von: "tsmc", nach: "qualcomm", art: "chips", datum: "2026-11-04", gesichert: true,
      text: { de: "Auftragsfertigung der integrierten Schaltkreise", en: "Foundry supply of integrated circuits", tr: "Entegre devrelerin sözleşmeli üretimi" },
      quelle: { name: "Qualcomm: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm" }
    },
    {
      von: "samsung", nach: "qualcomm", art: "chips", datum: "2026-11-04", gesichert: true,
      text: { de: "Auftragsfertigung der integrierten Schaltkreise", en: "Foundry supply of integrated circuits", tr: "Entegre devrelerin sözleşmeli üretimi" },
      quelle: { name: "Qualcomm: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm" }
    },
    {
      von: "tsmc", nach: "cerebras", art: "chips", datum: "2026-08-12", gesichert: true,
      text: { de: "Lieferung der Wafer für die Cerebras-Chips", en: "Wafer supply for Cerebras chips", tr: "Cerebras çipleri için yonga plakası tedariki" },
      quelle: { name: "Cerebras: press release second quarter 2026 (exhibit 99.1 to Form 8-K)", url: "https://www.sec.gov/Archives/edgar/data/2021728/000162828026056186/cbrsannouncesfinancialresu.htm" }
    },
    {
      von: "tsmc", nach: "intel", art: "chips", datum: "2026-01-23", gesichert: true,
      text: { de: "Fertigung einzelner Intel-Produkte und Rechenkerne", en: "Manufacturing of certain Intel products and compute die", tr: "Bazı Intel ürünlerinin ve işlem çekirdeklerinin üretimi" },
      quelle: { name: "Intel: Form 10-K, fiscal 2025", url: "https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/intc-20251227.htm" }
    },
    {
      von: "asml", nach: "intel", art: "chips", datum: "2026-01-23", gesichert: true,
      text: { de: "Einziger Lieferant der EUV-Belichtungsmaschinen", en: "Sole supplier of EUV lithography tools", tr: "EUV litografi makinelerinin tek tedarikçisi" },
      quelle: { name: "Intel: Form 10-K, fiscal 2025", url: "https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/intc-20251227.htm" }
    },
    {
      von: "asml", nach: "tsmc", art: "chips", datum: "2026-11-17", gesichert: true,
      text: { de: "Von TSMC ausgezeichneter Ausrüstungslieferant (EUV im Zitat nicht genannt)", en: "Equipment supplier honoured by TSMC (EUV not named in the quote)", tr: "TSMC'nin ödüllendirdiği ekipman tedarikçisi (alıntıda EUV geçmiyor)" },
      quelle: { name: "TSMC: press release „TSMC 2026 Supply Chain Management Forum Presents Awards to Outstanding Suppliers“", url: "https://pr.tsmc.com/english/news/3355" }
    },
    {
      von: "asml", nach: "samsung", art: "chips", datum: "2026-09-08", gesichert: true,
      text: { de: "EUV-Belichtung; High-NA-EUV für DRAM-Serienfertigung bis 2028 geplant", en: "EUV lithography; High NA EUV planned for DRAM volume manufacturing by 2028", tr: "EUV litografi; DRAM seri üretiminde High-NA EUV 2028'e kadar planlanıyor" },
      quelle: { name: "Samsung Electronics and ASML: joint press release (Samsung Global Newsroom)", url: "https://news.samsung.com/global/samsung-electronics-and-asml-expand-strategic-collaboration-for-next-generation-semiconductor-manufacturing" }
    },
    {
      von: "asml", nach: "sk-hynix", art: "chips", datum: "2025-09-03", gesichert: true,
      text: { de: "High-NA-EUV-Belichtungsmaschine EXE:5200B im Werk M16", en: "High NA EUV lithography system EXE:5200B at the M16 fab", tr: "M16 fabrikasında High-NA EUV litografi sistemi EXE:5200B" },
      quelle: { name: "SK hynix: press release „SK hynix Introduces Industry’s First Commercial High NA EUV“", url: "https://news.skhynix.com/sk-hynix-introduces-industrys-first-commercial-high-na-euv/" }
    },
    {
      von: "asml", nach: "micron", art: "chips", datum: "2021-07-01", gesichert: false,
      text: { de: "Bestellung mehrerer EUV-Belichtungsmaschinen (Aussage des Micron-Chefs, 2021)", en: "Purchase orders for multiple EUV tools (statement by Micron's CEO, 2021)", tr: "Birden çok EUV makinesi siparişi (Micron CEO'sunun 2021 açıklaması)" },
      quelle: { name: "The Register: report on Micron's earnings call", url: "https://www.theregister.com/2021/07/01/micron_announces_euv_fabs_by/" }
    },
    {
      von: "hon-hai", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Montage, Test und Verpackung der Endprodukte", en: "Assembly, testing and packaging of final products", tr: "Nihai ürünlerin montajı, testi ve paketlenmesi" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "wistron", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Montage, Test und Verpackung der Endprodukte", en: "Assembly, testing and packaging of final products", tr: "Nihai ürünlerin montajı, testi ve paketlenmesi" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "fabrinet", nach: "nvidia", art: "chips", datum: "2026-02-25", gesichert: true,
      text: { de: "Montage, Test und Verpackung der Endprodukte", en: "Assembly, testing and packaging of final products", tr: "Nihai ürünlerin montajı, testi ve paketlenmesi" },
      quelle: { name: "NVIDIA: Form 10-K, fiscal 2026", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" }
    },
    {
      von: "hon-hai", nach: "nvidia", art: "chips", datum: "2025-04-14", gesichert: true,
      text: { de: "Werk für KI-Supercomputer in Houston, Texas", en: "Manufacturing plant for AI supercomputers in Houston, Texas", tr: "Houston, Teksas'ta yapay zekâ süper bilgisayarı fabrikası" },
      quelle: { name: "NVIDIA: blog post „NVIDIA to Manufacture American-Made AI Supercomputers in US for First Time“", url: "https://blogs.nvidia.com/blog/nvidia-manufacture-american-made-ai-supercomputers-us/" }
    },
    {
      von: "wistron", nach: "nvidia", art: "chips", datum: "2025-04-14", gesichert: true,
      text: { de: "Werk für KI-Supercomputer in Dallas, Texas", en: "Manufacturing plant for AI supercomputers in Dallas, Texas", tr: "Dallas, Teksas'ta yapay zekâ süper bilgisayarı fabrikası" },
      quelle: { name: "NVIDIA: blog post „NVIDIA to Manufacture American-Made AI Supercomputers in US for First Time“", url: "https://blogs.nvidia.com/blog/nvidia-manufacture-american-made-ai-supercomputers-us/" }
    },
    {
      von: "micron", nach: "anthropic", art: "geld", datum: "2026-11-20", gesichert: true,
      text: { de: "Privatplatzierung zum Börsengang", en: "Private placement alongside the IPO", tr: "Halka arzla birlikte özel plasman" },
      quelle: { name: "Anthropic: Closing of initial public offering", url: "https://www.anthropic.com/news/ipo-close" }
    },
    {
      von: "tsmc", nach: "anthropic", art: "geld", datum: "2026-11-20", gesichert: true,
      text: { de: "Privatplatzierung zum Börsengang, über TSMC Partners", en: "Private placement alongside the IPO, via TSMC Partners", tr: "Halka arzla birlikte özel plasman, TSMC Partners üzerinden" },
      quelle: { name: "Anthropic: Closing of initial public offering", url: "https://www.anthropic.com/news/ipo-close" }
    }
  ]
};
