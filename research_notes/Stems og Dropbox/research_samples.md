# Research: "Make samples for my library" workflow (Ableton Live 12.4 Suite, Mac)

Researched 2026-12-13. Note: ableton.com, help.ableton.com and forum.ableton.com could not be fetched from this sandbox, so claims about those pages come from search-result excerpts. The Live tag storage format was checked against LiveTagger's source code and test data. Items marked **(verify)** should be tested in Live 12.4 before you rely on them.

---

## 1. Live 12 features that matter

### Browser tags, labels, Collections and colors: storage and external writes
- **Storage: XMP sidecar files, not a central database.** Every folder that holds tagged items gets a hidden subfolder `Ableton Folder Info/` containing `dc66a3fa-0fe1-5352-91cf-3ec237e9ee90.xmp`. That fixed filename comes from LiveTagger's source. The file is plain XML (Adobe XMP/RDF) with namespace `ablFR = https://ns.ableton.com/xmp/fs-resources/1.0/`. It lists one entry per file, with a *relative* `ablFR:filePath`, `ablFR:keywords` (an rdf:Bag of tag paths such as `Drums|Kick` or `Creator|Name`, or a bare `CustomTag`) and `ablFR:colors` (an rdf:Bag of integers, which are the Collections color slots). `xmp:CreatorTool` reads "Ableton Index 12.1".
  - Example entry from LiveTagger test data:
    ```xml
    <rdf:li rdf:parseType="Resource">
      <ablFR:filePath>bd1.wav</ablFR:filePath>
      <ablFR:colors><rdf:Bag><rdf:li>1</rdf:li></rdf:Bag></ablFR:colors>
      <ablFR:keywords><rdf:Bag><rdf:li>Drums|Kick</rdf:li><rdf:li>CustomTag</rdf:li></rdf:Bag></ablFR:keywords>
    </rdf:li>
    ```
  - Tags on devices, plug-ins and Pack content are stored in XMPs under `User Library/Ableton Folder Info/` (a `12` subfolder was reported on Windows).
  - Because paths are relative, tags move with the folder and survive cloud sync. Ableton's FAQ says to move the whole folder in order to keep tags.
  - Tag paths that don't exist yet are created automatically, so a typo creates a new tag. That means an app can define a "Noni Machines" tag group by just writing `Key|C minor`, `BPM|120`, `Instrument|Juno-106`, `Mood|Dusty` and so on.
- **An external app can write them.** This is unofficial and the format could change. **LiveTagger** (Rust CLI, tested up to Live 12.3) does exactly this and keeps `.xmp.bak` backups: https://github.com/17cupsofcoffee/LiveTagger. Related: https://github.com/ChaseDurand/Ableton-Live-Sample-Tagger. Recommendations: write while Live is closed (or test whether Live re-indexes live), always back up, and preserve unknown elements. **(verify that Live 12.4 picks up external edits without a re-index)**
- **Auto tags (12.1+):** Live periodically runs sound analysis and auto-tags user samples up to 60 s long. Auto tags can be hidden ("Enable Auto Tags" in the Filter View menu) or converted to user tags in the Tag Editor. Folder tagging also arrived in 12.1, and a folder's tags apply to its contents. 12.4 lets you create tags, parent tags and tag groups directly from Quick Tags.
  - Manual: https://www.ableton.com/en/live-manual/12/working-with-the-browser/
  - FAQ: https://help.ableton.com/hc/articles/11425042663708
  - 12.4: https://help.ableton.com/hc/en-us/articles/26963870210076-What-s-new-in-Live-12-4
  - Forum on storage: https://forum.ableton.com/viewtopic.php?p=1822349
- **Labels / saved searches:** custom tag filters can be saved as a browser label (a saved search). **Collections** are the colored favorites, stored in the same XMP as `ablFR:colors`.

### Similarity Search / Search with Sound
- **Similarity Search** (Live 12): select a sample and click "Show Similar Files". It works on local samples, ranked by type and timbre, and skips sounds longer than 60 s. In Drum Racks there are "Swap to Next/Previous Similar Sample" buttons per pad, plus "Swap All Pads".
  - FAQ: https://help.ableton.com/hc/en-us/articles/11386675465628
  - Drum Rack usage: https://www.musicradar.com/how-to/percussive-textures-ableton
