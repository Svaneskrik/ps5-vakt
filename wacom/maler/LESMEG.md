# Øvelsesfiler for Photoshop (Pennskole trinn 2 og 3)

## Bruk på Macen
1. Kopier mappen `photoshop/` til Macen. `Lag-ovingsfiler.jsx` og mappen `ark/` må ligge sammen.
2. I Photoshop: **Fil → Skript → Bla gjennom …** og velg `Lag-ovingsfiler.jsx`.
3. Skriptet lager 11 PSD-filer i `Dokumenter/Pennskole` og åpner den første. Filer som finnes fra før blir ikke overskrevet.

Hver fil har et låst lag «Mal» med oppgaven øverst og ferdige tegnelag (opasitet, Multiply og klippemaske er satt).

## Filer
- `photoshop/ark/*.png`: øvelsesarkene (A4, 300 ppi, gjennomsiktige). Kan også skrives ut.
- `photoshop/Lag-ovingsfiler.src.jsx`: skriptet med vanlig tekst (rediger denne).
- `photoshop/Lag-ovingsfiler.jsx`: samme skript med æøå som \u-koder (den som kjøres).
- `lag_ark.py`: lager arkene på nytt (`python3 wacom/maler/lag_ark.py`).
- `bygg_jsx.py`: lager `Lag-ovingsfiler.jsx` fra kildefilen.

## Ikke testet ennå
Skriptet er sjekket for syntaksfeil, men ikke kjørt i Photoshop. Første kjøring er testen.
