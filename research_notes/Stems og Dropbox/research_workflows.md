# Stems and project handoff: research for a personal Mac app (Ableton Live 12 + Pro Tools + Dropbox)

Date: 2026-12-13. Method: web searches plus result pages. A few hosts could not be opened directly from this sandbox (soundonsound.com, ableton.com, help.ableton.com, bchillmix.com), so claims from those sites rest on search-result extracts. Vendor pages and AI-written "best of 2026" roundups are marked as weaker evidence.

---

## 1. What producers and engineers actually do

### 1.1 Stem and multitrack export conventions (the consensus)

| Topic | Consensus | Notes and variants |
|---|---|---|
| Start point | **Every file starts at the same point**, usually bar 1 (1.1.1), even when the part comes in late. Same length for every file. | Some engineers want 1–2 bars of pre-roll. Nothing may start before 1.1.1. Late parts are padded with silence, not trimmed. |
| End and tails | Render past the last note so reverb and delay tails finish (about 2 bars, or "until silence"). | Live: set the export length to the arrangement end plus the tail length. |
| Format | **WAV, 24-bit** (32-bit float is accepted by many). **Sample rate = the session rate**; 48 kHz is often named as the handoff standard, 44.1 kHz for music-only work. | Normalize **off**. Do not dither when exporting 24-bit from a 24-bit source. Dither only when going from 32-bit float to 24-bit. |
| Master bus | **Take the limiter and clipper off the master.** Corrective EQ or a high-pass filter can stay. Send a reference bounce of the full mix as it sounded, plus notes on any master-bus processing. | For stem *mastering*, some ask for both versions (with and without bus processing). Live's "Include Return and Master Effects" option processes each stem through the master chain on its own. A master compressor then reacts differently than it does to the full mix, so stems no longer sum to the mix. |
| Dry vs wet | Common practice: the dry track, plus the FX returns printed as their own stems ("Vox Reverb", "Delay Throw"), or wet and dry both when an effect is part of the sound. | In Live, "All Individual Tracks" + "Include Return and Master Effects" bakes the effects in. Excluding them means bypassing devices first. Forum reports say sidechains between tracks are ignored and group-track effects are not applied to the tracks inside a group. |
| Mix stems vs multitracks | Mixing engineers want **multitracks**, every element on its own. Mastering engineers, sync and remixers want **grouped stems** (Drums, Bass, Music, Synths, Lead Vox, BGV, FX), which should **sum back to the mix**. | Netflix and broadcast: the stems must sum to equal the mix. |
| Mono and stereo | Render mono sources as mono files when the files are going to Pro Tools. | Sent as stereo, mono sources waste tracks and can cause AAF stereo issues. |
| Naming | Use numeric prefixes so files sort in musical order, and put the song name and stem name in the filename. Common patterns: `ARTIST_Song_BPM_Key_StemName.wav`, `01_Kick.wav`, `SongTitle_STEM_Drums.wav`. | Live's default filename is "<Set name> <Track name>", which is not good enough. |
| Docs | A README or track sheet with tempo (BPM, plus any tempo map), key, time signature, sample rate and bit depth, start offset, a stem list, notes, and the reference mix. | Sync deals also want: full mix, instrumental, clean version, a/cappella, stems, lyrics, split sheet and contacts, all from one session so they line up. |
| Packaging | Zip the delivery folder, keep one folder per song, and send a reference MP3. | "Confirm the spec with the engineer first" comes up in almost every guide. |

