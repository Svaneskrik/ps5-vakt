# Prosesseringsspor: hardware processing chains with Live 12 (+ Pro Tools), research notes

Date: 2026-12-13. Sources were found with web search. ableton.com and help.ableton.com could not be fetched directly from this sandbox (DNS blocked), so the Ableton points below come from search-result excerpts of those pages. Check details marked (verify) on the real pages.

## 0. What is "splice mk2"?
- **Most likely: Serpent Audio Splice MkII.** It is a 1176-style FET compressor with four circuit modes (Blackface, Bluestripe, plus the hybrid modes "Blueface" and "Blackstripe"), stereo link, external sidechain send/return, ratios 2/4/8/12/20:1 plus bypass, and a VU meter. It comes as a 2U rack unit and as a 500-series module. The name matches exactly.
  - https://www.soundonsound.com/reviews/serpent-audio-splice-mkii
  - https://tapeop.com/reviews/gear/107/splice-mkii-fet-compressor
  - https://fast-and-wide.com/equipment-releases/outboard/7683-serpent-audio-splice-mkii-
- Less likely, if he meant SPL ("ess-pe-ell"):
  - SPL IRON (some dealers call the v2 "MK2"): https://www.turramusic.com.au/products/spl-iron-mk2
  - SPL Transient Designer 4 Mk2: https://www.thomann.co.uk/spl_transient_designer_4_mk2.htm
  - SPL Stereo Vitalizer Mk2-T: https://www.soundonsound.com/reviews/spl-vitalizer-mk2-t
  - SPL MixDream XP Mk2 (a summing mixer, not a compressor)
- Ask him. If it is the Serpent, it is mono per unit unless he has two linked.

## 1. Best practice for hardware inserts in Live 12

### External Audio Effect (EAE) vs External Instrument
- **EAE** is the insert for audio processors (compressors, EQs, pedals). It works on a track or on a return. It has Audio To/From, Gain, Hardware Latency, Dry/Wet, Invert and peak meters. https://help.ableton.com/hc/en-us/articles/360005113200 , https://www.soundonsound.com/techniques/using-external-audio-ableton-live
- **External Instrument** sends MIDI out and brings audio back. It is for synths and drum machines, not for processing audio. For the pedals it is useful only as a MIDI-plus-audio wrapper (for example, sending a BigSky program change and capturing audio in one device). For preset changes, a plain MIDI track or clip sending to the mioXL port is simpler. https://help.ableton.com/hc/en-us/articles/209774265
- The Dry/Wet control in EAE gives in-device **parallel processing**: Live delay-compensates the dry path against the device's latency. Watch phase if the box inverts polarity; the Invert button fixes it. For NY-style compression, use a wet-only return and blend with the send instead (clear and easy to automate).
- Mono boxes (the Splice MkII, mono compressors): EAE is stereo, so route Audio To/From to a single channel (for example "5" not "5/6") when the box is mono. Check how the return is panned. (verify the mono options in the Live 12 manual: https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/)

### Latency
- EAE delays audio by Live's **Overall Latency** (shown in Preferences), and Live compensates for that automatically. The **Hardware Latency** field adds the extra delay that the hardware or the converters add, and any non-zero value raises the global latency. You can show it in ms or in samples (verify). https://help.ableton.com/hc/en-us/articles/360010545559 , https://help.ableton.com/hc/en-us/articles/360001820360
- **Driver Error Compensation (DEC)** is a separate, global setting. It fixes an interface that reports its latency wrongly, it only applies when recording with Monitor Off, and Ableton says to leave it at 0 unless the built-in loopback lesson shows an error (Help View → Audio I/O → DEC lesson). RME drivers usually report correctly, and a loopback ping on RME often matches the reported figure. https://help.ableton.com/hc/en-us/articles/115000234830 , https://help.ableton.com/hc/en-us/articles/19450890686876 , https://forum.rme-audio.de/viewtopic.php?id=33861
- Live 12 changed recording compensation: with Monitor In or Auto, the new "Keep Latency" option decides whether recordings are compensated. For print tracks, use Monitor Off, or know what that option is set to. https://help.ableton.com/hc/en-us/articles/19450890686876
- **No built-in ping in EAE**, as Ableton forum moderators confirm. Workarounds:
  - Send a click clip through the loop, record it back, and measure the offset in samples.
  - Use the M4L "Latency Meter": https://maxforlive.com/library/device.php?id=1561
  - Use the UCSD TH latency patch: https://trevor.ucsd.edu/a/wp6/?p=167
  - Thread: https://forum.ableton.com/viewtopic.php?p=1820178