- **Search with Sound** (12.3+) searches the **Splice catalog only**, not local files. It supports Simpler, Sampler, Drum Rack and Drum Sampler.
  - https://help.ableton.com/hc/en-us/articles/22060471916316-Splice-integration-in-Ableton-Live-FAQ
  - https://support.splice.com/en/articles/12066972-how-to-use-search-with-sound-in-ableton-live-12-3
- **Takeaway:** keep one-shots under 60 s and in the User Library or a Places folder, and Live will auto-tag them and include them in Similarity Search for free.

### Drum Sampler, slicing to Drum Rack, Consolidate
- **Drum Sampler** (Live 12.1) is a one-shot pad device. It can be set as the default device for dropped samples via `User Library/Defaults/Dropping Samples`. Slice-to-MIDI presets don't target it by default.
  - https://www.soundonsound.com/techniques/live-12-drum-racks-revisited
  - https://cdm.link/ableton-live-12-1/
  - https://help.ableton.com/hc/en-us/articles/17130785137820-Slice-to-MIDI-preset-changes-in-Live-12-1
- **Slice to New MIDI Track** builds a Drum Rack of Simplers, one per transient, beat or region slice. Simpler's Slice mode context menu has "Slice to Drum Rack". Custom slicing presets can live in `User Library/Defaults/Slicing`.
  - https://www.soundonsound.com/techniques/keep-it-simple
  - https://splice.com/blog/?p=425
- **Consolidate (Cmd+J)** renders an Arrangement selection to a new file in the project's `Samples/Processed/Consolidate`. This is handy for harvesting a jam inside Live, after which your app picks up the files.
- **12.3:** Drum Rack pad sample reverse (Sample Options), Bounce Groups, Paste Bounced Audio.

### Key and scale awareness
- Since Live 12, scale is a **per-clip** setting (root plus scale name), shown in the transport Scale chooser, and the "current" scale is the last selected clip's. In .als/.alc XML clips carry a `ScaleInformation` element (root note and name) plus an in-key flag **(verify exact element names by unzipping a 12.4 set)**. Max for Live's LOM exposes `root_note` and `scale_name`.
  - https://help.ableton.com/hc/articles/11425083250972
- **Live does NOT detect the key of audio** (nothing found through 12.4). Splice's "Apply Key from DAW" reads Live's scale. Key detection has to come from your app or a third-party tool.

### Stem separation
- 12.3 (Suite only) separates Vocals, Bass, Drums and Other from the Session/Arrangement view or straight from the browser. 12.4 adds more flexible options and can merge stems into a single file. This is useful for pulling drums out of a full jam bounce before slicing hits.
  - https://www.ableton.com/en/stem-separation-in-ableton-live/
  - https://help.ableton.com/hc/en-us/articles/23730994755996
  - https://www.ableton.com/en/live-manual/12/stem-separation/
  - https://cdm.link/ableton-live-12-3-guide/

### .asd analysis files and .alc Live Clips
- `.asd` is a binary sidecar holding warp markers, warp mode, tempo and waveform/transient analysis. The Clip View "Save" button writes the clip's default settings into it. The format is undocumented. AbletonParsing reads Live 9/10 .asd but notes that **Live 12 uses a new, unsupported format**. **Don't generate .asd files.**
  - https://github.com/DBraun/AbletonParsing
- **`.alc` Live Clip** files are gzipped XML like .als and store the clip plus its device chain (warp markers, loop points, clip name, color, and probably scale). An external app *can* write these: dragging one in gives a pre-warped, pre-named loop. Use a Live-saved .alc as a template. https://help.ableton.com/hc/en-us/articles/209071569

### What Live reads from WAV metadata
- No source confirms that Live reads RIFF `acid` (tempo, beats, root note) or `smpl` (root key, loops) chunks. Live relies on its own analysis (.asd) and Auto-Warp, and for "properly prepared loops" it infers tempo from length. **(verify with a test file)**
- **Practical rule:** cut loops to an exact whole number of bars at the jam tempo. Live then guesses the tempo correctly from the length. Put BPM and key in the filename and tags, and optionally ship an .alc for a guaranteed warp.
- Write `acid`/`smpl` chunks anyway, because other samplers and tools (Sononym, ADSR, Elektron/MPC transfer tools, Kontakt and others) can use them. BWF `bext` and `iXML` are good for provenance (source jam file, timecode), but Live ignores them as far as is known.
  - acid layout (from libsndfile): https://www.kvraudio.com/forum/viewtopic.php?p=3061898

---

## 2. How producers organise libraries and harvest jams

