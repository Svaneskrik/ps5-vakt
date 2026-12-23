# Plugins som skal inn på Mac Studio (M5 Max)

Det finnes ingen skanning av den nye Mac-en ennå, så dette er hele lista fra den gamle Mac-en (skannet 14.12.2026, `gammel-mac-plugins.txt` i Dropbox). Den er sortert etter appen du henter fra. Det du allerede har installert, kan du hoppe over.

For en ekte «mangler»-liste: kjør denne linjen i Terminal på Mac Studio og legg fila i Dropbox, så sammenligner jeg de to Mac-ene:

```
for d in /Library/Audio/Plug-Ins/{Components,VST3,VST} ~/Library/Audio/Plug-Ins/{Components,VST3,VST} "/Library/Application Support/Avid/Audio/Plug-Ins"; do ls "$d" 2>/dev/null | sed "s|^|$d/|"; done > ~/Desktop/plugins-$(scutil --get ComputerName).txt
```

## 1. Grunnmur

- [ ] **Ableton Live 12 Suite, siste versjon (12.4.17 kom 10.12)** — Retter at noen AU-plugins ikke startet. Viktig her: Dione og Prometheus ligger bare som AU på den gamle Mac-en.
- [ ] **Fireface USB Settings og TotalMix fra rme-audio.de** — Velg driveren for Apple Silicon. Sett Optical = ADAT og Clock Source = Optical In som før.
- [ ] **iLok License Manager** — Logg inn og flytt lisenser som ligger på den gamle Mac-en (ikke på en iLok-pinne) over til den nye.
- [ ] **Dropbox, og hent ~/KODEPROSJEKTER fra Backup KODEPROSJEKTER** — Der ligger Noni-koden, Loop Finder, liveoppsett og DAW-oppsett.
- [ ] **SoundID Reference (app og plugin)** — Rommålingen kan følge med kontoen, men mål på nytt hvis høyttalerne er flyttet.
- [ ] **Softube Central, så Console 1 og Flow** — Console 1-kontrollerne trenger Softube Central og Console 1-programmet.
- [ ] **Elgato Stream Deck, Logi Options+ og SoundFlow** — Det samme du hadde på den gamle Mac-en.

## 2. Butikk-apper (logg inn, installer det du eier)

- [ ] **Native Access** — Kontakt 8 og Komplete Kontrol. Kontakt 7 trengs bare for gamle prosjekter.
- [ ] **iZotope Product Portal** — Ozone 10 (trolig Advanced), Neutron 4, Nectar 3, RX 10, Insight 2, Relay, Neoverb, Ozone Imager 2 og Audiolens. Neutron 3 og RX 8 trengs bare for gamle prosjekter.
- [ ] **Arturia Software Center** — V Collection (Mini V4, Jup-8 V4, CS-80 V4, Prophet-5 V, OP-Xa V, Synthi V, Augmented-serien med flere), Pigments og Analog Lab V. FX: Chorus JUN-6, Delay TAPE-201, Rev PLATE-140, Tape MELLO-FI og Pre 1973. Eldre versjoner (Mini V3, Piano V/V2, Wurli V2, SEM V2) trengs bare for gamle prosjekter.
- [ ] **Plugin Alliance Installation Manager** — bx_console AMEK 9099 og Focusrite SC, bx_digital V3, Black Box HG-2 og HG-2MS, Shadow Hills Class A Mastering Comp, Vertigo VSC-2, Maag EQ4, Chandler Curve Bender, ADPTR MetricAB og Unfiltered Audio G8.
- [ ] **Softube Central** — Tube-Tech-serien, American og British Class A, Model 72 og 84, Modular, Heartbeat, Amp Room, Doom Chvrch, Monoment Bass, Tape og Tape Echoes.
- [ ] **Waves Central** — Installer bare nyeste versjon (16.7). De eldre WaveShell-ene (12.7–13.4) er fra før Apple Silicon.
- [ ] **Spectrasonics (konto på nettsiden)** — Omnisphere, Keyscape og Trilian. Bibliotekene er store, så legg dem på samme disk som før.
- [ ] **Toontrack Product Manager** — Superior Drummer 3, EZbass og EZkeys.
- [ ] **Spitfire Audio-appen** — LABS, BBC Symphony Orchestra, Abbey Road One, Eric Whitacre Contrast, Aperture og BlankFor.ms Tape Synths.
- [ ] **UVI Portal** — UVI Workstation og Falcon.
- [ ] **XLN Online Installer** — RC-20 Retro Color og XO.

