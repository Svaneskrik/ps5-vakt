# Miks og master, Samples og Prosessering

Skisse og plan for Studio Kjøtt, 13. desember 2026. Skissene ligger i manualen under **Verktøy**, sammen med «Lever og del». Alle sidene viser eksempeldata. Kildene står i `research_notes/Stems og Dropbox/` (research_mixmaster, research_samples og research_prosessering).

## Felles: hvem trykker i Live

Hver side har valget **«Jeg selv, appen viser»** eller **«Appen styrer Live»**.

Live har ingen funksjoner som andre programmer kan bruke til å eksportere, fryse, bounce eller lagre. Appen kan likevel trykke i menyene og på tastene for deg, via macOS sin tilgjengelighetsfunksjon. Det krever tilgang under Personvern og sikkerhet → Tilgjengelighet, og du bør ikke bruke Mac-en mens den gjør det.

Opptak gjennom maskinvare skjer alltid i sanntid.

## 1. Miks og master

**Oppsettet** (det samme gjelder i Live og Pro Tools):
- Stems går til bussene DRUMS, BASS, MUSIC, VOX og FX.
- Bussene går til et eget MIX BUS-spor med EQ, Wes Audio, metning og eventuelt Splice.
- Master har bare klipper, limiter og målere for LUFS og topp, med referanse-A/B til slutt.
- PRINT-spor tar opp miks og master i sanntid.
- Referansemiksen ligger mutet og brukes til å sjekke at stems summerer riktig.

**Appen gjør dette:**
- Velger buss ut fra ordene i filnavnet (kick, snare, bass, pad, vox). Det den ikke kjenner igjen, havner i MUSIC og merkes.
- Setter trim ut fra målt nivå, rundt −18 dBFS inn i maskinvaren.
- Bygger settet ved å kopiere spor fra en mal du lager selv i Live.
- Navngir versjonene.

**Wes Audio:**
- GCon er bare styring over USB eller nettverk, ikke lyd. Lyden går via External Audio Effect.
- Pluginen og External Audio Effect legges i samme rack, og innstillingene huskes i settet.
- 500-modulene heter _Prometheus, _Hyperion, _Dione, _Rhea, _Mimas, _Pandora og _Phoebe.
- **Sjekkes:** om recall for 500-moduler krever Wes sin egen _Titan-kasse. Er det slik, kan Cranborne 500ADAT kanskje ikke gi recall. Det står ikke sikkert i kildene.

**Lydstyrkemål:**

| Mål | Lydstyrke | Topp |
|---|---|---|
| Strømming | −14 LUFS | maks −1 dBTP |
| Konkurranse | ca. −9 LUFS | maks −1 dBTP |
| Klubb | −8 til −6 LUFS | maks −1 dBTP |

Målene er en rettesnor. Mange mastere lages for musikken, ikke for tallet.

## 2. Samples (Noni Machines)

**Det viktigste vi fant:**
- **Live 12 lagrer merkene (tags) i skjulte XMP-filer** (`Ableton Folder Info/…xmp`) i hver mappe. Appen kan skrive dem selv. Da kan du søke på «F-moll», «Juno» eller «Mørk» rett i Live sin nettleser, i en egen merkegruppe «Noni Machines». Formatet er ikke offisielt dokumentert, men et åpent verktøy (LiveTagger) gjør dette allerede. Det er tryggest å skrive med Live lukket.
- **Live finner ikke toneart i lyd.** Appen må gjøre det selv, eller hente tonearten fra settet til jam-økten. Live merker likevel korte samples automatisk og finner lignende lyder («Show Similar Files») for samples under 60 sekunder.
- **Loops som kuttes på hele takter** får riktig tempo av Live. Appen kan også lage ferdig warpede Live-klipp (`.alc`) og Drum Racks (`.adg`), som begge er gzippet XML.

**Slik er skissen bygget:**
1. Hvor fra: en jam-økt, en mappe med lyder, eller et spor fra et prosjekt.
2. Forslag til kutt på hele takter. Loopene som går best rundt ligger øverst, og lyder du allerede har, blir merket.
3. Merk tone, skala, stemming, tempo og stemning for alle valgte biter samtidig.
4. Filnavn som `NM_Loop_Juno_Fmin_118_pad_01.wav`, sortert i `Noni Machines/Samples/{Loops,OneShots}/<maskin>/`, i tillegg til Drum Racks og klipp.
5. «Finn i biblioteket»: søk som tar hensyn til toneart og til halvt eller dobbelt tempo, og dra resultatet rett inn i Live.

