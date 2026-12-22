// Pennskole: lager \u00f8velsesfilene for trinn 2 (Photoshop) og trinn 3 (True Grit).
// Kj\u00f8r i Photoshop: Fil \u2192 Skript \u2192 Bla gjennom \u2026 og velg Lag-ovingsfiler.jsx.
// Mappen \u00abark\u00bb m\u00e5 ligge ved siden av skriptet.
// Filene lagres i Dokumenter/Pennskole. Filer som finnes fra f\u00f8r blir IKKE overskrevet.
//
// (Dette er kildefilen. Lag-ovingsfiler.jsx er samme skript med \u00e6\u00f8\u00e5 skrevet som \u-koder,
//  slik at Photoshop leser tegnene riktig uansett tekstkoding. Lages av bygg_jsx.py.)

#target photoshop

(function () {
    var ARK = new Folder(File($.fileName).parent + "/ark");
    var UT = new Folder(Folder.myDocuments + "/Pennskole");

    // lag: [navn, opasitet, blandingsmodus ("M" = Multiply), klippemaske]
    var OVELSER = [
        { fil: "2-1-lerret.png", navn: "2-1 F\u00f8rste lerret og lag", lag: [["Skisse", 30], ["Strek"]], aktiv: "Skisse" },
        { fil: "2-2-pensel.png", navn: "2-2 Penselen og trykket", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "2-3-navigasjon.png", navn: "2-3 Zoom, panorer og roter", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "2-4-farger.png", navn: "2-4 Farger og viskel\u00e6r", malOverst: true, lag: [["Farge"]], aktiv: "Farge" },
        { fil: "2-5-lag.png", navn: "2-5 Lag som arbeidsflyt", malOverst: true,
          lag: [["Skisse", 30], ["Farge"], ["Skygge", 100, "M", true], ["Strek"]], aktiv: "Skisse" },
        { fil: "3-1-startfem.png", navn: "3-1 Testark for startfem",
          lag: [["Blekk"], ["Skygge"], ["Tekstur"], ["Halvtone"], ["Blyant"]], aktiv: "Blekk" },
        { fil: "3-2-blekk.png", navn: "3-2 Blekkstrek", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "3-3-tonetrapp.png", navn: "3-3 Tonetrapp", lag: [["Skygge", 100, "M"]], aktiv: "Skygge" },
        { fil: "3-4-former.png", navn: "3-4 Skygge med korn - kule og kube", malOverst: true,
          lag: [["Kastet skygge", 100, "M"], ["Form"], ["Skygge", 100, "M", true]], aktiv: "Form" },
        { fil: "3-5-tekstur.png", navn: "3-5 Tekstur og halvtone", malOverst: true,
          lag: [["Farge"], ["Halvtone", 100, "M", true], ["Tekstur", 50, "M"]], aktiv: "Farge" },
        { fil: "3-6-palett.png", navn: "3-6 Begrenset palett", malOverst: true,
          lag: [["Farge"], ["Skygge", 100, "M", true], ["Papir", 40, "M"]], aktiv: "Farge" }
    ];

    if (!ARK.exists) {
        alert("Fant ikke mappen \u00abark\u00bb ved siden av skriptet.\nLegg Lag-ovingsfiler.jsx og mappen ark i samme mappe, og pr\u00f8v igjen.");
        return;
    }
    if (!UT.exists) UT.create();

    var gamleEnheter = app.preferences.rulerUnits;
    var gamleDialoger = app.displayDialogs;
    app.preferences.rulerUnits = Units.PIXELS;
    app.displayDialogs = DialogModes.NO;

    var laget = [], hoppet = [], feil = [];

    function leggInnMal(doc, o) {
        var f = new File(ARK + "/" + o.fil);
        if (!f.exists) throw new Error("mangler arket " + o.fil);
        var d = new ActionDescriptor();
        d.putPath(charIDToTypeID("null"), f);
        d.putEnumerated(charIDToTypeID("FTcs"), charIDToTypeID("QCSt"), charIDToTypeID("Qcsa"));
        executeAction(charIDToTypeID("Plc "), d, DialogModes.NO);
        var l = doc.activeLayer;
        l.rasterize(RasterizeType.ENTIRELAYER);
        l.name = "Mal";
        if (o.malOverst) l.blendMode = BlendMode.MULTIPLY;
        l.allLocked = true;
    }

    function lagDokument(o) {
        var fil = new File(UT + "/" + o.navn + ".psd");
        if (fil.exists) { hoppet.push(o.navn); return; }

        var doc = app.documents.add(UnitValue(2480, "px"), UnitValue(3508, "px"), 300, o.navn,
            NewDocumentMode.RGB, DocumentFill.WHITE);
        try {
            if (!o.malOverst) leggInnMal(doc, o);
            for (var i = 0; i < o.lag.length; i++) {
                var s = o.lag[i];
                var l = doc.artLayers.add();
                l.name = s[0];
                if (s[1] && s[1] !== 100) l.opacity = s[1];
                if (s[2] === "M") l.blendMode = BlendMode.MULTIPLY;
                if (s[3]) l.grouped = true;
            }
            if (o.malOverst) {
                doc.activeLayer = doc.layers[0];
                leggInnMal(doc, o);
            }
            doc.activeLayer = doc.artLayers.getByName(o.aktiv);
            var valg = new PhotoshopSaveOptions();
            valg.layers = true;
            doc.saveAs(fil, valg, false, Extension.LOWERCASE);
            laget.push(o.navn);
        } catch (e) {
            feil.push(o.navn + ": " + e.message);
        }
        doc.close(SaveOptions.DONOTSAVECHANGES);
    }

    try {
        for (var k = 0; k < OVELSER.length; k++) lagDokument(OVELSER[k]);
    } finally {
        app.preferences.rulerUnits = gamleEnheter;
        app.displayDialogs = gamleDialoger;
    }

    var melding = "Pennskole: " + laget.length + " \u00f8velsesfiler laget i Dokumenter/Pennskole.";
    if (hoppet.length) melding += "\n\nFantes fra f\u00f8r, ikke overskrevet (" + hoppet.length + "):\n" + hoppet.join("\n");
    if (feil.length) melding += "\n\nFeil (" + feil.length + "):\n" + feil.join("\n");
    alert(melding);

    var forste = new File(UT + "/" + OVELSER[0].navn + ".psd");
    if (laget.length && forste.exists) app.open(forste);
})();
