# Apps that are both beautiful and functional: exemplars and lessons for a home-studio manual app

Researched 13 Dec 2026. Method: about 17 web searches and fetches. linear.app could not be fetched directly (the host is blocked in this session), so the Linear claims below come from search-result summaries of Linear's own blog URLs. Several "why it's good" analyses come from blakecrosley.com design guides. That site is a third-party secondary source, and it is flagged where used.

## 1. Apple Design Award winners and finalists, 2024–2026

### Takeaway
The ADA jury repeatedly rewards apps that do one job with calm clarity: Crouton, Flighty, Tide Guide and Moonlitt. It rewards polished presentation of dense data (Tide Guide, Flighty), native platform integration (Liquid Glass in 2026), and accessibility as craft (Guitar Wiz). Music-related winners and finalists include djay Pro (2024), Rytmos (2024), Moises (2025 finalist) and Guitar Wiz (2026).

### Cited Findings
**2026** (the official page lists the 2026 awards) — [Apple ADA page](https://developer.apple.com/design/awards/)
- Interaction, app winner: **Moonlitt: Moon Phase Tracker** (Flipping Hues, Italy), for its "simple, elegant SwiftUI design with best-in-class Liquid Glass integration and easy onboarding."
- Visuals & Graphics, app winner: **Tide Guide: Charts & Tables** (Condor Digital), for "Liquid Glass integration, polished data presentation, and custom animations." It was also an Interaction finalist, cited for "clear full-screen charts, useful widgets, and a palette that matches the sky through the day." This is the closest ADA analogue to a data/reference tool.
- Inclusivity, app winner: **Guitar Wiz** (Bijoy Thangaraj), a music-learning app with robust VoiceOver, Dynamic Type, Increased Contrast and Differentiate Without Color support.
- Delight & Fun, app winner: **grug**, with a hand-drawn design and no login or cloud sync.
- Other winners: NBA (visionOS, Innovation) and Primary: News in Depth (Social Impact, "minimal UI", no sensationalism).
- Finalists: **(Not Boring) Camera** ("tactile, big-button design with haptic scroll wheels" plus pro features); **Structured** (a daily planner praised by the neurodivergent community); Blippo+ (Panic); The Outsiders; Detail; Hearing Buddy; Katha Room.
- Game winners: Is This Seat Taken?, Pine Hearts, Blue Prince, Sago Mini Jinja's Garden, Consume Me, Cyberpunk 2077.

**2025** — [Apple Newsroom, June 2025](https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/); [ADA 2025](https://developer.apple.com/design/awards/2025/)
- App winners: CapWords (Delight & Fun), **Play** by Rabbit 3 Times (Innovation; a SwiftUI prototyping tool that syncs between Mac and iPhone), Taobao on Vision Pro (Interaction), Speechify (Inclusivity, "designed with accessibility at its core"), **Watch Duty** (Social Impact; wildfire info that "served as a lifeline"), and Feather: Draw in 3D (Visuals & Graphics).
- Game winners: Balatro, PBJ – The Musical, DREDGE, Art of Fauna, Neva, Infinity Nikki.
- Notable tool finalists: **iA Writer** and **Mela – Recipe Manager** (both Interaction), **Moises** (a music AI app for musicians; Innovation), Capybara, Opal, Ground News, Vocabulary, CellWalk. The newsroom gave no reasons for finalists.

**2024** — [Apple Newsroom, June 2024](https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards)
- **Crouton** (Interaction) is a recipe manager that lets cooks "keep their focus on the counter rather than the screen." The jury cited its clean interface and simple gestures for stashing recipes, building grocery lists and following steps. It is a direct analogue to the "how-to recipes" in a studio manual.
- **djay Pro** by algoriddim (Spatial Computing) was credited with reinventing DJ mixing in space, with high-quality sound, interactive effects and immersive environments.
- **Rytmos** (Interaction, game): each solved level adds to a growing song, and the gestures stay "simple and fun."
- **Procreate Dreams** (Innovation), with intuitive touch and Pencil controls built on the brushes and gestures of the original Procreate.
- Other winners: Bears Gratitude, NYT Games ("elegant design and ease of use", redesigned navigation), oko, Crayola Adventures, Gentler Streak ("individual progression rather than comparison"), The Wreck, Rooms (Things, Inc.), Lies of P, and Blackbox (Vision Pro).
- TechCrunch noted that the 2024 nominees highlighted indies and startups and largely ignored AI, except for Arc. [TechCrunch, 6 Jun 2024](https://techcrunch.com/2024/06/06/apples-design-awards-nominees-highlight-indies-and-startups-largely-ignore-ai-except-for-arc/)

**Earlier, still-relevant winners**
- **Flighty** won ADA 2023 for Interaction. Apple says it "puts key information front and center with an immediately understandable interface, live maps, and a look that mirrors time-honored airport design conventions." [Apple Behind the Design: Flighty](https://developer.apple.com/news/?id=970ncww4)
- **Halide Mark II** won ADA 2022. Apple wrote that the team's "focus on simplicity... goes beyond interface design" into the camera features themselves. [Apple via search summary](https://developer.apple.com/news/?id=970ncww4); a secondary guide says Halide hides DSLR-level controls behind gestures, so that power appears on demand. [blakecrosley.com/halide](https://blakecrosley.com/guides/design/halide)
- **Things** (Cultured Code) won ADAs in 2009 (Mac) and 2017 (iPhone). Apple's profile says the team "prioritized restraint" and quotes them: "We get tons of requests from our users, but we're very, very careful in thinking them through." [App Store story](https://apps.apple.com/us/story/id1462498106)

### Inferences
- Crouton, Mela and Flighty map almost one-to-one onto the planned studio manual: a recipe/step-follow mode, glanceable reference data, and borrowing an established visual convention (airport signage there; patchbay and rack labelling here).
- Tide Guide shows that a charts-and-tables app can win *Visuals* on the strength of data presentation and a context-aware palette, not decoration.

### Gaps
- The 2026 page does not give a numbered list of winners per category. Winner and finalist labels were read from the page structure.
- Apple publishes only short blurbs, not full jury rationales.

## 2. Consensus "best designed" productivity and tool apps: what they do right

### Takeaway
The apps that keep coming up share a small set of decisions. They keep information density high while letting chrome recede (Linear). They are keyboard-first and show shortcuts inline so users learn them (Raycast). They put the most important item first and disclose the rest progressively (Flighty, Halide). They exercise restraint in feature scope (Things).

### Cited Findings
- **Linear**: per Linear's "behind the latest design refresh" post (search summary; date not verified), the goal is high information density without feeling crowded. Navigation and orientation elements recede, secondary elements are dimmed so the work area leads, and borders and separators express relationships. Warming the palette too far made the interface "muddy." Tab bars became more compact, and softened edges with reduced contrast give structure without clutter. [Linear: behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh)
- **Linear, March 2024 redesign**: the team reduced visual noise, kept visual alignment, and increased the hierarchy and density of navigation. The Inbox got more density and contrast, and the default themes got higher contrast. [Linear changelog 2024-03-20](https://linear.app/changelog/2024-03-20-new-linear-ui); [How we redesigned the Linear UI](https://linear.app/blog/how-we-redesigned-the-linear-ui)
- **Linear method / opinionated software**: Figma's blog presents Linear's opinionated defaults as a core principle. [Figma blog](https://www.figma.com/blog/the-linear-method-opinionated-software/). This was not read in full.
- **Linear typography**: a third-party design-system extraction says Linear uses Inter Variable and expresses depth through white-opacity steps rather than colour. This is unofficial. [design-system reference](https://cdn.jsdelivr.net/npm/oh-my-opencode@4.18.2/dist/skills/frontend/references/design/linear.app.md)
- **Raycast**: the team says, "We almost never reached for standard UI components. They weren't built for the kind of keyboard-first, power-user workflows we cared about, so we built our own." Its action bar shows the actions available in the current context together with their keyboard shortcuts, which teaches the shortcuts over time. [Raycast: A fresh look and feel](https://raycast.com/blog/a-fresh-look-and-feel). Commentators describe its look as tight spacing, crisp dark surfaces, monospace accents and "restrained polish." [webdesignhot Raycast design.md](https://www.webdesignhot.com/design.md/raycast/); [blakecrosley.com/raycast](https://blakecrosley.com/guides/design/raycast). The noted downside is a learning curve for non-technical users. [startupik](https://startupik.com/?p=5670)
- **Flighty**: a secondary analysis credits about 15 context-aware "smart states," Live Activities, airport-signage-inspired visualisation, most-important-first ordering and progressive disclosure, calling it "a masterclass in presenting dense data through calm, clear design." [blakecrosley.com/flighty](https://blakecrosley.com/guides/design/flighty); [Flighty about](https://flighty.com/about)
- **Things 3**: MacStories titled its review "Beauty and Delight in a Task Manager." [MacStories](https://www.macstories.net/reviews/things-3-beauty-and-delight-in-a-task-manager/). A 2018 review praises the brightly coloured icons, revamped typography and "beautiful use of white space." [brightlycolored review (source mirror)](https://codeclimate.com/github/smithtimmytim/brightlycolored.org/_posts/2018-01-31-review-things-3.md/source)
- **Airbnb, May 2025 "summer release" redesign**: it brought dimensional, textured 3D icons, and Brian Chesky said "Flat design is over." Bloomberg framed it as Big Tech dealing flat design "a death blow" alongside Apple's Liquid Glass. [Bloomberg, 13 Jun 2025](https://www.bloomberg.com/news/articles/2025-06-13/apple-airbnb-ditch-flat-app-icons-for-new-3d-ui-design); [It's Nice That](https://www.itsnicethat.com/articles/airbnb-app-redesign-140525). Critics called it "skeuo-pastiche" because the icons don't aid use. [Midst Labs](https://midstlabs.substack.com/p/skin-deep-human-centered-design); [Flarup](https://www.flarup.email/p/the-future-is-colourful-and-dimensional); [Creative Bloq](https://www.creativebloq.com/web-design/ux-ui/from-apple-to-airbnb-retro-icon-design-is-making-a-comeback)

### Inferences
- For a studio manual, Linear's "chrome recedes, content leads" approach and Raycast's ⌘K palette with visible shortcuts are the most transferable ideas. Airbnb-style 3D icons are a trend with a "pastiche" risk, which matters for a design that wants to avoid a generic or AI-made look. Use dimensionality only where it represents a real object, such as a photo or illustration of a specific piece of gear.

### Gaps
- No sourced findings were gathered on Arc/Dia, Notion, Craft, Obsidian, Fantastical, Partiful, Superhuman, Figma or Kino because of the tool-call budget. Arc appears only as a 2024 ADA finalist noted by TechCrunch.
- The Linear blog could not be fetched directly (host blocked), so the Linear quotes are search summaries.

## 3. Music and audio software UIs that are admired, and why

### Takeaway
Producer forums praise FabFilter most consistently. Its strengths are a clean, flat-ish layout, colour-coded bands, interactive spectrum display and large direct-manipulation targets. u-he is praised for balancing skeuomorphic controls with practical layouts. Taste splits between minimalist designs (FabFilter, Valhalla) and hardware-realistic ones (UAD, Slate, Soundtoys), and many users say usability should beat looks. Teenage Engineering and Ableton Move show that constraint is itself a source of speed.

### Cited Findings
- **FabFilter Pro-Q 4 (late 2024)**: Sound On Sound notes a more sombre colour scheme than Pro-Q 3 and a new Scaling option that enlarges text and controls. [Sound On Sound review](https://www.soundonsound.com/reviews/fabfilter-pro-q-4?amp). Mix magazine says the Instance List, which controls every Pro-Q instance in a session from one window, plus the dynamics and spectral features, "accomplish the work of multiple processors in an efficient and intuitive way." [Mix review](https://www.mixonline.com/technology/reviews/plug-ins/fabfilter-pro-q-4-a-mix-real-world-review). Other reviewers cite an "intuitive" UI with colour-coded bands. [Headliner Hub](https://headlinerhub.com/fabfilter-pro-q-4-review-the-eq-that-does-it-all.html). A KVR user said "color & GUI is way nicer than Q3" but that mouse-wheel behaviour is jumpy. [KVR forum](https://www.kvraudio.com/forum/viewtopic.php?p=9012623). FabFilter's own online help is also well regarded as a model of reference documentation. [FabFilter help](https://www.fabfilter.com/help/pro-q)
- **Forum consensus (KVR/Gearspace; mixed dates, mostly older threads)**: FabFilter is most often named "best UIs," though a minority finds it "over the top." u-he (Diva, Zebra) is praised for skeuomorphic-but-practical layouts. Newer Soundtoys plugins and Valhalla also come up, the latter both praised for layout and called ugly. Waves and Slate's "battered hardware" skins are disliked. [Gearspace: coolest looking plugins](https://gearspace.com/threads/your-coolest-looking-plugins.1034828/); [Gearspace: plugin GUIs do matter](https://gearspace.com/threads/plugin-guis-do-matter.868679/); [KVR: Good GUI, Good Sound?](https://www.kvraudio.com/forum/viewtopic.php?p=9276067); [The Gear Forum: favourite plugin UIs](https://thegearforum.com/threads/what-are-your-favourite-plugin-uis.7816)
- **Ableton Live 12 (2024)**: the browser was revised with tagging and filtering and gained browser history (back/forward). [Tape Op](https://tapeop.com/reviews/gear/160/live-12-suite). Quick Tags lets users assign and edit tags in the browser, and samples under 60 seconds are auto-tagged. [Ableton release notes](https://Ableton.com/en/release-notes/live-12/); [Ableton Browser & Tags FAQ](https://help.ableton.com/hc/articles/11425042663708). The caveat is that it does little for your own library or third-party plugins "without a little prep work." [MusicRadar guide](https://www.musicradar.com/news/ableton-live-12-guide). Ableton "doesn't really do big design changes." [MusicRadar review](https://www.musicradar.com/reviews/ableton-live-12-suite-review)
- **Ableton Move (Oct 2024, $449)**: MusicRadar found the layout intuitive enough that users won't reach for the manual, though some shift-function symbols put style over clarity. [MusicRadar review](https://www.musicradar.com/music-tech/daws/for-some-move-might-prove-to-be-a-gamechanger-but-others-will-likely-struggle-to-fit-it-into-their-creative-workflow-ableton-move-review). Magnetic argued that the limited four-track interface helps users decide faster. [Magnetic, Mar 2025](https://magneticmag.com/2025/03/ableton-move-review/). DJ Life saw deliberate UX in button function and placement. [DJ Life, Jan 2025](https://djlifemag.com/2025/01/ableton-move-compact-creative-tool-review/)
- **Teenage Engineering**: co-founder Ahlgren describes a "no fuzz" philosophy: "as little design as possible. Simple geometry, basic color palette, and accommodating for everyone." [XLR8R Q&A](https://xlr8r.com/?p=54283). The company used no focus groups for the OP-1. [Fast Company](https://www.fastcompany.com/90712641/teenage-engineering-op-1-synthisizer). A secondary claim holds that the OP-1's single screen and four knobs produced workflows some find faster than full DAWs. [blakecrosley.com/teenage-engineering](https://blakecrosley.com/guides/design/teenage-engineering). Reports that TE plans to stop making synths were not verified. [MusicTech](https://musictech.com/news/industry/teenage-engineering-stop-making-synths/)
- **djay Pro** won the 2024 ADA for Spatial Computing, and **Moises** was a 2025 Innovation finalist (see section 1).

### Inferences
- Patterns to borrow: FabFilter's colour-per-band coding (use colour per signal type or bus), the Instance List idea of one overview controlling many items (a single routing table that edits every channel), and Live 12's tag-plus-history browsing (for the plugin inventory and gear list).
- Avoid "battered hardware" skeuomorphism. Prefer TE-style flat geometry with a basic palette.

### Gaps
- No sourced findings were gathered on Elektron and Overbridge, Bitwig, Arturia, Native Instruments, the Universal Audio app, Splice, Output or Soundtoys beyond forum mentions. No Reddit threads appeared in the search results.

## 4. Documentation, reference-manual and inventory interfaces to learn from

### Takeaway
The strongest models organise around the user's question or task rather than the product's internal structure (Stripe). They make examples live or interactive (Stripe Markdoc). They pair a short task-focused quick start with a deep reference organised by the physical controls (Teenage Engineering, whose OP-1 manual has roughly one chapter per key).

### Cited Findings
- **Stripe docs**: pages are built with Markdoc, Stripe's own authoring system, on a React front end, which lets them be interactive. [Stripe blog: Markdoc](https://stripe.com/blog/markdoc). The docs are organised around the questions developers ask, not the internal product structure, and code samples are runnable and tied to the prose. [Moesif teardown](https://www.moesif.com/blog/best-practices/api-product-management/the-stripe-developer-experience-and-docs-teardown/). Stripe's culture puts documentation into engineering career ladders. [Mintlify](https://www.mintlify.com/blog/stripe-docs). Accounts of the layout conflict: Moesif describes three columns, a secondary guide describes two (prose plus code). [blakecrosley.com/stripe](https://blakecrosley.com/guides/design/stripe)
- **Teenage Engineering guides**: TE hosts online user guides at teenage.engineering/guides. The original OP-1 manual was organised as hardware overview, layout, keyboard, main modes, then one chapter per mode (synth, drum, sequencer, tape, mixer, tempo). It reportedly has roughly one chapter per key. The quick start is brief and task-focused (power on, then pointers to the deep guide). [TE OP-1 guide](https://teenage.engineering/guides/op-1); [TE quick guide](https://teenage.engineering/guides/op-1/original/quick-guide)
- **Ableton Live manual**: the official manual is chaptered online by subject, for example "4. Working with the Browser." [Ableton Live 12 manual](https://www.ableton.com/live-manual/12/working-with-the-browser/)
- **Crouton and Mela (ADA 2024 winner, 2025 finalist)**: step-following recipe UIs designed so that attention stays on the task, not the screen. [Apple Newsroom 2024](https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards)

### Inferences
- A studio manual could pair a TE-style "one page per device / per front-panel section" reference with Crouton-style step recipes ("Record vocals," "New Ableton project"), indexed by task in the Stripe manner.

### Gaps
- Elektron manuals, Linear docs, Apple manuals and Notion templates were not researched.

## 5. Recurring principles across all of them

### Takeaway
Restraint, information first, density with recessive chrome, a basic palette plus purposeful colour coding, keyboard and speed, and borrowing a real-world convention the user already knows.

### Cited Findings
- **Restraint and scope discipline**: Things ("prioritized restraint") — [Apple](https://apps.apple.com/us/story/id1462498106); TE ("as little design as possible") — [XLR8R](https://xlr8r.com/?p=54283).
- **Information first, progressive disclosure**: Flighty — [Apple](https://developer.apple.com/news/?id=970ncww4); Halide — [blakecrosley](https://blakecrosley.com/guides/design/halide).
- **Density with recessive chrome**: Linear — [Linear](https://linear.app/now/behind-the-latest-design-refresh).
- **Keyboard-first with discoverable shortcuts**: Raycast — [Raycast](https://raycast.com/blog/a-fresh-look-and-feel).
- **Familiar real-world conventions**: Flighty's airport signage — [Apple](https://developer.apple.com/news/?id=970ncww4); (Not Boring) Camera's tactile big buttons — [ADA 2026](https://developer.apple.com/design/awards/).
- **Data presentation as visual design**: Tide Guide — [ADA 2026](https://developer.apple.com/design/awards/).
- **Accessibility as craft**: Guitar Wiz, Speechify — [ADA 2026](https://developer.apple.com/design/awards/); [Newsroom 2025](https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/).
- **Function before skin in audio**: [KVR](https://www.kvraudio.com/forum/viewtopic.php?p=9276067); [Gearspace](https://gearspace.com/threads/plugin-guis-do-matter.868679/).

### Inferences
- "One accent colour" was not sourced directly. The evidence points to a basic palette (TE) plus colour used as data (FabFilter bands, Tide Guide's sky palette). For signal flow, colour-coding by signal type with a restrained neutral UI fits this evidence.

### Gaps
- No quantitative designer-consensus survey was found. Rankings here rest on awards, reviews and forum consensus.
