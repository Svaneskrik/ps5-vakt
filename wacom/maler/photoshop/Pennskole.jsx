// Pennskole for Photoshop. Ett skript med tre valg:
//   1. Lag \u00f8velsesfilene (trinn 2, 3 og 4) i Dokumenter/Pennskole
//   2. Importer startfem: fem True Grit-sett fra BIBLIOTEK-disken inn i Photoshop
//   3. \u00c5pne en \u00f8velse med riktig pensel valgt
// Kj\u00f8r: Fil \u2192 Skript \u2192 Bla gjennom \u2026 og velg Pennskole.jsx. Mappen \u00abark\u00bb m\u00e5 ligge ved siden av.
//
// Dette er kildefilen. Pennskole.jsx er samme skript med \u00e6\u00f8\u00e5 som \u-koder (lages av bygg_jsx.py).
// Penslene leses fra disken din og kopieres aldri hit eller noe annet sted.

#target photoshop

(function () {
    var ARK = new Folder(File($.fileName).parent + "/ark");
    var UT = new Folder(Folder.myDocuments + "/Pennskole");
    var TG = new Folder("/Volumes/BIBLIOTEK/True Grit/Adobe");
    var OPPSETT = new File(UT + "/startfem.txt");

    // Startfem: f\u00f8rste kandidat som finnes p\u00e5 disken brukes. Navnene er deler av filnavnet (.abr).
    var STARTFEM = [
        { id: "blekk", navn: "Blekk", sok: ["Rusty Nib"] },
        { id: "skygge", navn: "Skygge", sok: ["GrainShader", "Grain Shader"] },
        { id: "tekstur", navn: "Tekstur", sok: ["MixedGrit", "StreetGrit", "Distress Press"] },
        { id: "halvtone", navn: "Halvtone", sok: ["BeatTones", "Stipple Studio", "Lithotone"] },
        { id: "blyant", navn: "Blyant og tusj", sok: ["KolorMarc", "Dead-Subtle"] }
    ];

    // lag: [navn, opasitet, blandingsmodus ("M" = Multiply, "S" = Screen), klippemaske]; pensel: startfem-id
    var OVELSER = [
        { fil: "2-1-lerret.png", navn: "2-1 F\u00f8rste lerret og lag", lag: [["Skisse", 30], ["Strek"]], aktiv: "Skisse" },
        { fil: "2-2-pensel.png", navn: "2-2 Penselen og trykket", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "2-3-navigasjon.png", navn: "2-3 Zoom, panorer og roter", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "2-4-farger.png", navn: "2-4 Farger og viskel\u00e6r", malOverst: true, lag: [["Farge"]], aktiv: "Farge" },
        { fil: "2-5-lag.png", navn: "2-5 Lag som arbeidsflyt", malOverst: true,
          lag: [["Skisse", 30], ["Farge"], ["Skygge", 100, "M", true], ["Strek"]], aktiv: "Skisse" },
        { fil: "3-1-startfem.png", navn: "3-1 Testark for startfem", pensel: "blekk",
          lag: [["Blekk"], ["Skygge"], ["Tekstur"], ["Halvtone"], ["Blyant"]], aktiv: "Blekk" },
        { fil: "3-2-blekk.png", navn: "3-2 Blekkstrek", pensel: "blekk", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "3-3-tonetrapp.png", navn: "3-3 Tonetrapp", pensel: "skygge", lag: [["Skygge", 100, "M"]], aktiv: "Skygge" },
        { fil: "3-4-former.png", navn: "3-4 Skygge med korn - kule og kube", pensel: "skygge", malOverst: true,
          lag: [["Kastet skygge", 100, "M"], ["Form"], ["Skygge", 100, "M", true]], aktiv: "Form" },
        { fil: "3-5-tekstur.png", navn: "3-5 Tekstur og halvtone", pensel: "halvtone", malOverst: true,
          lag: [["Farge"], ["Halvtone", 100, "M", true], ["Tekstur", 50, "M"]], aktiv: "Farge" },
        { fil: "3-6-palett.png", navn: "3-6 Begrenset palett", pensel: "tekstur", malOverst: true,
          lag: [["Farge"], ["Skygge", 100, "M", true], ["Papir", 40, "M"]], aktiv: "Farge" },
        { fil: "4-1-foto.png", navn: "4-1 Tegn over et foto", pensel: "blekk", lag: [["Strek"]], aktiv: "Strek" },
        { fil: "4-2-formscene.png", navn: "4-2 Kule, kube og sylinder", pensel: "skygge", malOverst: true,
          lag: [["Skisse", 30], ["Kastet skygge", 100, "M"], ["Form"], ["Skygge", 100, "M", true], ["Lys", 100, "S", true], ["Strek"]], aktiv: "Skisse" },
        { fil: "4-3-fruktskal.png", navn: "4-3 Fruktsk\u00e5l", pensel: "blekk", malOverst: true,
          lag: [["Skisse", 30], ["Farge"], ["Skygge", 100, "M", true], ["Strek"], ["Tekstur", 50, "M"]], aktiv: "Skisse" },
        { fil: "4-4-plakat.png", navn: "4-4 Liten plakat", pensel: "halvtone", malOverst: true,
          lag: [["Bakgrunnsfarge"], ["Halvtone", 100, "M"], ["Motiv"], ["Skygge", 100, "M", true], ["Papir", 40, "M"]], aktiv: "Bakgrunnsfarge" },
        { fil: "4-5-eget.png", navn: "4-5 Eget motiv", pensel: "blekk", malOverst: true,
          lag: [["Miniatyrer"], ["Skisse", 30], ["Farge"], ["Skygge", 100, "M", true], ["Strek"], ["Tekstur", 50, "M"]], aktiv: "Miniatyrer" }
    ];

    var c = function (s) { return charIDToTypeID(s); };
    var s2 = function (s) { return stringIDToTypeID(s); };

    // ---------- startfem-oppsett lagres som enkel tekst: id \t sett \t pensel1 | pensel2 \u2026 ----------
    function lesOppsett() {
        var o = {};
        if (!OPPSETT.exists) return o;
        OPPSETT.encoding = "UTF-8";
        OPPSETT.open("r");
        while (!OPPSETT.eof) {
            var linje = OPPSETT.readln();
            var del = linje.split("\t");
            if (del.length >= 3) o[del[0]] = { sett: del[1], pensler: del[2] ? del[2].split(" | ") : [] };
        }
        OPPSETT.close();
        return o;
    }
    function skrivOppsett(o) {
        if (!UT.exists) UT.create();
        OPPSETT.encoding = "UTF-8";
        OPPSETT.open("w");
        for (var k in o) if (o.hasOwnProperty(k)) OPPSETT.writeln(k + "\t" + o[k].sett + "\t" + o[k].pensler.join(" | "));
        OPPSETT.close();
    }

    // ---------- Photoshop-hjelpere ----------
    function penselNavn() {
        var r = new ActionReference();
        r.putProperty(c("Prpr"), c("PrsM"));
        r.putEnumerated(c("capp"), c("Ordn"), c("Trgt"));
        var liste = executeActionGet(r).getList(c("PrsM")).getObjectValue(0).getList(c("Nm  "));
        var ut = [];
        for (var i = 0; i < liste.count; i++) ut.push(liste.getString(i));
        return ut;
    }
    function velgPenselverktoy() {
        var r = new ActionReference();
        r.putClass(s2("paintbrushTool"));
        var d = new ActionDescriptor();
        d.putReference(c("null"), r);
        executeAction(c("slct"), d, DialogModes.NO);
    }
    function velgPensel(navn) {
        var r = new ActionReference();
        r.putName(c("Brsh"), navn);
        var d = new ActionDescriptor();
        d.putReference(c("null"), r);
        executeAction(c("slct"), d, DialogModes.NO);
    }
    function finnAbr(mappe, ut) {
        var filer = mappe.getFiles();
        for (var i = 0; i < filer.length; i++) {
            if (filer[i] instanceof Folder) finnAbr(filer[i], ut);
            else if (/\.abr$/i.test(filer[i].name)) ut.push(filer[i]);
        }
        return ut;
    }
    // Velger beste .abr for en kategori: f\u00f8rste s\u00f8keord som treffer, og helst ikke CS6-varianten.
    function velgAbr(alle, sok) {
        for (var k = 0; k < sok.length; k++) {
            var treff = [];
            var ord = sok[k].toLowerCase().replace(/[\s_-]/g, "");
            for (var i = 0; i < alle.length; i++) {
                var n = alle[i].displayName.toLowerCase().replace(/[\s_-]/g, "");
                if (n.indexOf(ord) >= 0) treff.push(alle[i]);
            }
            if (treff.length) {
                for (var j = 0; j < treff.length; j++) if (!/cs6/i.test(treff[j].displayName)) return treff[j];
                return treff[0];
            }
        }
        return null;
    }

    // Leser navnene p\u00e5 penslene i en .abr-fil (ABR 6+: \u00abNm  TEXT\u00bb + lengde + UTF-16BE).
    function abrNavn(f) {
        f.encoding = "BINARY";
        if (!f.open("r")) return [];
        var s = f.read();
        f.close();
        var ut = [], sett = {}, i = 0, nokkel = "Nm  TEXT";
        while ((i = s.indexOf(nokkel, i)) >= 0) {
            var p = i + 8;
            var n = ((s.charCodeAt(p) << 24) | (s.charCodeAt(p + 1) << 16) | (s.charCodeAt(p + 2) << 8) | s.charCodeAt(p + 3));
            p += 4;
            if (n > 0 && n < 300) {
                var t = "";
                for (var k = 0; k < n; k++) {
                    var cc = (s.charCodeAt(p + 2 * k) << 8) | s.charCodeAt(p + 2 * k + 1);
                    if (cc === 0) break;
                    t += String.fromCharCode(cc);
                }
                if (t && !sett[t]) { sett[t] = true; ut.push(t); }
            }
            i = p;
        }
        return ut;
    }
    function iPhotoshop(navn, finnes) {
        var ut = [];
        for (var i = 0; i < navn.length; i++) if (finnes[navn[i]]) ut.push(navn[i]);
        return ut;
    }
    function somSett(liste) {
        var o = {};
        for (var i = 0; i < liste.length; i++) o[liste[i]] = true;
        return o;
    }

    // ---------- 1. \u00f8velsesfiler ----------
    function leggInnMal(doc, o) {
        var f = new File(ARK + "/" + o.fil);
        if (!f.exists) throw new Error("mangler arket " + o.fil);
        var d = new ActionDescriptor();
        d.putPath(c("null"), f);
        d.putEnumerated(c("FTcs"), c("QCSt"), c("Qcsa"));
        executeAction(c("Plc "), d, DialogModes.NO);
        var l = doc.activeLayer;
        l.rasterize(RasterizeType.ENTIRELAYER);
        l.name = "Mal";
        if (o.malOverst) l.blendMode = BlendMode.MULTIPLY;
        l.allLocked = true;
    }
    function lagDokument(o, rapport) {
        var fil = new File(UT + "/" + o.navn + ".psd");
        if (fil.exists) { rapport.hoppet.push(o.navn); return; }
        var doc = app.documents.add(UnitValue(2480, "px"), UnitValue(3508, "px"), 300, o.navn,
            NewDocumentMode.RGB, DocumentFill.WHITE);
        var steg = "start";
        try {
            if (!o.malOverst) { steg = "legge inn mal"; leggInnMal(doc, o); }
            // Husk lagene selv i stedet for \u00e5 sl\u00e5 opp p\u00e5 navn eller plass i listen.
            var lagRef = {}, overst = null;
            for (var i = 0; i < o.lag.length; i++) {
                var s = o.lag[i];
                steg = "lage laget " + s[0];
                var l = doc.artLayers.add();
                l.name = s[0];
                if (s[1] && s[1] !== 100) l.opacity = s[1];
                if (s[2] === "M") l.blendMode = BlendMode.MULTIPLY;
                if (s[2] === "S") l.blendMode = BlendMode.SCREEN;
                if (s[3]) l.grouped = true;
                lagRef[s[0]] = l;
                overst = l;
            }
            if (o.malOverst) {
                steg = "legge inn mal \u00f8verst";
                doc.activeLayer = overst;
                leggInnMal(doc, o);
            }
            steg = "velge laget " + o.aktiv;
            if (lagRef[o.aktiv]) doc.activeLayer = lagRef[o.aktiv];
            steg = "lagre";
            var valg = new PhotoshopSaveOptions();
            valg.layers = true;
            doc.saveAs(fil, valg, false, Extension.LOWERCASE);
            rapport.laget.push(o.navn);
        } catch (e) {
            rapport.feil.push(o.navn + " (" + steg + "): " + e.message + (e.line ? " [linje " + e.line + "]" : ""));
        }
        doc.close(SaveOptions.DONOTSAVECHANGES);
    }
    function lagAlle() {
        if (!ARK.exists) { alert("Fant ikke mappen \u00abark\u00bb ved siden av skriptet."); return; }
        if (!UT.exists) UT.create();
        var r = { laget: [], hoppet: [], feil: [] };
        for (var k = 0; k < OVELSER.length; k++) lagDokument(OVELSER[k], r);
        var m = r.laget.length + " nye \u00f8velsesfiler laget i Dokumenter/Pennskole.";
        if (r.hoppet.length) m += "\n\nFantes fra f\u00f8r, ikke overskrevet: " + r.hoppet.length;
        if (r.feil.length) m += "\n\nFeil:\n" + r.feil.join("\n");
        alert(m);
    }

    // ---------- 2. importer startfem ----------
    function importer() {
        if (!TG.exists) {
            alert("Fant ikke True Grit-mappen:\n" + decodeURI(TG.fsName) + "\n\nEr BIBLIOTEK-disken koblet til?");
            return;
        }
        var alle = finnAbr(TG, []);
        var opp = lesOppsett();
        var linjer = [];
        for (var k = 0; k < STARTFEM.length; k++) {
            var kat = STARTFEM[k];
            if (opp[kat.id] && opp[kat.id].pensler.length) { linjer.push(kat.navn + ": allerede importert (" + opp[kat.id].sett + ")"); continue; }
            var abr = velgAbr(alle, kat.sok);
            if (!abr) { linjer.push(kat.navn + ": fant ingen av " + kat.sok.join(", ")); continue; }
            try {
                var settNavn = abr.displayName.replace(/\.abr$/i, "");
                var iFila = abrNavn(abr);
                var for_ = penselNavn(), finnes = somSett(for_);
                var funnet = iPhotoshop(iFila, finnes), hva = "fantes allerede i Photoshop";
                if (!funnet.length) {
                    // Settet er ikke importert: last det inn.
                    app.load(abr);
                    var etter = penselNavn();
                    funnet = iPhotoshop(iFila, somSett(etter));
                    if (!funnet.length) {
                        // Klarte ikke \u00e5 lese navnene i fila: bruk de nye navnene i Photoshop.
                        for (var j = 0; j < etter.length; j++) if (!finnes[etter[j]]) funnet.push(etter[j]);
                    }
                    hva = "importert n\u00e5";
                }
                opp[kat.id] = { sett: settNavn, pensler: funnet };
                linjer.push(kat.navn + ": " + settNavn + " \u2013 " + hva + " (" + funnet.length + " pensler)");
            } catch (e) {
                linjer.push(kat.navn + ": feil ved import \u2013 " + e.message);
            }
        }
        skrivOppsett(opp);
        alert("Startfem:\n\n" + linjer.join("\n") + "\n\nSettene ligger nederst i Pensler-panelet. Vil du bytte et sett, slett linjen i Dokumenter/Pennskole/startfem.txt og importer p\u00e5 nytt.");
    }

    // ---------- 3. \u00e5pne \u00f8velse ----------
    function apne(o, pensel) {
        var fil = new File(UT + "/" + o.navn + ".psd");
        if (!fil.exists) { alert("Fila finnes ikke enn\u00e5. Velg \u00abLag \u00f8velsesfilene\u00bb f\u00f8rst."); return; }
        app.open(fil);
        try { velgPenselverktoy(); } catch (e) {}
        if (pensel) {
            try { velgPensel(pensel); }
            catch (e2) { alert("Fant ikke penselen \u00ab" + pensel + "\u00bb i Photoshop. Importer startfem p\u00e5 nytt."); }
        }
    }

    // ---------- meny ----------
    var opp = lesOppsett();
    var w = new Window("dialog", "Pennskole");
    w.alignChildren = "fill";
    var g1 = w.add("panel", undefined, "F\u00f8rste gang");
    g1.alignChildren = "fill";
    var bLag = g1.add("button", undefined, "1. Lag \u00f8velsesfilene");
    var bImp = g1.add("button", undefined, "2. Importer startfem fra BIBLIOTEK");
    var g2 = w.add("panel", undefined, "\u00d8v");
    g2.alignChildren = "fill";
    g2.add("statictext", undefined, "\u00d8velse:");
    var ddO = g2.add("dropdownlist");
    for (var i = 0; i < OVELSER.length; i++) ddO.add("item", OVELSER[i].navn);
    g2.add("statictext", undefined, "Pensel:");
    var ddP = g2.add("dropdownlist");
    ddP.preferredSize.width = 420;
    var bApne = g2.add("button", undefined, "\u00c5pne \u00f8velsen");
    var bLukk = w.add("button", undefined, "Lukk", { name: "cancel" });

    function fyllPensler() {
        ddP.removeAll();
        var o = OVELSER[ddO.selection.index];
        var kat = o.pensel && opp[o.pensel];
        if (!o.pensel) { ddP.add("item", "(Photoshops runde pensel)"); }
        else if (!kat || !kat.pensler.length) { ddP.add("item", "(importer startfem f\u00f8rst)"); }
        else for (var j = 0; j < kat.pensler.length; j++) ddP.add("item", kat.pensler[j]);
        ddP.selection = 0;
    }
    ddO.onChange = fyllPensler;
    ddO.selection = 0;

    var valg = null;
    bLag.onClick = function () { valg = "lag"; w.close(); };
    bImp.onClick = function () { valg = "imp"; w.close(); };
    bApne.onClick = function () { valg = "apne"; w.close(); };

    var oIdx = 0, pNavn = null;
    var gammelLukk = bApne.onClick;
    bApne.onClick = function () {
        oIdx = ddO.selection.index;
        var t = ddP.selection ? ddP.selection.text : "";
        pNavn = t && t.charAt(0) !== "(" ? t : null;
        gammelLukk();
    };
    w.show();

    var gamleEnheter = app.preferences.rulerUnits, gamleDialoger = app.displayDialogs;
    app.preferences.rulerUnits = Units.PIXELS;
    app.displayDialogs = DialogModes.NO;
    try {
        if (valg === "lag") lagAlle();
        else if (valg === "imp") importer();
        else if (valg === "apne") apne(OVELSER[oIdx], pNavn);
    } finally {
        app.preferences.rulerUnits = gamleEnheter;
        app.displayDialogs = gamleDialoger;
    }
})();