Sources:
- Sound On Sound, "Q. How should I approach exporting tracks for mixing?" – https://www.soundonsound.com/sound-advice/q-how-should-approach-exporting-tracks-mixing
- SOS Mix Rescue on stem mixing and mastering – https://www.soundonsound.com/techniques/mix-rescue-stem-mixing-mastering
- BChill Mix, "Export stems right: 24-bit/48k, names, headroom" – https://bchillmix.com/blogs/news/export-stems-right-24-bit-48-khz-names-headroom ; stem delivery guide – https://bchillmix.com/blogs/news/stem-delivery-guide-what-to-send-your-mixing-engineer
- Studio delivery pages: https://calliope-goldfish-nd6r.squarespace.com/resources-1/stems-for-mixing , https://www.digido.com/delivery-and-ftp/ , https://rvrsengr.squarespace.com/faq
- Highnote, preparing a song for a mix engineer – https://www.highnote.fm/blog/how-to-prepare-your-song-for-a-mix-engineer-in-logic-pro-ableton-live-or-fl-studio
- Ask.Audio, guide to rendering stems from Live – https://ask.audio/articles/the-definitive-guide-to-rendering-stems-from-ableton-live-9
- Splice creators file-naming guide – https://creators.splice.com/file-naming
- Loop Community, exporting stems in Live – https://loopcommunity.com/blog/?p=6707
- Ableton KB, importing and exporting stems ("Include return and master effects", Live 10.1+) – https://help.ableton.com/hc/en-us/articles/360000843404
- Ableton forum on group effects and sidechains in individual-track export – https://forum.ableton.com/viewtopic.php?p=1798155 , https://forum.ableton.com/viewtopic.php?p=1777932 , https://forum.ableton.com/viewtopic.php?p=1816337
- Mastering prep (remove the limiter; peaks around -6 to -3 dBFS; no dither): https://www.sonarworks.com/blog/learn/how-to-prepare-a-mix-for-a-mastering-engineer , https://splice.com/blog/how-to-prepare-your-mix-for-mastering , https://hub.yamaha.com/the-art-of-mastering-part-6-deliverables , Apple Digital Masters https://www.sonarworks.com/blog/learn/mastering-for-apple-digital-masters
- Sync: https://mn2s.com/news/label-services-resources/how-to-build-a-sync-ready-catalog-stems-instrumentals-and-metadata-done-right/ , https://www.synchtank.com/post/how-to-prep-your-track-in-the-studio-for-sync-success , https://blog.symphonic.com/2020/02/how-to-prepare-music-for-sync-licensing/ , https://orphiq.com/resources/prepare-music-sync-licensing . AudioJungle is a counterexample that wants 44.1/16: https://help.author.envato.com/hc/en-us/articles/360000471803-AudioJungle-General-File-Preparation-Guidelines
- Netflix loudness and true peak (dialogue -27 LKFS; true peak -2 dBFS, with -1 dBTP as the QC threshold on some pages): https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5 , https://backlothelp.netflix.com/hc/en-us/articles/360050414014-Loudness-and-True-Peaks-How-to-Measure-and-When-to-Flag

**Implication for the app:** offer three presets, each with editable defaults.
1. "Mix engineer (multitracks)": every track, dry plus printed returns, master off, 24/48, bar 1, tails.
2. "Mastering or sync (grouped stems)": groups and returns, master FX off, plus a reference mix, with a check that the stems sum to the mix.
3. "Collaborator (quick)": groups with FX, 24/48, plus an MP3 reference.

### 1.2 What Live 12 itself offers (late 2026)
- Export Audio/Video (Shift-Cmd-R): Master / All Individual Tracks / Selected Tracks Only / a single track; "Include Return and Master Effects"; render range from the arrangement loop or selection. Live 12.4.3 (Jul 2026) appends the track name to the filename even when exporting one track. Live 12 release notes: https://www.ableton.com/en/release-notes/live-12/ ; forum explanation: https://forum.ableton.com/viewtopic.php?p=1511198
- Live 12 Bounce commands (Bounce to New Track, bounce a group or a time selection) – https://help.ableton.com/hc/en-us/articles/22999165562396
- **There is no scripting API for export.** Batch exports today use UI scripting (SoundFlow, AppleScript/Keyboard Maestro) or the Live Object Model (Remote Script/M4L) to solo and mute tracks, then drive the export dialog. Sources: https://forum.ableton.com/viewtopic.php?p=1272931 , https://forum.soundflow.org/-13580 , https://tuttopassastudios.github.io/LWMR-wiki/Topics/Workflow/Bounce-and-Export-Workflows
- Hardware synths: an External Instrument track can be **Freeze/Flatten**-ed, in real time, which prints the hardware to audio. Freezing a MIDI-only track does not work. Sources: https://help.ableton.com/hc/en-us/articles/209774265 , https://musictech.com/tutorials/control-your-hardware-drum-machines-and-synthesisers-from-ableton-live/ , https://www.soundonsound.com/techniques/using-external-audio-ableton-live
- **Frozen tracks play on a machine without the plugins**; Live warns that devices are missing but keeps playing the frozen audio. When frozen files go missing, it is usually because the project was opened from inside a zip or the folders were moved. Sources: https://www.soundonsound.com/techniques/track-freezing-ableton-live , https://tech-house-market.gitbook.io/help/installation-guides-ableton/fix-some-tracks-contain-missing-frozen-samples-in-ableton
- Collect All and Save copies samples and M4L devices into the project; **plugins are never included**. Ableton's transfer advice is Collect All and Save, zip, send. Sources: https://help.ableton.com/hc/en-us/articles/209775645 , https://help.ableton.com/hc/en-us/articles/209071909 , Ableton remote collaboration best practices https://help.ableton.com/hc/en-us/articles/360012680119