## 3. Prosessering

**Det viktigste vi fant:**
- **Utstyr:** Wes Audio-modulene og Splice-kompressoren står i Cranborne 500ADAT. Da går kjeden trolig over ADAT: RME ADAT ut → Cranborne → modul → ADAT inn. Det må sjekkes i manualen til Cranborne. «Splice MkII» er sannsynligvis Serpent Audio Splice, en kompressor i 1176-stil.
- **Live:** kompressorer, EQ og pedaler settes inn med External Audio Effect. Live kompenserer selv for lydkortets egen forsinkelse. Feltet «Hardware Latency» er bare for det ekstra utstyret legger til.
- **Latens:** Live kan ikke måle latensen gjennom utstyret selv. Appen kan gjøre det. Den sender en klikk gjennom bare kabelen og så gjennom kjeden, og trekker det ene fra det andre. Samme måling gir nivå og fase. Målingen må gjøres på nytt når samplerate eller bufferstørrelse endres.
- **Det mangler et program for dette:** vi fant ikke et eneste Mac-program som spiller en hel mappe med lyder gjennom maskinvare og tar dem opp igjen med riktig latens og hale. Folk etterspør det på Gearspace. Dette er den største muligheten blant alle fire verktøyene.
- **Rundgang:** PRINT-spor skal stå med Monitor av, ellers blir det rundgang.

**Slik er skissen bygget:**
1. Hva skal gjennom: ett spor i Live, en mappe (uten Live), eller parallelt.
2. Lagrede kjeder. Hver kjede har porter, latens, nivå, fase, MIDI-preset og bilde av knappene.
3. Fil-liste med status, og navn som `Kick_01__Pedalbrett__2026-12-13.wav`.
4. Plan med testtone på −20 dBFS først.

## Andre oppsett som kan være verdt det

- **Ta opp maskinene:** hver maskin spilles inn på riktig inngang, med MIDI fra Live, og blir til samples. Inngangene er allerede kartlagt i appen.
- **Arkiver ferdige prosjekter:** samle, frys, stems og miks, og lagre til Dropbox og en ekstra disk.
- **Lag lyd fra en patch:** en patch på Matriarch eller Euro spilles over flere toner og blir til et spillbart instrument (multisample i Sampler).

## Det jeg trenger fra deg

- **Wes Audio:** hvilke moduler du har, og hvilke spor de står i i Cranborne.
- **Splice:** stemmer det at «MK2» er Serpent Splice MkII? Har du én eller to, altså mono eller stereo?
- **Cranborne:** er det 500ADAT? Hvordan er sporene rutet mot ADAT og mot patchbayen?
- **Noni:** er Noni Machines bare navnet på biblioteket ditt, eller noe annet?

## Oppdatering 13.12: 500ADAT uten patching

Lært fra Cranborne-manualen og studionotatene fra oktober/november.

- **I racket:** 2 × Cranborne kanalstripe, 2 × Serpent Splice 500 MkII, WesAudio _Prometheus (EQ) og _Dione (kompressor). Det er seks moduler i åtte plasser. Hvilken modul som står i hvilken plass er ikke kartlagt.
- **Source-bryteren foran:** C.A.S.T. / ANLG / ADAT. Står den på ADAT, får plass n lyd fra RME ADAT ut n, og modulen sender tilbake på ADAT inn n. I Live er det en External Audio Effect, uten noen kabler. På RME er dette kanal 10+n.
- **Chain** sender en plass videre til plassen til høyre. For Dione → Prometheus må Dione derfor stå til venstre.
- **Stereo Link** virker bare på parene 1–2, 3–4, 5–6 og 7–8. To Splice i et slikt par blir én stereokompressor.
- **Hinder 1:** i dag går det bare én ADAT-kabel, fra Cranborne til RME (overlevering 27.10). Uten en optisk kabel fra RME ADAT ut til Cranborne ADAT inn går det ikke.
- **Hinder 2:** plassene tar også inn synthene: 1–2 Prophet-6, 3–4 Matriarch, 5–6 Euro og 7–8 Juno/TR. Når en plass står på ADAT, er synthen dens stille.
- **Klokka er allerede riktig:** Cranborne er master på 48 kHz.
- **Skissene er oppdatert:**
  - **Prosessering:** kjeder for Splice, Dione → Prometheus, kanalstripe og pedalbrett. I racket kan du trykke på hver plass for å si hva som står der. Det står også hva som må sjekkes først.
  - **Miks og master:** bussene og pluginene følger DAW-oppsettet ditt (Pro-Q 4, Flow + Console 1 sist, smart:comp 2 ducking, versjonsfiler med LES MEG).
  - **Samples:** materialet går inn i Noni Loop Finder og bruker toneart fra Noni Key.

