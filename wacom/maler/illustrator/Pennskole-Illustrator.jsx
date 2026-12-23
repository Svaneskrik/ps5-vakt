// Pennskole for Illustrator (trinn 5): lager fire \u00f8velsesfiler i Dokumenter/Pennskole/Illustrator.
// Kj\u00f8r i Illustrator: Fil \u2192 Skript \u2192 Annen skriptfil \u2026 og velg Pennskole-Illustrator.jsx.
// Mappen \u00abark\u00bb m\u00e5 ligge ved siden av skriptet. Filer som finnes fra f\u00f8r blir ikke overskrevet.
//
// Dette er kildefilen. Pennskole-Illustrator.jsx er samme skript med \u00e6\u00f8\u00e5 som \u-koder (lages av bygg_jsx.py).

#target illustrator

(function () {
    var ARK = new Folder(File($.fileName).parent + "/ark");
    var UT = new Folder(Folder.myDocuments + "/Pennskole/Illustrator");

    var OVELSER = [
        { fil: "5-1-vektor.png", navn: "5-1 Piksler og vektor", lag: ["Tegning"] },
        { fil: "5-2-trykk.png", navn: "5-2 Pensler med trykk", lag: ["Calligraphic (rad 1-5)", "Blob Brush (rad 6-10)", "Width (rad 11-14)"] },
        { fil: "5-3-truegrit.png", navn: "5-3 True Grit i Illustrator", lag: ["Kontur", "Tekstur", "Blekk", "Fritt valg", "Fyll"] },
        { fil: "5-4-trace.png", navn: "5-4 Fra skisse til vektor", lag: ["Skisse (plasser her)", "Vektor"] }
    ];

    if (!ARK.exists) {
        alert("Fant ikke mappen \u00abark\u00bb ved siden av skriptet.\nLegg Pennskole-Illustrator.jsx og mappen ark i samme mappe, og pr\u00f8v igjen.");
        return;
    }
    if (!UT.exists) UT.create();

    var laget = [], hoppet = [], feil = [];

    function lagDokument(o) {
        var fil = new File(UT + "/" + o.navn + ".ai");
        if (fil.exists) { hoppet.push(o.navn); return; }
        var ark = new File(ARK + "/" + o.fil);
        if (!ark.exists) { feil.push(o.navn + ": mangler arket " + o.fil); return; }

        var doc = app.documents.add(DocumentColorSpace.RGB, 595.28, 841.89);
        var steg = "start";
        try {
            var rect = doc.artboards[0].artboardRect; // [venstre, topp, h\u00f8yre, bunn]
            var mal = doc.layers[0];
            mal.name = "Mal";

            steg = "plassere arket";
            var p = mal.placedItems.add();
            p.file = ark;
            p.width = rect[2] - rect[0];
            p.height = rect[1] - rect[3];
            p.position = [rect[0], rect[1]];
            p.embed();
            mal.locked = true;

            var forste = null;
            for (var i = 0; i < o.lag.length; i++) {
                steg = "lage laget " + o.lag[i];
                var l = doc.layers.add(); // legges \u00f8verst
                l.name = o.lag[i];
                if (!forste) forste = l;
            }
            if (forste) doc.activeLayer = forste;

            steg = "lagre";
            doc.saveAs(fil, new IllustratorSaveOptions());
            laget.push(o.navn);
        } catch (e) {
            feil.push(o.navn + " (" + steg + "): " + e.message + (e.line ? " [linje " + e.line + "]" : ""));
        }
        doc.close(SaveOptions.DONOTSAVECHANGES);
    }

    for (var k = 0; k < OVELSER.length; k++) lagDokument(OVELSER[k]);

    var m = laget.length + " nye \u00f8velsesfiler laget i Dokumenter/Pennskole/Illustrator.";
    if (hoppet.length) m += "\n\nFantes fra f\u00f8r, ikke overskrevet: " + hoppet.length;
    if (feil.length) m += "\n\nFeil:\n" + feil.join("\n");
    alert(m);

    var forsteFil = new File(UT + "/" + OVELSER[0].navn + ".ai");
    if (laget.length && forsteFil.exists) app.open(forsteFil);
})();