- Ping the loop with the box bypassed or at true bypass. A digital pedal adds its own DSP latency, so measure each box separately. A pure analog box adds about 0 beyond the converters. Re-ping when you change sample rate or buffer size. https://cdn.eventideaudio.com/manuals/h9000/2.1.12/content/setup/DAWLatencyCompensation.html
- "CTC-1": I found no latency tool by that name. The equivalent tools are Studio One Pipeline XT's "Auto" ping, Reaper ReaInsert's "Ping detect", Pro Tools' H/W Insert Delay table, and the M4L Latency Meter.
- Auto-Align 2 (Sound Radix) is meant for mic and phase alignment of multitrack sources as the first plugin in the chain. It is not documented for hardware-insert latency. Use it at most as a post-print check for parallel blends. https://www.soundradix.com/products/auto-align/

### Gain staging and levels
- RME Fireface UC: the rear line outs have selectable -10 dBV, +4 dBu or HiGain. 0 dBFS equals +13 dBu at the +4 setting and +2 dBV at -10. +4 dBu is about 12 dB hotter than -10 dBV. https://rme-audio.de/analog-and-digital-audio-signal-levels.html , https://forum.rme-audio.de/viewtopic.php?id=38385 , datasheet https://im.static-thomann.de/pics//atg/atgdata/document/specs/229395_datashett.pdf
  - Note (from memory, verify in the UC manual): on the UC, analog outputs 7/8 are the headphone output. His pedal loop uses outs 5-6, which is correct.
- Pro outboard (Serpent, Wes Audio, SPL): use +4 dBu and aim for about -18 to -12 dBFS peaks going out, so the units' meters and thresholds behave as designed. Set the gain staging target in DAW dBFS and write it on the recall card. https://www.soundonsound.com/sound-advice/q-how-do-set-my-daw-levels-match-my-hardware
- **Pedals (Strymon DIG, El Capistan, BigSky):** these expect instrument or line level (Strymon pedals take a fairly hot input). Either set the UC outs to -10 dBV and trim the EAE Gain down, or use a re-amp box (Radial X-Amp or ProRMP: balanced +4 line to about -18 dBu instrument level, with transformer isolation that also kills ground loops). Bring the pedals back to line inputs with gain, or through a DI if the level is low. https://www.soundonsound.com/sound-advice/q-how-common-re-amping , https://www.sweetwater.com/insync/re-amping/ , https://reverb.com/news/how-to-reamp-your-guitar-signal-in-your-recording-rig
- **DC-coupled outputs** only matter for sending CV to modular gear. They are irrelevant, and a mild risk, for compressors and pedals. I found no source that says the UC outputs are DC-coupled; assume they are AC-coupled. Never send DC or CV to the pedal and compressor loop.

### Printing (Freeze, Bounce, Resample)
- When EAE or External Instrument is in the chain, **Freeze and Bounce run in real time**, not offline. Live 12.2 added **Bounce to New Track** (Cmd+B; it renders clips or a time selection with all processing to a new track) and renamed Freeze+Flatten to **Bounce Track in Place**. Both work with hardware but at 1x speed. https://help.ableton.com/hc/en-us/articles/22998838817820 , https://help.ableton.com/hc/en-us/articles/22999165562396 , https://www.ableton.com/en/live-manual/12/bounce-to-audio/
- There are user reports of crashes with Bounce on 12.2.1, so print-track recording is the more robust choice. https://forum.ableton.com/viewtopic.php?p=1834514
- **Dedicated print track (recommended):** the source track (or a send to a hardware return) feeds an EAE, and a new audio track records it with Audio From set to the return track ("Post FX") or to "Resampling", **Monitor Off**, and armed. Leave room for tails: delay and reverb pedals ring on, so add 2–10 s after the clip.
- Feedback prevention: never let a track that records Ext. In 7–8 also monitor it while that same signal is being sent out 5–6. Keep print tracks at Monitor Off. Do not put the print track's output on a return that feeds the hardware. https://violetrecording.com/how-to-resample-in-ableton/
- Monitoring: hear the hardware through the EAE on the return, which is delay-compensated. If monitoring through the RME direct (TotalMix), mute in Live to avoid doubling.

