# YouTube search: videos on avoiding AI-looking UI, finding inspiration without copying, and best-designed apps

Method: 25 searches on YouTube's public results page (`youtube.com/results?search_query=...`), fetched 2026-12-13 with curl. Data was read from the `ytInitialData` JSON (`videoRenderer` or the newer `lockupViewModel`). No watch pages, caption endpoints or innertube API calls were used. There were no bot-check redirects. View counts, ages ("4mo ago" etc.) and lengths are copied exactly as YouTube showed them on 2026-12-13. **None of the videos were watched.** Every "takeaway" below comes only from the title and the description snippet on the search page, and is marked "(title/snippet)".

Searches run: ai slop design; why every ai website looks the same; make ai ui not look ai generated; vibe coded websites review; design taste ai; frontend design claude skill avoid ai slop; juxtopposed ai design; ui design inspiration workflow; steal like an artist design; how to develop design taste; moodboard ui design process; mobbin ui inspiration; refero design references; how designers use references without copying; dive club design podcast taste; linear app design breakdown; things 3 design; flighty app design; teenage engineering design philosophy; elektron ui design; elektron digitakt design interview; fabfilter interface design; ableton push interface design; apple design awards 2026; best designed apps 2026.

## A) Avoiding generic, "AI-looking" or "vibe-coded" UI design

### Takeaway
The topic is very active: many videos from the last 1–9 months, several with 100k+ views. Across their titles and snippets, creators describe the same "AI look": purple gradients, emoji icons, three centred feature cards, gradient text, tiny all-caps labels and generic headlines. The fixes they name are also similar: references and design docs (DESIGN.md), existing UI libraries instead of components built from scratch, "taste" skills for coding agents, and a human design process. Y Combinator and DesignCode are the most reputable sources here. Most of the high-view videos come from AI-tool creators and are often sponsored.