## Fireface UC ↔ 500ADAT: ADAT-budsjettet

Kilde: begge manualene (RME Fireface UC kap. 24.1, 37.4; Cranborne 500ADAT s. 22).

- **Fireface UC** har én ADAT inn og én ADAT ut over TOSLINK. Det gir 8 kanaler hver vei på 44,1/48 kHz, 4 på 96 kHz (S/MUX) og 2 på 192 kHz.
- I TotalMix kommer ADAT inn på In 11–18, og ADAT ut er AS 1–8. Den optiske utgangen kan være ADAT eller SPDIF, ikke begge.
- **500ADAT** har 2 ADAT inn og 2 ADAT ut. På 48 kHz brukes bare port 1 (plass 1–8). Port 2 trengs bare for S/MUX på 96 kHz og høyere. UC har bare én port, så på 96 kHz får du bare plass 1–4. Bli på 48 kHz.
- **Plass n = ADAT-kanal n begge veier.** Hver plass tar *enten* opp synthen sin (Source ANLG) *eller* prosesserer lyd fra Live (Source ADAT). Det finnes ikke flere kanaler enn 8 hver vei.
- **Chain** går fra en plass til plassen til høyre. Det fungerer for mono. En stereomodul på to plasser (V/H) kan ikke chaines videre til en annen stereomodul, fordi venstre da ville gått inn i høyre. Dione → Prometheus må derfor gå innom Live mellom modulene, og det bruker 4 av 8 kanaler.
- Om _Dione og _Prometheus er stereo og to plasser brede hver, er alle 8 plassene fulle. Det er ikke bekreftet.
- Latens: RME sin digitale vei er ca. 3 samples. Det meste av forsinkelsen kommer fra AD/DA i 500ADAT og bufferen i Live, og den måles med en testtone.

## SSL autoBUS → WesAudio _Dione (13.12)

