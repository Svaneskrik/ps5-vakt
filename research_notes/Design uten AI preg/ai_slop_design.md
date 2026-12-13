# "AI slop" / generic UI design (2024–2026): the tells, the causes, and the fixes

Research note, compiled 2026-12-13. Method note: this session's network blocked direct fetches of dev.to, uxdesign.cc, medium, news.ycombinator.com, adriankrebs.ch, vercel.com and 925studios.co. Claims from those sites come from search-engine summaries and are marked "(via search summary)". Primary documents that were read in full: Anthropic's blog post and cookbook, the anthropics/skills commit #1293, and the febbhav/signs-of-ai-design field guide on GitHub.

## Q1. What visual tells do people name, and which come up most?

### Takeaway
Nearly every list includes the same core tells:
- an indigo/purple gradient (often on white)
- Inter or the system font used everywhere
- a centred hero with a pill "eyebrow" badge, a big headline and gradient plus ghost CTAs
- exactly three identical icon cards
- gradient text
- emoji or stock Lucide icons
- untouched shadcn/Tailwind defaults (rounded-2xl, soft shadow)
- glassmorphism
- a coloured left-border accent on ordinary cards
- all-caps section kickers

By late 2026 the tells had moved on. The "tasteful" escape looks (cream + serif + terracotta; near-black + acid-green; broadsheet hairlines) are now flagged as AI clusters too, including by Anthropic itself.

### Cited Findings
**The canonical tells (Anthropic, Nov 2025)**
- Anthropic's Applied AI team (Prithvi Rajasekaran, Justin Wei, Alexander Bricken; 12 Nov 2025) names the generic look as Inter/Roboto/Arial/system fonts, "purple gradients on white backgrounds", "predictable layouts and component patterns", minimal animation and flat solid backgrounds. Users call this "AI slop" — [Claude blog: Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills)
- Anthropic cookbook prompt (21 Oct 2025) lists "Overused font families (Inter, Roboto, Arial, system fonts)", "Clichéd color schemes (particularly purple gradients on white backgrounds)" and "Cookie-cutter design that lacks context-specific character" — [Claude cookbook: Prompting for frontend aesthetics](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)

