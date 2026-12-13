# Wacom Intuos Pro M (Pro Pen 2) på Mac – research

_Status: desember 2026. Grunnlag for en læringsapp og verktøy som gjør jobben enklere._

## 1. Hvilken maskinvare det er

| | |
|---|---|
| Modell | Intuos Pro Medium, **PTH-660** (2017-generasjonen) |
| Penn | **Pro Pen 2**: 8192 trykknivåer, tilt (±60°), 2 knapper på sylinderen, viskelær bak. Batterifri. |
| Tablett | 8 **ExpressKeys** + **Touch Ring** med midtknapp (4 moduser, LED viser aktiv modus), multi-touch-flate, USB-C og Bluetooth |
| Etterfølger | Intuos Pro 2025 (Pro Pen 3, 10 taster og 2 dialer på M). Pro Pen 2 virker også med den nye. Bra å vite hvis appen skal støtte begge. |

## 2. Manual og oppsett på Mac

- **Offisiell brukerhjelp for PTH-660:** https://101.wacom.com/UserHelp/en/TOC/PTH-660TOC.html
- **Funksjonsoversikt:** https://101.wacom.com/UserHelp/en/Features_IntuosPro2.htm
- **Kom i gang (driver):** https://www.wacom.com/en-us/getting-started/wacom-intuos-pro

Viktig på macOS:
1. Installer driveren fra wacom.com. **macOS 26 Tahoe krever driver 6.4.11 eller nyere.** Sjekk at PTH-660 står på listen (forrige modell, PTH-651, er tatt ut av støtten).
2. **Tillatelser** (Personvern og sikkerhet): Tilgjengelighet (com.wacom / IOManager), Filer og mapper, og Automatisering. Wacom sier dette må gjøres **innen 30 minutter** etter installasjon, ellers må driveren installeres på nytt.
   Kilde: https://support.wacom.com/hc/en-us/articles/34849924621975
3. **Wacom Center** brukes til innstillinger for penn, ExpressKeys, Touch Ring og touch, kalibrering og **innstillinger per app**.
4. Bluetooth: slå på med knappen på siden og velg «Bluetooth Intuos Pro» på Macen. 2017-modellen er kjent for å miste tilkoblingen etter dvale.

## 3. Tutorials og øvelser

- Wacom, 7 øvelser for hånd-øye-koordinasjon: https://community.wacom.com/en-de/learn/7-hand-eye-coordination-exercises-for-artists
- Wacom, 10 enkle tegneøvelser: https://wacom.com/en-mx/discover/draw/digital-sketch-and-draw
- Oppsett for grafiske designere: https://community.wacom.com/en-us/the-best-wacom-tablet-setup-for-graphic-designers-with-tutorial
- LinkedIn Learning, «Wacom Essential Training» (bruker Intuos Pro, har «tablet calisthenics»)
- Skillshare, «Wacom Beginner's Guide: Drawing Smooth Lines»

**Den største terskelen for nybegynnere** er at du ser på skjermen mens hånden er på tavlen, og at tavlen bruker *absolutt* posisjonering (penn-modus) i stedet for relativ (mus-modus). De fleste kursene trener nettopp dette. Det er hovedgrunnen til at en læringsapp gir mening.

## 4. «Vibbekoding»: hva du kan programmere mot

### A. Nettleser (raskest å lage og iterere på)
`PointerEvent` gir `pointerType === "pen"`, `pressure` (0–1), `tiltX`/`tiltY`, `buttons` (sylinderknapp, viskelær) og `getCoalescedEvents()` for jevne streker.
- Wacoms eget eksempel (MIT-lisens): https://github.com/Wacom-Developer/wacom-device-kit-web
- MDN: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events
- ⚠️ Støtten varierer mellom Safari, Chrome og Firefox på Mac. **Første versjon av appen må teste dette på din maskin.**

### B. Native macOS (Swift)
- Pennen: `NSEvent` med `pressure`, `tilt`, `rotation` og proximity-hendelser (penn vs. viskelær, hver penns serienummer).
- ExpressKeys og Touch Ring: Wacoms **Driver Request Interface** (Apple Events og NSDistributedNotifications) kan lese og overta tavlekontrollene.
  - https://github.com/Wacom-Developer/wacom-device-kit-macos-tablet-controls
  - https://github.com/Wacom-Developer/wacom-device-kit-macos-scribble-demo
  - Dokumentasjon: https://developer-docs.wacom.com/docs/icbt/macos/dri/dri-basics/
- Touch: Wacoms Multi-Touch-rammeverk (separat fra penn-API-et).

### C. Triks som virker overalt, også i nettleseren
ExpressKeys og Touch Ring er **usynlige for nettlesere**. Men i Wacom Center kan de settes til å sende tastetrykk (for eksempel F13–F19 eller ⌃⌥⌘+tall) **bare når en bestemt app er aktiv**. Da kan vår egen app lytte etter disse tastene. Slik får vi «ekte» tavlekontroll uten native kode.

### D. Åpen kildekode å lære av
- MockTab (Cyzor/tablet-driver): native macOS-driver med trykkurve-editor, knappemapping og innstillinger per app. GPL-3.
- OpenTabletDriver: driver på tvers av plattformer.

## 5. App-ideer

### Læringsapp («Pennskole»)
1. **Leksjon 0: Sjekk utstyret.** Viser live trykk, tilt, knapper og hover, og hvilke verdier nettleseren faktisk får.
2. **Penn- vs. mus-modus:** øvelser med absolutt posisjonering (treff målet uten å se på hånden).
3. **Trykkontroll:** hold trykket innenfor et målbånd (lett, middels, hardt). Gir poeng og viser fremgang.
4. **Linjeøvelser:** rette linjer, ellipser, «ghosting» og sporing. Måler skjelving, avvik og hastighet.
5. **Tilt og sylinderknapper.**
6. **ExpressKey- og Touch Ring-trening:** et lite spill der du må bruke riktig tast i riktig øyeblikk (bruker trikset i 4C).
7. Fremgangslogg over tid.

### Effektivisering
- **Hurtigtast-HUD:** ExpressKeys har ingen etiketter. Et lite overlegg på skjermen viser hva tastene gjør i appen som er aktiv nå, og hvilken modus Touch Ring står i.
- **Trykkurve-finner:** måler ditt naturlige trykk og anbefaler innstillinger for «Tip Feel».
- **Profilgenerator:** foreslår ExpressKey-oppsett for appene du faktisk bruker (Photoshop, Figma, en DAW …) og eksporterer en jukselapp.
- **Backup og versjonering** av Wacom-innstillingene.
- **Penn i stedet for mus** i vanlig kontorarbeid (forebygge musearm), med touch-gester.