## 2. Workflows and tools in other DAWs
- **Studio One Pipeline XT:** a hardware-insert plugin with an "Auto" ping, sample-accurate compensation, and saved per-device presets. Mixdowns that include hardware inserts must be real time. https://www.soundonsound.com/techniques/pipeline-xt-integrating-outboard-studio-one , https://support.presonus.com/hc/en-us/articles/4443978272397 , https://fenderstudiopromanual.fender.com/en/Content/Built-In_Effects_Topics/External-Effect.htm
- **Reaper ReaInsert:** "Ping detect" measures the loop latency. There is a ReaScript that prints each selected track through hardware as a new take. https://ProRec.com/?p=5020 , https://realgearonline.com/thread/15037/print-multiple-tracks-hardware-reaper
- **Pro Tools:** I/O Setup → H/W Insert Delay (ms per device). It is applied only when that I/O is used as a hardware insert, and only with Delay Compensation on. Measure by sending a click through the loop. https://www.soundonsound.com/techniques/pro-tools-integrating-outboard , https://www.production-expert.com/production-expert-1/pro-tools-i/o-setup-a-complete-guide-for-2026
  - Pro Tools hardware inserts do no real-time ping; the delay value is entered by hand.
  - Bounce or commit with hardware inserts is real time as well.
- **WaveLab External Gear:** automatic or manual latency compensation. A Steinberg moderator says it does not work in the Batch Processor, but multi-file rendering reportedly does. https://steinberg.help/wavelab_pro_plug_in_reference/v9.5/en/_shared/topics/plug_ref/external_gear_plug_in_r.html , https://forums.steinberg.net/t/batch-processing-using-external-gear-not-working/661077
- **Batch through hardware:** there is no polished off-the-shelf Mac tool for this, and people on Gearspace ask for exactly that: point it at a folder, compensate latency, keep tails, add a suffix. https://gearspace.com/threads/batch-processing-samples-audio-through-external-hardware-software-to-do-this.645907/latest , https://gearspace.com/threads/batch-process-through-external-hardware.1302199/
  - Batch Pro (Digital Brain Instruments) processes files through VST/AU plugins in real time, so it could work with a plugin-based hardware insert: https://www.kvraudio.com/news/digital-brain-instruments-releases-batch-pro---batch-processing-tool-for-mac-and-win-34968
  - iZotope RX's batch processor handles plugins only, not hardware.
  - **This gap is the app's opportunity.**
- **Plugin-controlled analog / recall:**
  - Wes Audio GCon (per-unit plugin, plus GConBlackBox for recalling every unit from one plugin instance in the session): https://manualshive.com/en/manual/wesaudio/mimas/957373?page=16
  - Bettermaker (patented DAW recall): https://www.recordingmag.com/news/bettermaker-daw-recall-now-patented/
  - elysia Channex: https://www.soundonsound.com/news/elysia-channex-studio-now-available
  - Check that Wes Audio's plugins have VST3/AU builds that work in Live 12. Live does not run AAX.
- **Recall of non-recallable gear:**
  - Photos with a phone, recall sheets.
  - Session Recall: https://www.soundonsound.com/reviews/session-recall
  - Teaboy and Patchrat: https://apps.apple.com/us/app/patchrat/id1248185350
  - Flock PATCH App (digital patchbay with routing presets, plus photo capture of outboard settings): https://www.milkaudiostore.com/intl/blog/recording-and-mix/patch-app-dx-software-update-for-flock-audio-patch
  - Thread: https://gearspace.com/threads/hardware-recall-software.1467893/
