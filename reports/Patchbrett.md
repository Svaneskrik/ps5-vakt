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

## Tanker videre
1. ~~**Kjente kontakter.**~~ Gjort i versjon 2.
   Opprinnelig: Legg inn hvor hver kontakt sitter og hva den heter (inn/ut) for hver modul. Kablene fester seg da til riktig kontakt, lista kan si «Plaits OUT → Magneto IN L», og ut kan ikke kobles til ut.
2. **Knapper.** Lagre knappestillinger per patch (som en prikk eller vinkel på knappen), så en patch kan gjenskapes.
3. ~~**Lagring på nett.**~~ Gjort i versjon 2.
   Opprinnelig: Patcher i artifactens database, så de følger deg fra mobil til Mac og kan deles.
4. **Moduler i appen.** Flytt moduler, bytt kasse og legg til nye fra ModularGrid. Samme oppsett som i manualen.
5. **Notater og lyd.** Et kort notat og et lydopptak per patch.
6. **Inne i manualen.** Når dette sitter, kan manualen vise patchene som bilder under hver modul.
