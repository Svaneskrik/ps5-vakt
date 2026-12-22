# Pennskole for Photoshop (trinn 2 og 3)

## Bruk på Macen
1. Kopier mappen `photoshop/` til Macen. `Pennskole.jsx` og mappen `ark/` må ligge sammen.
2. I Photoshop: **Fil → Skript → Bla gjennom …** og velg `Pennskole.jsx`. En meny åpnes.
3. **1. Lag øvelsesfilene**: lager 11 PSD-filer i `Dokumenter/Pennskole`. Filer som finnes fra før blir ikke overskrevet.
4. **2. Importer startfem fra BIBLIOTEK**: henter fem True Grit-sett fra `/Volumes/BIBLIOTEK/True Grit/Adobe`
   (The Rusty Nib, GrainShader, MixedGrit, BeatTones, KolorMarc). Navnene på penslene lagres i
   `Dokumenter/Pennskole/startfem.txt`, så samme sett ikke importeres to ganger.
5. **Åpne øvelsen**: velg øvelse og pensel, og fila åpnes med penselverktøyet og penselen valgt.

Penslene leses fra disken og ligger aldri i dette repoet.

## Filer
- `photoshop/ark/*.png`: øvelsesarkene (A4, 300 ppi, gjennomsiktige). Kan også skrives ut.
- `photoshop/Pennskole.src.jsx`: skriptet med vanlig tekst (rediger denne).
- `photoshop/Pennskole.jsx`: samme skript med æøå som \u-koder (den som kjøres).
- `lag_ark.py`: lager arkene på nytt. `bygg_jsx.py`: lager `Pennskole.jsx` fra kildefilen.

## Ikke testet ennå
Skriptet er sjekket for syntaksfeil, og valget av .abr-filer er testet mot settnavnene. Det er ikke kjørt i Photoshop.