- **Consensus:** keep loops and one-shots separate, put broad categories first, and be consistent. Common filename template: `Pack_Type_BPM_Key_Name`, e.g. `AE_Bassloop_140BPM_F_GrittyReese` (Splice creator guidelines). Some producers put the key first for search.
  - https://creators.splice.com/file-naming
  - https://creators.splice.com/folder-organization
  - https://www.soundonsound.com/techniques/organising-your-sample-library
  - https://www.loopcloud.com/cloud/blog/5306-How-to-Sort-Out-Your-Sample-Library
  - https://violetrecording.com/how-to-organize-your-samples/
  - https://www.edmprod.com/file-sample-organization/
- **Suggested scheme for "Noni Machines"** (lives inside the User Library so Live indexes and auto-tags it):
  ```
  Noni Machines/Samples/
    Loops/<Instrument>/NM_Loop_Juno106_Cmin_120_pad-dusty_2026-12-01_01.wav
    OneShots/Drums/Kick|Snare|Hat|Perc/NM_OS_TR8S_Kick_A1_punchy_01.wav
    OneShots/Synth/NM_OS_Minilogue_C3_stab_01.wav   (pitched one-shots: root note in name)
  Noni Machines/Presets/Drum Racks/NM_Kit_TR8S_Jam-2026-12-01.adg
  Noni Machines/Presets/Instruments/NM_Multi_Juno_Pad.adg
  Noni Machines/Clips/NM_Loop_..._120.alc
  ```
  Use filenames for the human-readable basics (type, instrument, key, BPM). Put the rest (mood, scale, tuning such as A=432, source jam, position in the jam) in Live XMP tags and your app's own index (JSON/SQLite).

### Tools for comparison and inspiration
| Tool | Notes |
|---|---|
| Sononym | Local ML similarity (overall, spectrum, timbre, pitch, amplitude), auto-categories, collections. https://www.sononym.net, https://www.kvraudio.com/product/sononym-by-sononym/details |
| XLN XO | Drum one-shots on a 2D similarity map, kit and sequencer, "find similar". Drums only. |
| Algonaut Atlas 2 | Same idea as XO (map of drum samples, kits, export). |
| ADSR Sample Manager | Free. Key and BPM come mostly from filenames, with audio BPM detection in beta. https://www.adsrsounds.com/best-sample-managers/ |
| Loopcloud | Imports local folders and auto-tags BPM, key, instrument, genre and mood. Plays in time and key with the DAW. https://www.loopcloud.com/cloud/blog/4670-Should-I-choose-Splice-or-Loopcloud- |
| Splice Desktop v5 / Bridge | Splice catalog only. Bridge previews in project key and tempo. https://splice.com/tools/desktop |
| Waves Cosmos | Free AI tagging; search by instrument, key, BPM or tag. |
| Mixed In Key 11 | Best-regarded key detector (one 2026 test: 178/200 correct). Built for full tracks more than short loops. https://blog.dubspot.com/dubspot-lab-report-mixed-in-key-vs-beatport |
| Waves Key Detector | Plugin key detection on a track. |

---

## 3. Ideas and technical building blocks

### Harvesting jams (slicing)
- **Bar-grid slicing (best for synced hardware jams):** if the jam was recorded at a known tempo, read the tempo and arrangement from the .als, which your app can already do. Propose cuts on 1/2/4/8-bar boundaries, then rank candidates by RMS, novelty and loop-seam similarity (compare the start and end of the segment), and auto-snap to zero crossings with micro-fades.
- **Silence/RMS gating** splits long jams into "sections". **Onset/transient detection** finds drum hits for one-shot extraction: cut from the onset to the next onset or a decay threshold, normalise, then fade out.
- **Optional:** run Live's stem separation on the jam first (Drums stem, then onsets), or use Demucs locally via shell.
- **Libraries:**
  - essentia.js (WASM): onset detection, `KeyExtractor`, `RhythmExtractor2013`/`PercivalBpmEstimator`, HPCP chroma, loudness. https://mtg.github.io/essentia.js/docs, https://essentia.upf.edu/essentiajs, example: https://dev.to/tagmybeat/i-built-a-free-music-tool-i4l
  - Meyda (feature extraction: RMS, spectral centroid, flux, MFCC, chroma), good for similarity vectors and duplicate checks. https://meyda.js.org
  - @audio/beat (pure-JS onsets). https://github.com/audiojs/beat
  - aubio: node bindings or the aubio CLI via shell (`aubioonset`, `aubiotempo`, `aubionotes` for the root of one-shots). https://github.com/aubio/node-aubio
  - Since the app has shell access, `essentia_streaming_extractor_music`, `aubio` or `ffmpeg silencedetect` run natively and fast, avoiding WASM limits.
  - Key detection on short loops is unreliable. Show the top-2 candidates plus confidence, and let him confirm with one click. Default to the jam's known key (from the .als clip `ScaleInformation`) when available. Pitched one-shots: detect f0 (YIN/pYIN in essentia) and give the root note plus cents offset, which also covers tuning tags.

