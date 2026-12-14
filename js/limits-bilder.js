// Bilder des Bereichs „Abos und Limits“: Becher (kurzes Zeitfenster), Fass (Woche oder Monat), Kanister
// (zugekauftes Guthaben) und Zähler (API nach Verbrauch), dazu Klötzchen, Beispielwoche und Ablauf.
// Die Farben kommen aus css/mosaik.css, Abschnitt 32, damit auch das helle Thema stimmt.
// Braucht js/rahmen.js und js/hilfen.js.
window.LimitBilder = (() => {
  "use strict";

  const { el } = window.Rahmen;
  const svgRaum = "http://www.w3.org/2000/svg";
  let nummer = 0;

  // Baut ein SVG-Element mit Eigenschaften.
  function svg(marke, eigenschaften, ...kinder) {
    const knoten = document.createElementNS(svgRaum, marke);
    for (const [name, wert] of Object.entries(eigenschaften || {})) knoten.setAttribute(name, wert);
    knoten.append(...kinder);
    return knoten;
  }

  // Formen der Gefäße. innen: Umriss, in dem das Wasser steht. oben und unten: Höhe des Wassers bei voll und leer.
  const formen = {
    becher: {
      breite: 140, hoehe: 150, oben: 22, unten: 142,
      innen: "M14 8 L28 134 Q29 142 37 142 H103 Q111 142 112 134 L126 8 Z",
      umriss: "M14 8 L28 134 Q29 142 37 142 H103 Q111 142 112 134 L126 8",
      zierde: ["M33 34 L41 112"]
    },
    fass: {
      breite: 220, hoehe: 250, oben: 22, unten: 240,
      innen: "M36 12 H184 C210 80 210 172 184 240 H36 C10 172 10 80 36 12 Z",
      umriss: "M36 12 C10 80 10 172 36 240 H184 C210 172 210 80 184 12",
      zierde: ["M22 62 Q110 78 198 62", "M22 190 Q110 206 198 190"]
    },
    kanister: {
      breite: 160, hoehe: 200, oben: 50, unten: 190,
      innen: "M14 62 Q14 48 28 48 H120 L146 74 V176 Q146 190 132 190 H28 Q14 190 14 176 Z",
      umriss: "M14 62 Q14 48 28 48 H120 L146 74 V176 Q146 190 132 190 H28 Q14 190 14 176 Z",
      zierde: ["M38 48 V30 Q38 22 46 22 H92 Q100 22 100 30 V48", "M122 46 L136 32 L152 48 L140 62", "M40 78 L120 162", "M120 78 L40 162"]
    }
  };

  // Zeichnet ein Gefäß als Gruppe. Das Wasser bewegt sich beim Füllen; stellen() setzt den Stand von 0 bis 1.
  function gefaessGruppe(art) {
    const form = formen[art];
    const kennung = "wasserraum" + (++nummer);
    const tiefe = form.unten - form.oben;
    const welle = "M0 6 q" + form.breite / 8 + " -10 " + form.breite / 4 + " 0" + (" t" + form.breite / 4 + " 0").repeat(7) + " V" + (form.hoehe + 20) + " H0 Z";
    const wasser = svg("g", { class: "lb-wasser" }, svg("path", { d: welle, class: "lb-welle" }));
    wasser.style.setProperty("--weg", form.breite + "px");
    const gruppe = svg("g", { class: "lb-gefaess" },
      svg("clipPath", { id: kennung }, svg("path", { d: form.innen })),
      svg("path", { d: form.innen, class: "lb-innen" }),
      svg("g", { "clip-path": "url(#" + kennung + ")" }, wasser),
      ...form.zierde.map(linie => svg("path", { d: linie, class: "lb-zierde" })),
      svg("path", { d: form.umriss, class: "lb-umriss" }));
    const wert = svg("text", { x: form.breite / 2, y: form.oben + tiefe * 0.62, class: "lb-wert" });
    gruppe.append(wert);
    function stellen(anteil, text) {
      const stand = Math.max(0, Math.min(1, anteil));
      wasser.style.transform = "translateY(" + (stand <= 0 ? form.hoehe + 10 : form.unten - tiefe * stand) + "px)";
      wert.textContent = text || "";
    }
    stellen(0);
    return { gruppe, stellen, form };
  }

  // Zeichnet den Zähler der API: ein rundes Messgerät mit Ziffernfeld.
  function zaehlerGruppe() {
    const ziffern = svg("text", { x: 100, y: 96, class: "lb-ziffern" });
    ziffern.textContent = "00427";
    const striche = [];
    for (let i = 0; i < 24; i++) striche.push(svg("path", { d: "M100 30 V38", transform: "rotate(" + i * 15 + " 100 100)", class: "lb-zierde" }));
    return svg("g", { class: "lb-gefaess" },
      svg("path", { d: "M4 100 H22 M178 100 H196", class: "lb-rohr" }),
      svg("circle", { cx: 100, cy: 100, r: 78, class: "lb-innen" }),
      svg("circle", { cx: 100, cy: 100, r: 78, class: "lb-umriss" }),
      ...striche,
      svg("rect", { x: 56, y: 72, width: 88, height: 34, rx: 6, class: "lb-fenster" }),
      ziffern,
      svg("g", { class: "lb-rad" }, ...[0, 60, 120].map(grad => svg("path", { d: "M100 124 V152", transform: "rotate(" + grad + " 100 138)", class: "lb-zeiger" }))));
  }

  // Kleiner Hahn an der Seite des Fasses, aus dem es tropft: ein gleitendes Zeitfenster.
  function ablaufhahn() {
    return svg("g", {},
      svg("path", { d: "M206 150 H240 V164", class: "lb-umriss" }),
      svg("path", { d: "M222 150 V138 M213 138 H231", class: "lb-umriss" }),
      ...[0, 1, 2].map(i => svg("circle", { cx: 240, cy: 176, r: 6, class: "lb-tropfen", style: "animation-delay: " + i * 0.8 + "s" })));
  }

  // Ein einzelnes Gefäß als Bild. art: becher, fass, kanister oder zaehler; stand von 0 bis 1.
  // hoehe in Pixeln; klasse: ton-<name> für die Farbe, dazu „voll“ oder „fehlt“; tropft: Fass mit Ablaufhahn.
  function gefaess(art, angaben) {
    const hoehe = angaben.hoehe || 150;
    const klasse = "lb-bild ton-" + (angaben.ton || art) + (angaben.klasse ? " " + angaben.klasse : "");
    if (art === "zaehler") {
      const bild = svg("svg", { viewBox: "0 0 200 200", class: klasse, height: hoehe, width: hoehe, "aria-hidden": "true" }, zaehlerGruppe());
      return bild;
    }
    const { gruppe, stellen, form } = gefaessGruppe(art);
    stellen(angaben.stand || 0, angaben.text);
    const breite = form.breite + (angaben.tropft ? 40 : 0);
    if (angaben.tropft) gruppe.append(ablaufhahn());
    return svg("svg", { viewBox: "0 0 " + breite + " " + form.hoehe, class: klasse, height: hoehe, width: Math.round(hoehe * breite / form.hoehe), "aria-hidden": "true" }, gruppe);
  }

  // Eine Karte mit Gefäß: Name, Zusatz, Bild auf gemeinsamer Standlinie, Regel darunter.
  function karte(angaben) {
    const kasten = el("div", "lb-karte ton-" + (angaben.ton || angaben.art) + (angaben.klasse ? " " + angaben.klasse : ""));
    const buehne = el("div", "lb-buehne");
    buehne.append(gefaess(angaben.art, angaben));
    kasten.append(el("b", "lb-name", angaben.name), el("span", "lb-zusatz", angaben.zusatz || ""), buehne, el("p", "lb-regel", angaben.regel));
    return kasten;
  }

  // Die große Szene: ein Hahn speist Becher und Fass, der Kanister hängt mit einem Schlauch daran.
  function szene() {
    const becher = gefaessGruppe("becher");
    const fass = gefaessGruppe("fass");
    const kanister = gefaessGruppe("kanister");
    const gBecher = svg("g", { transform: "translate(90 222)", class: "ton-becher" }, becher.gruppe);
    const gFass = svg("g", { transform: "translate(360 126)", class: "ton-fass" }, fass.gruppe);
    const gKanister = svg("g", { transform: "translate(702 176)", class: "ton-kanister" }, kanister.gruppe);
    const strahl = (x, hoehe, ton) => svg("g", { class: "lb-strahl ton-" + ton }, svg("path", { d: "M" + x + " 82 V" + hoehe, class: "lb-fluss" }));
    const schlauch = svg("g", { class: "lb-schlauch ton-kanister" },
      svg("path", { d: "M846 210 C884 150 860 46 740 46 H560", class: "lb-schlauchhuelle" }),
      svg("path", { d: "M846 210 C884 150 860 46 740 46 H560", class: "lb-fluss" }));
    const bild = svg("svg", { viewBox: "0 0 900 400", class: "lb-szene", "aria-hidden": "true" },
      svg("path", { d: "M40 378 H860", class: "lb-boden" }),
      strahl(160, 360, "becher"),
      strahl(470, 360, "fass"),
      gBecher, gFass, gKanister, schlauch,
      svg("path", { d: "M160 82 V56 Q160 46 170 46 H546 M470 46 V82", class: "lb-leitung" }),
      svg("path", { d: "M147 84 H173 M457 84 H483", class: "lb-muendung" }),
      svg("g", { class: "lb-hahn" }, svg("path", { d: "M315 46 V22" }), svg("path", { d: "M289 18 H341" }), svg("circle", { cx: 315, cy: 46, r: 13 })));
    const teile = { becher: [becher, gBecher], fass: [fass, gFass], kanister: [kanister, gKanister] };
    return {
      bild,
      stellen(name, anteil, text, klasse) {
        const [gefaessTeil, gruppe] = teile[name];
        gefaessTeil.stellen(anteil, text);
        gruppe.setAttribute("class", "ton-" + name + (klasse ? " " + klasse : ""));
      },
      // Lässt Wasser laufen: aus dem Hahn („abo“) oder aus dem Kanister („kanister“).
      fliessen(quelle) {
        bild.classList.remove("fliesst-abo", "fliesst-kanister");
        bild.getBoundingClientRect();
        for (const name of quelle) bild.classList.add("fliesst-" + name);
      },
      kanisterAn(an) {
        bild.classList.toggle("kanister-aus", !an);
      }
    };
  }

  // Klötzchen: je Zeile eine Menge im selben Maßstab. anzahl null heißt: nicht veröffentlicht.
  function kloetze(zeilen, spalten) {
    const kasten = el("div", "lb-kloetze");
    for (const zeile of zeilen) {
      const name = el("div", "lb-kname");
      name.append(zeile.name, el("small", "", zeile.zusatz));
      const feld = el("div", "lb-feld ton-" + zeile.ton);
      feld.style.setProperty("--spalten", spalten);
      if (zeile.anzahl) for (let i = 0; i < zeile.anzahl; i++) feld.append(el("i"));
      else feld.append(el("span", "lb-offen", zeile.statt));
      kasten.append(name, feld);
    }
    return kasten;
  }

  // Beispielwoche: je Tag die 5-Stunden-Fenster als kleine Becher und darunter der Stand des Fasses.
  // tage: { name, becher: [Prozent], gesperrt }; fassung ist die Menge, bei der das Fass voll ist.
  function woche(tage, texte, fassung) {
    const gitter = el("div", "lb-woche");
    const kopf = text => {
      const zelle = el("div", "lb-wkopf", text[0]);
      zelle.append(el("small", "", text[1]));
      return zelle;
    };
    gitter.append(el("div"), ...tage.map(tag => el("div", "lb-tag", tag.name)), kopf(texte.becher));
    for (const tag of tage) {
      const spalte = el("div", "lb-fenster-spalte ton-becher");
      for (const anteil of tag.becher) spalte.append(gefaess("becher", { hoehe: 40, stand: anteil / 100 }));
      if (tag.gesperrt) spalte.append(el("span", "lb-sperre", texte.gesperrt));
      gitter.append(spalte);
    }
    gitter.append(kopf(texte.fass));
    let summe = 0;
    for (const tag of tage) {
      summe += tag.becher.reduce((bisher, wert) => bisher + wert, 0);
      const anteil = Math.min(1, summe / fassung);
      const zelle = el("div", "lb-fass-spalte");
      zelle.append(gefaess("fass", { hoehe: 104, stand: anteil, klasse: anteil >= 1 ? "voll" : "" }), el("b", "", Math.round(anteil * 100) + " %"));
      gitter.append(zelle);
    }
    const huelle = el("div", "planhuelle");
    huelle.append(gitter);
    return huelle;
  }

  // Ablauf in nummerierten Schritten mit Pfeil; ein Schritt ist { ton, titel, text }.
  function ablauf(schritte) {
    const liste = el("ol", "lb-ablauf");
    schritte.forEach((schritt, stelle) => {
      const punkt = el("li", "ton-" + schritt.ton);
      punkt.append(el("i", "", String(stelle + 1)), el("b", "", schritt.titel), el("span", "", schritt.text));
      liste.append(punkt);
    });
    return liste;
  }

  // Kacheln „Was verbraucht“: Titel, ein bis fünf Punkte, Erklärung.
  function punktekacheln(eintraege) {
    const raster = el("div", "lb-kacheln");
    for (const eintrag of eintraege) {
      const kachel = el("div", "lb-kachel");
      const punkte = el("div", "lb-punkte");
      punkte.setAttribute("aria-hidden", "true");
      for (let i = 1; i <= 5; i++) punkte.append(el("i", i <= eintrag.stufe ? "an" : ""));
      kachel.append(el("b", "", eintrag.titel), punkte, el("p", "", eintrag.text));
      raster.append(kachel);
    }
    return raster;
  }

  return { gefaess, karte, szene, kloetze, woche, ablauf, punktekacheln };
})();
