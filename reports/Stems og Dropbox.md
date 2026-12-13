# Lag stems og send til Dropbox

Skisse og plan for Studio Kjøtt, 13. desember 2026. Skissen ligger i manualen under **Lag musikk → Lever og del** (eksempeldata, knappene gjør ingenting ennå). Kildene står i `research_notes/Stems og Dropbox/`.

## Det viktigste vi fant

1. **Live kan ikke fjernstyres til å eksportere, fryse eller bounce.** Lives API (Python remote scripts og Max for Live) har ingen funksjoner for eksport, frys, bounce eller lagring, og Live har ingen kommandolinje utover å åpne et sett. Appen må derfor gjøre alt rundt, og du trykker selv der Live krever det. Menyvalgene kan trykkes av appen via macOS sin tilgjengelighetsfunksjon. Det er mulig, men skjørt, og blir et valg du slår på selv.
2. **Collect All and Save kan appen gjøre selv,** uten å åpne Live. .als-fila er gzippet XML, og hver lydfil er en `FileRef` med `RelativePath`, `RelativePathType` og `Path`. Appen kopierer filene til `Samples/Imported` og skriver om stiene. Det finnes et ferdig verktøy som gjør det samme (abletoolz, åpen kildekode, oppdatert november 2026) som vi kan lære av.
3. **Live 12.2 og nyere har Bounce to New Track og Bounce Track in Place.** Det er de riktige knappene når noen ikke har pluginene dine. Frosne spor spiller uten pluginen, men kan ikke tines hos mottakeren. Collect All and Save tar aldri med plugins.
4. **Stems har faste regler som de fleste følger:**
   - Alle filene starter i takt 1, er like lange og har hale.
   - Formatet er WAV i 24-bit med prosjektets rate.
   - Limiteren på master skal av.
   - En referansemiks og en LES-MEG-fil følger med.
   - Merk at «Include Return and Master Effects» i Live kjører hver stem gjennom master alene. Da summerer stemsene ikke lenger til miksen.
5. **Dropbox mellom to Mac-er går bra med tre fallgruver:**
   - Filer kan bli «bare på nett» når disken er full.
   - Konfliktkopier lages hvis settet er åpent begge steder.
   - Pakker og User Library må være like på begge Mac-ene.
6. **Døde tjenester:** Splice Studio, Blend og Endlesss er lagt ned. Dropbox Replay (kommentarer på tidslinjen) og Audiomovers lever og brukes mye. Live støtter ikke DAWproject-formatet.

## Skissen

**Lag stems** har fem steg:
1. **Hvem er de til?** Velg mellom miksing, mastering/sync, samarbeid og arkiv.
2. **Før du eksporterer.** Appen leser settet og sier fra om:
   - maskinspor som må tas opp som lyd først, med varsel om at TR-1000 og Juno deler inngang 17–18;
   - limiter på Main;
   - rate og lengde.
3. **Navn og mappe.** Et navnemønster med forhåndsvisning av filnavnene.
4. **Eksporter.** Appen åpner eksportvinduet, du trykker Export. Appen kan eventuelt trykke for deg.
5. **Sjekk.** Appen kontrollerer:
   - at alle filene er like lange;
   - topp over −1 dBTP;
   - tomme stems;
   - at stemsene summerer til referansemiksen.

**Send til Dropbox** har fire steg:
1. **Hvor?** Min andre Mac eller en delt mappe. Hver delt mappe husker hvem den er delt med og hvilke plugins de har.
2. **Hvordan?**
   - Jobbe videre selv: samle alt.
   - Dele med noen: samle alt og gjøre om til lyd det mottakeren ikke kan åpne.
   - Bare lyd.
3. **Kan de åpne det?** Én rad per spor, med plugin, om mottakeren har den, og hva som gjøres. Retur-spor kan ikke fryses, så der legges klangen ved som lyd.
4. **Dette skjer.** Steg merket «Appen» eller «Du i Live». Appen jobber alltid på en kopi, og originalen røres ikke.