### Writing files
- **WAV metadata in JS:** the `wavefile` npm package reads and writes `smpl`, `cue`, `bext`, `iXML` and LIST/INFO. The `acid` chunk is not supported, so hand-write that 24-byte chunk (flags, root note, beats, meter, float tempo; layout from libsndfile).
  - https://www.npmjs.com/package/wavefile
  - https://github.com/rochars/wavefile
- **Drum Rack and instrument .adg generation:** gzipped XML. Best approach is to save a template rack from Live 12.4 (a Drum Rack with one Drum Sampler or Simpler pad, and a Sampler multisample), then clone the pad branch XML, swap `SampleRef/FileRef` (relative path plus absolute path) and set `ReceivingNote` (pad note, C1 = 36) and the branch name. For multisamples, set Sampler `KeyRange`/`RootKey` zones from the detected root notes. References:
  - https://github.com/Miserlou/ADGMaker
  - https://github.com/therustmonk/adgmaker
  - Ableton-Device-Creator (Python, drum rack and sampler .adg, updated Nov 2025): https://relatedrepos.com/gh/ben-juodvalkis/Ableton-Device-Creator
  - https://github.com/kmontag/alpax
  - https://github.com/Sample-Offline/ableton-under-the-hood
  - https://github.com/elixirbeats/abletoolz
  - Cycling '74 thread (the Live API can't build racks, so write XML): https://cycling74.com/ja/forums/writing-an-ableton-drum-rack-from-node-for-max-because-the-live-api-cant
  - Auto-kit idea: pick kick, snare, hat and perc by onset class and spectral centroid, and lay them out in GM-ish pad order (36 kick, 38 snare, 42 closed hat, 46 open hat).
- **.alc for loops:** template-clone a Live-saved clip, setting the warp markers (start beat 0, end = bars*4 at the sample time), loop points, name, color and clip scale. This gives drag-and-drop loops that arrive warped and in key.
- **Tags:** write Live XMP (`Key|C`, `Scale|Minor`, `BPM|120`, `Instrument|Juno-106`, `Mood|...`, `Source|Jam 2026-12-01`, `Tuning|A440`), plus your own JSON/SQLite index for faceted search in the app.

### Previews, UI and dedupe
- **Waveform previews:** precompute peaks (min/max per pixel bucket) with ffmpeg or the Web Audio decode, and cache them as a small PNG/JSON next to the index. `audiowaveform` (BBC) CLI or wavesurfer.js for the UI.
- **Tagging UI best practices:** auto-fill everything (instrument from the jam's track name, BPM and key from the set), then confirm with one keystroke. Use tag chips with hierarchy (Category|Tag), keyboard-first shortcuts (1–9 for mood presets), batch-apply to a selection, audition with spacebar, and "tag like previous". Keep a small controlled vocabulary per group to avoid typo tags.
- **Finding and dragging:** a faceted filter (type, instrument, key with compatible keys or Camelot, BPM range with half/double time, mood) plus similarity (Meyda MFCC vectors, cosine). Native drag-out of the file path (or .alc/.adg) into Live works if the app's shell supports OS file drag. Alternatively, rely on the Live browser using the tags written above.
- **Duplicate detection:** SHA-1 for exact duplicates; Chromaprint `fpcalc -raw` for near-duplicates (fingerprint the full length, since short files are an issue); for one-shots, compare MFCC and envelope vectors.
  - https://github.com/acoustid/chromaprint
  - https://pkg.go.dev/codeberg.org/derat/soundalike

---

## "Noni"
Nothing called "Noni" turned up in Ableton or music-tech searches (no device, sampler, plug-in or app). The closest names are Ableton **Note** (iOS sketch app with a sampler) and **Noiiz** (sample service and Connect Pro plugin). "Noni Machines" is most likely just his own User Library or brand name, as the brief says. Use the `NM_` prefix and a `Noni Machines` tag group.