## 3. Miks og master (det manualen bruker)

- [ ] **SSL Download Manager** — SSL autoBUS. Den brukes i «Fra autoBUS til Dione».
- [ ] **sonible** — smart:EQ 4, smart:comp 2 og smart:limit.
- [ ] **WesAudio (GCon / Wes Audio-appen)** — _Dione og _Prometheus. Koble modulene til med USB og sjekk at de dukker opp.
- [ ] **FabFilter** — Pro-Q 4, Pro-C 3, Pro-L 2, Pro-MB, Pro-DS, Saturn 2 og Volcano 3. Pro-Q 3 og Pro-C 2 trengs bare for gamle prosjekter.
- [ ] **oeksound soothe2, Soundtoys og Valhalla (VintageVerb, Room, Supermassive, FreqEcho, Space Modulator)**
- [ ] **Målere** — Youlean Loudness Meter 2 og MeterPlugs Loudness Penalty.

## 4. Synther og annet

- [ ] **u-he** — Diva, Hive, Zebra 2 og 3, ZebraHZ, Repro-1, Presswerk, Satin og Twangström.
- [ ] **Cherry Audio** — CR-78, CA2600, Eight Voice og Surrealistic MG-1 Plus.
- [ ] **Elektron Overbridge** — Digitakt, Digitone og Analog Heat.
- [ ] **Celemony Melodyne 5 og Scaler 3**
- [ ] **Accentize** — Chameleon 2, DeRoom Pro 2, dxLevel, SpectralBalance 2 og VoiceGate 2.
- [ ] **Sonnox** — Oxford Inflator og Limiter.

## 5. Resten (finn kilden selv)

- [ ] **Altiverb 8, dearVR PRO 2, KClip3, TAL-Pha, PaulXStretch, Lié (Expressive E), Moogerfooger MF-101–109, Teletone HYPE, Ugritone Drums, Black Metal Keys, TrveCab, petri, stranular, helisert, Particle-Reverb, VPROM og VProm3, TemeculaDSP og AAS** — Sjekk i Plugins-siden om noen prosjekter bruker dem før du leter.

## 6. Dine egne (bygges på nytt)

- [ ] **Bygg Noni-pluginene fra koden på Mac Studio (bare nyeste versjon)** — Noni Cycles, Noniverse, noniarp, noni bass, Noni Lang, Noni Vox, Polyrhythm Forge, Mawari Springar, KaeriOmatt, Ikiki Venda, Minikiki og CyclesMini. Delay-prototypene Chrome, Phantom og DubEcho bare hvis de er i bruk.
- [ ] **Noni Loop Finder (port 8750) og Noni Key** — Loop Finder må lese lydmappene på nytt hvis de har fått ny sti.
- [ ] **M4L-devicene og Remote Scripts (APC40_FX) i Live sin User Library**

## 7. Claude på studio-Mac-en

- [ ] **Claude-appen og Claude Code**
- [ ] **Ableton MCP: kopier Remote Script-et (uisato-forken du brukte, port 9879) til User Library og velg det som control surface i slot 3** — Det er dette som lar Claude lese og stille Live. Bare én MCP-server om gangen.
- [ ] **Remote Control: slå på «Let your phone and claude.ai start sessions here» og legg til studiomappen** — Da kan du starte en oppgave fra mobilen som kjører på Mac Studio. Macen må være våken.

## 8. Til slutt

- [ ] **Åpne Plugins-siden på Mac Studio, trykk «Les fra Mac-en» og «Les alle prosjekter»** — Filteret «Brukt i prosjekter» viser om du trenger noen av de gamle versjonene.
- [ ] **Kjør skannelinjen i «Sjekk i studio» og legg fila i Dropbox, så sammenligner Claude de to Mac-ene**
