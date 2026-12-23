# Pennskole: øvelsesfiler for Photoshop og Illustrator

## Photoshop (trinn 2–4)
1. Mappen `photoshop/` på Macen: `Pennskole.jsx` og `ark/` må ligge sammen.
2. Photoshop: **Fil → Skript → Bla gjennom …** → `Pennskole.jsx`. En meny åpnes.
3. **1. Lag øvelsesfilene**: 16 PSD-filer i `Dokumenter/Pennskole`. Filer som finnes blir ikke overskrevet.
4. **2. Importer startfem fra BIBLIOTEK**: leser penselnavnene fra fem .abr-filer i
   `/Volumes/BIBLIOTEK/True Grit/Adobe` (The Rusty Nib, GrainShader, MixedGrit, BeatTones, KolorMarc).
   Sett som allerede finnes i Photoshop lastes ikke inn på nytt. Navnene lagres i `Dokumenter/Pennskole/startfem.txt`.
5. **Åpne øvelsen**: velg øvelse og pensel, og fila åpnes med penselen valgt.

## Illustrator (trinn 5)
1. Mappen `illustrator/` på Macen: `Pennskole-Illustrator.jsx` og `ark/` må ligge sammen.
2. Illustrator: **Fil → Skript → Annen skriptfil …** → `Pennskole-Illustrator.jsx`.
3. Fire .ai-filer havner i `Dokumenter/Pennskole/Illustrator`, med et låst mal-lag og navngitte lag.

Penslene leses fra disken og ligger aldri i dette repoet.

## Filer
- `photoshop/ark/`, `illustrator/ark/`: øvelsesarkene (A4, 300 ppi, gjennomsiktige). Kan også skrives ut.
- `*.src.jsx`: skriptene med vanlig tekst (rediger disse). `*.jsx`: samme med æøå som \u-koder (de som kjøres).
- `lag_ark.py`: lager alle arkene på nytt. `bygg_jsx.py`: lager de kjørbare skriptene fra kildefilene.

## Status
- Photoshop: trinn 2–3 er kjørt én gang på Macen (10 av 11 filer; feilen i 2-4 er rettet etterpå). Trinn 4 og
  den nye importen er ikke kjørt ennå.
- Illustrator: sjekket for syntaksfeil, ikke kjørt.
