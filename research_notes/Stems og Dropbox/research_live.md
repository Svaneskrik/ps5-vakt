# Research: Ableton Live 12 stems, Collect/Freeze/Bounce automation, .als sample references, Dropbox handoff

Date: 2026-12-13. **How this was researched:** this session's network blocked direct fetching of ableton.com, help.ableton.com, help.dropbox.com, cycling74.com, cdm.link, kvraudio and soundonsound. Facts from those sites come from web-search result summaries, and their URLs are listed so the claims can be checked. GitHub repos were cloned and their source code was read directly, so those facts are verified first-hand. Anything marked **[UNVERIFIED]** comes from memory, an inference, or a single community post.

---

## 1. Live 12 stem export and the new bounce/stem features

### Export Audio/Video (File menu, Cmd+Shift+R)
- **Rendered Track:** `Main` (called "Master" before Live 12), `All Individual Tracks`, `Selected Tracks Only`, or a single named track.
  - Per the manual, "All Individual Tracks" renders "the post-fader signal at the output of each individual track, including Group Tracks, return tracks and the Main track… a separate audio file for each track. Only tracks that output audio are exported." All the files have the same length, so they line up in another DAW. https://www.ableton.com/en/live-manual/12/exporting-audio-and-video/ (seen through search summaries) and https://www.ableton.com/zh-cn/manual/managing-files-and-sets
- **Include Return and Master Effects:** only applies to individual-track or selected-track export and is greyed out otherwise. It prints the return and master processing into each stem. https://help.ableton.com/hc/en-us/articles/360000843404 ("Importing and exporting stems")
- **Other options:**
  - Render Start / Render Length. The default is the Arrangement loop or time selection, which gives the export range.
  - Render as Loop: wraps effect tails to the start, for loops.
  - Convert to Mono.
  - Normalize.
  - Create Analysis File (.asd).
  - Sample Rate: 22.05 to 192 kHz. The dropdown marks the project rate with a speaker icon.
  - Encode PCM, with file type WAV, AIFF or FLAC.
  - Bit depth 16, 24 or 32 (float).
  - Dither options: Triangular, Rectangular, POW-r 1/2/3, or none.
  - Encode MP3 (320 kbps CBR).
  - Video encoder.

  Most of these labels come from memory of the Live 11/12 dialog and the search summaries, so treat the exact label list as **[UNVERIFIED]**. Ableton's stem guide recommends turning off Render as Loop, Convert to Mono and Normalize for stems. Bit depth and dither are covered in the Audio Fact Sheet: https://www.ableton.com/en/live-manual/12/audio-fact-sheet/