**febbhav/signs-of-ai-design (GitHub field guide, modelled on Wikipedia's "Signs of AI writing")**
Source for this whole block: [github.com/febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design). Its main web/UI tells:
- **Colour:**
  - purple-to-indigo gradient (claims ~78% of indexed marketing sites in a 2026 crawl vs ~10% in 2020; unverified figure)
  - neon-on-dark with glow
  - cream/beige palette ("rising")
  - "emerald fallback" when a prompt bans purple
  - gradient text
  - timid, evenly weighted palettes
- **Type:**
  - Inter everywhere ("weak alone")
  - Geist / Space Grotesk / Instrument Serif as generator defaults
  - oversized italic serif headline, or one italic-serif accent word ("rising")
  - flat hierarchy with all-caps labels everywhere
  - monospace used as decoration
- **Hero:** eyebrow chip ("small uppercase label or pill badge above the headline, often with a sparkle or dot"); the full hero formula (badge + huge headline + one-line subhead + gradient primary and ghost secondary CTA + glow); gradient orbs/blobs.
- **Layout:**
  - three-card feature row, called the "most consistently named tell"
  - bento grid ("now a tell in its own right")
  - icon tile above heading
  - 01/02/03 numbered markers without a real sequence
  - the same kicker above every section
  - cookie-cutter page order: hero → logo wall → features → testimonials → stats → pricing → FAQ → footer
  - count-up stat banners and implausible numbers
  - grayscale logo soup
  - monotonous spacing
- **Surfaces:**
  - rounded-2xl on everything
  - untouched shadcn card
  - "ghost card" (hairline border plus diffuse shadow)
  - coloured left-border strip "borrowed from alerts"
  - cards inside cards
  - reflexive glassmorphism
- **Icons and imagery:**
  - the "Lucide five" (Sparkles, Zap, Shield, Check, BarChart3)
  - emoji as feature icons ("Strong")
  - fake terminal hero on non-developer products
  - plastic 3D illustrations and generated headshots
- **Motion:** the same fade-up on every section; bouncy/elastic easing; "motion incoherence" (elaborate animation next to dead hover states).
- **Trust and copy:**
  - fake testimonial walls
  - fabricated compliance badges and user counts
  - three-tier pricing with a highlighted "Most Popular" middle tier
  - "Built with v0/Lovable" footers and default favicons
  - weightless headlines, buzzwords ("seamless", "enterprise-grade"), Title Case everywhere, the four-point sparkle glyph
- **Code level:** verbatim Tailwind stacks; shadcn imports suggesting v0; a lovable.dev meta tag; missing alt text and div soup.
- **"Signs that no longer work":** purple gradients are "migrating to cream, emerald, and italic serifs."

**The Show HN measurement (Adrian Krebs, April 2026)**
- Krebs scored 1,590 Show HN landing pages against 16 AI design patterns: 22% heavy (4+ patterns, 347 sites), 32% mild, 46% clean (via search summary). Patterns include:
  - a capsule badge above the hero title
  - gradient background + glassmorphism cards
  - emoji-icon sidebars
  - all-caps section labels
  - shadcn/ui
  
  Secondary coverage gives conflicting sample sizes (500 posts; "67%… detectable AI design fingerprints"), so the primary post should be checked — [adriankrebs.ch: Scoring Show HN submissions for AI design patterns](https://adriankrebs.ch/blog/design-slop/); [Gigazine coverage](https://www.gigazine.net/gsc_news/en/20260423-design-slop); [aiproductivity.ai](https://aiproductivity.ai/news/ai-design-slop-show-hn-analysis/)

**Hacker News and community reaction**
- HN commenters added further tells: monospaced numbers, italic serif headings, blue/purple/green schemes, heavy glow. In an HN thread titled "Tells of a Slop UI", one commenter noted gradients "can be prompted out, same as emoji slop" with one line in agents.md (via search summary) — [developersdigest: 16 patterns](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it); [HN: Tells of a Slop UI](https://news.ycombinator.com/item?id=49867038)
- "Slopstrap", a parody CSS framework that imitates the AI look, got ~300 points on HN. The main critique was that it parodies "last season's slop". Its gradient-text class is labelled the top tell (via search summary) — [dev.to: 9 tells from Slopstrap's CSS](https://dev.to/alanwest/how-to-make-your-website-not-look-ai-generated-9-tells-from-slopstraps-css-3a73)

**The left-border accent card**
- Treated as a named tell in real codebases:
  - a PR calls thick coloured card borders the "most recognizable tell of AI-generated UIs" and replaces them with layered shadows — [GitHub PR, marshallprojects-website #10](https://github.com/NeoSlinkee/marshallprojects-website/pull/10)
  - other repos file issues to "remove the AI-style border accent" — [blowhorn-site #413](https://github.com/blowhorn-ai/blowhorn-site/issues/413); [acolyte PR #16](https://github.com/gyasis/acolyte/pull/16)
  - a counter-PR argues the ban should apply only to a *box* with an accent stripe — [futex-ai/skills PR #33](https://github.com/futex-ai/skills/pull/33)

**The newer "tasteful" clusters (Anthropic, 2026)**
- Anthropic's 2026 rewrite of its own frontend-design skill names three new AI clusters:
  > "(1) a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta accent; (2) a near-black background with a single bright acid-green or vermilion accent; (3) a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns"
  
  It calls them "defaults rather than choices" — [anthropics/skills commit 2235be7 (#1293)](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- Secondary sources date this rewrite to June or 3 Sept 2026 (they conflict). They say a later revision grew it to five looks, including "the SaaS-card kit of identical rounded cards with the same soft shadow" and all-caps labels (via search summary) — [dev.to/skillselion](https://dev.to/skillselion/anthropics-frontend-design-skill-names-the-three-cliche-ai-looks-hex-codes-included-f29); [skillselion.com](https://skillselion.com/skills/anthropics/skills/frontend-design)
- A community skill, "avoid-ai-design", explicitly targets "purple-gradient slop and the 'tasteful' defaults (cream + terracotta, mono chrome)" — [github.com/funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)

**Other tells**
- **Sparkle icon:** NN/g finds the ✨ icon signals "something special" but has no standardized meaning, and users interpret it in widely different ways — [NN/g: The AI sparkles icon problem](https://nngroup.com/articles/ai-sparkles-icon-problem/). Google's own research found a sparkle does signal "AI" inside Google products, though it does not say what the AI does — [Google Design: All That Sparkles Is AI](https://design.google/library/ai-sparkle-icon-research-pozos-schmidt)
- **Missing states and placeholder copy:** practitioner guides flag skipped empty/loading/error states and placeholder copy like "Supercharge your workflow" (via search summary) — [superdesign.dev](https://superdesign.dev/blog/how-to-make-ai-ui-look-less-generic); [mowgli.ai: 15 tells](https://mowgli.ai/blog/why-ai-built-apps-look-the-same)
- **A recurring "never" list in prompt guides:** "Do not use: Inter, purple or blue gradients, gradient text, glassmorphism, emoji as icons, three equal feature cards, centered stacked heroes" (via search summary) — [ShipThemes](https://shipthemes.com/blog/avoid-ai-slop-on-ai-built-websites); [Laith0003 ux-skill: Anti AI slop ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list)

### Inferences
- Most often named, roughly in order:
  1. purple/indigo gradient
  2. Inter / default sans
  3. three equal feature cards
  4. centred hero with eyebrow pill
  5. gradient text
  6. emoji or Lucide icons
  7. untouched shadcn look
  8. glassmorphism
  9. left-border accent cards
  10. all-caps kickers
- No single tell is damning; the field guide marks many as "weak alone". The signal is the *co-occurrence* of several defaults, which is how Krebs scored sites.
- Banning tells moves the problem rather than solving it. Banned purple gives emerald or cream/terracotta; banned Inter gives Space Grotesk or Instrument Serif. Any blacklist of looks goes stale.

### Gaps
- Could not read Krebs's primary post or the HN threads directly (blocked), so exact percentages and comment quotes are unverified.
- Found no source that ranks tells by frequency of mention; the ranking above is my synthesis.

## Q2. Why does it happen?

### Takeaway
There are three causes. The model regresses to the statistical centre of its training data ("distributional convergence"). That data is dominated by Tailwind/shadcn defaults. And the user gives no brief, so the model makes no decisions.

### Cited Findings
- **Anthropic's explanation:** the model samples from the "high-probability center" of its training data. Safe, universally acceptable choices dominate web data, so undirected output is generic — [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills). The cookbook prompt tells the model: "You tend to converge toward generic, 'on distribution' outputs" — [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)
- **The Tailwind indigo origin story:** Tailwind creator Adam Wathan posted a tongue-in-cheek apology on X (~7 Aug 2025) for making every button `bg-indigo-500` years earlier. Tailwind UI components used indigo buttons and `from-indigo-500 to-purple-600` gradients, which spread through tutorials into training data. The causal link is a popular theory, not proven, and the tweet's tone (joke vs apology) is reported inconsistently — [Product Hunt: An accidental choice, a butterfly effect…](https://www.producthunt.com/p/vibecoding/an-accidental-choice-a-butterfly-effect-and-the-future-of-ai-aesthetics); [AIbase](https://news.aibase.com/news/20365); [dev.to: blame Tailwind's indigo-500](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p)
- **A feedback loop:** AI-generated sites get published and scraped into the next training set, which reinforces the same defaults (via search summary) — [chaiovercode substack: Why does AI make everything blue-purple?](https://chaiovercode.substack.com/p/why-does-ai-make-everything-blue)
- **shadcn by design:** shadcn is built to be copy-pasted by agents, so unstyled AI pages converge. One source stresses that "stock defaults are the giveaway, not shadcn itself" (via search summary) — [developersdigest](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- **"No decision":** the root problem is defaulting to the statistically safe look; vague prompts ("make it modern") produce generic SaaS layouts — [designpixil: AI Slop](https://designpixil.com/blog/ai-slop-design); [Peerlist: Stop asking AI to make it modern](https://peerlist.io/meltedme_dev/articles/stop-asking-ai-to-make-it-modern)
- **RLHF and diversity:** an essay on sameness cites research that RLHF reduces output diversity compared with supervised fine-tuning (via search summary) — [saschb2b: Same Same but Different](https://saschb2b.com/blog/same-same-but-different); [Medium: Are we designing ourselves into sameness with AI?](https://medium.com/design-bootcamp/are-we-designing-ourselves-into-sameness-with-ai-3b732fb8436a)
- **Fluency, not ugliness:** a UX Collective essay argues "AI design isn't ugly, it's fluent, and that's the problem". It quotes the old skill line "NEVER converge on common choices across generations" (title and quote via search summary) — [UX Collective](https://uxdesign.cc/ai-design-isnt-ugly-it-s-fluent-and-thats-the-problem-131b2f4eb78c)
- **AI looks backward:** Kevin Canlas argues AI "is fundamentally looking backward at what has been made", so it drifts to the average, and that taste is too contextual to inject — [Kevin Canlas: Taste in the Age of AI](https://www.kevincanlas.com/writings/taste-in-the-age-of-ai)
- **Models can't see their output:** a practical guide notes models can't reliably judge their UI from code, and recommends screenshot review (via search summary) — [dev.to/alanwest: How to fix the AI-generated look](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh)

### Inferences
- The cause is structural (statistics plus defaults plus no brief), not aesthetic. The fixes that work therefore add *information*: subject, audience, constraints and references. Adding *style adjectives* does not.

### Gaps
- No rigorous study isolates training-data composition as the cause; it is explanation by plausible mechanism.

## Q3. Concrete techniques that fix it

### Takeaway
Make decisions from the subject's own world, then execute them with restraint and finish them with craft details:
- pick one characterful display face plus a body face (and a utility/mono face for data)
- choose a 4–6 colour palette drawn from the subject
- spend boldness on one signature element and keep the rest quiet
- use real content and states
- finish with optical alignment, tabular numbers, concentric radii and coherent motion

### Cited Findings
**Derive the design from the domain**
- Anthropic's 2026 skill:
  > "The subject's own world, its materials, instruments, artifacts, and vernacular, is where distinctive choices come from."
  
  If the brief is vague, "name one concrete subject, its audience, and the page's single job, and state your choice" — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda). This directly supports designing a music-studio UI from hardware panels, manuals and patch sheets.
- The earlier Anthropic prompt said to "Draw from IDE themes and cultural aesthetics for inspiration" and "make unexpected choices that feel genuinely designed for the context" — [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)

**Restraint and one signature element**
- > "Spend your boldness in one place. Let the signature element be the one memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief."
  
  — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- Numbering or eyebrows only when "the content actually is a sequence" — [same commit](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)

**Typography**
- "Typography carries the personality of the page." Use "a characterful display face that's used with restraint, a complementary body face, and a utility face for captions or data if needed" — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- Older Anthropic guidance (Oct–Nov 2025):
  - pair contrasting styles (display + mono, serif + geometric sans)
  - "Use extremes: 100/200 weight vs 800/900, not 400 vs 600"
  - size jumps of 3x+ rather than 1.5x
  - "Pick one distinctive font, use it decisively"
  - example fonts by mood:
    - code: JetBrains Mono, IBM Plex
    - editorial: Fraunces, Newsreader, Crimson Pro
    - startup: Clash Display, Satoshi, Cabinet Grotesk
    - distinctive: Bricolage Grotesque
  
  — [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills); [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)
- Caveat: the 2026 rewrite *removed* the banned-font list, because a blacklist "rots the day a new default font appears" (via search summary) — [dev.to/skillselion](https://dev.to/skillselion/anthropics-frontend-design-skill-names-the-three-cliche-ai-looks-hex-codes-included-f29). The suggested replacement fonts themselves became new defaults; Space Grotesk was already flagged in 2025 — [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Generated UIs sit in "a narrow band of sizes and weights"; widen the contrast (via search summary) — [dev.to/alanwest](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh)

**Colour**
- Specify "the palette as 4–6 named hex values" at the planning stage — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- "Dominant colors with sharp accents outperform timid, evenly-distributed palettes"; use CSS variables to commit to one aesthetic (2025 guidance, later removed from the skill) — [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)

**Process: plan, then critique, then build**
- Anthropic's 2026 skill works "in two passes": brainstorm a short design plan (type, palette, a layout concept with ASCII wireframes), review it against the brief, then build and "say what you changed and why" — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- Write a DESIGN.md or tokens file (colours, type scale, spacing, radius) and feed it to the agent as a hard constraint (via search summary) — [braingrid.ai](https://www.braingrid.ai/blog/design-system-optimized-for-ai-coding); [superdesign.dev](https://superdesign.dev/blog/why-ai-design-looks-generic)
- Vercel's design.md names recurring generated-design patterns so agents avoid them. It reportedly cut agent design failures by 57%, though every tested page still needed correction (via search summary; vercel.com blocked) — [Vercel blog: design.md](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md)
- Screenshot the result and review it visually (via search summary) — [dev.to/alanwest](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh)

**Layout, density and content**
- Break the centred stack with asymmetric CSS Grid layouts; not every item needs its own card (via search summary) — [dev.to/alanwest](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh); [mowgli.ai](https://mowgli.ai/blog/why-ai-built-apps-look-the-same)
- Vary section rhythm; tune tokens, radii and spacing; match icons to meaning; remove invented metrics and logos; design empty, loading and error states — [febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design); [superdesign.dev](https://superdesign.dev/blog/how-to-make-ai-ui-look-less-generic)
- Replace fake testimonials and stat counters with real, checkable content; use real customer photos — [febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)
- Swap the decorative left-border accent for a neutral border or shadow, or carry the colour in a semantic element such as a chip — [GitHub PR #10](https://github.com/NeoSlinkee/marshallprojects-website/pull/10); [acolyte PR #16](https://github.com/gyasis/acolyte/pull/16)

**Craft details (Vercel Web Interface Guidelines, MIT-licensed, also published as AGENTS.md with MUST/SHOULD/NEVER rules)**
- Optical alignment: "adjust ±1px when perception beats geometry" (SHOULD)
- Curly quotes over straight quotes
- `font-variant-numeric: tabular-nums` for comparing numbers (MUST)
- Nested radii: "child ≤ parent; concentric" (SHOULD)

Sources: [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines); [AGENTS.md raw](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/AGENTS.md); [GitHub repo](https://github.com/vercel-labs/web-interface-guidelines). Related: Rauno Freiberg's [interfaces.rauno.me](https://interfaces.rauno.me/).

**Motion**
- One "well-orchestrated page load with staggered reveals (animation-delay)" over scattered micro-interactions (2025 Anthropic guidance) — [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)
- Tells to avoid: the same fade-up on every section, bouncy easing, and "motion incoherence" — [febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)
- The 2026 skill rewrite dropped the specific motion and background-texture guidance (grain, gradient meshes, custom cursors), which had become tells of their own — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)

**Materiality and tactility**
- Trend pieces describe selective tactile cues: offset solid shadows, mechanical press effects, toggles, paper and grain overlays, and blended (not full) skeuomorphism. These are agency blogs, not evidence, and none ties the trend explicitly to anti-AI aesthetics — [ekwebtasarim: Tactile brutalism](https://www.ekwebtasarim.com/tactile-brutalism-trend-2026/); [Shortcut: 2025 trends "Nostalgic, Chaotic, and Personal"](https://www.shortcut.io/news-events/the-ux-ui-trends-defining-2025-nostalgic-chaotic-and-personal)

**Taste**
- Execution is now cheap, so the designer's contribution is judgment; "The world doesn't need more generic design" — [Giray: Taste Is What Keeps Design Human (Aug 2025)](https://girayk.substack.com/p/taste-is-what-keeps-design-human)
- Taste is "judgment under abundance", distinct from craft — [Khoshnaz Kazemian](https://khoshnazkazemian.substack.com/p/everyone-says-designers-need-taste)
- Skeptical view: "taste" has lost meaning as a buzzword — [The Cursor Mag: Crossroads](https://thecursormag.substack.com/p/crossroads-between-ai-and-design)

### Inferences
- For a domain product such as a music studio, the strongest technique in the sources is the 2026 Anthropic principle of mining the subject's "materials, instruments, artifacts, and vernacular". Examples: panel silkscreen labels, knob/fader affordances, manual-style typography, patch-sheet grids. Then keep one signature element and keep the rest disciplined.
- The 2025 list of "do this instead" (distinctive fonts, grain, gradient meshes, staggered reveals) has become its own generic look. Durable advice is about process and specificity, not about any particular style.

### Gaps
- Could not read Vercel's design.md post or the v0 docs directly; found no official v0-specific anti-generic prompting guide.
- Found no controlled study showing that any technique improves perceived quality or trust; the evidence is practitioner opinion.

## Q4. What do the guides for AI coding tools recommend?

### Takeaway
They converge on giving the agent a written design system and brief (DESIGN.md, AGENTS.md, CLAUDE.md, a skill file), naming the defaults to avoid, and supplying references. Anthropic's thinking moved from banning lists (2025) to describing clusters, planning first and spending boldness in one place (2026).

### Cited Findings
- **Anthropic (Oct–Nov 2025):** an `<frontend_aesthetics>` system-prompt block covering typography, colour/theme, motion and backgrounds, plus an avoid-list. It warns that even with instructions the model converges on choices like Space Grotesk: "it is critical that you think outside the box!" — [Claude cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics); [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills)
- **Anthropic (2026 rewrite):**
  - two-pass plan and critique
  - named clusters with hex codes
  - "the brief's own words always win, including when it asks for one of these looks"
  - removed the NEVER font/purple bans
  
  — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- **Vercel:**
  - Web Interface Guidelines published as AGENTS.md and an agent command (`/web-interface-guidelines`) that reviews UI code for accessibility, keyboard support, forms, animation and performance
  - design.md for on-brand agent pages
  
  (via search summary) — [Vercel changelog](https://vercel.com/changelog/web-interface-guidelines-now-available-as-an-agent-command); [Vercel blog: Teaching agents product design](https://vercel.com/blog/teaching-agents-product-design-at-vercel)
- **Lovable:**
  - set look and feel early, or "your interface might function but feel wrong"
  - the design-guidance feature offers preset directions and accepts a reference product, URL or named design system
  - attach images and say "match this style"
  
  (via search summary) — [Lovable docs: prompting](https://docs.lovable.dev/prompting); [Lovable docs: design guidance](https://docs.lovable.dev/features/design-guidance)
- **Community advice:**
  - specify colours, type, spacing and layout instead of "make it modern"
  - generic brand references ("like Apple") give generic output
  
  — [Peerlist](https://peerlist.io/meltedme_dev/articles/stop-asking-ai-to-make-it-modern); [PostHog: An engineer's guide to vibe design](https://newsletter.posthog.com/p/an-engineers-guide-to-vibe-design)
- **Community skills and scanners:** avoid-ai-design (with a zero-dependency scanner), unslop-ui, and the Laith0003 ux-skill ban list — [avoid-ai-design](https://github.com/funboy322/avoid-ai-design); [unslop-ui SKILL.md](https://github.com/iamneilroberts/claude-skills/blob/main/skills/unslop-ui/SKILL.md); [ux-skill wiki](https://github.com/Laith0003/ux-skill/wiki/How-to-make-AI-output-look-human-grade)

### Inferences
- The practical recipe for an agent-built UI:
  1. Write a project DESIGN.md with the subject, audience, the page's single job, 4–6 hex colours, a display/body/mono face, spacing and radius tokens, and a named signature element.
  2. Add a short "don't" list of the current clusters.
  3. Require a plan before code.
  4. Review screenshots.
  5. Run a craft checklist (Vercel guidelines).

### Gaps
- Cursor-specific official guidance not found; Cursor rules mentioned only in community posts.

## Q5. Counterpoints: when is generic good?

### Takeaway
Convention has real usability value (Jakob's Law). Structural sameness is fine; the problem is *unchosen* defaults and empty content. Several tells are legitimate when they carry meaning, such as alert borders or real sequences. Anthropic now says even the cliché looks are valid when the brief asks for them.

### Cited Findings
- **Jakob's Law:** users spend most of their time on other sites, so expectations favour familiar patterns. "Sameness in structure doesn't mean sameness in value" (via search summary) — [Jakob Nielsen: The Expectation Economy](https://jakobnielsenphd.substack.com/p/user-expectations); [Medium: Why familiar UX wins](https://medium.com/design-bootcamp/why-familiar-ux-wins-the-hidden-power-behind-jakobs-law-cdae6dfac5ec)
- **Jakob's Law misused:** it is often bent to justify designs that break usability practice — [Trevor Calabro: Stop Weaponizing Jakob's Law](https://trevorcalabro.substack.com/p/stop-weaponizing-jakobs-law)
- **Defaults, not forbidden:** Anthropic calls the clusters "defaults rather than choices" and lets the brief override, "including when it asks for one of these looks" — [anthropics/skills commit #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)
- **Weak alone:**
  - the field guide marks Inter, neon-on-dark, same fade-in and three-tier pricing as "weak alone"
  - dark-SaaS glow predates generative tools
  - a coloured side border "on real alerts is semantic"
  - gradient orbs were designed by human agencies for famous logos
  
  — [febbhav/signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)
- **Pages with skip guidance:** Lovable's design-guidance step is skipped for dashboards and admin panels, an implicit admission that utility UIs should be conventional (via search summary) — [Lovable docs: design guidance](https://docs.lovable.dev/features/design-guidance)
- **Basic usability fails first:** Nielsen's 2025 commentary reportedly found AI-generated designs violating basic heuristics (cognitive load, visibility, error prevention). The failure is often usability before aesthetics (via search summary) — [parallelhq: Jakob's Law guide](https://www.parallelhq.com/blog/what-jacob-s-law)
- **Who it's for:** HN users critiqued Slopstrap for parodying "last season's slop". Tells are a moving target, mostly noticed by designers and developers (via search summary) — [dev.to Slopstrap](https://dev.to/alanwest/how-to-make-your-website-not-look-ai-generated-9-tells-from-slopstraps-css-3a73)

### Inferences
- For functional surfaces (forms, settings, data tables, navigation), conventional patterns are correct. Personality belongs in the type, palette, content and one signature element, not in reinventing controls.
- "Looks AI" mainly matters where trust and identity matter (marketing pages, brands, creative tools). For a creative-tool audience, such as musicians, that bar is higher.

### Gaps
- No user research found measuring whether ordinary users (not designers) detect or penalise "AI-looking" UI.