### 1.3 Two-Mac Dropbox reality (Live)
- Many people keep their Live projects in Dropbox and say it works if every Set is a self-contained Project (Collect All and Save) and packs and the User Library are installed on both Macs. Others report missing media and bugs when they trade projects back and forth. https://forum.ableton.com/viewtopic.php?p=1396516 , https://forum.ableton.com/viewtopic.php?p=1342990 , https://forum.ableton.com/viewtopic.php?p=1554630 , https://forum.ableton.com/viewtopic.php?p=1488223
- Dropbox on macOS File Provider (~/Library/CloudStorage) has known problems. Files can become **online-only** when disk space is low. Users report that **Ableton-exported WAVs fail to sync** while .asd files do, and that Logic projects get blocked or deleted mid-sync. The workaround is to mark project folders "Available offline" and not to open the same Set on two machines at once. https://www.dropboxforum.com/discussions/101001014/having-problems-syncing-with-file-provider-on-mac-os/761368 , https://help.dropbox.com/installs/macos-support-for-expected-changes
- Dropbox **conflicted copies** happen silently. **Dropbox file locking** ("Lock editing") exists for shared files and folders, and the API exposes lock state in metadata. Locks are manual, and API locking is limited to Business accounts. https://help.dropbox.com/organize/file-locking , https://dropbox.tech/developers/file-locking-using-the-dropbox-api

### 1.4 Ableton to Pro Tools
- Live has no AAF/OMF export. People normally move audio as stems or multitracks starting at bar 1. New in 2026, third-party: **AAF Bridge** (two-way AAF/XML to Live Sets) and **Abletonlive.aaf** (AAF import only). https://www.production-expert.com/production-expert-1/aaf-bridge-released-two-way-aaf-and-xml-converter-for-ableton-live , https://www.kvraudio.com/forum/viewtopic.php?p=9276818
- **Pro Tools Scripting SDK (PTSL)**, Avid's official gRPC API since 2023, can create sessions (sample rate and bit depth), import audio, create memory locations and markers, and set track attributes. A Python wrapper exists (py-ptsl). With it, the app could **build the Pro Tools session automatically** from the stems. https://www.avid.com/press-room/2023/02/avid-delivers-new-era-of-openness-with-scripting-software-development-kit-for-pro-tools , https://py-ptsl.readthedocs.io , https://developer.avid.com/scripting

---

## 2. Products and services: alive, dead, and liked (as of Dec 2026)