- **Real-time rendering:** forced if the set has an External Audio/Instrument effect, and can also be forced via Options.txt. https://help.ableton.com/hc/en-us/articles/209067709-How-to-render-audio-in-real-time
- **File naming:** for multi-track export, Ableton documents no naming pattern. The observed behaviour is "<chosen name> <track#>-<track name>.wav" in the chosen folder, but this is **[UNVERIFIED]**. There is no user naming template (users have asked for wildcards: https://forum.ableton.com/viewtopic.php?p=1690755). Your app should detect the new files by timestamp or folder diff, not by predicting their names.

### New in Live 12.x
- **Live 12.2 (released June 11, 2025):**
  - *Bounce to New Track* renders clips or a time selection from any MIDI or audio track, with all processing, onto a new audio track. Also available on Push.
  - *Bounce Track in Place* replaces "Freeze and Flatten". It commits the whole track as audio and overwrites the original content.
  - *Paste Bounced Audio*: copy a MIDI clip and paste it onto an audio track as rendered audio.
  - Sources:
    - https://www.ableton.com/en/blog/live-12-2/
    - https://help.ableton.com/hc/en-us/articles/22998838817820 ("Committing Audio in Live")
    - https://help.ableton.com/hc/en-us/articles/22999165562396 ("Bounce Tracks to Audio FAQ")
    - https://www.ableton.com/en/live-manual/12/bounce-to-audio/ (manual chapter "Bounce to Audio")
- **Live 12.3 (released Nov 25, 2025; beta Sept 2, 2025):**
  - Stem Separation splits an audio clip into Vocals, Drums, Bass and Others. It runs locally, uses Music AI algorithms, and is in **Suite only**. It works from Session view, Arrangement view and the browser.
  - Also added: Bounce Groups (Bounce Group in Place), faster bouncing, and Splice integration.
  - Sources:
    - https://www.ableton.com/en/blog/live-12-3-is-here/
    - https://www.ableton.com/en/stem-separation-in-ableton-live/
    - https://www.musicradar.com/music-tech/stem-separation-splice-integration-ableton-is-playing-catch-up-with-live-12-3-but-its-best-new-features-are-the-ones-hidden-beyond-the-headlines
  - Stem separation splits audio *into* stems. It does not export your mix stems, so it is not a substitute for "All Individual Tracks".
- **Live 12.4 (released May 5, 2026; latest point release 12.4.15 per the release notes):**
  - Adds Link Audio, Learn View, and an improved Stem Separation workflow.
  - Nothing new for export automation was found.
  - Sources:
    - https://www.ableton.com/en/blog/live-12-4-is-out-now/
    - https://help.ableton.com/hc/en-us/articles/26963870210076-What-s-new-in-Live-12-4
    - https://www.ableton.com/en/release-notes/live-12/
  - The unofficial decompiled MIDI Remote Scripts repo is also at Live 12.4: https://github.com/gluon/AbletonLive12_MIDIRemoteScripts
- **Bounce point:** bounces are post-device and pre-mixer for normal tracks, so they exclude volume, pan and sends. Bounce Group in Place takes the group's output before Main effects. Export is post-fader. (Bounce FAQ, above.)
- **Shortcuts:**
  - Freeze/Unfreeze: Cmd+Opt+Shift+F. https://help.ableton.com/hc/en-us/articles/22998838817820
  - Export: Cmd+Shift+R.
  - Collect All and Save, Bounce Track in Place, and Bounce to New Track: no default shortcut was found **[UNVERIFIED]**.
  - Live 12 shortcut list: https://www.ableton.com/en/live-manual/12/live-keyboard-shortcuts/ and https://help.ableton.com/hc/en-us/articles/12840878679452

---

## 2. What can be triggered programmatically?

| Action | LOM / Python Remote Script | Max for Live | Command line | macOS UI scripting (System Events / Keyboard Maestro) |
|---|---|---|---|---|
| Export Audio/Video (stems) | **No** | **No** | **No** | Menu: yes. The dialog: fragile (see below) |
| Collect All and Save | **No** | **No** | **No** | Yes (File menu item, then confirmation dialogs) |
| Freeze / Flatten / Bounce in Place / Bounce to New Track | **No** (read-only `can_be_frozen` / `is_frozen`) | **No** | **No** | Yes for menu or shortcut on selected tracks. The LOM *can* select tracks first. |
| Save | No `save` in the LOM **[UNVERIFIED, none seen]** | No | No | Cmd+S |
| Open a set | n/a | n/a | `open -a "Ableton Live 12 Suite" /path/Set.als` works | yes |

**Evidence:**
- **LOM has no freeze or export calls.** The decompiled Live 12.4 scripts (`_MxDCore/LomTypes.py` in gluon/AbletonLive12_MIDIRemoteScripts) only expose the properties `can_be_frozen` and `is_frozen`. A grep of all Live 12.4 remote scripts finds no bounce, freeze, flatten, render or export calls. (Read first-hand.)
  - Community statements agree:
    - "It cannot freeze and flatten your tracks automatically as the Ableton API does not allow that." (r9295/abelton-mixdown-automation, README, read first-hand: https://github.com/r9295/abelton-mixdown-automation)
    - The Cycling '74 forum says the LOM only has the is_frozen and can_be_frozen attributes (https://cycling74.com/forums/way-to-freeze-flatten-tracks-via-live-api).
    - The Cycling '74 forum says "no way to export audio via the Live API" (https://cycling74.com/forums/auto-audio-export).
    - https://forum.ableton.com/viewtopic.php?p=1810506
- **AbletonOSC** (https://github.com/ideoforms/AbletonOSC, the main OSC bridge over the LOM) has only `/live/song/export/structure`, which writes song structure JSON. It has no audio export, freeze or save. (Read first-hand.)
  - The LOM is still useful for the app: it can list tracks, select tracks, read names, and read `is_frozen`, `can_be_frozen` and `has_audio_output`. It can also mute or solo for a "solo-and-export" loop.
  - To use it, you install a Remote Script (into `~/Music/Ableton/User Library/Remote Scripts/`) and select it in Preferences > Link/Tempo/MIDI. Docs: https://help.ableton.com/hc/en-us/articles/206240184-Creating-your-own-Control-Surface-script
- **Command line:** Live has none for export or collect. It only opens a set passed as an argument, and Options.txt flags tweak behaviour, not batch actions. https://help.ableton.com/hc/en-us/articles/6003224107292 and https://forum.ableton.com/viewtopic.php?p=1364555
- **UI scripting:**
  - Live on macOS uses the native menu bar, so `tell application "System Events" to tell process "Live" to click menu item "Collect All and Save" of menu "File" of menu bar 1` is feasible. The process name "Live" and the exact menu titles are **[UNVERIFIED]**; enumerate `menu bar 1` at runtime first. The app needs Accessibility permission. Apple's guide: https://developer.apple.com/library/archive/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/AutomatetheUserInterface.html
  - Live's own dialogs (the Export dialog and the Collect dialog) are custom-drawn, not native Cocoa controls. They are probably not visible to Accessibility, so you can't reliably set "All Individual Tracks" or the bit depth by script **[UNVERIFIED, strong community consensus]**.
  - Live remembers the last-used export settings. A practical flow is:
    1. The user sets the stem settings once.
    2. The app sends Cmd+Shift+R, then Return.
    3. The native macOS save panel opens; type the path with Cmd+Shift+G.
    4. Press Return and watch the folder.
  - Keyboard Maestro users report it works for freeze and flatten (https://forum.ableton.com/viewtopic.php?p=1822019). A KM thread on batch export from many sets had no working solution: https://forum.keyboardmaestro.com/t/how-to-open-up-multiple-files-and-export-all-of-them-from-a-program-exporting-wav-from-ableton-live-song-projects/8489
  - You can also assign macOS App Shortcuts to menu items such as "Freeze Track" or "Bounce Track in Place" (System Settings > Keyboard > App Shortcuts); users report mixed results.
- **Third-party tools:**
  - "Stemb" (https://stemb.itch.io/stemb) is a macOS tool that advertises auto-exporting individual tracks from projects. It was not evaluated **[UNVERIFIED]**.
  - No open-source "AbleExport" was found.
  - **Conclusion:** no headless or official way exists. The best UX is semi-automatic: the app opens the set (`open`), and then either guides the user ("press Cmd+Shift+R, choose All Individual Tracks, export to <folder>") while watching that folder, or tries keystroke automation as an opt-in. Freeze and bounce automation is limited to "select tracks via LOM or keys, then send the menu command".

---

## 3. How .als stores sample references (for a do-it-yourself Collect)

- **File format:** a `.als` file is gzip-compressed XML (`<Ableton MajorVersion=… MinorVersion="12.0_…" Creator="Ableton Live 12.x">`). Decompress and recompress with gzip; Live accepts a standard gzip stream. https://github.com/Sample-Offline/ableton-under-the-hood (read first-hand)
- **Live 11+ shape of a reference** (inside `SampleRef`, `AudioClip`, Simpler/Sampler `MultiSamplePart`, and also `.amxd` device refs):
```xml
<SampleRef>
  <FileRef>
    <RelativePathType Value="3" />
    <RelativePath Value="Samples/Processed/Consolidate/foo.wav" />
    <Path Value="/Users/x/Desktop/pop_vox Project/Samples/Processed/Consolidate/foo.wav" />
    <Type Value="2" />
    <LivePackName Value="" />
    <LivePackId Value="" />
    <OriginalFileSize Value="4992044" />
    <OriginalCrc Value="35868" />
  </FileRef>
  <LastModDate Value="1694844696" />
  <SourceContext />
  <DefaultDuration Value="1248000" />
  <DefaultSampleRate Value="48000" />
</SampleRef>
```
- **Pre-Live-11 sets** use a different shape: a hex-encoded `Data` blob holding the path, `RelativePathElement Dir=…` children, `HasRelativePath`, `FileSize` / `Crc` / `MaxCrcSize`. Live 12 converts them on save.
- **RelativePathType** (from the abletoolz source, read first-hand):
  - `1` = absolute / external: Live uses `Path`.
  - `3` = project-relative: `RelativePath` is resolved against the project folder (the folder containing "Ableton Project Info").
  - `5` = Pack or Core Library content: `LivePackName` / `LivePackId` are set and must not be rewritten.
  - `6` = User Library-relative.
  - `7` = seen in sets, meaning not documented.
  - `0` = none/missing (from the old alsample script, Live 9 era).
  - Important: Live resolves `RelativePath` **first**. When rewriting, always write `RelativePath`, `RelativePathType` and `Path` together; otherwise Live loads the stale file.
- **OriginalCrc:** CRC-16/UMTS, also called CRC-16/BUYPASS (poly 0x8005, init 0, no reflection, no xor-out). It covers the **first 16384 bytes** of the file's raw bytes. `OriginalFileSize` is the byte size. Size 0 with CRC 0 is common and means "not stored". Live uses size and CRC to verify or auto-find files, so a byte-identical copy keeps the same values. (`abletoolz/samples/crc.py`, verified by its author against Live 9 to 12 sets.)
- **A DIY collect algorithm** (this mirrors Live's own collect, which copies into `Samples/Imported/`):
  1. Gunzip and parse the set, then walk every `FileRef`.
  2. Skip references with type 5 or a non-empty `LivePackName` (Packs and Core Library), unless you also want to collect those.
  3. Resolve each reference. If it is type 3 and `projectDir/RelativePath` exists, it is already collected. Otherwise use `Path`.
  4. Copy the file to `<Project>/Samples/Imported/<name>` and handle name clashes. Also copy the `.asd` next to it if one exists.
  5. Set `RelativePathType=3`, `RelativePath=Samples/Imported/<name>` and `Path=<new absolute path>`. Leave the CRC and size unchanged, since the copy is byte-identical.
  6. Gzip the result back, keep a backup, and do this only while the set is **not open in Live**.
  7. Also look at `.amxd` references (Max for Live devices) and `.adg`/`.adv` preset references if you want to match "Collect All" fully. Plugin-internal samples (Kontakt and similar) are not handled by Live's collect either.
- **Existing tools:**
  - **abletoolz** (Python ≥3.12, MPL-2.0, active as of Nov 2026, Live 8.2 to 12): https://github.com/elixirbeats/abletoolz, `pip install abletoolz`. It has `--check-samples`, `--check-plugins`, `--fix-samples-collect -s` (collects found audio into the project's `Samples/Imported`), `--fix-samples-absolute`, and XML dump. It is the best reference implementation, with its own CRC, path-type and gzip handling. You could call it from the app via child_process, or port its logic to JS.
  - **dawtool** (Python, .als v8 to 12, focused on markers and tempo): https://github.com/offlinemark/dawtool
  - **tommcc/alsample** (2013, Live 9 era, relinks samples in preset libraries): https://github.com/tommcc/alsample
  - **@pohy/ableton** (npm, JS .als parser, last commit 2020): https://www.npmjs.org/package/@pohy/ableton
  - **ableton-under-the-hood** (notes on gzip round-trip, FileRef, `filerefmap.db` pack mappings): https://github.com/Sample-Offline/ableton-under-the-hood

---

## 4. Pitfalls when moving Live projects between Macs via Dropbox

- **Ableton's official position** is not to keep projects or samples as cloud placeholders (online-only). Live can't find them, and cloud-synced folders in the browser are a known cause of missing files. https://help.ableton.com/hc/en-us/articles/360002855960 ("Cloud storage best practices") and https://help.ableton.com/hc/en-us/articles/209070829 ("Missing media files")
- **Dropbox on File Provider (the modern macOS client):**
  - The folder is `~/Library/CloudStorage/Dropbox`, or `Dropbox-<Team name>` / `Dropbox (Personal)` style for multi-account setups **[naming UNVERIFIED]**. The old location `~/Dropbox` may persist as a symlink on some machines.
  - The folder location can't be changed, except for an external-drive rollout to some users.
  - Files not marked "Make available offline" can be made **online-only automatically when disk space is low**.
  - Sync is throttled on battery or heat.
  - https://help.dropbox.com/installs/macos-support-for-expected-changes and https://help.dropbox.com/installs/locate-dropbox-folder
  - **Detecting online-only files:**
    - The file has the `SF_DATALESS` flag (0x40000000) in `st_flags`. Check it with `lstat`, or `stat -f %Xf`, or `ls -lO` (shows "dataless").
    - Reading the file content triggers download (materialization), and `stat`ing a path can materialize dataless *parent folders*.
    - Before copying or exporting, the app should either force materialization (read each file, or have the user "Make available offline") or warn.
    - Sources:
      - https://developer.apple.com/forums/thread/808635
      - https://eclecticlight.co/2026/05/09/explainer-file-provider-and-cloud-services/
      - https://mjtsai.com/blog/2023/05/11/getting-ready-for-dataless-files/
  - Node's `fs.lstatSync` does **not** expose `st_flags`, so shell out to `stat -f %Xf <file>` or use `ls -lO`. A `fileproviderctl materialize` subcommand may exist, but it is **[UNVERIFIED]**.
- **Finding the Dropbox path locally:**
  - `~/.dropbox/info.json` is officially documented. It is a JSON object with `personal` and/or `business` keys, each with `path`, `host` and `is_team`, plus `subscription_type`.
  - Under File Provider, `path` should point to the CloudStorage folder, but this is **[UNVERIFIED]**. Fall back to scanning `~/Library/CloudStorage/Dropbox*`.
  - https://help.dropbox.com/installs/locate-dropbox-folder
- **Shared vs personal folder:**
  - Locally there is no documented marker **[UNVERIFIED]**.
  - Reliable method: the Dropbox API `files/get_metadata`. `sharing_info` is present only if the item is inside a shared folder, and it gives `parent_shared_folder_id`; `sharing/get_folder_metadata` then lists members. `sharing/list_folders` lists all shared folders.
  - Caveats: a shared folder ID appears only once someone has been added, and team/home namespace IDs can look like shared-folder IDs.
  - https://www.dropboxforum.com/discussions/101000014/2filesget-metadata-not-returning-all-keys-e-g-sharing-info-and-parent-shared-fol/756461
  - The session also has a Dropbox MCP connector that can read metadata and sharing info.
- **Conflicted copies:**
  - Pattern: `Name (Editor's conflicted copy YYYY-MM-DD).als`, sometimes with a suffix such as " (1)". Since about Apr 2026 there is also a "(shared folder conflict)" folder variant on macOS.
  - Scan for these before and after handoff, and never let both Macs have the set open at the same time.
  - Sources:
    - https://help.dropbox.com/organize/conflicted-copy
    - https://gist.github.com/jduprey/232ba910265d4cbbd495
    - https://teamdynamix.umich.edu/TDClient/30/Portal/KB/Article/11835/Dropbox-Understanding-and-Resolving-Conflicted-Copies
- **Live writing while Dropbox syncs:**
  - Temp and backup files (`Backup/`, `.als` saves, `Samples/Recorded`, freeze files) can be locked or synced mid-write. Users recommend pausing sync while working (https://forum.ableton.com/viewtopic.php?p=1554630).
  - Safer pattern for the app: work on a local project, then on "Send til Dropbox" copy a *finished, collected* snapshot into Dropbox (and/or a zip).
  - Never delete "Ableton Project Info". Its loss breaks relative resolution (https://help.ableton.com/hc/en-us/articles/209070829).
- **Project folder rules:**
  - A Live Project is the folder containing "Ableton Project Info". Several sets can share one project.
  - Collected files go into `Samples/Imported`. Recordings go to `Samples/Recorded`, and processed audio (consolidate, freeze, bounce) to `Samples/Processed/...`. Copy the whole project folder, not just the .als.
  - Transfer guide: https://help.ableton.com/hc/en-us/articles/209071909
  - Collect All and Save: https://help.ableton.com/hc/en-us/articles/209775645
- **User Library and Packs:**
  - Collect All and Save has per-source options: Elsewhere, User Library, Factory/Core Library, other Packs. Factory pack samples are usually *not* collected by default. They resolve on the other Mac only if the same Packs are installed (`RelativePathType` 5 with `LivePackId`).
  - For a robust handoff, enable collecting from all sources in the Collect dialog. Or have the DIY collector also copy type 5/6 files, but only if the files exist locally, because Pack references store no absolute path.
- **Max for Live:**
  - `.amxd` devices are collected into the project, but collected M4L devices can break if they depend on abstractions or JS files outside the .amxd. Freeze devices that are audio-only, or make sure the device is installed on the receiving Mac.
  - https://help.ableton.com/hc/en-us/articles/209069749-Max-for-Live-devices-stop-working-after-Collect-All-and-Save
- **Plug-ins:**
  - Collect never copies plug-ins. For a receiver without them, Ableton recommends Freeze and Flatten (Live 11) or Bounce Track in Place (Live 12.2+) on tracks with third-party plug-ins (https://help.ableton.com/hc/en-us/articles/209071909).
  - A **frozen** (not flattened) track plays back on a Mac without the plug-in, but it can't be unfrozen or edited there. Unfreezing needs the plug-ins.
  - Bounce Track in Place is destructive, so do it on a copy of the set ("Save as … (for sending)").
  - AU plug-ins are Mac-only; this only matters cross-platform.
  - The bounce and freeze point is pre-mixer, so volume, pan and sends stay live.
- **Sample rate:**
  - The sample rate is not stored per set in a way that forces the audio device. Live plays at the receiver's interface rate and resamples clips in real time.
  - Freeze files and bounces are rendered at the rate in use when they were made.
  - For stems, export at the project's working rate. The rate is marked in the export dropdown, but it is not readable from the LOM **[UNVERIFIED]**.
  - Agree on 44.1 or 48 kHz between the two machines.
  - Pro Tools needs all imported stems at the session rate. Live's export writes the chosen rate, and Pro Tools converts on import if needed.

---

## Practical implications for the app
1. **"Lag stems":** cannot be fully headless. Implement it as:
   1. `open -a "Ableton Live 12 Suite" set.als`
   2. Instruct the user, or opt-in keystroke-automate, Cmd+Shift+R with "All Individual Tracks" (or "Selected Tracks Only") at 24-bit WAV and the project rate, with Normalize/Loop/Mono off. Turn "Include Return and Master Effects" on or off depending on the recipient.
   3. Watch the target folder with fs.watch until the file sizes are stable.
   4. Optionally rename or zip the files and open the folder with shell.openPath.
2. **"Send til Dropbox":**
   - *Plain copy*: copy the whole project folder, excluding `Backup/`. Check for dataless source files and conflicted copies first.
   - *Collect All and Save*: either let the user run Live's own command (menu automation possible), or run a DIY collect on a **copy** of the project. abletoolz `--fix-samples-collect` already implements it.
   - *Freeze/Flatten/Bounce*: only possible inside Live, as a manual step or by UI scripting the menu on selected tracks. Do it on a "(for sending)" copy of the set. Detect afterwards via the .als whether tracks are frozen: the track XML has a `Freeze` element **[UNVERIFIED]**. The LOM `is_frozen` property also works if a remote script is installed.
