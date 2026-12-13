# Kildesjekk 13.12.2026

Sjekk av påstander som tidligere var merket «via search summary» eller ubekreftet, mot originalkildene. Nylig åpnede verter: linear.app, vercel.com, adriankrebs.ch, news.ycombinator.com, uxdesign.cc, medium.com, emilkowal.ski, rectangle.substack.com. Hentet med curl.

Status: **Bekreftet** / **Rettet** / **Ikke funnet**.

## Adrian Krebs, Show HN-studien

- **Ikke funnet (primærkilden).** https://adriankrebs.ch/blog/design-slop/ svarer med 307 til `www.adriankrebs.ch`, som fortsatt er blokkert av proxyen. Ikke forsøkt omgått.
- **Rettet (via HN).** Innlegget ble postet på HN to ganger:
  - «Scoring 500 Show HN pages for AI design slop», https://news.ycombinator.com/item?id=47825004 (4 poeng, 1 kommentar). Tittelen bekrefter utvalg på 500.
  - «Scoring Show HN submissions for AI design patterns», https://news.ycombinator.com/item?id=47864393 (333 poeng, 235 kommentarer). Moderator dang siterer tallene fra innlegget:
    > Heavy slop (5+ patterns) · 105 sites · 21% / Mild (2–4) · 230 sites · 46% / Clean (0–1) · 165 sites · 33%
  - Den opprinnelige HN-tittelen var «Show HN submissions tripled and are now mostly vibe-coded», senere «…now mostly have the same vibe-coded look» (simonw i samme tråd).
- Notatenes tall (1 590 sider, 22 % med 4+, 347 sider, 32 % mild, 46 % rene, 16 mønstre) kunne ikke bekreftes. 347/1590 = 21,8 %, så tallene henger sammen internt og kan stamme fra en senere oppdatert versjon av innlegget. Rapportens «46 % var rene» stemmer ikke med HN-versjonen (der er 46 % «mild», 33 % rene). **Rapporten rettet** til 500-tallene, med 1 590-tallene nevnt som ubekreftet.
- «16 mønstre»: **ikke funnet**.
- Krebs har også laget verktøyet «Design Slop Cop» (slopcop.adriankrebs.ch, HN 48762971 / 48821493). Ikke brukt i rapporten.

## Hacker News

- «Tells of a Slop UI», https://news.ycombinator.com/item?id=49867038 (386 poeng, 244 kommentarer, lenker til hereticpleb.vercel.app). **Bekreftet**: «Gradients can be prompted out, same as emoji slop. One line in the prompt / agents.md and you never see those.» Monospace som tell nevnes også flere ganger («Monospace fonts are dead to me»). Kun i notatene.
- «Ask HN: Why does every B2B SaaS have to look like Linear/Stripe?», https://news.ycombinator.com/item?id=46179202 (PaulShin, 7. des. 2025). **Bekreftet**: «…it is the default for generating websites in products like Lovable, Bolt, V0, etc.» Notatene lenket til speilet hn.svelte.dev; originalen er nå sjekket.
- Slopstrap (~300 poeng på HN): ikke sjekket, tråd-ID mangler i notatene. Kun i notatene.

## Vercel

- **Web Interface Guidelines**, https://vercel.com/design/guidelines. **Bekreftet**: «Optical alignment. Adjust ±1px when perception beats geometry.»; «Prefer curly quotes (“ ”) over straight quotes»; «Tabular numbers for comparisons. Use font-variant-numeric: tabular-nums …»; «Nested radii. Child radius ≤ parent radius & concentric so curves align.» Nettsiden har ikke MUST/SHOULD-merker; de står i AGENTS.md (https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/AGENTS.md): «MUST: `font-variant-numeric: tabular-nums` for number comparisons», ±1px, curly quotes og nested radii er SHOULD. Rapportens «MÅ» er derfor riktig.
- **design.md og 57 %**, https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md (John Phamous, 31.08.2026). **Bekreftet, med presisering**: «The pages generated with design.md had 39 of those failures. The pages generated without it had 91, which works out to 57% fewer in this test.» Seks sider (tre scenarioer × med/uten, Codex med GPT-5.5). Forbehold: «Six pages is also far too small a sample … and every one of them, with or without the file, still had at least one failure serious enough to block shipping.» Rapportens «alle sidene måtte rettes for hånd» er **rettet** til denne formuleringen. Innlegget bekrefter også at design.md «names the recurring generated-design patterns that we never want to see».
- **Changelog**, https://vercel.com/changelog/web-interface-guidelines-now-available-as-an-agent-command (12.01.2026). **Bekreftet**: `/web-interface-guidelines` «to review UI code for accessibility, keyboard support, form behavior, animation, performance, and more»; AGENTS.md for andre agenter.
- «Teaching agents product design at Vercel», https://vercel.com/blog/teaching-agents-product-design-at-vercel (25.06.2026): finnes, ikke brukt til konkrete påstander.