| Product | Status | What it is / what people like |
|---|---|---|
| **Splice Studio** (project versioning and collaboration) | **Dead.** Shutdown announced March 2023, fully removed around late May / early June 2023. | It was the main "git for DAW projects." Splice now does samples, plus Splice integration in Live 12.3 and Pro Tools 2025.6. https://musicradar.com/news/splice-studio-closing , https://splice.com/blog/announcing-splice-studio-v2/ |
| **Blend.io** (owned by ROLI) | **Dead**, June 2024. Endlesss closed at the same time. | https://cdm.link/endlesss-discontinued/ |
| **Dropbox Replay** | Alive. | Timestamped and time-range comments on audio and video, plus a **Pro Tools integration** (2024) that brings comments onto the timeline as markers. Weak on audio-specific needs, according to its competitor Pibox. https://help.dropbox.com/view-edit/dropbox-replay-feedback , https://blog.dropbox.com/topics/product/introducing-the-new-avid-pro-tools-integration-for-dropbox-replay |
| **Audiomovers LISTENTO / Omnibus** (owned by Abbey Road) | Alive; the standard for remote listening. | Streams hi-res audio from the DAW to a browser or plugin, with talkback, MIDI streaming, and multichannel up to 32/384. https://www.abbeyroad.com/audiomovers , https://www.production-expert.com/production-expert-1/audiomovers-listento-our-3-favourite-features-for-better-remote-workflows |
| **LANDR** Sessions / Projects | Alive, now folded into the LANDR Studio bundle. LANDR also bought Reason Studios. | Projects: file sharing with timestamped comments. Sessions: DAW-audio video chat. https://landr.com/music-collaboration , https://www.kvraudio.com/news/landr-acquires-reason-studios-65841 |
| **BandLab** | Alive; the largest free online DAW and social platform. | Not a fit for a Live and hardware workflow. https://musicradar.com/music-tech/daws/how-online-daws-are-ushering-in-a-new-era-for-music-making |
| **Soundtrap** | Alive. Spotify sold it back to its founders in June 2023; it now leans toward education. | https://musicbusinessworldwide.com/after-acquiring-soundtrap-in-2017-spotify-sells-the-music-making-platform-back-to-its-founders |
| **Ableton Cloud / Note / Move** | Alive. | Only syncs **8 Sets** between Note or Move and Live's browser. It is not a backup and does not support simultaneous editing. **No help for full Live projects across two Macs.** https://help.ableton.com/hc/en-us/articles/7355427492380 |
| **Ableton Link Audio** (Live 12.4, May 2026) | New. | Real-time audio streaming between Link peers on LAN or Wi-Fi, for example between his two Macs or with a hardware or iPad peer. https://help.ableton.com/hc/en-us/articles/26963870210076-What-s-new-in-Live-12-4 |
| **Live 12.3 Stem Separation** | Alive, **Suite only**, powered by Music.AI. Separates into 4 stems; GPU on Apple silicon. Improved in 12.4. | https://www.ableton.com/en/stem-separation-in-ableton-live/ , https://help.ableton.com/hc/en-us/articles/23730994755996 , https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw |
| **Avid Cloud Collaboration** | Alive, built into Pro Tools since 2024.10 (out of Avid Link). Pro Tools only. | https://blog.imseankim.com/avid-pro-tools-2025-cloud-collaboration-real-time-editing/ |
| **DAWproject** (Bitwig/PreSonus open format) | Supported by Bitwig 5.0.9+, Studio One 6.5+ / Fender Studio Pro, Cubase 14, Cubasis, VST Live. **No evidence of Ableton Live support as of Dec 2026** (12.4.x). | https://www.bitwig.com/support/technical_support/system-requirements-62/ , https://github.com/bitwig/dawproject |
| **AAF/OMF** | Not in Live. Third-party AAF Bridge (2026). Pro Tools supports AAF natively. | See 1.4 |
| **Sessionwire** | Alive. Remote session streaming, video, file transfer; 14-day trial. | https://sessionwire.com/ |
| **Mixed In Key Satellite Plugins** | Alive. Live audio and MIDI exchange between DAWs without bouncing. | https://mixedinkey.com/satellite/collaboration-with-ableton-live/ |
| **Samply** | Alive. Share links, stream-only or download, waveform comments, mobile apps. | https://astrowind-aliada.pages.dev/blog/filepass-vs-samply-vs-aliada |
| **[untitled] (untitled.stream)** | Alive (iOS + web). Private library for unreleased music; synced projects; share links with listen tracking; AI stem splitting. | https://www.musictech.net/news/gear/untitled-to-organise-unreleased-music/ , https://apps.apple.com/us/app/untitled/id6445854828 |
| **DISCO (disco.ac)** | Alive. Industry standard for pitching to labels, publishers and sync, with metadata. | https://disco.ac/overview/sharing |
| **Highnote.fm** | Alive. Producer-focused: auto-timestamped notes, nested versions, permissions, passwords. | https://highnote.fm , https://bedroomproducersblog.com/2022/10/10/highnote-collaboration-platform/ |
| **Pibox** | Alive. Waveform comments that round-trip into Pro Tools, Cubase and Nuendo. | https://pibox.com/resources/tools-to-comment-on-audio/ |
| New in 2026: **Talkback.se** browser mix review (Jul 2026), **FinalFinal** (Oct 2026) | New. | https://sonicstate.com/amped/2026/07/29/talkback-launches-browser-mix-review/ , https://magneticmag.com/2026/10/finalfinal/ |
| **Git-for-Ableton** | Hobby or open-source tools: ableton-git (git-lfs), GitDaw (.als to JSON diffs), auto-commit-on-save tools, Clavus (snapshot/relay). Nothing mainstream replaced Splice Studio. | https://github.com/cartmedia/ableton-git , https://awesome.ecosyste.ms/projects/github.com%2Fraphaeldkhn%2Fgitdaw , https://castle-queenside.github.io/clavus/ , Gearspace thread https://gearspace.com/threads/version-control-in-ableton-live.835969/ |