- **Parallel through hardware:** send to a return holding EAE at 100 % wet, blend with the send level, keep the pre-hardware track. Or use EAE Dry/Wet. Compensation must be correct or the blend will comb-filter, so ping first and check by summing an inverted copy against the dry track (it should null).
- **Chaining several boxes:** patch the chain (out 5 → Splice → EQ → pedals → in 7) and treat the whole chain as one EAE with one measured latency. Or chain several EAEs on separate I/O pairs: each adds Overall Latency plus its own hardware latency, and you need more I/O. With a 48-point patchbay, half-normalled points let you insert boxes without repatching.
- **Live control from outside:** AbletonOSC (a Remote Script; it can create tracks, and the track API can set routing) https://github.com/ideoforms/AbletonOSC ; ableton-live-mcp-server https://github.com/Simon-Kansara/ableton-live-mcp-server . Live's routing model: input_routing_type ("Ext. In" or a track name), then input_routing_channel. https://www.ableton.com/en/live-manual/11/routing-and-i-o/

## 3. App ideas (Mac)
1. **Latency ping per chain:**
   - Play a sweep or MLS click out of out N and record in M via CoreAudio, outside Live, with the device set to the same sample rate.
   - Cross-correlate the two and store the samples per chain, per sample rate and per buffer size.
   - Show the value to type into EAE Hardware Latency, and Pro Tools H/W Insert Delay in ms.
   - Run a second ping with the box active to check polarity (catches an inverted correlation peak) and gain (dB difference). A null test confirms the result.
   - Note: Live already compensates its own round trip, so the EAE value equals the measured total minus what Live reports. The app should handle this by doing a calibration ping on a bare patch cable first: hardware latency = chain measurement - bare-cable measurement.
2. **Chain library (JSON):**
   - Patchbay points in order, the I/O pair, mono or stereo, level (+4 / -10), re-amp box yes or no, measured latency, gain offset, polarity.
   - Per-box settings (knobs as fields), a photo, MIDI program changes for the Strymons via mioXL (BigSky preset number and so on).
   - A printable or iPad **recall card** with a patchbay diagram.
3. **Live set generation:**
   - Create or update return tracks with EAE preconfigured (Audio To/From, Gain, Hardware Latency), plus print tracks (Audio From = return, Post FX, Monitor Off, named "PRINT – <chain>").
   - Ways to do it: via AbletonOSC or a custom Remote Script, or by generating .als files (gzip XML) or Live device presets (.adg/.adv) per chain. A preset per chain is the simplest and most robust: "Splice→Pultec.adv" with the right I/O and latency.
4. **Batch processing a folder of samples. Two modes:**
   - (a) **Outside Live (most robust):** the app plays each file directly through CoreAudio on the Fireface out, records the input with pre-roll, tail detection (stop when below -60 dBFS or after a maximum time), and latency trim. It normalizes or matches gain, and writes `<name>__<chain>__<date>.wav` plus a JSON sidecar recording the chain, settings and latency. While running, it sends MIDI program changes per chain or file, and can step through several presets.
   - (b) **Through Live:** the app places files in sequence on an arrangement track with gaps for tails, starts the print track recording, then slices the print into files at known positions using the measured offset.
   - (a) avoids Live's limits; (b) keeps Live's routing and EAE parallel processing.
5. **Naming and logging:**
   - Template `{source}_{chain}_{variant}_{take}`, plus BWF/iXML metadata or a sidecar.
   - A log CSV for the sample library.
   - Store the gain-match value so A/B comparisons are fair.
6. **Safety:**
   - Warn about feedback if the input and output pairs overlap on monitored tracks.
   - Check the output level against the chain's target.
   - Run a -20 dBFS test tone before the batch.
   - Give a re-ping reminder when the sample rate or buffer changes.
7. **Pro Tools export:** the same chain data becomes a table of H/W Insert Delay values (ms) and I/O names, so both DAWs share one chain library.
