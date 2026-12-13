# Research: "Miks/master" setup in Ableton Live 12 with Wes Audio hybrid hardware

Date: 2026-12-13. Method: web search only. Note: direct page fetches of wesaudio.com and soundonsound.com were blocked in this sandbox (DNS not allowed), so Wes Audio details come from search-result summaries of their manuals, retailer pages and SOS/Gearnews coverage. Items marked **(verify)** should be checked against the actual manuals.

---

## 1. How engineers build mix/master templates

### Bus structure (consensus pattern)
Tracks -> instrument sub-buses -> mix bus (summing/"glue") -> master fader -> (print). Typical sub-buses:
- **DRUMS** (Kick/Snare/Perc sub-groups optional), **BASS**, **MUSIC** (synths/keys/guitars), **VOCALS** (Lead / BGV), **FX** (risers, impacts).
- **Returns**: 2-4 (short verb, long verb/plate, delay 1/4 or 1/8D, parallel comp or "crush").
- **MIX BUS** (a Group/Audio track that everything feeds, so the Live Master stays clean for metering/reference), **PRINT** track, **REF** track(s).
- Sources: Puremix 80-track Pro Tools template teardown https://www.puremix.com/blog/what-goes-in-a-pro-tools-mix-template-80-track-teardown ; Ryan Hewitt template https://www.puremix.com/library/tutorials/templates/ryan-hewitt-mixing-template ; Nail The Mix template guide https://www.nailthemix.com/mix-template ; Nail The Mix mix-bus chain in Ableton https://www.nailthemix.com/?p=9094 ; Splice busing guide https://splice.com/blog/?p=24680 ; iZotope mix buses 101 https://www.izotope.com/en/learn/mix-buses-101 ; MusicGuyMixing template https://www.musicguymixing.com/mixing-template/ ; Ableton manual Mixing https://www.ableton.com/manual/mixing ; EDM.com Ableton template https://edm.com/features/ableton-template/