**Takeaway:** dedicated cloud "project sync" services keep dying (Splice Studio, Blend, Endlesss). What survives:
- plain cloud storage (Dropbox/Drive) with a self-contained project folder;
- review and feedback links (Replay, Highnote, Pibox, Samply, untitled);
- real-time streaming (Audiomovers, Sessionwire, Link Audio).

A personal app built on Dropbox plus local Live automation is aligned with what actually lasts.

---

## 3. New ideas (concrete, with evidence)

Ranked by value to this user and by evidence that people want or use them.

1. **Plugin compatibility report and "freeze what they don't have."** Parse the .als (gzipped XML) for VST/AU/M4L devices, packs and samples, and compare against the recipient's plugin list. The recipient's Mac could publish its list to the shared Dropbox folder as `plugins.json`. Produce a report ("3 tracks use Diva, which Alex does not have; freeze those"). Evidence: people regularly ask how to list the plugins a Set uses (https://forum.ableton.com/viewtopic.php?p=1479196 , https://cycling74.com/forums/list-of-plugins-used-in-specific-live-set), and there are tools for it: PlugView, Plugin List Export M4L (https://www.kvraudio.com/product/plugin-list-export-for-ableton-live-by-killihu), als-tools (https://awesome.ecosyste.ms/projects/github.com%2Fluizen%2Fals-tools), and OwlPlug missing-plugin detection (https://github.com/DropSnorz/OwlPlug/wiki/Projects-and-DAW-Support). Frozen tracks play without the plugins (SOS).
2. **Two-Mac "checkout" lock plus a preflight check.** Use a lock file in the project folder, or Dropbox file locking on the .als through the API, showing "Open on Studio-Mac since 14:02". Before opening, check that Dropbox has finished syncing and that no files are online-only, then pin the project "Available offline" and scan for conflicted copies. Evidence: the File Provider WAV-sync and online-only reports; silent conflicted copies; Dropbox supports file locking for shared files (sources in 1.3).
3. **One-click stem presets with a correct spec.** Bar 1 start, tails, 24/48, master limiter bypassed, mono files for mono sources, a naming template `Artist_Song_BPM_Key_NN_Stem.wav`. Includes a **"sum check"**: null-test the summed stems against the reference mix and report the residual in dB. Evidence: the consensus specs in section 1.1; Netflix requires stems to sum to the mix; forum reports that master compression breaks the sum and that sidechains and group FX are missed in individual export.
4. **Auto-generated README / track sheet / recall bundle.** Write `README.md` + `session.json` with BPM (and any tempo map), key, time signature, sample rate and bit depth, start offset, the stem list with peak and LUFS, plugins used per track, hardware synths and patch notes, master-bus chain, and a reference MP3. Evidence: the guides above recommend a ReadMe with tempo, key and time signature; sync packages want metadata and split info.
5. **Automatic hardware-print step.** Detect External Instrument / External Audio Effect devices and prompt "print hardware first". Freeze/Flatten each one in real time, or record it to an audio track, and keep the MIDI. Store a photo or text recall of the synth patch. Evidence: Ableton KB on hardware synths (Freeze and Flatten works for External Instrument tracks); collaborators can't play hardware.
6. **Loudness and true-peak QC on every stem.** Flag clipping, true peak above -1 dBTP, silent or empty stems, DC offset, wrong sample rate or bit depth, and stems that don't start at 0. Evidence: mastering guides (peaks -6 to -3 dBFS, no limiter); Netflix QC thresholds; "check alignment" forum reports of misaligned plugin-heavy stems (https://forum.ableton.com/viewtopic.php?p=1763241).
7. **Stems to Pro Tools session builder via PTSL.** Create a .ptx at the right rate and bit depth, import the stems at the session start, color and name the tracks, and add memory locations from Live's locators. Optionally pull Dropbox Replay comments as markers. Evidence: the PTSL SDK supports create-session, import-audio, memory-location and track-attribute commands; the Dropbox Replay–Pro Tools integration exists.
8. **Share link with an in-browser stem player plus timestamped feedback.** Upload to Dropbox and create a shared link. Either generate a small static page with stemplayer-js (mute/solo per stem) or hand off to Dropbox Replay for timestamped comments. Evidence: Replay, Highnote, Pibox, Samply, SingTogether and StemConsole show demand. Open-source player: https://www.npmjs.com/package/@stemplayer-js/stemplayer-js
9. **Version snapshots ("Splice Studio replacement, locally").** On each "Send to Dropbox", save a snapshot: a diff-able .als (as JSON or XML), a bounce of the master, and a timestamp and note. Include "what changed" (tracks and devices added or removed) and the option to restore. Evidence: Splice Studio's death left a gap, and hobby tools keep appearing to fill it (ableton-git, GitDaw, Clavus, auto-commit). Dropbox's own version history covers 30 or 180 days depending on plan.
10. **AI stem separation as a fallback.** For old projects whose plugins or hardware are gone, or when only a stereo bounce exists, run Live 12.3+ Stem Separation (Suite) or local Demucs/htdemucs_ft (open source, strong on benchmarks), and clearly label the results "separated, not original". Evidence: https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw , https://stemsplitter.github.io/demucs-mdxnet-htdemucs-models ; untitled and LALAL also offer splitting.
11. **Auto-archive finished projects (3-2-1).** Run Collect All and Save, freeze or print, export stems plus the master, then write a zip (not opened in place; zips break frozen-file paths) to Dropbox and to a second local or offsite drive. Then trim local copies. Evidence: Ableton's transfer and Collect All guidance; the Yale guide on zipping and an external backup (https://www.electronicdancemusic.yale.edu/file-management); File Provider deletion reports.
12. **Delivery-spec profiles per recipient.** Save each recipient's spec ("Mastering engineer X: 24/96, -6 dBFS peaks, no limiter, plus a limited reference"; "Sync library: 48/24, full/inst/clean/stems") and validate exports against it. Evidence: every guide says "ask your engineer"; AudioJungle's 44.1/16 differs from the sync norm of 48/24.
13. **Credits and splits metadata.** Capture contributors, roles, splits, and ISRC/ISWC placeholders in `session.json`, and export to a split sheet. Evidence: Sound Credit (https://www.soundcredit.com/label-ready-metadata), Session Studio (https://apps.apple.com/us/app/id1570114999), sync deals require ownership and split info.
14. **Two-Mac live audition via Link Audio.** Use Link Audio (Live 12.4) to hear the other Mac's Set in real time over LAN, as an alternative to syncing files for quick A/B. This is a niche use.

### Best 8–10 for the app (recommended)
1. Plugin and dependency report for the recipient, with auto-freeze of missing ones.
2. Two-Mac checkout lock plus sync preflight (online-only, conflicted copies, unfinished sync).
3. Spec-correct stem presets (mix / master-sync / collaborator), with a naming template and a sum (null) check.
4. Auto README, track sheet and recall bundle (BPM, key, rate, plugins, hardware patches, reference MP3).
5. Hardware-print step (Freeze/Flatten External Instruments) before export.
6. Stem QC: true peak, clipping, empty stems, offset, format.
7. Stems to Pro Tools session via PTSL (plus optional Replay comments as markers).
8. Dropbox share link with a stem-player page and/or Replay feedback.
9. Local version snapshots with .als diff and a master bounce per send.
10. Archive-and-backup (3-2-1) for finished projects, plus AI stem separation for legacy projects.

### Constraints to design around
- Live's export dialog cannot be scripted. Automation means UI scripting (Accessibility/AppleScript) or Remote Script/M4L to set solo and mute plus key presses. The .als file itself can be read and modified (gzipped XML) offline.
- Plugins never travel. Freezing, or audio printing, is the only safe way to hand off a Live Set to someone with different plugins.
- Dropbox File Provider: pin projects offline, never open one Set on two Macs at once, and never open a Set from inside a zip.
- Ableton does not support DAWproject (Dec 2026), so stems remain the universal interchange.