## Linear

- «How we redesigned the Linear UI (part Ⅱ)», https://linear.app/now/how-we-redesigned-the-linear-ui (Karri Saarinen og 3 andre, 28.03.2024). **Bekreftet**:
  - «I mostly worked by type of view (list, board, split, etc.) as I found it easier to focus and ensure that every decision worked in all cases.»
  - «We kept using LCH for our theme generation … We migrated the light and dark themes to adopt the same theme generation».
  - «We started using Inter Display to add more expression to our headings … and kept using regular Inter for the rest».
  - Utrulling: «rolling out the changes to a percentage of workspaces each day».
  - «reduce visual noise, maintain visual alignment, and increase the hierarchy and density of navigation elements».
- «A design reset» (del I), https://linear.app/now/a-design-reset (Karri Saarinen, 27.03.2024). **Bekreftet** som del én av serien.
- «Behind the latest design refresh», https://linear.app/now/behind-the-latest-design-refresh. Faktisk tittel: «A calmer interface for a product in motion», Charlie Aufmann og Maxime Heckel, **12.03.2026** (dato var ubekreftet i notatene). **Bekreftet**:
  - «The challenge was preserving that rich density of information without letting the interface feel overwhelming.»
  - «ones that support orientation and navigation should recede»; sidepanelet er «a few notches dimmer».
  - Faner «more compact … with rounded corners and smaller icon and text sizing».
  - «Borders and separators help clarify the relationship between elements»; «rounding out their edges and softening the contrast».
  - **Presisert**: «The old palette was a cool, blue-ish hue, and the aim was to inch toward a warmer gray … Go too warm, though, and the interface risks looking muddy». Rapporten sa at teamet «merket at det ble muddy»; rettet til at de advarer om risikoen.

## Emil Kowalski, «Developing taste»

https://emilkowal.ski/ui/developing-taste. **Bekreftet**:
- «Simply shipping a product that works is no longer enough, everyone can do that, especially now with AI.»
- Smak er «a trained instinct».
- Tre steg: «Surround yourself with great work», «Think about why you like something» («Instead of relying on gut feelings, try to rationalize why something feels great»), «Practice» («Don't quit, it'll get better overtime»).
Rapportens gjengivelse stemmer.

## Rectangle, «The Linear effect»

https://rectangle.substack.com/p/the-linear-effect (Daryl Ginn, 10.01.2023; dato manglet i notatene). **Bekreftet sitat**: «I don't think any of these websites actually copied Linear.» **Presisert**: Ginn beskriver det ikke som uavhengig konvergens, men som at «everyone gets a little too inspired» og følger «a similar aesthetic to Linear» (mange funnet på linears.art). Rapportens «De endte bare på det samme» er rettet tilsvarende. Essayet gir «3 rules»: mørkt, uskarpe bakgrunnsgradienter, animerte glødende elementer.

## UX Collective og Medium

- «How to de-slopify your designs», https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9: **Ikke funnet**. Cloudflare-utfordring («Attention Required!»). Ikke omgått. Brukes bare i youtube.md, ikke i rapporten.
- «AI design isn't ugly, it's fluent…», https://uxdesign.cc/ai-design-isnt-ugly-it-s-fluent-and-thats-the-problem-131b2f4eb78c: **Ikke funnet** (Cloudflare). Kun i notatene.
- Medium-artiklene (design-bootcamp «sameness with AI», «Why familiar UX wins», @Rythmuxdesigner): **Ikke funnet** (Cloudflare). Ingen av dem er sitert direkte i rapporten.

## Endringer i rapporten

1. Krebs-avsnittet: 500 sider, 21 % (5+) / 46 % (2–4) / 33 % (0–1); 1 590-tallene nevnt som ubekreftet.
2. Vercel design.md: 39 mot 91 feil på seks sider, Vercels egne forbehold; fjernet «fra søkesammendrag».
3. Linear: «dimmer»-sitat, «muddy»-sitat, dato.
4. Rectangle: «a little too inspired» i stedet for «endte på det samme».
5. Kildesjekk-linje lagt til nederst.
