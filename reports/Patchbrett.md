# Patchbrett

Egen app: https://claude.ai/artifact/4GUimVzYJcN6fWDGbnSBcU (kildekode i `patchbrett/`).

## Kassene
- Intellijel 7U Performance Case 104 HP: 1U-rad, så to 3U-rader.
- Intellijel 4U Palette 62 HP: 1U-rad og én 3U-rad.
- Moduler og plassering er et utkast. ES-9 får ikke plass (279 HP moduler mot 270 HP i 3U-radene).
- Den ekstra 7U-kassa er fjernet fra manualen, planleggeren og 3D-rommet.

## Slik virker det nå
- Trykk på en kontakt og så på en annen, så kommer det en kabel. Fargen bytter automatisk, eller du velger den nederst.
- Trykk på en kabel for å bytte farge eller fjerne den. ↶ angrer.
- Telleren nederst åpner kabellista. ⋯ gir ny patch, kopi, nytt navn og sletting.
- Patcher lagres i nettleseren.

## Nytt i versjon 2
- Alle 20 moduler har kontaktene sine lagt inn, til sammen 228, hver med navn og retning (inn eller ut). Kontaktene ble funnet automatisk i panelbildene (`jcand.py`), så gått gjennom og navngitt for hånd (`jackdata.py`, `kontakter.json`).
- Kablene fester seg til nærmeste kontakt. Når du har valgt den første kontakten, lyser de kontaktene du kan koble til.
- Ut til ut og inn til inn går ikke, og en inngang tar bare én kabel. En utgang kan ta flere, som med stackable-kabler.
- Lista viser kontaktnavn, for eksempel «Plaits Out → Filter 8 Inn».
- Patchene lagres på kontoen din og følger deg mellom mobil og Mac. Skyen øverst lyser når de er lagret. De ligger i en privat del av databasen som verken eiere eller redaktører kan lese.
- Usikre navn: Maths' nederste rad (EOR, unity, OR, EOC) og ONAs midtre rad er gjettet ut fra panelet. ES-9 står utenfor kassene og vises ikke.

## Nytt i versjon 3: signallogikk
Hver kontakt har en signaltype: lyd, tonehøyde (V/Oct), CV, gate/trigger, FM, sync, eller «tar alt» (ES-9, Four Play). Typene står i `jackdata.py`.

| Ut \ Inn | Lyd | V/Oct | CV | Gate | FM | Sync |
|---|---|---|---|---|---|---|
| Lyd | lyser | stopp | uvanlig | stopp | lyser | lyser |
| V/Oct | stopp | lyser | uvanlig | stopp | uvanlig | stopp |
| CV | stopp | uvanlig | lyser | stopp | lyser | stopp |
| Gate | stopp | stopp | stopp | lyser | stopp | uvanlig |

- **Lyser:** kontakten lyser når du har valgt den første enden.
- **Uvanlig:** koblingen går an, og appen sier at den er uvanlig.
- **Stopp:** appen nekter og forklarer hvorfor, for eksempel «En gate inn i en lydinngang gir bare et klikk» eller «Gå via en envelope».
- Utganger som kan være flere ting, telles med alle typene sine: Pamela's (gate eller CV), Marbles X (V/Oct og CV), ONA (lyd eller LFO; midtraden er to komplekse og to sub-utganger, rettet etter ModularGrid) og Four Play (det som går inn).

## Tanker videre
1. ~~**Kjente kontakter.**~~ Gjort i versjon 2.
   Opprinnelig: Legg inn hvor hver kontakt sitter og hva den heter (inn/ut) for hver modul. Kablene fester seg da til riktig kontakt, lista kan si «Plaits OUT → Magneto IN L», og ut kan ikke kobles til ut.
2. **Knapper.** Lagre knappestillinger per patch (som en prikk eller vinkel på knappen), så en patch kan gjenskapes.
3. ~~**Lagring på nett.**~~ Gjort i versjon 2.
   Opprinnelig: Patcher i artifactens database, så de følger deg fra mobil til Mac og kan deles.
4. **Moduler i appen.** Flytt moduler, bytt kasse og legg til nye fra ModularGrid. Samme oppsett som i manualen.
5. **Notater og lyd.** Et kort notat og et lydopptak per patch.
6. **Inne i manualen.** Når dette sitter, kan manualen vise patchene som bilder under hver modul.