## Slik bygges det

| Del | Hvordan | Vanskelighet |
|---|---|---|
| Lese settet (spor, plugins, maskiner, tempo, lengde, master-kjede) | Utvide `alscore.js` | Lett |
| Samle lydfiler | Kopiere filer og skrive om `FileRef` på en kopi | Middels |
| Kopi av settet med nytt navn | Filkopi | Lett |
| Åpne settet og eksportvinduet | `open -a "Ableton Live 12 Suite"` + valgfritt tastetrykk | Middels, krever tilgang |
| Følge med på eksportmappa, gi nytt navn | Lese mappa på nytt til filene står stille | Lett |
| Sjekke stems (lengde, topp, stille, sum) | Lese WAV i appen | Middels |
| Finne Dropbox-mappa | `~/Library/CloudStorage/Dropbox` | Lett |
| Se om filer bare ligger på nett | `stat -f %Xf` (flagget «dataless») | Lett |
| Vite når opplastingen er ferdig | Ikke mulig lokalt uten Dropbox sitt API. Første versjon sier «kopiert, Dropbox laster opp» | Åpent spørsmål |
| Plugin-liste per mottaker | En fil i den delte mappa som den andre appen skriver, eller lime inn liste | Middels |
| Sjekke ut / inn mellom dine to Mac-er | Felles lagring i appen (begge Mac-ene ser samme data) | Lett |

## Nye muligheter

1. **Plugin-sjekk mot mottakeren.** Den andre Mac-en eller samarbeidspartneren legger plugin-lista si i den delte mappa, og appen ser før du sender hva som må gjøres om til lyd.
2. **Sjekk ut og sjekk inn mellom de to Mac-ene,** så du aldri får konfliktkopier, og appen nekter å åpne et prosjekt som ikke er ferdig synket.
3. **Øyeblikksbilde ved hver sending:** kopi av settet, en rask bounce av miksen og et notat. Det dekker det Splice Studio gjorde.
4. **LES-MEG og recall-pakke:** tempo, takt, rate, plugins per spor, patcher på maskinene og master-kjeden, skrevet automatisk.
5. **Ta opp maskinene først** som et eget steg med sjekkliste og riktige innganger (de er allerede kartlagt i appen).
6. **Leveranseprofiler per mottaker** (f.eks. masteringstudioets krav), som huskes.
7. **Pro Tools-økt fra stems.** Avid har et skript-grensesnitt (PTSL) som kan lage en økt og importere lyd. Det passer deg som bruker begge.
8. **Delelenke med stem-spiller** (mute og solo per stem i nettleseren), eller send rett til Dropbox Replay for kommentarer.
9. **Arkivere ferdige prosjekter:** samle, frys, stems og miks, zip til Dropbox og en ekstra disk.
10. **Live 12.3 Stem Separation** som nødløsning for gamle prosjekter der plugin eller maskin er borte. Den skal merkes tydelig, siden kvaliteten er lavere enn ekte stems.

## Spørsmål til deg

- Skal appen få lov til å trykke i Live for deg (tilgjengelighet), eller vil du heller trykke selv med appen som guide?
- Har den andre Mac-en de samme pluginene og pakkene? Kjører den også denne appen? Da kan plugin-sjekken bli automatisk.
- Hvilke delte mapper og personer skal inn først?
- Skal stems lages i 48 kHz alltid, eller i prosjektets rate?

## Hvor sikkert dette er

Ableton sine egne sider og Dropbox sin hjelp kunne ikke åpnes herfra. Opplysningene derfra kommer fra søkeresultater som peker på disse sidene. Lenkene står i notatene. Koden til verktøyene på GitHub er lest direkte. Det som er merket [UNVERIFIED] i notatene, særlig nøyaktige navn i eksportvinduet, må sjekkes i Live på mandag.
