# YouTube and design videos on avoiding AI-looking UI, finding inspiration, and great app/instrument UI (2024–2026)

Method note: YouTube itself, and several video-summary mirrors (videohighlight.com, wordspike-website.pages.dev, recapio.com), could not be reached from this session's network. WebSearch almost never returned youtube.com pages, even with `site:youtube.com`. So **very few individual YouTube videos could be verified with a title, URL and content**. Apple's developer video pages were reachable and are fully verified. Everything else is labelled by how strong the evidence is. No video titles or URLs were invented. Channel suggestions from the brief that I could not verify are listed under Gaps, not presented as findings.

## (a) Avoiding generic, "AI-looking" or "vibe-coded" UI

### Takeaway
The video and article discussion agrees on the cause and the fix. AI tools produce the statistical average of their training data and share the same component stacks. That gives purple gradients, Inter everywhere, identical hero/feature/pricing/CTA sections, and too much glow, shadow and emoji. The fixes are concrete constraints: one accent colour, a small type scale, a deliberate font choice, explicit bans, real references, and a final pass that cuts decoration.

### Cited Findings
**Videos (evidence of existence; content from third-party summaries, not watched):**
- **"Stop Building AI Slop Websites (Do This Instead)"**, YouTube video ID `uPIIJDmq5OU`, so https://www.youtube.com/watch?v=uPIIJDmq5OU. Channel and date unverified. A summary page shows a chapter at 00:49, "Why Every AI Website Looks Identical". It argues that many AI website builders produce similar layouts, so sites become hard to tell apart. Its fix is a custom-asset workflow: generate a unique hero image, then animate it with Seedance 2.0 via Higgsfield. (Inferred from the summary only. The approach is aimed at marketing sites, so it is not very relevant to an app.) — [videohighlight summary](https://videohighlight.com/v/uPIIJDmq5OU); [search result listing](https://sales.communityimpact.com/stop-building-ai-slop-websites-do-this-instead.html)
- **Theo (t3.gg) video comparing AI models on frontend design**, YouTube ID `UdlHggARfCw`, so https://www.youtube.com/watch?v=UdlHggARfCw. Exact title unverified; about 31:36 long; likely late 2025 / early 2026 (it mentions GPT-5.2, Gemini 3 Pro and Opus 4.5). Per an auto-generated summary:
  - Without help, Opus produced purple gradients and repetitive layouts.
  - A simple markdown "skill" file (Anthropic's frontend-design skill) noticeably improved the output.
  - He ranked the models' built-in design ability.

  Treat this as an unverified summary. — [summary page](https://wordspike-website.pages.dev/s/UdlHggARfCw) (found by search, unreachable to fetch)
- **"Design Experts Review Vibe Coded Websites"**, Y Combinator (YouTube channel). Only the title and channel are known, from a summary site's listing. No URL or content was verified. — [recapio listing](https://recapio.com/digest/design-experts-review-vibe-coded-websites-by-y-combinator)
- **"Ep 102 shorts: Every AI-made page looks the same – here's why"**, a podcast episode (Buzzsprout). It is not on YouTube. Title only. — [Buzzsprout](https://www.buzzsprout.com/1987327/episodes/17528567-ep-102-shorts-every-ai-made-page-looks-the-same-here-s-why)
- **"Missing layer: design taste in AI agents"**, AI Engineer World's Fair 2026 talk; the YouTube ID appears to be `7GMKdpLsxwU`. Title and venue only. — [ai.engineer](https://www.ai.engineer/talks/7GMKdpLsxwU-missing-layer-design-taste-in-ai-agents)

**Written sources that repeat the same advice the videos give (useful as checklists):**
- Changing the font is "an hour of work and the single highest-leverage move against slop." — [Kosta Canatselis, "Spot the slop: a UI designer's guide to fixing AI defaults"](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- The AI default is "more": more gradients, glow, shadow, motion and emoji. The ban list also flags the default purple gradient and slab-serif headlines as common tells. — [Anti-AI-slop ban list (GitHub wiki)](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list.md)
- The final pass should cut things. Examples: a subtitle that repeats the heading, a badge nobody asked for, the second shadow, an icon next to every label. Models are "weirdly good at following 'no', and pretty bad at 'make it elegant'", so put exact values in your rules. — [YouMind repost of a viral thread](https://youmind.com/landing/x-viral-articles/ai-ui-design-rules)
- Once you learn to recognise the individual parts of slop, you can direct the AI to fix each one. — [UX Collective, "How to de-slopify your designs"](https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9)
- Why it happens:
  - Models predict the most likely design, which is effectively an average of their training data. — [DEV Community](https://dev.to/lyd_lyd_d4869af25d33ce0eb/why-do-ai-generated-websites-all-look-the-same-k2j)
  - Many builders also share the same open-source component systems. — [managed-code](https://www.managed-code.com/blog-post/why-ai-websites-look-the-same)
- The web was already converging on one aesthetic before AI; AI speeds it up. — [Creative Bloq, "Everything looks the same. Now what?"](https://www.creativebloq.com/ai/everything-looks-the-same-now-what)
- Sameness predates AI. A study (Indiana University, CHI 2021) measured falling visual differences between websites from 2008–2010 to 2016. — [paper PDF](https://vision.soic.indiana.edu/papers/websimilarity2021chi.pdf); [The Conversation](https://theconversation.com/yes-websites-really-are-starting-to-look-more-similar-136484)
- Anthropic's `frontend-design` skill explicitly steers agents away from generic purple gradients and Inter. — [skill reference](https://www.mintlify.com/anthropics/skills/reference/frontend-design)
- Apple, WWDC26 "Principles of great design" (verified, see (c)): "When we say simple, we don't mean minimal." Hiding functionality in one menu looks minimal but is not simple. This counters the empty-minimal AI look. — [Apple Developer, WWDC26 session 250](https://developer.apple.com/videos/play/wwdc2026/250)

### Inferences
- For a personal app (not a marketing site), most of the "AI slop" video content is too focused on landing pages. The parts that transfer are:
  - font choice
  - one accent colour
  - a ban list in the AI prompt or skill
  - removing decoration
  - a domain-specific visual language (for a studio manual: gear photos, signal-flow diagrams, panel-like labelling)

### Gaps
- I could not confirm titles, channels or dates for most YouTube videos on this topic, because YouTube and summary mirrors were blocked. Videos likely exist from Kole Jain, Sajid, DesignCourse, Juxtopposed and Fireship, but none was verified, so none is listed.

## (b) Finding and using inspiration without copying; building taste

### Takeaway
I found no verifiable YouTube video specifically on this topic. Designer writing and podcasts agree:
- Collect actively and write down *why* something works.
- Copy only as practice.
- Take individual parts, not whole designs.
- Look for references outside UI galleries (museums, print, physical objects).

The Dive Club podcast (Ridd), which is also published as video, has episodes on taste.

### Cited Findings
- **Dive Club (Ridd)**, an interview show "designed to unlock knowledge from today's most prolific designers" (craft, design engineering, tools). Relevant episodes:
  - "Thiago Costa – Cultivating taste as a designer" (25 Feb 2025)
  - "Sara Vienna – Taste, Meaning, and How to Stand Out in an AI world"

  — [Apple Podcasts](https://podcasts.apple.com/us/podcast/dive-club-deep-dives/id1686414242); [metacast episode list](https://metacast.app/podcast/dive-club/mGBcbC8Q)
- **"This Is Taste"**, a docuseries by Tommy Geoco (UX Tools) that follows admired teams for 48 hours to see what taste looks like in real work. One episode features YouTubers Colin and Samir. — [UX Tools, "I was wrong about taste"](https://www.uxtools.co/blog/i-was-wrong-about-taste)
- To build taste, consume design actively: note the moments that resonate and analyse why certain choices work. — [The Cursor Mag, "Refine your design taste"](https://thecursormag.substack.com/p/refine-your-design-taste)
- Craft comes from studying design; perspective comes from living life. One designer found their voice by dropping online feeds for museums, walks and print. — [Muse by Clios, "Why great designers need less design inspiration"](https://musebyclios.com/musings/why-great-designers-need-less-design-inspiration/)
- "Levels of visual design inspiration". Anthony Hobday grades how deeply you borrow, from copying a whole design to borrowing an abstract principle. — [anthonyhobday.com](https://anthonyhobday.com/blog/20220825.html)
- "Remixing" is taught as a deliberate technique in Frontend Masters' *Design for Developers* course. — [Frontend Masters](https://frontendmasters.com/courses/design-for-developers/remixing)
- Syntax podcast episode 762, "What to steal: finding inspiration in web development" (full transcript available). — [Syntax transcript](https://beta.syntax.fm/show/762/what-to-steal-finding-inspiration-in-web-development/transcript)
- Rauno Freiberg (then at Vercel), "Invisible Details of Interaction Design". This is an essay, not a video (July 2023). It reverse-engineers why everyday interactions feel good, which is a model for studying references instead of copying their surface. — [rauno.me](https://rauno.me/craft/interaction-design); [Every](https://every.to/p/invisible-details-of-interaction-design)

### Inferences
- For a studio manual app, "steal like an artist" means:
  - Take principles from FabFilter, Teenage Engineering and Apple (see (c)): the visualisation is the control, constraints, consistent placement.
  - Don't take their pixels.

### Gaps
- I could not verify any specific YouTube video titled about "steal like an artist", "design inspiration" or "design taste" by the named YouTubers (DesignCourse, Flux Academy, Juxtopposed, Mizko, Femke, Jesse Showalter, Malewicz, Arnau Ros, Hyperplexed).
- I found no talk video by Rauno or Emil Kowalski. Their work is mostly written (rauno.me, emilkowal.ski).

## (c) What makes the best-looking and most usable apps, including music software and hardware UI

### Takeaway
The best verified source is Apple's WWDC26 session "Principles of great design". Its eight principles are Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft and Delight; it says simplicity is not minimalism, and that delight is "the sum of the consideration" rather than flourishes.

For music gear, the evidence is articles and interviews rather than videos:
- Teenage Engineering: constraints and play.
- Ableton Push: iterative, contextual UI and user research.
- FabFilter: a large interactive display as the main control, widely imitated.

### Cited Findings
**Apple — "Principles of great design"**, WWDC26 session 250, Linda Dong and Doug LeMoine (Design Evangelists), about 17 minutes, June 2026. Verified from Apple's page and transcript. — [developer.apple.com/videos/play/wwdc2026/250](https://developer.apple.com/videos/play/wwdc2026/250)
- *Purpose*: "Every feature you add to your product asks something of the person using it." Choosing what to build often means deciding what to leave out.
- *Agency / forgiveness*: make actions easy to undo, confirm destructive ones, and interrupt rarely.
- *Familiarity*: "Things that look the same should behave the same." Use metaphors that are neither too literal nor too abstract, and keep placement consistent.
- *Simplicity*: "When we say simple, we don't mean minimal." Sometimes simplicity means *adding* context, such as time remaining on a progress bar. "You'll know you've arrived at simplicity when you have exactly enough."
- *Craft*: "an uncompromising commitment to the details". Fonts, adaptive colours, clear icons, responsive animation, and continued iteration.
- *Delight*: not confetti. "Delight is the sum of the consideration you put into your product." Decide which emotion you want people to feel.
- Related: **"Essential Design Principles"**, WWDC17 session 802 (Mike Stern). Principles describe *why* you make choices, not *how*. Older, but still recommended. — [Apple Developer](https://developer.apple.com/videos/play/wwdc2017/802/); all Apple design videos: [developer.apple.com/videos/design](https://developer.apple.com/videos/design)

**Teenage Engineering (Jesper Kouthoofd)** — interviews, not verified videos
- Kouthoofd sets restrictions on himself when he designs, and stresses staying curious and naive. — [SFMOMA interview](https://www.sfmoma.org/read/stay-curious-stay-naive-an-interview-with-teenage-engineering-jesper-kouthoofd/)
- Co-designer Ahlgren describes a "no fuzz" philosophy: as little design as possible. Also "the products aren't the business". — [Highsnobiety](https://www.highsnobiety.com/p/teenage-engineering-interview/)
- Playfulness, and treating the product experience as "the game first", defines the company. — [Substack essay](https://waqasali.substack.com/p/why-teenage-engineering-is-so-cool)
- Kouthoofd says "99% of people who buy synths don't use them as a productive tool… it's therapy, it's entertainment". He also said Teenage Engineering will stop making synths. — [MusicRadar](https://www.musicradar.com/music-tech/synths/99-percent-percent-of-people-who-buy-synths-dont-use-them-as-a-productive-tool-for-making-music-its-therapy-its-entertainment-teenage-engineering-co-founder-says-the-company-will-stop-making-synths-and-that-the-op-1-was-about-more-than-just-productivity)
- He gave a talk at Figma Config. Year and URL unverified; one low-reliability blog says Config 2024. A forum commenter says he presents design as "a complete discipline of understanding and engineering a product". — [Elektronauts thread](https://www.elektronauts.com/t/new-teenage-engineering-products/16943?page=116); [Mindsparkle blog (low reliability)](https://onlyonceshop.mindsparklemag.com/blog/from-braun-to-teenage-engineering)
- A design guide to Teenage Engineering's visual language. — [blakecrosley.com](https://blakecrosley.com/guides/design/teenage-engineering)

**Ableton Push**
- Jesse Terry (head of Push hardware) calls Push 3's display, navigation and contextual UI "one attempt at cracking that… iterative, not 'solved'". — [Mixdown Magazine](https://mixdownmag.com.au/features/the-mind-behind-ableton-push-jesse-terry/)
- User research sessions remain a central part of Ableton's design process. — [Disegno](https://disegnojournal.com/newsfeed/the-portable-orchestra-ableton-push-3)
- More background: [Ableton blog, "The evolution of Push"](https://www.ableton.com/en/blog/the-evolution-of-push/); [Ableton blog, "Visionary designers and their instruments"](https://www.ableton.com/blog/visionary-designers-and-their-instruments) (Loop 2015 panel with Linn, Schmitt, Scaletti, Behles); Loop 2016 had an "Art of Interface" panel on synth UI. — [Synthtopia](https://www.synthtopia.com/content/2016/11/17/ableton-loop-2016-in-review/)

**FabFilter and Elektron**
- FabFilter's stated philosophy is an "easy-to-use, well-designed interface aimed at providing unsurpassed workflow". — [fabfilter.com/about](https://www.fabfilter.com/about)
- Sound On Sound says Pro-Q 4's "distinctive interface design has inspired numerous imitations". — [SOS review](https://soundonsound.com/reviews/fabfilter-pro-q-4)
- Elektron: Simon Mattisson is a product designer focused on synthesis concepts, prototyping and UI. He did the GUI for Digitakt and Digitone and has spoken at ADE (no video verified). — [ADE profile](https://www.amsterdam-dance-event.nl/en/artists-speakers/simon-mattisson/23647)
- Elektronauts users discuss "bad user interfaces that keep you from using gear". This is a user's-eye view of menu-diving and other friction. — [Elektronauts thread](https://stage2.elektronauts.com/t/bad-user-interfaces-that-keep-you-from-using-gear/175713?page=2)

### Inferences
- The music-gear sources and Apple's principles point the same way:
  - Strong constraints and consistent placement (TE, Apple's Familiarity).
  - Direct, visual feedback where the visualisation *is* the control (FabFilter).
  - Context-sensitive screens that change with the task (Push).
  - "Exactly enough" information rather than minimalism.
- These are good design rules for a studio manual app. Examples: an instrument-panel style, labels that match the real gear, and consistent positions for repeated controls.

### Gaps
- I verified no YouTube URLs for Teenage Engineering, Elektron, FabFilter or Ableton design talks. The likely places to search by hand are:
  - Figma's YouTube channel (Config archive) for Kouthoofd
  - Ableton's channel (Loop) for Push/interface sessions
  - ADE for Elektron
- I found no verified video teardowns of Linear, Things, Arc or Flighty. Those apps are often discussed, but no source was found in this session.
- I found no channel-recommendation lists ("best design YouTubers 2025") with evidence. The channels named in the brief remain plausible but unverified.