Kilder:
- SSL autoBUS: [brukerveiledning](https://support.solidstatelogic.com/hc/en-gb/articles/33073500920861-SSL-autoBUS-User-Guide), [lansering](https://solidstatelogic.com/media/solid-state-logic-announces-launch-of-autoseries), [omtale](https://weraveyou.com/2026/02/ssl-autoseries-review/)
- _Dione: [produktside](https://wesaudio.com/product/_dione/), [manual](https://wesaudio.com/uploads/manuals/WesAudio_dione_manual.pdf)
- Disse vertene er sperret i denne økta. Manualene er derfor ikke lest direkte, bare via søkesammendrag.

**autoBUS**
- autoSeries ble lansert 8.1.2026 av SSL sammen med sonible. Den er modellert etter bus-kompressoren i SSL 4000 G.
- LEARN analyserer 10 s lyd. Du velger PROFILE (Full Mix, Drum, Guitar, Vocal-buss …) og STYLE (Soft/Neutral/Strong).
- AUTO/SET bruker analysen. Inngang, utgang og sidechain er ikke med i forslaget.
- Kontroller: Threshold +10 til −20 dB, Ratio 1,5–10:1, Attack, Release (inkl. Auto), Make-up, sidechain-HPF og Mix.

**_Dione**
- Stereo VCA-buskompressor (THAT 2181) i ng500-format, med GCon-recall.
- Ratio 1,5 / 2 / 4 / 10. Attack 0,1 / 0,3 / 1 / 3 / 10 / 30 ms. Release 0,1 / 0,3 / 0,6 / 0,9 / 1,2 s eller Auto.
- Sidechain-HPF 60 / 90 / 150 Hz.
- Ikke funnet: hvor mange plasser den er bred, og om den har mix.

**Overføring**
- Ratio, attack, release og HPF kopieres til nærmeste trinn.
- Threshold kopieres ikke. Analog dBu og digital dBFS har ulik skala. I stedet spilles de samme 10 s gjennom Dione, og threshold justeres til dempingen er lik autoBUS.
- Make-up justeres til lik loudness, så A/B blir ærlig.
- Mix under 100 %: bruk Dry/Wet på External Audio Effect i Live.

**Må testes i studio**
- Kan Live lese autoBUS-parametrene (Configure)?
- Har autoBUS faste trinn?
- Hvordan er Dione koblet for recall?

**I manualen**
- Ny side «Sjekk i studio» med 24 punkter, lagret med haker.
- Nytt steg «Fra autoBUS til Dione» i Miks og master.

### Lest direkte 13.12 (Wes-manualene)

**_Dione** (manual rev4)
- Stereo VCA-kompressor, «true stereo» med summert sidechain, så den kan ikke kjøres som dual mono.
- Størrelse: 76 × 133 × 158 mm, altså to 500-plasser.
- Threshold −20 til +20 dB, trinnløs. Make-up 0–20 dB.
- Mix (wet/dry) og THD (av/MED/HIGH).
- Ratio 1,5/2/4/10. Attack 0,1/0,3/1/3/10/30 ms. Release 0,1/0,3/0,6/0,9/1,2 s/Auto.
- SC-filter av/60/90/150 Hz/T1/T2.
- A/B-minne, Host Side Chain via USB og analog GR-meter.
- Plugin i VST2/VST3/AU/AAX, der alle parametere kan automatiseres. Recall går via USB foran, eller via _TITAN. 500ADAT er ikke en _TITAN, så det blir USB.

**_Prometheus**
- Passiv EQ i Pultec-stil, med stereo, dual mono og M/S.
- Størrelse: 76 mm, altså to plasser.
- LF boost/cut på 20/30/60/100/120/250 Hz.
- HF boost på 2/3/4/5/8/10/12/16 kHz med Q.
- HF cut på 4/8/12/20 kHz.
- THD og plugin-recall.

**Rettelser**
- Racket er fullt: Dione 2 + Prometheus 2 + Splice 2 + kanalstriper 2 = 8.
- Mix under 100 % gjøres på Dione, ikke med Dry/Wet i Live.

SSL-sida (support.solidstatelogic.com) svarer 403 til automatiske henting. Derfor er autoBUS-veiledningen fortsatt bare lest via søk.

### SSL autoBUS-manualen lest (PDF fra Henrik, v1.0.17, januar 2026)

- **AI-en foreslår bare** Ratio, Threshold (+10 til −20 dB), Make-up, Attack og Release.
- **Ikke med i forslaget:** INPUT, OUTPUT, EXT S/C, S/C HPF og MIX. Disse velger man selv.
- **AI-knappene:**
  - LEARN analyserer 10 s og lagrer analysen.
  - AUTO setter forslaget straks analysen er ferdig.
  - SET setter forslaget når du trykker.
  - Audition lar deg høre forslaget før du trykker SET.
  - RESET setter alt til minst mulig effekt.
- **STYLE og PROFILE** kan byttes etter LEARN uten å analysere på nytt. Navnene står bare i et skjermbilde i manualen, så de må sjekkes i pluginen.
- **Måling:** GR-meter i SSL-stil og GR-graf over tid.
- **Annet:**
  - Grønne ringer viser hvor du har flyttet deg bort fra forslaget.
  - A/B, Undo og HQ/ECO.
  - Testet i Ableton Live 11 og nyere.
- **Står ikke i manualen:** om Ratio, Attack og Release har faste trinn. Det sjekkes i studio.
- **Rettet i manualen:** Mix og sidechain-filter i tabellen står nå som «ikke foreslått». De er ditt valg, også på Dione.

### AI-EQ → Pultec → Prometheus (13.12)

- **Ingen AI-Pultec funnet.** De nærmeste AI-EQ-ene er SSL autoEQ (4000 E-modell, profil og stil Neutral/Warm/Bright, Intensity 0–200 %) og sonible smart:EQ 4, som Henrik allerede har. Henrik har også Pultec-plugins uten AI.
- **Fremgangsmåte:**
  1. smart:EQ 4 lager en kurve.
  2. Appen måler kurven med rosa støy.
  3. Appen finner den Pultec-innstillingen som ligger nærmest.
  4. Frekvensene kopieres til Prometheus.
  5. Gain og nivå måles gjennom maskinen.
- **Frekvenser:**
  - Pultec EQP-1A: LF 20/30/60/100 Hz, HF-løft 3/4/5/8/10/12/16 kHz, HF-kutt 5/10/20 kHz.
  - Prometheus: LF 20/30/60/100/120/250 Hz, HF-løft 2–16 kHz med Q, HF-kutt 4/8/12/20 kHz.
- **Begrensning:** bare brede trekk kan overføres, ikke smale hakk.
- **Rettet samme dag:** Pultec-leddet er tatt ut.
  - Appen oversetter kurven fra smart:EQ 4 rett til knappene i Wes Prometheus-pluginen.
  - Den måler med rosa støy gjennom maskinen via ADAT og justerer til kurvene ligger nærmest hverandre.
  - Pultec-pluginen kan fortsatt brukes til å høre et grovt forslag uten maskinen.

### Ozone Vintage + smart:EQ 4 → Prometheus, med blindtest (13.12)

- **Ozone 10** har Vintage-modus i Master Assistant. Den stiller Vintage EQ, som er en Pultec EQP-1A/MEQ-5, sammen med Vintage Compressor og Vintage Limiter. Henrik tror han har Advanced. Det sjekkes i studio.
- **Enighet:**
  - Begge AI-ene lytter på det samme partiet.
  - Appen måler Vintage EQ (alene) og smart:EQ 4 med rosa støy.
  - Per område (bass, lav-mellom, presence, luft) gjelder:
    - Begge går samme vei: det minste av de to brukes.
    - Ellers: flatt.
  - Resultatet tilpasses Prometheus-pluginen gjennom maskinen.
- **Blindtest:**
  - Fire filer tas opp gjennom maskinen:
    - Prometheus stilt fra bare Ozone.
    - Prometheus stilt fra bare smart:EQ 4.
    - Prometheus stilt fra det de er enige om.
    - Uten EQ.
  - Filene har tilfeldige navn og like høyt nivå. Henrik velger best, og valget logges per låt, så den beste veien kan bli standard.
- **Antakelse (ikke testet):** de to blir mest enige om bass og luft, siden smart:EQ 4 retter opp problemer og Ozone Vintage farger lyden.

Kilder: [iZotope: Master Assistant](https://new.izotope.com/en/learn/how-to-use-master-assistant-in-ozone.html), [iZotope: Vintage-moduler](https://www.izotope.com/en/learn/4-uses-for-ozones-vintage-modules.html)
- **Blindtest autoBUS mot Dione (13.12):**
  - Her trengs ingen enighet mellom to AI-er, fordi autoBUS og Dione har samme oppbygning.
  - Testen viser i stedet om maskinen gir noe pluginen ikke gir. Tre filer, like høye og med tilfeldige navn:
    - autoBUS
    - Dione med de samme innstillingene
    - Dione med THD MED

### Plugin-skann av den andre Mac-en (13.12)

Nytt punkt på «Sjekk i studio»:
1. Kjør én Terminal-linje på hver Mac. Den lister AU, VST3, VST og AAX, både i /Library og i ~/Library, til en fil på skrivebordet. Den endrer ingenting.
2. Legg listene i Dropbox: Studio kjøtt/plugins.
3. Claude sammenligner listene og lager en nedlastingsliste for den nye Mac-en, med lenke og lisenstype.

## Gjennomgang 23.12.2026: ny studio-Mac og nytt siden 13.12

- **Mac Studio (M5 Max)** er nå fast i studio. Den gamle Mac-en er bare innom.
- **Plugin-skannet av den gamle Mac-en** lå i Dropbox fra 14.12 (gammel-mac-plugins.txt). Manualen har fått siden «Ny studio-Mac». Den gir rekkefølgen: grunnmur, så butikk-appene, så miks/master, synther, resten, egne Noni-bygg og Claude/MCP. Hver plugin står under appen den trolig hentes fra.
- **Skannet viser også:**
  - autoBUS, smart:EQ 4, _dione og _prometheus er installert. De to Wes-pluginene finnes bare som AU.
  - Ozone 10 har egne Impact-, Stabilizer- og Vintage EQ-plugins, så det er trolig Advanced.
- **Ableton Live 12.4.17** (10.12.2026) retter at noen AU-plugins ikke startet. Det er lagt inn i sjekklista ved Wes-pluginene. Kilde: https://www.ableton.com/en/release-notes/live-12/
- **Ableton MCP:** Du brukte uisato-forken (port 9879, slot 3). Den må flyttes til den nye Mac-en. Det finnes nyere MCP-er som lar Claude kjøre Python mot hele Live-objektmodellen (ableton-live-mcp på PyPI). De er ikke prøvd.
- **Claude Code:** Remote Control kan starte økter på egen Mac fra mobilen. Det står i notatet fra 14.12 i Dropbox, med kilder på code.claude.com.
- **Ingenting nytt fra SSL/sonible eller WesAudio** siden 13.12.