### Cited Findings (strongest picks)
1. **"Common Mistakes With Vibe Coded Websites"**, Y Combinator. 9mo ago, 126,725 views, 37:27. https://www.youtube.com/watch?v=DNSXlBmukck
   - (title/snippet) A review-style episode about pitfalls of no-code/AI-made sites: "the purple gradients, annoying…" (snippet cut off). It is the most reputable "review" format found. — [YouTube](https://www.youtube.com/watch?v=DNSXlBmukck)
2. **"Why Every Website Looks Like This"**, Kenny Gunderman. 1mo ago, 587,621 views, 15:44. https://www.youtube.com/watch?v=nDI43WVDxHo
   - (title/snippet) "Anyone can build a website now. AI just keeps giving everyone the same one. So how did one design become the default look…" This is the highest-view explainer about why AI sites look the same. — [YouTube](https://www.youtube.com/watch?v=nDI43WVDxHo)
3. **"How to Avoid AI Slop in Vibe-Coded Landing Pages"**, DesignCode. 6mo ago, 58,143 views, 22:01. https://www.youtube.com/watch?v=M4DNgmI7MIM
   - (title/snippet) It "break[s] down the design tells that make vibe-coded landing pages look like AI slop, then show[s] the workflow I use to…" fix them. DesignCode is a long-running, well-known design and code education channel. — [YouTube](https://www.youtube.com/watch?v=M4DNgmI7MIM)
4. **"Using Claude Design 2.0 to NOT Produce SLOP"**, DesignCourse. 4mo ago, 48,967 views, 20:30. https://www.youtube.com/watch?v=YSYqFBq68Wk
   - (title/snippet) A tutorial on using an AI design tool without getting slop. It comes from DesignCourse (Gary Simon), one of the channels the brief named. — [YouTube](https://www.youtube.com/watch?v=YSYqFBq68Wk)
5. **"Why All AI Generated Designs Look The Same"**, Flux Academy. 8mo ago, 6,062 views, 8:12. https://www.youtube.com/watch?v=DLzzhG1ORm8
   - (title/snippet) "Learn what causes the 'AI look', when it's fine to use, and how to break…" out of it. It has low views but comes from a reputable channel the brief named. — [YouTube](https://www.youtube.com/watch?v=DLzzhG1ORm8)
6. **"Why Every AI-Generated UI Looks the Same"**, Griffin Wooldridge. 2mo ago, 45,768 views, 7:18. https://www.youtube.com/watch?v=XKDfs9xTzfw
   - Companion videos from the same channel: **"How to Make AI-Generated UI Look Expensive (7 Fixes)"** (1mo ago, 50,703 views, 7:03, https://www.youtube.com/watch?v=eQ74n4huAcA) and **"UI Libraries for Claude Code (Ban the AI Look)"** (1mo ago, 577,891 views, 4:27, https://www.youtube.com/watch?v=zsCGS-Yzjnw).
   - (title/snippet) "AI-generated UI has a very specific look, and it comes down to the same seven things." One fix in the snippets is to start from existing UI libraries instead of letting AI design every component from scratch. Note: several of these videos carry an "#ad" for Mobbin. — [YouTube](https://www.youtube.com/watch?v=eQ74n4huAcA)
7. **"Stop Shipping AI Slop. Design with Weavy AI, Claude etc."**, Greg Isenberg. 9mo ago, 152,094 views, 54:12. https://www.youtube.com/watch?v=9OnN4O4uapI
   - (title/snippet) A conversation with designer Suraya Shivji, who "sold her last company to Snap", about "the biggest problem in vibe…" coding. It is a designer's perspective, not only a tool demo. — [YouTube](https://www.youtube.com/watch?v=9OnN4O4uapI)
8. **"The Missing Layer: Design Taste in AI Agents — Hassan El Mghari, Together AI"**, AI Engineer. 3mo ago, 4,049 views, 14:10. https://www.youtube.com/watch?v=7GMKdpLsxwU
   - (title/snippet) "Most people can spot a vibe coded app in two seconds and cannot say why. Hassan El Mghari names it: the purple gradient…" This is a conference talk, so the framing is more serious than most videos here. — [YouTube](https://www.youtube.com/watch?v=7GMKdpLsxwU)

Other relevant results (secondary):
- "How to Fix AI Slop in Your App Designs (My Workflow)", UI Collective. 1mo ago, 22,296 views, 33:30. https://www.youtube.com/watch?v=PZ6bYA6NsKo
- "Full Tutorial: How to Fix AI Slop with Claude Design in 40 Minutes | Nate Parrott", Peter Yang. 3w ago, 20,847 views, 42:01. https://www.youtube.com/watch?v=604T-74s3KE
- "What Gives AI-Generated Websites Away?", Jennie Lakenan. 3mo ago, 46,965 views, 19:33. https://www.youtube.com/watch?v=eqrWkPWr8d0
- "Your AI UI Looks Generic… This Fixes It (DESIGN.md)", Better Stack. 7mo ago, 46,162 views, 5:36. https://www.youtube.com/watch?v=pY52H5gKhGg. (title/snippet) Covers Cursor, Claude Code, v0 and Stitch; the fix is a DESIGN.md file.
- "Stop AI slop and making stuff look vibe coded", Oliur Online. 3mo ago, 23,874 views, 11:51. https://www.youtube.com/watch?v=soZgjJi7xNw
- "Artists are losing the war against AI", Grayson's Graphics. 4mo ago, 224,896 views, 13:55. https://www.youtube.com/watch?v=sY-pqitFp88. (title/snippet) "Why do AI-generated designs all look the same?" Covers brand slop.
- "Stop Building AI Slop – Build High-End Web Apps with AI", freeCodeCamp.org. 3mo ago, 148,804 views, 1:04:16. https://www.youtube.com/watch?v=g3X8JauSWTM
- "The one thing vibe coding CAN'T fix about your website", Kole Jain. 3mo ago, 53,992 views, 8:58. https://www.youtube.com/watch?v=RCneB_MQ7qs
- Design-taste models and skills (very recent and hype-heavy):
  - "I Tested the First 'Design Taste' Model (It Actually Gets UX)", Hal Shin. 6d ago, 15,054 views. https://www.youtube.com/watch?v=jTc7a5_NPuw. Covers Juice-1.
  - "Creator Of The Best Design Skill Just Unveiled His AI Design Workflow", AI LABS. 1mo ago, 269,539 views. https://www.youtube.com/watch?v=-bv2xKQzZio. (snippet) "AI design that doesn't look AI-made comes from a process, not a long prompt."
  - "Hallmark vs Impeccable vs unslop vs Taste Skill: Who Actually Fixes AI Slop?", Release Radar AI. 2w ago, 2,364 views. https://www.youtube.com/watch?v=BHkjn2rrkJ8
  - "3 Free Claude Skills That Fix Ugly AI Websites: frontend-design, Taste, unslop", One Result. 3w ago, 247 views. https://www.youtube.com/watch?v=GueT2YAk7_E

### Inferences
- The "AI look" has a shared vocabulary that independent channels repeat in their snippets: purple gradient, three centred cards, emoji icons, gradient text and generic CTAs. The final report can use this as a checklist of things to avoid.
- The suggested fixes fall into three groups: (1) give the AI real references (Mobbin/Refero MCPs, DESIGN.md), (2) build on existing component libraries, and (3) add a human taste or process layer. These are inferred from titles only.
- Many high-view videos (Chase AI 639k, Jack Roberts 441k/372k, Nate Herk 326k) are AI-tool hype and sponsor-driven. The report should prefer Y Combinator, DesignCode, DesignCourse, Flux Academy and the AI Engineer talk.

### Gaps
- No videos were watched, so it is unverified whether the fixes in them actually work.
- No relevant Juxtopposed or Theo video about AI slop showed up in these searches. Juxtopposed's results were general UI or redesign videos.
- Some small channels (for example Stoic Soft, Release Radar AI, One Result, GumReject Studios) may be low-quality or AI-generated channels. They are not recommended.

## B) How designers find and use inspiration without copying

### Takeaway
Two kinds of source dominate. The first is classic "copy vs. steal" content: Austin Kleon's TEDx talk and The Futur. The second is newer, practical UI workflows built on reference libraries (Mobbin, Refero) and moodboards. Dive Club has the deepest material on "taste". Mobbin sponsors a very large share of design YouTube, so recommendations of Mobbin in these videos are not neutral.

### Cited Findings (strongest picks)
1. **"Steal Like An Artist: Austin Kleon at TEDxKC"**, TEDx Talks. 14y ago, 1M views (shown as "1M"), 11:15. https://www.youtube.com/watch?v=oww7oB9rjgw
   - (title/snippet) It is "a creative manifesto based on 10 things he wish he'd heard when he was starting out". This is the original source of the "steal like an artist" idea. — [YouTube](https://www.youtube.com/watch?v=oww7oB9rjgw)
2. **"How To Copy Without Stealing (5 Ingredients Technique)"**, The Futur. 6y ago, 40,212 views, 14:59. https://www.youtube.com/watch?v=l4KnDY-HUxQ
   - (title/snippet) When "you've found something you love… understand what makes it work" means breaking the work into its ingredients instead of copying the surface. A related video: **"How to Come up With Ideas Using References – Design Tips"**, The Futur Academy (6y ago, 146,733 views, 11:43, https://www.youtube.com/watch?v=qyjQ3qtvjBw), about "How do you turn references into original ideas?" — [YouTube](https://www.youtube.com/watch?v=l4KnDY-HUxQ)
3. **"Thiago Costa - Cultivating taste as a designer"**, Dive Club 🤿. 1y ago, 13,540 views, 58:08. https://www.youtube.com/watch?v=bWffMLkBQLU
   - Also from Dive Club: **"Brandon Jacoby - Seeing Taste vs. Creating Taste as a designer"** (7mo ago, 6,101 views, 52:37, https://www.youtube.com/watch?v=RaKFP_DuqpA) and **"Jason Yuan - Designing 99 'No's for a single 'Yes'"** (4mo ago, 7,126 views, 57:25, https://www.youtube.com/watch?v=qsuqgj4tn0k).
   - (title/snippet) Long interviews with designers known for taste. The Jacoby episode draws a line between "seeing taste" and "creating taste", and the Yuan episode is about the "messy creative process". — [YouTube](https://www.youtube.com/watch?v=RaKFP_DuqpA)
4. **"How to start any design project in 2026 ⭐️ UI, UX, Web & Mobile Apps, Branding, Landing Pages"**, Cecilia Kim. 10mo ago, 81,327 views, 29:25. https://www.youtube.com/watch?v=Re2xf0tSbXk
   - (title/snippet) A full process "starting from moodboarding, UI, and…" onward. It appeared in both the inspiration-workflow and moodboard searches. — [YouTube](https://www.youtube.com/watch?v=Re2xf0tSbXk)
5. **"My Mood Board Process In-Depth"**, Flux Academy. 3y ago, 75,991 views, 43:55. https://www.youtube.com/watch?v=74-EeUheUQA
   - (title/snippet) About "finding creative direction" with moodboards. It is brand-focused but transfers to UI. — [YouTube](https://www.youtube.com/watch?v=74-EeUheUQA)
6. **"Stop Letting AI Design From Scratch: Use These 5 Resources"**, Griffin Wooldridge. 3mo ago, 47,685 views, 12:21. https://www.youtube.com/watch?v=UufGQUL1qNo
   - Related: **"This MCP Gives Claude Code 600,000+ Real Design References"** (5mo ago, 116,549 views, 12:43, https://www.youtube.com/watch?v=ljHRWIYMYf4).
   - (title/snippet) Resources named include Refero ("most curated library of UI and web design references… over 14…") and Mobbin. The videos link references directly to AI workflows. Both are #ad for Mobbin. — [YouTube](https://www.youtube.com/watch?v=UufGQUL1qNo)
7. **"I Studied 1,460 Onboarding Flows. Here's What I Found."**, Mobbin (official channel). 7mo ago, 420,364 views, 10:06. https://www.youtube.com/watch?v=Qsq-Sj_rojU
   - (title/snippet) Studied "1460 onboarding flows across 986 apps and websites" to find what makes onboarding good. This shows reference libraries used for pattern analysis rather than copying. — [YouTube](https://www.youtube.com/watch?v=Qsq-Sj_rojU)
8. **"How Designers Build Taste — Carlos Bocai"**, Two Times Elliott. 4mo ago, 39,078 views, 43:49. https://www.youtube.com/watch?v=HYaFJZyTGbQ
   - (title/snippet) A talk with a Brooklyn-based graphic designer and educator about building taste. — [YouTube](https://www.youtube.com/watch?v=HYaFJZyTGbQ)

Other relevant results:
- "How to Get Better Design Taste (Even as a Beginner)", 02ui - Idea to Product. 3w ago, 7,685 views, 11:23. https://www.youtube.com/watch?v=X9P7Vu4h6xM. (snippet) "Your taste and judgment decide if you end up in the last 20%, or in the slop."
- "The Only Way to Develop Designer's Taste", Designare. 5mo ago, 4,520 views. https://www.youtube.com/watch?v=R5G-Y9lWbjA. (snippet) "making bad work is the only path…"
- "Developing Design Taste as a Developer", Manu Arora. 8mo ago, 9,744 views, 24:41. https://www.youtube.com/watch?v=g5R67TAhpbU
- "How Designers Take Inspiration (Without Copying)", Designshala. 1y ago, 79,564 views, 15:40. https://www.youtube.com/watch?v=sdImIvxsyLs
- "How I Use Mobbin Every Day as a Product Designer (UI/UX Inspiration Workflow)", Design Smarter. 11mo ago, 3,954 views. https://www.youtube.com/watch?v=qloGX77CiyE. (snippet) "most people use it the wrong way."
- "Steal My UI/UX Process in 2026 (Real Project Breakdown)", Agatha Richards. 10mo ago, 58,954 views. https://www.youtube.com/watch?v=t7cnk3aQp2c
- "How to Moodboard (and build a cult following)", Arnold Trinh. 1y ago, 122,647 views. https://www.youtube.com/watch?v=Tu1Y_4MIcuQ. (snippet) Uses Pinterest and Cosmos "to build aesthetics and break them down".
- Refero: "Refero MCP - Give Your AI Agent Design Taste", Mike Bespalov (0:20 demo, 9mo ago, 3,187 views, https://www.youtube.com/watch?v=ekqcyCis_WU). No substantial Refero video with high views was found.

### Inferences
- The "without copying" method that keeps coming up in the titles has three steps: collect many references, analyse why each one works (the Futur's "ingredients", Mobbin's pattern studies), then combine. This is inferred from titles and snippets only.
- The reference libraries Mobbin and Refero are now being wired into AI agents through MCP. This links topic B directly to the fixes in topic A.

### Gaps
- The searches found no good, recent "steal like an artist" video aimed specifically at UI designers. Those results were mostly about art or book summaries.
- Refero has little YouTube presence. Nothing over about 3k views was found apart from Griffin Wooldridge's mentions.

## C) Best-designed apps and design teardowns

### Takeaway
The strongest teardowns come from official or insider sources: the Linear team on Enrico Tartarotti's channel and Y Combinator's interview with Karri Saarinen, Figma Config with Teenage Engineering, Apple WWDC26 "Principles of great design", an Elektron product designer on mylarmelodies, and Ableton's Push 3 design story. Things 3 and Flighty have few real design breakdowns; most results are usage tutorials. For FabFilter, the official Dan Worrall videos are the closest thing to UI explanations.

### Cited Findings (strongest picks)
1. **"Behind The Scenes Of Linear's INSANE Design (w. Linear Team)"**, Enrico Tartarotti. 2w ago, 240,301 views, 32:56. https://www.youtube.com/watch?v=icRjQePEa_A
   - (title/snippet) A very recent, high-view behind-the-scenes look made with Linear's own team. — [YouTube](https://www.youtube.com/watch?v=icRjQePEa_A)
2. **"Brand Design Tips From Linear Founder Karri Saarinen"**, Y Combinator. 1y ago, 39,758 views, 43:42. https://www.youtube.com/watch?v=uEeFsW9343g
   - (title/snippet) A "Design Review" episode with YC's Aaron Epstein and Linear's co-founder and CEO. Also relevant: Linear's official **"Introducing the new Linear"** (3d ago, 53,285 views, 0:54, https://www.youtube.com/watch?v=cqUgMrqNsog), unveiled at "Orbit", and **"Linear's New Look | Design Breakdown"**, 404roy (2y ago, 1,557 views, https://www.youtube.com/watch?v=uaLeHKCJqCI). The 404roy snippet says Linear "popularized dark minimal SaaS websites… purple color for their primary buttons". That is an ironic link to the "AI look" in topic A. — [YouTube](https://www.youtube.com/watch?v=uEeFsW9343g)
3. **"Config 2024: A look inside teenage engineering (CEO & Founder, Jesper Kouthoofd)"**, Figma. 2y ago, 71,297 views, 42:46. https://www.youtube.com/watch?v=qCliqmX_TQ4
   - Also: **"The Philosophy and Design of Teenage Engineering"**, That Designer Guy (1y ago, 131,159 views, 16:29, https://www.youtube.com/watch?v=Qp5xegeGjtE). Its snippet opens: "Industrial design is dying… fast fashion, cheap knockoffs and boring design. There are some outliers…". Another: **"We Went Inside teenage engineering's Stockholm HQ"**, B&H Pro Audio and GBR MUSIC (2mo ago, 173,576 views, 22:01, https://www.youtube.com/watch?v=SBZfSM6_E60).
   - (title/snippet) The Figma Config talk with Dylan Field is the primary source here. — [YouTube](https://www.youtube.com/watch?v=qCliqmX_TQ4)
4. **"WWDC26: Principles of great design | Apple"**, Apple Developer. 6mo ago, 84,784 views, 17:17. https://www.youtube.com/watch?v=Xa9L2yx_QH8
   - Also: **"WWDC25: Design foundations from idea to interface"** (1y ago, 159,867 views, 19:06, https://www.youtube.com/watch?v=dGcqqA3Sl-o).
   - (title/snippet) Covers "fundamental design principles for Apple platforms" and "Great apps feel clear, intuitive, and effortless to use." — [YouTube](https://www.youtube.com/watch?v=Xa9L2yx_QH8)
5. **"How Elektron Design Instruments: Product Designer Interview"**, mylarmelodies. 1y ago, 17,323 views, 28:49. https://www.youtube.com/watch?v=r7rwQKVUa4g
   - (title/snippet) An interview with Jean-Michel Pepin, "a product designer at Elektron who worked on Syntakt, Digitakt II, Digitone II…". This is the only real Elektron design video found. Note: the search "elektron ui design" was auto-corrected by YouTube to "Electron" (the JS framework) and gave no relevant hits. — [YouTube](https://www.youtube.com/watch?v=r7rwQKVUa4g)
6. **"Ableton Spent HOW LONG Designing Push 3?"**, Anthony Marinelli Music. 1y ago, 84,084 views, 30:59. https://www.youtube.com/watch?v=lgF4IhWkan8
   - (title/snippet) Goes "behind the scenes of the painstaking multi-year design journey that brought Ableton Push 3 to life" with an "exclusive trip to…" Ableton. Official background: **"Introducing Push 3: An expressive standalone instrument"**, Ableton (3y ago, 336,612 views, 1:41, https://www.youtube.com/watch?v=qcGUgp6yo_k). — [YouTube](https://www.youtube.com/watch?v=lgF4IhWkan8)
7. **"The Silly, Distinct App That Won 2026 App of The Year | App Breakdown #82"**, App Breakdown. 5mo ago, 6,207 views, 9:52. https://www.youtube.com/watch?v=JcSRbZSVOtM
   - (title/snippet) "Grug is the 2026 Apple Design Award winner, and it might just have the most distinct UI I've ever reviewed." App Breakdown is a numbered teardown series. Also: **"Apple Design Awards 2026 - Apps & Games That Won Over Apple!"**, iOS Today (5mo ago, 1,000 views, 27:07, https://www.youtube.com/watch?v=bvnuxlxocsQ). — [YouTube](https://www.youtube.com/watch?v=JcSRbZSVOtM)
8. **"The Magic of Flighty"**, techyOS. 2y ago, 22,950 views, 8:20. https://www.youtube.com/watch?v=lIWHbx08RYI
   - (title/snippet) "it has a few techniques and tricks up its sleeve that make…" the app special. This is the only Flighty design-focused video found. Also: **"Why Flighty is Our Favorite Travel App, with CEO Ryan Jones"**, Thrifty Traveler (1y ago, 3,045 views, 1:04:53, https://www.youtube.com/watch?v=iKl8ey3C2yg). — [YouTube](https://www.youtube.com/watch?v=lIWHbx08RYI)

Other relevant results:
- Things 3: **"Things 3: Apple's Mac App of the Year. Is It Worth $50?"**, 3 Minute Tech. 9d ago, 1,922 views, 3:21. https://www.youtube.com/watch?v=g4B0YMs0A3w. (snippet) "Apple just named Things 3 its Mac App of the Year. It's a to-do list from 2017 with no subscription and no AI of its own." This claim was not verified elsewhere. **"Is Things the best to-do app?"**, Peter Akkies (1y ago, 36,384 views, https://www.youtube.com/watch?v=JVCeLOC_9JI). Everything else was tutorials.
- FabFilter: **"Introduction to FabFilter Pro-Q 4"**, FabFilter / Dan Worrall. 1y ago, 245,434 views, 12:48. https://www.youtube.com/watch?v=IXWkViqU2K8. **"Mixing with the Pro-Q 4 Instance List"**, FabFilter. 5mo ago, 30,772 views. https://www.youtube.com/watch?v=MX2TetH84jA. These are feature and UI walkthroughs, not design-philosophy videos. **"VST UI Design: Designing Virtual Instruments & Audio Plugins"**, Neomoon Studios. 2y ago, 14,289 views. https://www.youtube.com/watch?v=nrRiyVULNNE
- Teenage Engineering TP-7: "Teenage Engineering TP-7: The Art of Subtraction", futuristUX. 10mo ago, 7,899 views, 1:48. https://www.youtube.com/watch?v=0KQNiN7KFAY
- General: **"The UX Psychology Behind Apps People Can't Stop Using"**, uxpeak. 5mo ago, 707,046 views, 11:34. https://www.youtube.com/watch?v=2TlIg3VokY8. **"The Secret Behind Weirdly Addictive Apps"**, Tim Gabe. 1y ago, 565,465 views, 12:01. https://www.youtube.com/watch?v=Du2lkZ_cux8
- Lenny's Podcast: "Linear's secret to building beloved B2B products | Nan Yu (Head of Product)". 1y ago, 51,738 views, 1:21:08. https://www.youtube.com/watch?v=nTr21kgCFF4

### Inferences
- Linear works both as a design ideal and as a source of the "dark minimal SaaS + purple button" template that AI now reproduces. This supports a point in the report: copy the principles, not the look.
- The hardware and audio-software makers (Teenage Engineering, Elektron, Ableton, FabFilter) have few pure "UI design" videos on YouTube. Most of the content is either product tutorials or interviews from music media.

### Gaps
- "best designed apps 2026" mostly returned Android app lists and trend videos, not curated design picks.
- No Sound On Sound video showed up in the results.
- No real design teardown of Things 3 or FabFilter's UI was found.
- The Apple Design Awards 2026 winner list was not verified beyond the video snippets ("Grug" as winner, per App Breakdown).

## Channels that came up repeatedly (across searches)

### Takeaway
Griffin Wooldridge is the most frequent channel by far. After him come Dive Club, UI Collective, Kole Jain, Juxtopposed, The Futur, Y Combinator, the official Linear, Ableton, FabFilter and Elektron channels, and Apple Developer. Mobbin sponsors a large share of the design videos.

### Cited Findings
- **Griffin Wooldridge**: about 9 hits across topics A and B (AI look, UI libraries, references, workflows, Claude skills). Nearly all carry a Mobbin #ad. — [Example](https://www.youtube.com/watch?v=XKDfs9xTzfw)
- **UI Collective**: 3 searches ("ai slop design", "make ai ui…", "ui design inspiration workflow"; also "juxtopposed ai design"). — [Example](https://www.youtube.com/watch?v=Oo-5AWdQAt8)
- **Kole Jain**: 4 searches. Several of his videos are sponsored by Mobbin. — [Example](https://www.youtube.com/watch?v=EcbgbKtOELY)
- **Dive Club 🤿**: about 10 episodes on taste, process and AI. — [Example](https://www.youtube.com/watch?v=bWffMLkBQLU)
- **Juxtopposed**: "world's shortest UI/UX design course" (2,223,019 views) came up in 3 searches. Its newest relevant video is "I Tested Your Favorite 'Alternative' Design Tools" (7mo ago, 248,601 views), also sponsored by Mobbin. — [Example](https://www.youtube.com/watch?v=j9j_d7AGSDc)
- **Y Combinator**: vibe-coded website mistakes, plus Linear's Karri Saarinen. — [Example](https://www.youtube.com/watch?v=DNSXlBmukck)
- **The Futur / The Futur Academy**: 2 videos on references, one of which came up in 2 searches. — [Example](https://www.youtube.com/watch?v=qyjQ3qtvjBw)
- **Enrico Tartarotti**: Linear behind the scenes, plus "The Best Tech Product Ever Designed" (3y ago). — [Example](https://www.youtube.com/watch?v=icRjQePEa_A)
- **Sergei Chyrkov, Chase AI, Jack Roberts, AI LABS, Lukas Margerie, 02ui**: each appeared more than once in topic A. They are AI-tool channels, often sponsored.
- **Flux Academy, DesignCourse, DesignCode, Figma (Config), Apple Developer**: each appeared once or twice with relevant content.
- Channels from the brief that did not appear: Theo and Sound On Sound.

### Inferences
- Mobbin is the dominant sponsor of design YouTube in 2025–26 (Griffin Wooldridge, Kole Jain, Juxtopposed, uxpeak, Brendan Jowett, Sergei Chyrkov, Agatha Richards and others). Recommendations of Mobbin from these channels should be treated as paid.

### Gaps
- View counts and ages are a snapshot from 2026-12-13 and will change.
- No video content was verified. Every takeaway comes from the title or description snippet only.