### Live-specific implementation
- In Live, sub-buses = **Group tracks** (nested groups allowed). A dedicated "MIX BUS" is best as an audio track with input from the groups (or set group outputs -> MIX BUS track, Monitor=In) so you can put the hardware insert and the Wes plugins on it and keep the **Master** for limiter/metering only.
- Save as template: File > Save Live Set as Template / Default Set (remove clips, check monitoring states and bypassed devices first).
- **Print in Live**: an audio track with *Audio From = Resampling* (captures post-Master) or *Audio From = MIX BUS / Post FX* (captures pre-master-limiter). Resampling is latency-compensated per Live; printing real-time is required anyway when analog inserts are in the path (Export also renders in real time when External Audio Effect is used). Refs: https://bassgorilla.com/resampling-in-ableton-live-tutorial/ , Ableton forum "Why I never use Export Audio" https://forum.ableton.com/viewtopic.php?p=1761094
- **Pro Tools equivalent**: mix-bus aux -> stereo audio track "PRINT" recorded in real time; stems printed by recording each sub-bus aux to its own track in one pass (SOS "Creating stems" https://www.soundonsound.com/techniques/pro-tools-creating-stems ; Vintage King https://vintageking.com/blog/in-the-box-mixing/ ). Pro Tools has H/W Insert Delay compensation in I/O Setup (per-insert ms) — note users report it must be set manually (KVR https://www.kvraudio.com/forum/viewtopic.php?p=9276465).

### Gain staging
- Common practice: stems/tracks around **-18 dBFS RMS / peaks -10..-6 dBFS** going into analog-modelled plugins and especially into real hardware; leave 6 dB+ headroom on the mix bus.
- Hardware calibration: match the RME output level so ~-18 dBFS = +4 dBu (Fireface UC outputs set to +4 dBu, inputs to +4 dBu or Hi Gain/+13 dBu as needed). Gearspace user recommends "+4 dBu on the outputs and +13 dBu on the inputs" then trim in the External Audio Effect device: https://gearspace.com/board/electronic-music-instruments-and-electronic-music-production/1448674-using-lives-external-audio-effect.html
- In the template: a **Utility (Gain) at the top of each imported stem** for clip-gain-like trim (the app can set it from measured LUFS/peak of each stem so everything lands ~-18 dBFS).

### Reference track routing
- Key rule: reference must bypass the mix-bus and master processing and be **loudness-matched**.
- Plugin approach (most common): **ADPTR Metric AB** as the LAST insert on Master; up to 16 refs, auto loudness match, spectrum/stereo/dynamics compare. https://www.plugin-alliance.com/products/metric-ab ; reviews https://www.musicradar.com/reviews/adptr-metric-ab , https://www.musictech.net/reviews/plug-ins/adptr-audio-plugin-alliance-metricab/ . Alternatives: Mastering The Mix REFERENCE 2 (similar), ADPTR AudioLens (references from streaming playback). Comparison thread: https://discuss.cakewalk.com/topic/56987-not-a-deal-metric-ab-vs-reference-2-vs-other-which-do-you-use-it-and-why
- Native Live approach: REF track with Audio To = **Ext. Out** pair that goes straight to monitors (via TotalMix) or to a "REF" bus routed to the same output as Master, bypassing Master; solo-switching via Solo/Cue or a Max for Live A/B toggle. Must manually gain-match with Utility (LUFS meter needed). With a plugin (Metric AB) A/B is one click and loudness-matched -> recommended.

### Metering
- On Master (after limiter): LUFS integrated/short-term + true-peak (e.g., Youlean Loudness Meter (free), iZotope Insight, Nugen MasterCheck, or Live 12's built-in Spectrum/Utility), correlation/stereo meter, and a "codec preview". Live 12's native level meters can show LUFS-style metering on Master (12.x) — **(verify exact version feature)**.
- Mid-chain: spectrum on mix bus; gain reduction readouts come from the Wes plugins themselves (Rhea/Dione plugins got metering + GR graph updates: https://www.soundonsound.com/news/wes-audio-refresh-dione-rhea-plug-ins).

### Mix-bus / master chain order (typical)
Mix bus: (1) corrective EQ / tonal tilt -> (2) **analog bus compressor** (SSL-style VCA, 1-2 dB GR, 30 ms/auto release, 2:1-4:1) -> (3) optional Pultec-style/passive EQ for colour -> (4) saturation/tape -> (5) clipper -> (6) limiter (on Master) -> (7) meters/reference.
Mastering: EQ (corrective) -> compression (bus/vari-mu) -> EQ (tonal, Pultec/parametric) -> M/S/width -> clip -> limiter -> dither -> meters. Nail The Mix chain example: https://www.nailthemix.com/?p=9094 ; Ableton stock mastering chain: https://www.musicradar.com/music-tech/recording/how-to-build-a-complete-mastering-chain-in-ableton-live-using-only-stock-plugins ; MusicTech: https://www.musictech.net/tutorials/ableton-live/mastering-a-track-with-ableton-live/

### Hybrid analog inserts in Live (External Audio Effect)
- Ableton help: https://help.ableton.com/hc/en-us/articles/360005113200-Using-external-audio-effects ; Ask.Audio https://ask.audio/articles/integrating-hardware-instruments-and-effects-in-ableton-live ; Keith McMillen https://keithmcmillen.com/blog/getting-analog-in-live-using-the-external-devices/
- Device params: Audio To (interface out pair), Audio From (in pair), Gain, **Hardware Latency** (ms or samples slider), Dry/Wet, phase invert.
- **Latency**: Live delays EAE by the driver's reported Overall Latency automatically; the extra converter/analog path delay must be entered in **Hardware Latency** — Live has **no automatic "ping"** (Ableton forum mod: https://forum.ableton.com/viewtopic.php?p=1835517). Do NOT use Driver Error Compensation for this (Attack Magazine: https://www.attackmagazine.com/?p=96229 ; Ableton Delay Compensation FAQ https://help.ableton.com/hc/en-us/articles/209072409 ; How Latency Works https://help.ableton.com/hc/en-us/articles/360010545559 ).
- Measure once per insert path: loop a click through the hardware, record it next to the dry click, read offset in samples, type into Hardware Latency, then null-test with Dry/Wet 50% + phase invert (should cancel to near silence with the hardware bypassed). ADAT paths via the Cranborne have slightly different latency than RME analog I/O -> measure each path separately and store in the template.
- Parallel/return use causes phase issues if not compensated (Elektronauts: https://www.elektronauts.com/t/title-phase-issues-with-external-audio-effects-on-ableton-return-tracks-elysia-xpressor-big-sky/232819 ).
- Export with analog inserts renders in real time; Delay Compensation must be ON.

### Stem mastering setup
- Stems (Drums/Bass/Music/Vox/FX, ideally pre-mix-bus-processing) each on their own track -> each through light processing -> shared master bus -> analog chain -> limiter. Gearspace: heavy mix-bus compression means summed stems won't match the full mix; print stems pre-bus-comp and include notes, or print with bus processing "as heard" in solo: https://gearspace.com/threads/bouncing-stems-with-master-compression.935778/
- Always include the client's full stereo mix as a REF/"MIX" track muted, to null-check that stems sum correctly (flip polarity -> silence).

---

## 2. Wes Audio (2026)

### Product line (all analog audio path, digitally recalled over GCon)
"ng" rack units (Modern Design line, per wesaudio.com/products):
- **ngBusComp** – stereo VCA bus compressor (SSL-style, based on Dione, THAT 2181 VCAs, +24 dBu). Review: https://www.soundonsound.com/reviews/wes-audio-ngbuscomp
- **ng76** – FET 1176 style (successor of discontinued **Beta76**; Modern/Vintage modes, F/G revisions). https://wesaudio.com/product/ng76/
- **ng78** – stereo FET compressor. https://www.altomusic.com/products/wesaudio-ng78-stereo-fet-compressor-with-digital-recall
- **ngTubeComp** – tube (vari-mu-style) compressor. https://www.thomann.de/be/wes_audio_ngtubecomp.htm
- **ngTubeEQ** – parametric tube EQ, 26 dBu headroom. https://wesaudio.com/product/ngtubeeq/
- **ngOmniBox** – stereo mix/master "channel": passive EQ + bus comp + saturation + clipper + width, with insert points. https://wesaudio.com/product/ngomnibox/ , https://www.gearnews.com/wesaudio-ngomnibox-studio/
- **ngLeveler** – 16-ch analog automation/VCA fader system (~2500 steps/ch). https://www.soundonsound.com/reviews/wes-audio-ngleveler
- **ngSumBox** – 18x2 summing mixer with 16 ch plugin control/automation (manual April 2026, includes DAW integration chapters). https://wesaudio.com/wp-content/uploads/2026/04/WesAudio_ngSumBox_manual.pdf
ng500 (500-series, named after Titans/moons):
- **_Prometheus** – stereo/MS passive Pultec-style EQ; **_Hyperion** – parametric (3/4-band) EQ (Eclipse black editions exist: https://www.soundonsound.com/news/wes-audio-release-prometheus-hyperion-eclipse); **_Dione** – stereo VCA bus comp; **_Rhea** – stereo vari-mu tube comp (has saturation mode); **_Mimas** (and **Mimas Gemini** stereo) – 1176-style FET; **_Pandora** – multiband comp; **_Phoebe** – preamp; **_Calypso** – 500 audio interface module.
- **_Titan** – 10-slot ng500 recall chassis; one USB/LAN connection controls all modules (needed for GCon control of ng500 modules via the extended edge connector). https://wesaudio.com/product/_titan/ , https://www.gearnews.com/wesaudio-titan-will-recall-analogue-hardware/
- No Wes Audio product named "MK2" was found.

### GCon / control
- **GCon** = WesAudio's control protocol (free for other makers; "ngLink" term not found in sources). Hardware connects via **USB or Ethernet**; the **GCon Manager/server app** runs on the Mac and bridges the plugins to the hardware; also handles firmware and MIDI controller mapping. **GCon carries control only, no audio.** https://www.sweetwater.com/insync/software-control-500-series-modules/ ; ngLeveler manual https://wesaudio.com/uploads/manuals/WesAudio_ngleveler_manual.pdf ; release notes https://wesaudio.com/?p=905 (v14 added Mimas plugin; current build 15.x).
- Plugin formats: VST3 / AU / AAX (Live on Mac: AU or VST3; Pro Tools: AAX).
- **Recall**: every plugin parameter (and automation) is stored in the DAW session; on session open the plugin pushes settings to the unit. Full automation of hardware knobs from Live works like any plugin parameter (relays/stepped controls move with small mechanical delay; avoid very fast automation).

### How to insert in Live (recommended combined approach)
Two devices per hardware unit on the same track, adjacent:
1. **Wes Audio plugin** (controls the hardware, shows metering/GR; adds ~0 audio latency — it doesn't pass the audio through hardware)
2. **External Audio Effect** (Audio To/From = the RME/Cranborne I/O pair cabled via patchbay to that unit; Hardware Latency measured).
Group them in an **Audio Effect Rack** named after the unit ("ngBusComp [Out 3/4 - In 3/4]"), save as a preset -> drop-in per unit. Some Wes plugins may offer their own built-in insert/I/O routing in some DAWs **(verify for Live)**; Pro Tools users can use Hardware Insert + plugin. Single-user report praising ngBusComp plugin integration: https://www.thomannmusic.com/wes_audio_ngbuscomp.htm
- If several Wes units are chained in hardware through the patchbay (e.g. Prometheus -> Dione -> Rhea), use ONE External Audio Effect (one round trip, one latency value) plus all the control plugins in the same rack.

### I/O planning for your rig (RME Fireface UC + Cranborne ADAT)
- Fireface UC: 8 analog outs incl. phones (outs 7/8). Practical: 1/2 monitors, 3/4 + 5/6 = two stereo hardware send pairs, inputs 5-8 as returns (line). Cranborne ADAT unit adds 8 more converters over ADAT (if it is a **Cranborne 500ADAT**, it is also a 500-series chassis — but ng500 modules need _Titan for recall **(verify whether 500ADAT carries the ng500 control connector; it likely does not)**).
- Use TotalMix snapshot dedicated to "Mix/Master" (no direct monitoring of returns, else comb filtering — the Gearspace thread above had exactly this TotalMix issue).

### Typical Wes chains people describe
- Mix bus: Prometheus/passive EQ -> ngBusComp/Dione (1-2 dB) -> Rhea/ngTubeComp (gentle, saturation) or ngOmniBox as all-in-one.
- Mastering: Hyperion/ngTubeEQ (corrective) -> Dione/ngBusComp -> Prometheus (air/low shelf) -> back to ITB clipper + limiter.

---

## 3. Automation ideas for the Mac app

### .als manipulation
- .als = gzipped XML. Safest strategy: start from a hand-built template .als, clone an existing AudioTrack node per stem, update `Name/EffectiveName`, `Color` index, `AudioClip > SampleRef > FileRef` (path, relative path, size, CRC may be optional/recomputed by Live), `Next/Pointee` ids, and output routing (`AudioOutputRouting > Target` e.g. "AudioOut/GroupTrack" or a track id). Keep IDs unique. Refs: Ableton forum decoding thread https://forum.ableton.com/viewtopic.php?p=1788902 ; ALS generation guide https://menketechnologies.github.io/Audio-Haxor/ALS_GENERATION_GUIDE.md and findings https://menketechnologies.github.io/Audio-Haxor/ALS_GENERATION_FINDINGS.md ; ableton-under-the-hood https://github.com/Sample-Offline/ableton-under-the-hood ; abletoolz https://github.com/elixirbeats/abletoolz ; .als structure doc https://tangled.org/aesthetic.computer/core/blob/main/docs/ableton-als-structure.md
- Alternative/live route: AbletonOSC or a Max for Live device to create tracks/load clips in a running Set (Live API can create tracks but clip import from file is limited; Live 12 API supports `create_audio_clip` on arrangement tracks in recent versions **(verify in 12.x LOM)**).

### Auto naming / colouring / routing rules (keyword map, case-insensitive)
- DRUMS (red): kick, kik, bd, snare, snr, sd, hat, hh, tom, perc, clap, ride, crash, cym, oh, overhead, room, loop, drum, top
- BASS (orange): bass, sub, 808, low
- MUSIC (green/blue): synth, pad, keys, piano, rhodes, organ, gtr, guitar, lead, pluck, arp, chord, string, brass, horn, melody, music, inst
- VOCALS (purple): vox, vocal, voc, lead vox, bv, bgv, backing, adlib, harm, choir, chop
- FX (yellow): fx, sfx, riser, impact, sweep, noise, uplifter, downlifter, crash fx, reverse
- REF (grey, muted, bypass bus): ref, reference, master, mix (full stereo from client) — routed to REF/Metric AB, not to mix bus.
- Unknown -> MUSIC + flag in UI. Also: strip numeric prefixes ("01_Kick_In.wav"), detect BPM/key from filename ("_128bpm_Am"), set Set tempo, check sample rate match (warn if 44.1 vs 48 differs from template), detect mono-as-stereo stems and convert/flag, ensure all stems are same length/start at 0 (align by file start).
- Pre-analyse each stem (loudness, peak) and set a Utility gain so the summed mix hits ~-18 dBFS RMS / bus peak ~-6 dBFS before hardware.

### Loudness targets for delivery
- Spotify: normalizes to -14 LUFS integrated (Loud -11, Quiet -19), recommends <= -1 dBTP, or -2 dBTP if master louder than -14 LUFS. https://support.spotify.com/ca-en/artists/article/loudness-normalization/
- Apple Music ~-16 LUFS (Sound Check), YouTube ~-14, Tidal/Amazon ~-14 (figures vary by source). iZotope overview: https://www.izotope.com/en/learn/mastering-for-streaming-platforms ; table: https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026 ; loudness-war article: https://www.gearnews.com/loudness-war/
- Debate: most mastering engineers say "master for the music, not a number" — modern club/pop/EDM masters typically land -10..-7 LUFS-I; louder than -14 is simply turned down. Practical presets in the app: "Streaming-safe" (-14 LUFS-I, -1 dBTP), "Competitive" (-9 ±1 LUFS-I, -1 dBTP), "Club/DJ" (-8..-6, -0.3..-1 dBTP). Always deliver at -1 dBTP for lossy codecs.

### A/B & versioning
- Metric AB last on Master with refs pre-loaded from a "Refs" folder (or REF tracks bypassing Master).
- Print tracks per version: "PRINT v01 (date)" recorded via Resampling; app can name exported files `Artist_Title_Master_v03_-9LUFS_24-48.wav`, keep a `versions.json` with chain settings (Wes plugin states live in the .als so saving "Song_v03.als" alongside the print = full recall).
- Also print alt versions automatically: Instrumental (mute VOCALS), A cappella, TV mix, stems from each bus (record all group outputs simultaneously into PRINT tracks — one real-time pass through the analog gear).

---

## 4. "splice mk2 compressors" — plausible meanings
Most likely **"SPL ... MK2"** (speech-to-text/autocorrect of SPL):
- **SPL Iron MK2 / IRON v2** – tube variable-bias mastering compressor (most plausible "SPL MK2 compressor"). https://www.turramusic.com.au/products/spl-iron-mk2 , https://www.sweetwater.com/store/detail/IRONv2--spl-iron-v2-mastering-compressor-black
- Other SPL Mk2 units: **SPL Tube Vitalizer / Vitalizer MK2-T** (enhancer), **SPL Transient Designer** (MK2 rack version), SPL **PQ**/**Passeq** (mastering EQs). (verify exact MK2 naming)
Other "MK2" mix/master compressors he could own or mean:
- **Revive Audio MSL-Mk2** (stereo VCA bus comp) https://www.mixonline.com/technology/review-revive-audio-vintage-audio-msl-mk2-compressor
- **SSL G-Comp MK2 / SSL 500 G-Series Bus Compressor** (500-series; fits a 500 chassis) – also new SSL Bus Comp Classic (1U) https://www.production-expert.com/production-expert-1/ssl-bus-comp-classic-brings-the-stereo-bus-compressor-back-to-1u
- **DOCtron IMC MK2** (compact analog stereo sum processor) https://thomann.ae/doctron_imc.htm
- **Drawmer 1968 MK2**, **Thermionic Culture Phoenix MK2**, **Black Box HG-2 MK2-type**, **Kush Clariphonic MkII** (EQ) – less certain.
- Not Wes Audio: no Wes product named MK2 found. Also not "Splice" (sample service). Ask the user to read the model from the front panel.
If it is an SPL Iron (no digital recall), it goes in via a plain External Audio Effect; recall = screenshot/notes stored with the session (the app could attach a "hardware notes" text/photo per version).

---

## Recommendations (summary)
1. Template layout: Stems -> Group buses DRUMS/BASS/MUSIC/VOX/FX -> MIX BUS audio track (Wes control plugins + External Audio Effect racks) -> Master (clipper, limiter, LUFS/TP meter, Metric AB last) ; Returns A-D ; REF track(s) ; PRINT tracks (Resampling + per-bus stem prints).
2. Per hardware unit: Audio Effect Rack = [Wes plugin] + [External Audio Effect with measured Hardware Latency], named with I/O pair; null-test each.
3. Calibrate RME to +4 dBu, aim ~-18 dBFS into hardware, Utility trims auto-set by the app.
4. App: clone tracks from template XML, keyword routing/colour, tempo/SR checks, version-named prints, loudness presets (-14/-1 dBTP streaming-safe vs competitive).
5. Confirm with the user: exact Wes models (and whether a _Titan is present), which Cranborne unit, and the "MK2" compressor's front-panel name.
