# Hent designet fra studioet, ikke fra snittet

Det som gjør et grensesnitt «AI-aktig» er sjelden én enkelt farge eller font. Det er at **mange standardvalg opptrer samtidig, og at ingen av dem er tatt bevisst**. Den sterkeste kuren i kildene er å hente valgene fra fagets egen verden: materialer, instrumenter, gjenstander og sjargong. Så legger man all dristigheten i **ett signaturelement** og holder resten stramt ([Anthropic, skills #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)).

Gode designere låner også fra andre, men i tre lag. Mønstre lånes fritt. Beslutninger lånes først når man har plukket dem fra hverandre. Ressurser som bilder, tekst og kode lånes aldri.

Appene som får mest ros for å være både vakre og nyttige, har det samme til felles. De er tilbakeholdne, setter det viktigste først, viser mye informasjon med lite pynt rundt, og låner en konvensjon fra den virkelige verden. Flighty låner flyplasskilting. FabFilter bruker farge som data.

Ærlig dom over Studio Kjøtt: Det nye designet er ryddig og brukbart. Men flere av valgene ligner på noen av de «smakfulle» AI-klyngene som Anthropic selv har navngitt i 2026. Rapporten slutter med en prioritert liste over hvordan det kan rettes.

## Kjennetegnene på AI-design har flyttet seg fra lilla til krem

### De klassiske kjennetegnene

Listene fra 2024–2025 ligner hverandre mye. De går igjen:

- **lilla eller indigo gradient på hvit bakgrunn**
- Inter eller systemfont overalt
- sentrert topp med en liten «pille» over overskriften
- **tre like kort med ikon**
- gradienttekst
- emoji eller standardikoner fra Lucide
- shadcn-komponenter med standardoppsettet urørt
- glass-effekt
- farget venstrekant på vanlige kort

Kilder: [Claude-bloggen](https://claude.com/blog/improving-frontend-design-through-skills) og [signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design).

Den fargede venstrekanten er så kjent at utviklere lager egne pull requests for å fjerne den. En av dem kaller den det mest gjenkjennelige kjennetegnet på AI-lagde grensesnitt ([GitHub PR #10](https://github.com/NeoSlinkee/marshallprojects-website/pull/10)).

Adrian Krebs skåret landingssider lagt ut på Show HN mot en liste med slike mønstre. I versjonen som ble diskutert på Hacker News våren 2026, var utvalget **500 sider**: **21 % «heavy slop» (5+ mønstre)**, 46 % middels (2–4) og 33 % rene (0–1) ([adriankrebs.ch](https://adriankrebs.ch/blog/design-slop/); tallene sitert i [HN-tråden](https://news.ycombinator.com/item?id=47864393)). Søkesammendrag oppgir 1 590 sider, 16 mønstre og 22 % med fire eller flere. Det kan være en senere oppdatering, men selve innlegget kunne ikke åpnes. Bruk tallene som en pekepinn.

### De nye «smakfulle» klyngene

Det viktigste nye fra 2026 er at fluktveiene også er blitt klisjeer. Anthropic skrev om sin egen design-skill og navnga tre nye AI-klynger:

1. **varm krembakgrunn (rundt #F4F1EA)** med høykontrast serif og **terrakotta som aksent**
2. nesten svart bakgrunn med **én skarp aksent i syregrønt eller vermilion**
3. avisoppsett med hårlinjer, null avrunding og tette spalter

Anthropic kaller dem **«defaults rather than choices»**, altså standardvalg og ikke beslutninger ([skills #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)). En senere versjon skal også ha lagt til «SaaS-kortsettet»: like avrundede kort med samme myke skygge ([dev.to/skillselion](https://dev.to/skillselion/anthropics-frontend-design-skill-names-the-three-cliche-ai-looks-hex-codes-included-f29)).

Feltguiden peker på flere ting som nå regnes som tegn på AI-design:

- «spøkelseskort» med hårlinjekant og diffus skygge
- kort inni kort
- bento-rutenett
- tellere med tall som ruller opp
- monospace brukt som pynt

([signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design))

### Det er kombinasjonen som avslører

Ett enkelt kjennetegn betyr lite. Guiden merker mange av dem som «svake alene». Det er når flere opptrer sammen at det ser AI-lagd ut.

Svartelister virker heller ikke over tid. Forbyr man lilla, kommer smaragdgrønt eller krem og terrakotta i stedet. Forbyr man Inter, kommer Space Grotesk. Derfor fjernet Anthropic listen over forbudte fonter, fordi en slik liste «råtner» straks en ny standardfont dukker opp ([dev.to/skillselion](https://dev.to/skillselion/anthropics-frontend-design-skill-names-the-three-cliche-ai-looks-hex-codes-included-f29)).

## Det generiske kommer av statistikk, standardverdier og manglende brief

### Modellen ender i midten

Anthropic forklarer det slik: modellen trekker fra **«sentrum med høyest sannsynlighet»** i treningsdataene sine. Trygge valg dominerer på nettet, så resultatet blir generisk når ingen styrer det ([Claude-bloggen](https://claude.com/blog/improving-frontend-design-through-skills)).

En utbredt teori sporer lilla-bølgen tilbake til Tailwinds gamle `bg-indigo-500`. Skaperen Adam Wathan har spøkefullt beklaget den. Sammenhengen er sannsynlig, men ikke bevist ([Product Hunt](https://www.producthunt.com/p/vibecoding/an-accidental-choice-a-butterfly-effect-and-the-future-of-ai-aesthetics)).

I tillegg skjer en tilbakekobling. AI-lagde sider publiseres, blir samlet inn og havner i neste runde med treningsdata ([chaiovercode](https://chaiovercode.substack.com/p/why-does-ai-make-everything-blue)).

### Ingen har tatt en beslutning

Den dypeste årsaken er at ingen bestemmer noe. Vage bestillinger som «gjør det moderne» gir et generisk SaaS-oppsett ([designpixil](https://designpixil.com/blog/ai-slop-design)). Det hjelper heller ikke å si «som Apple», for generelle merkevarereferanser gir generelle svar ([PostHog](https://newsletter.posthog.com/p/an-engineers-guide-to-vibe-design)).

Kevin Canlas peker på at AI per definisjon ser bakover, mot det som allerede er laget ([Canlas](https://www.kevincanlas.com/writings/taste-in-the-age-of-ai)). Modellen kan heller ikke se det den lager. Derfor anbefales det å ta skjermbilder og vurdere dem visuelt ([dev.to/alanwest](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh)).

### Hva som faktisk hjelper

Siden årsaken ligger i strukturen, hjelper det å gi modellen mer **informasjon**: emnet, brukeren, rammene og referansene. Flere **stil-adjektiver** hjelper ikke.

## Konkrete grep som fungerer

### Ta valgene fra fagets egen verden

Anthropic formulerer kjernen slik: **«The subject's own world, its materials, instruments, artifacts, and vernacular, is where distinctive choices come from.»** Er bestillingen vag, skal man navngi emnet, publikummet og sidens ene oppgave før man velger noe ([skills #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)).

### Legg dristigheten ett sted

Det neste prinsippet er **«Spend your boldness in one place»**. Ha ett minneverdig signaturelement, hold alt rundt det stille og disiplinert, og fjern pynt som ikke tjener oppgaven. Nummerering og små overskrifter over seksjoner skal bare brukes når innholdet faktisk er en rekkefølge (samme kilde).

### Typografi og farge

Typografien bærer personligheten. Anbefalingen er:

- en **karakterfull display-font**, brukt sparsomt
- en brødtekstfont som passer til den
- en **nyttefont for data**, for eksempel monospace

Kilde: [skills #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda). Eldre råd ba om større kontraster: vekt 100–200 mot 800–900, ikke 400 mot 600, og størrelseshopp på tre ganger eller mer ([cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)).

Fargene skal ligge fast som **4–6 navngitte hex-verdier** allerede i planen.

### Arbeidsmåten

Arbeid i to runder. Lag først en kort plan med fonter, palett og en skisse av oppsettet. Vurder den mot bestillingen. Bygg deretter, og si hva du endret og hvorfor ([skills #1293](https://github.com/anthropics/skills/commit/2235be7c60b551f5de82ade908fd3816455afcda)).

Vercel testet sin design.md på seks sider (tre scenarioer, med og uten filen). Sidene med filen hadde 39 kjente feil, mot 91 uten, altså **57 % færre**. Vercel tar selv to forbehold: testen fanger bare feil de allerede har skrevet ned, og seks sider er for lite til å si noe om kvalitet. Alle seks sidene, med og uten filen, hadde minst én feil som var alvorlig nok til å stoppe publisering ([Vercel, 31.08.2026](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md)).

### Innhold og håndverk

Ikke alt trenger å ligge i et eget kort. Bryt det sentrerte oppsettet med asymmetriske rutenett ([mowgli.ai](https://mowgli.ai/blog/why-ai-built-apps-look-the-same)).

Bytt oppdiktede tall og attester ut med ekte innhold som kan sjekkes. Design tomme tilstander, lastetilstander og feiltilstander ([signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design); [superdesign.dev](https://superdesign.dev/blog/how-to-make-ai-ui-look-less-generic)).

Vercels Web Interface Guidelines gir flere detaljer for finpussen ([Vercel](https://vercel.com/design/guidelines)):

- **`tabular-nums`** når tall skal sammenlignes. Dette er et MÅ.
- **Konsentriske hjørner**: et element inni et annet skal ikke ha større avrunding enn det ytre.
- Optisk justering på ±1 px der øyet slår geometrien.
- Typografiske anførselstegn i stedet for rette.

Bevegelse skal henge sammen. Unngå samme fade-up på hver seksjon og sprettende easing ([signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)).

### Motforestillingen

Konvensjoner er nyttige. Jakobs lov sier at brukere forventer det de kjenner fra andre steder ([Nielsen](https://jakobnielsenphd.substack.com/p/user-expectations)). Skjemaer, navigasjon og tabeller bør derfor være konvensjonelle. Personligheten hører hjemme i typografi, palett, innhold og signaturelementet, ikke i at man finner opp knapper på nytt.

Det finnes ingen brukerstudie som viser at vanlige brukere legger merke til «AI-preg». Det er designere og utviklere som ser det. For Studio Kjøtt er det likevel brukeren selv som er publikummet, og han har sett det.

## Profesjonelle låner mønstre fritt, beslutninger med omtanke og ressurser aldri

### Tre slags kilder

Kildene deler seg i tre grupper:

| Type | Eksempler | Best til |
|---|---|---|
| Ekte, lanserte app-skjermer og flyter | Mobbin, Refero, Page Flows | «Hvordan løser ekte produkter denne skjermen?» |
| Utstillinger av nettsider | Land-book, siteInspire, Awwwards, One Page Love | Landingssider og visuell retning |
| Moodboard og bokmerker | Are.na, Savee, Cosmos | Smak og referanser fra andre fagfelt |

Kilder: [Mobbin](https://mobbin.com/compare/mobbin-vs-page-flows), [Webflow](https://webflow.com/blog/web-design-inspiration), [Creative Boom](https://www.creativeboom.com/inspiration/bored-of-pinterest-8-alternatives-to-try-for-design-inspiration/).

Dribbble og Behance er mye konseptarbeid. Det er nyttig for enkeltelementer, men det er ikke ekte produkter ([IONOS](https://www.ionos.com/digitalguide/websites/web-design/creative-web-design-inspiration-for-your-web-project.md)).

Bibliotekene med ekte skjermer drar mot konvensjon, og det er bra for brukbarheten. Moodboards drar mot det særegne. Bruker man bare det første, ender man lett med at det ser ut som all annen SaaS.

### Metoden: forstå hvorfor, ikke kopier overflaten

Austin Kleon sier i *Steal Like an Artist* at man skal stjele **«tankegangen bak stilen»**. Målet er å *se som* forbildene, ikke *ligne* dem ([austinkleon.com](https://austinkleon.com/steal/)).

Emil Kowalski mener smak kan trenes. Man omgir seg med det beste arbeidet, finner ut *hvorfor* noe føles bra i stedet for å stole på magefølelsen, og fortsetter å lage ting ([emilkowal.ski](https://emilkowal.ski/ui/developing-taste)).

Å kopiere piksel for piksel er greit som **øvelse**, men ikke noe man lanserer ([Designlab](https://designlab.com/blog/plagiarism-in-design)). Rauno Freiberg legger til **«Work with the material»**: finishen kommer av at man mestrer HTML, CSS og JS ([YesPress](https://yespress.io/rauno-freiberg)).

### Lån prosessen fra designsystemene

Klon-preget kommer av å beholde **standardverdiene** for font, avrunding, skygge og avstand. Det kommer ikke av selve biblioteket. Midday bruker nesten bare shadcn-komponenter og får likevel ros for designet ([shadcn #9353](https://github.com/shadcn-ui/ui/discussions/9353)).

Fra Linear er det **prosessen** som er verdt å låne, ikke overflaten. De gikk gjennom hver visningstype og hver tilstand, og de genererte temaene i LCH-fargerommet ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)).

### Hvor grensen går

Juridisk er UI-mønstre vanskelige å beskytte ([Wix Studio](https://wix.com/studio/blog/twitter-ui-copycats)). Etisk går grensen ved nesten 1:1-kopi av oppsett, tekst, ressurser eller kode. Det klassiske eksempelet er Curebit, som kopierte 37signals og til og med lenket direkte til bildene deres ([Creative Bloq](https://www.creativebloq.com/design/startup-slammed-copying-37signals-1126501)).

Den store debatten i 2023–2026 handler likevel om at alt blir likt, ikke om tyveri. «Linear, Vercel, Resend … They all look like cousins who share a stylist» ([brainy.ink](https://brainy.ink/paper/why-every-saas-looks-the-same-2026)). Daryl Ginn skrev allerede i 2023: «I don't think any of these websites actually copied Linear». De ble bare «a little too inspired» og fulgte samme estetikk ([Rectangle](https://rectangle.substack.com/p/the-linear-effect)).

## De beste appene setter det viktigste først og låner en konvensjon fra den virkelige verden

### Apple Design Awards

Juryen til Apple Design Awards belønner om og om igjen ro og ett tydelig formål.

**Flighty** vant fordi den «mirrors time-honored airport design conventions» og setter nøkkelinformasjonen først ([Apple](https://developer.apple.com/news/?id=970ncww4)).

**Tide Guide** vant Visuals 2026 for en «polished data presentation» og en palett som følger himmelen gjennom døgnet. Det viser at et tabell- og diagramverktøy kan vinne på data, ikke på pynt ([ADA](https://developer.apple.com/design/awards/)).

**Crouton** (2024) lar kokken holde blikket på kjøkkenbenken og ikke på skjermen. Det er en direkte parallell til oppskriftene i Studio Kjøtt ([Apple Newsroom](https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards)).

**Things** har vunnet to ganger, og Apple fremhever at teamet «prioritized restraint» ([App Store](https://apps.apple.com/us/story/id1462498106)).

### Verktøyapper

**Linear** vil ha høy informasjonstetthet uten at det føles trangt. Navigasjonen skal tre tilbake, og sidepanelet ble gjort «a few notches dimmer». Streker og skillelinjer uttrykker hvordan ting henger sammen. Paletten ble flyttet fra kjølig blågrå mot en varmere grå, men «go too warm, though, and the interface risks looking muddy» ([Linear, 12.03.2026](https://linear.app/now/behind-the-latest-design-refresh)).

**Raycast** bygde nesten alt selv. Handlingslinjen viser hurtigtastene der man er, slik at brukeren lærer dem underveis ([Raycast](https://raycast.com/blog/a-fresh-look-and-feel)).

### Musikk og lyd

I produsentforum er det **FabFilter** som oftest nevnes som best. Grunnene er ren layout, **fargekodede bånd**, et spektrum man kan jobbe direkte i, og store mål å treffe. Pro-Q 4 har en Instance List som styrer alle instanser fra ett vindu ([Mix](https://www.mixonline.com/technology/reviews/plug-ins/fabfilter-pro-q-4-a-mix-real-world-review); [Gearspace](https://gearspace.com/threads/plugin-guis-do-matter.868679/)).

u-he får ros for skeuomorfisme som likevel er praktisk. Slitte hardware-skinn er derimot upopulære ([KVR](https://www.kvraudio.com/forum/viewtopic.php?p=9276067)).

**Teenage Engineering** sier det rett ut: «as little design as possible. Simple geometry, basic color palette» ([XLR8R](https://xlr8r.com/?p=54283)). Ableton Move viser at begrensning gjør at man bestemmer seg raskere ([Magnetic](https://magneticmag.com/2025/03/ableton-move-review/)).

Live 12 fikk tagger, hurtigtagging og frem/tilbake-historikk i nettleseren ([Ableton](https://help.ableton.com/hc/articles/11425042663708)).

### Manualer

TE sin OP-1-manual er bygd opp etter **de fysiske kontrollene**, omtrent ett kapittel per tast. Den har i tillegg en kort, oppgaverettet hurtigstart ([TE](https://teenage.engineering/guides/op-1)).

Stripe organiserer dokumentasjonen etter **spørsmålene brukeren stiller**, ikke etter hvordan produktet er bygd internt ([Moesif](https://www.moesif.com/blog/best-practices/api-product-management/the-stripe-developer-experience-and-docs-teardown/)).

### Farge som data

Kildene støtter ikke ideen om «én aksentfarge» direkte. De peker heller mot en **enkel palett pluss farge som betyr noe**, som FabFilters bånd og Tide Guides himmel.

Usikkerhet: Elektron, Bitwig, NI og UA-appen ble ikke undersøkt. Rangeringene bygger på priser, anmeldelser og forum, ikke på en undersøkelse.

## YouTube: én video er verdt tiden, resten sier det samme som tekstene

YouTube-søket ble åpnet i nettverket underveis, men selve videosidene stoppes av Googles robotsjekk. Bare Apple-videoen kunne sjekkes fullt ut. De andre er funnet via søk.

### Se denne først

**Apple: «Principles of great design»**, WWDC26, sesjon 250, cirka 17 minutter ([Apple](https://developer.apple.com/videos/play/wwdc2026/250)).

- Den har åtte prinsipper: formål, kontroll, ansvar, gjenkjennelighet, fleksibilitet, enkelhet, håndverk og glede.
- «When we say simple, we don't mean minimal.» Enkelt betyr ikke minst mulig.
- «Things that look the same should behave the same.» Det som ser likt ut, skal virke likt.
- «Delight is the sum of the consideration you put into your product.»
- Den eldre søstervideoen er «Essential Design Principles» fra WWDC17 ([Apple](https://developer.apple.com/videos/play/wwdc2017/802/)).

### Anbefalte videoer

Funnet via YouTube-søk 13.12.2026. Ingen av videoene er sett. Det som står om dem, er hentet fra tittel og beskrivelse.

**AI-preg og «vibe-kodet» design**

- Y Combinator: «Common Mistakes With Vibe Coded Websites» ([YouTube](https://www.youtube.com/watch?v=DNSXlBmukck))
- Kenny Gunderman: «Why Every Website Looks Like This» (588k visninger) ([YouTube](https://www.youtube.com/watch?v=nDI43WVDxHo))
- Flux Academy: «Why All AI Generated Designs Look The Same» ([YouTube](https://www.youtube.com/watch?v=DLzzhG1ORm8))
- Griffin Wooldridge: «Why Every AI-Generated UI Looks the Same» ([YouTube](https://www.youtube.com/watch?v=XKDfs9xTzfw)) og «How to Make AI-Generated UI Look Expensive (7 Fixes)» ([YouTube](https://www.youtube.com/watch?v=eQ74n4huAcA))
- AI Engineer: «The Missing Layer: Design Taste in AI Agents» ([YouTube](https://www.youtube.com/watch?v=7GMKdpLsxwU))

**Inspirasjon og smak**

- Austin Kleon: «Steal Like An Artist» (TEDx) ([YouTube](https://www.youtube.com/watch?v=oww7oB9rjgw))
- The Futur: «How To Copy Without Stealing» ([YouTube](https://www.youtube.com/watch?v=l4KnDY-HUxQ)) og «How to Come up With Ideas Using References» ([YouTube](https://www.youtube.com/watch?v=qyjQ3qtvjBw))
- Dive Club: «Thiago Costa – Cultivating taste as a designer» ([YouTube](https://www.youtube.com/watch?v=bWffMLkBQLU)) og «Jason Yuan – Designing 99 'No's for a single 'Yes'» ([YouTube](https://www.youtube.com/watch?v=qsuqgj4tn0k))
- Two Times Elliott: «How Designers Build Taste – Carlos Bocai» ([YouTube](https://www.youtube.com/watch?v=HYaFJZyTGbQ))
- Flux Academy: «My Mood Board Process In-Depth» ([YouTube](https://www.youtube.com/watch?v=74-EeUheUQA))

**De beste appene og maskinene**

- Enrico Tartarotti: «Behind The Scenes Of Linear's INSANE Design (w. Linear Team)» ([YouTube](https://www.youtube.com/watch?v=icRjQePEa_A))
- Figma Config 2024: «A look inside teenage engineering» med Jesper Kouthoofd ([YouTube](https://www.youtube.com/watch?v=qCliqmX_TQ4))
- mylarmelodies: «How Elektron Design Instruments: Product Designer Interview» ([YouTube](https://www.youtube.com/watch?v=r7rwQKVUa4g))
- Anthony Marinelli: «Ableton Spent HOW LONG Designing Push 3?» ([YouTube](https://www.youtube.com/watch?v=lgF4IhWkan8))
- techyOS: «The Magic of Flighty» ([YouTube](https://www.youtube.com/watch?v=lIWHbx08RYI))

Mange av designkanalene er sponset av Mobbin, så ros av Mobbin der er betalt. Fant ingen ordentlig gjennomgang av designet i Things 3 eller FabFilter.

### Det videoene og tekstene er enige om

- AI-design er et snitt av treningsdataene, og derfor ser alt likt ut.
- Det som hjelper mest, er en bevisst valgt font, én aksentfarge og en liten typeskala.
- Gi AI-en en «ikke»-liste med eksakte verdier. Modeller følger «ikke gjør X» bedre enn «gjør det elegant».
- Gi den ekte referanser, og avslutt med en runde der du fjerner pynt.

### Musikkutstyr

Ingen videoer ble bekreftet. Intervjuer og artikler sier dette:

- **Teenage Engineering:** begrensninger de setter selv, «så lite design som mulig», og at man skal leke først.
- **Ableton Push:** det kontekstuelle grensesnittet kalles «iterativt, ikke løst», og brukertesting står sentralt.
- **FabFilter:** den store skjermen er selve kontrollen. Sound On Sound skriver at Pro-Q 4 «has inspired numerous imitations».

Vil du lete selv, start i Figma sitt Config-arkiv, Ableton Loop-kanalen og foredragene fra ADE (Amsterdam Dance Event).

## Studio Kjøtt ligger farlig nær krem-og-terrakotta-klyngen

### Ærlig diagnose

Redesignet er funksjonelt riktig. Sidepanel med grupperte menyer, fanelinje på mobil, mørk modus og monospace for porter og versjoner er gode valg. Mono brukt til **ekte data** er nettopp den «nyttefonten» Anthropic anbefaler, så det er ikke pynt.

Men flere av de andre valgene treffer de navngitte klyngene:

- **#f6f5f1 ligger nesten oppå #F4F1EA**, kremen i klynge 1.
- **#d4402c er en mellomting mellom terrakotta og vermilion.**
- I mørk modus blir det nesten svart med én vermilion-aksent. Det er klynge 2.
- **Hvite kort med hårlinjekant og 14 px avrunding** er «spøkelseskortet» og SaaS-kortsettet.
- **KPI-fliser** er stat-banneret.
- Linjeikoner er sannsynligvis Lucide-familien.
- Hanken Grotesk er en grei, men anonym grotesk.

Hver av disse er svak alene. Til sammen er det akkurat samspillet Krebs målte.

Lærdommen fra forrige versjon er også viktig. LED-stegknappene var for bokstavelige. Det er det samme som «skeuo-pastisj», der det ligner noe uten å hjelpe ([Midst Labs](https://midstlabs.substack.com/p/skin-deep-human-centered-design)). Studioets verden skal inn i **systemet**: farger, typografi og struktur. Den skal ikke inn som kostyme på knappene.

### Prioriterte anbefalinger

| # | Grep | Hvorfor | Innsats |
|---|---|---|---|
| 1 | **Gjør kabelfarger til fargesystemet.** Fast farge per signaltype: lyd, MIDI, CV/gate, klokke, USB/strøm. Bruk fargene konsekvent i signalflyt, kabelkart, patchbay og RME-tabeller. Bruk de faktiske kabelfargene i studioet hvis de finnes. | Farge som data, slik FabFilter og Tide Guide gjør. Det er hentet fra studioet og ikke fra en trend. | Middels |
| 2 | **Gi rødt én betydning: «opptak/aktiv»**, som record-knappen. Bruk det for ny Live-sett-knapp, valgte maskiner og varsler som trenger handling. Ikke bruk det som pynt. | Fjerner terrakotta-preget. Rødt betyr allerede noe i et studio. | Lav |
| 3 | **Bytt KPI-flisene med «hva nå».** Vis siste prosjekt, åpne spørsmål og fastvare som venter, som en tett liste. | Det viktigste først, som Flighty. Ingen tellere uten mening. | Lav |
| 4 | **Velg ett signaturelement: patchbay-stripen.** Gjør den som en trykt merkelapp på en patchbay eller et recall-ark: rutenett, portnavn i mono, kabelfarge som prikk. Hold resten stille. | «Spend your boldness in one place». Ekte studio-gjenstand, ikke kostyme. | Middels |
| 5 | **Mindre kort, mer streker og tabeller.** Ruting, plugins og utstyr vises som tette tabeller med hårlinjer og `tabular-nums`. Bruk kort bare for fysiske ting med produktfoto. | Linears tetthet med lite rundt. Unngår kortsettet. | Middels |
| 6 | **Flytt bakgrunnen bort fra krem.** Velg nøytral papirhvit eller en kjølig panelgrå. Mørk modus kan få en grafittone i stedet for nesten svart. | Kommer ut av klynge 1 og 2. Linear advarer mot «muddy» varme. | Lav |
| 7 | **Utstyrssider som TE-manualer.** Én side per maskin, ordnet etter frontpanelet: innganger, utganger, MIDI-kanal, fastvare. Portnavn skrives slik de står på panelet. | Manualen følger de fysiske kontrollene. Store bokstaver er greit når det speiler ekte panelskrift, men ikke som pynt over seksjoner. | Middels |
| 8 | **Oppskrifter som Crouton.** En stegmodus med stor tekst, ett steg om gangen og avkrysning. | Blikket skal være på utstyret, ikke på telefonen. | Middels |
| 9 | **Hurtigsøk med ⌘K og tagger.** Søk på tvers av maskiner, porter og plugins, og vis hurtigtastene. Plugins får tagger og historikk som i Live 12. | Raycast- og Ableton-mønstre som brukeren allerede kjenner. | Middels |
| 10 | **Sterkere typografisk kontrast.** Behold mono for data. Gi titlene en tydeligere stemme gjennom større vekt- og størrelsesforskjell, eller en font med mer karakter. Ikke velg ut fra en «trendliste». | Generert UI ligger i et smalt bånd av størrelser og vekter. | Lav |
| 11 | **Håndverk.** Konsentriske hjørner (innhold i et 14 px-kort får mindre avrunding), tomme og feiltilstander, én sammenhengende bevegelse, og etiketter ved siden av fargene. | Vercels retningslinjer. Guitar Wiz vant for «Differentiate Without Color». | Lav |
| 12 | **Skriv en DESIGN.md.** Den skal inneholde emne, bruker, 4–6 hex-verdier, fonter, signaturelementet og en kort «ikke»-liste med de tre klyngene. Ta skjermbilde etter hver endring. | Den mest pålitelige måten å styre en agent på. | Lav |

Start med nummer 1, 2, 3 og 6. De er billige og fjerner mest av AI-preget med en gang.

Deretter kommer nummer 4 og 5. De gir appen en egen identitet.

Til inspirasjon: lag et lite moodboard i Are.na eller Cosmos med **bilder fra ditt eget studio**. Ta med panelskrift, patchbay-merking, kabler og manualsider. Skriv én setning om *hvorfor* hvert bilde fungerer.

## Konklusjon

Kampen mot AI-preg kan ikke vinnes med en svarteliste. Hver flukt blir neste års klisjé, og det har allerede skjedd med krem og terrakotta. Det som varer, er **spesifisitet**. Et design som bare kunne tilhørt dette studioet, kan ikke forveksles med gjennomsnittet.

For Studio Kjøtt betyr det å bytte ut en *stil* med et *system* hentet fra rommet selv. Signaltyper, kabelfarger, panelskrift og patchbay-stripen skal bære identiteten. Grensesnittet rundt skal være så konvensjonelt og stille at selve arbeidet i studioet får hovedrollen.

*Kildesjekk 13.12.2026: Bekreftet mot originalkildene: Vercels Web Interface Guidelines (tabular-nums er MUST, konsentriske hjørner, ±1 px, typografiske anførselstegn), Vercels 57 %-tall (39 mot 91 feil på seks sider), Linears redesign-innlegg (LCH, visningstype for visningstype, Inter Display) og design-refresh (dempet navigasjon, tetthet, «muddy»), Emil Kowalskis «Developing taste», Rectangle-essayet og HN-trådene. Rettet: Krebs-tallene (originalversjonen hadde 500 sider: 21 % / 46 % / 33 %), presisert Vercels forbehold, Linear-sitatet om «muddy» og Rectangle-formuleringen. Ikke funnet: Krebs-innlegget selv (videresendes til et blokkert domene), og artiklene på UX Collective og Medium (stoppet av Cloudflare). Logg: research_notes/Design uten AI preg/kildesjekk.md.*
