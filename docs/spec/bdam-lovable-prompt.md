# Lovable prompt: bDAM concept webpage

Paste PROMPT 1 into a new Lovable project. Once it builds, send PROMPTS 2–4 one at a time, checking the result after each.

---

## PROMPT 1: Build the webpage

Build a single, scroll-driven storytelling webpage titled **"Cleared: a rights-aware brand DAM concept"** by **Sagar Eidnani**. It's a portfolio page for a **Senior Product Manager, Brand Digital Asset Management** application at a global performance apparel brand.

**Goal:** a hiring manager skims it in about 3 minutes and leaves thinking: "He understands our users' pain better than most internal candidates, he's thought through the market, he has a credible plan, and he can deliver it."

**Story arc (follow this order exactly):** the pain (a day in the life) → it's industry-wide (evidence) → existing tools fall short → our solution → see it work → benefits → why Sagar.

### Non-negotiable rules
- **Independent concept.** No company logos, wordmarks, logo symbols, brand fonts, product names or product photography. Footer and an "About this page" link must say: "Independent concept by Sagar Eidnani, built for a job application. Not affiliated with or endorsed by any company. All personas and data are synthetic."
- Footer also says: "Built with AI-assisted tools. The analysis, prioritisation and product decisions are my own."
- **Never invent** testimonials, client logos, results or percentages. Use only the statistics listed below, each with its source visible.
- Use generic product names only (e.g. "High-rise yoga legging", "Lightweight run jacket").
- No stock photos of people. Use typography, colour fields, SVG illustration and abstract garment silhouettes.

### Tech
React + TypeScript + Tailwind + shadcn/ui + Framer Motion. No backend. Fully responsive (375px, 768px, 1440px). Accessible: semantic headings, keyboard navigable, visible focus rings, sufficient contrast, and **all motion off under `prefers-reduced-motion`**. Fast: no image over 200KB, Lighthouse 90+.

### Look and feel: premium athletic minimalism
The page should feel like an editorial page from a high-end activewear brand: confident, calm, lots of white space, big type, one sharp red accent.

**Palette**
- `--ink` #111111 (text, primary buttons, dark bands)
- `--paper` #FFFFFF (main background)
- `--stone` #F4F2EF (alternate section background)
- `--mist` #E6E3DF (borders, dividers)
- `--graphite` #5B5B5B (secondary text)
- `--accent` #C8102E (warm red: key numbers, the "blocked" state, active nav, focus ring). Under 5% of any screen.
- `--cleared` #1F7A4D (only for "cleared/allowed")
- `--caution` #B7791F (only for "needs review")
- Dark mode: #0E0E0E background, #F5F5F5 text, #1A1A1A panels, same accent.

**Type:** "Inter Tight" for headings (600–700, tight tracking; hero 56–72px desktop, 40px mobile, line-height 1.05); "Inter" for body (17px, line-height 1.6, max 68 characters a line). Sentence case. No all-caps labels, no emoji, no gradients, no drop shadows beyond a 1px border.

**Layout:** full-bleed bands that alternate paper / stone / ink. Content max-width 1200px, 8px spacing grid, generous vertical rhythm (120px between sections on desktop, 72px on mobile). Every section's headline states its point as a full sentence.

### Motion (Framer Motion: subtle, purposeful, never looping)
- A thin red scroll-progress bar fixed at the top.
- Section content fades up 24px as it enters the viewport (once).
- Key numbers count up when visible.
- Graph lines in diagrams draw in with stroke-dashoffset.
- The day-in-the-life timeline fills as the user scrolls (scroll-linked).
- Hover states: cards lift 2px with a border colour change, never a big shadow.
- Sticky top nav that turns from transparent to solid on scroll, highlighting the current section.

---

### Sections

**0. Sticky nav.** Left: "Sagar Eidnani · bDAM concept". Right: anchor links (The problem, Evidence, The gap, Solution, Try it, Why me) and a black pill button "Get in touch".

**1. Hero (ink band, white text).**
- Small line: "A product concept for the Senior Product Manager, Brand DAM role"
- Headline: **"Find the right asset. Know you're allowed to use it."**
- Subhead: "An ontology layer for the brand DAM that links every image to its product, talent contract, markets, channels, AI edits, brand fit and performance, so search returns only assets that are approved and cleared, and shows why."
- Buttons: "See the problem" (white pill) and "Try the demo" (outlined pill).
- Right side: an animated SVG mini knowledge graph. Product → Asset A → Talent → Contract → Market draws in; Asset A turns green ("Cleared to 31 Mar"); Asset B turns red ("Blocked: contract expired"). Plays once.
- Four small tags under the CTA: Rights and AI provenance · Findability · Brand score · Creative intelligence.

**2. A day in the life (paper band).**
- Headline: **"A routine image request takes 2.5 hours instead of 10 minutes."**
- Intro: "Morning of an e-commerce content specialist preparing hero and product-page imagery for a new seasonal legging colorway for APAC and EMEA."
- A **scroll-linked vertical timeline**. As the user scrolls, each step activates, a clock in a sticky side panel counts up the minutes, and a stacked bar fills with black segments (work) and red segments (time lost):
  1. 9:00 · 15 min: Searches the DAM by style code and colour. 50+ files, three folders all called "Final", none with the 16:9 crop.
  2. 9:15 · 60 min (lost): Messages the studio producer on Slack and waits for confirmation of the approved master.
  3. 10:15 · 10 min: Gets a SharePoint link and downloads the real master from outside the DAM.
  4. 10:25 · 20 min (lost): Checks a separate spreadsheet: is the shoot cleared for EMEA and APAC, and for paid social?
  5. 10:45 · 35 min: Crops and compresses desktop and mobile versions by hand.
  6. 11:20 · 10 min: Uploads to the CDN with no link back to the DAM record or its rights.
- Summary row with three big numbers: **150 min** total · **80 min** lost (red) · **~10 min** if the DAM knew what was final and cleared.
- Then a full-width red-bordered card: **"Three weeks later."** "A campaign banner featuring a run ambassador is still live on the EU homepage and in paid social, three weeks after the talent contract ended. The DAM had no expiry alert, and the CDN kept serving the cached file. The ambassador's agency spots it first. The team does an emergency swap and cache purge across regions."
- Small caption: "Composite synthetic persona from simulated interviews, checked against published research."

**3. Five problems (stone band).**
- Headline: **"Five problems, and every one is a missing link between systems."**
- Five cards in a responsive grid. Each shows a title and a one-line description; clicking expands it to show "Who it hits" and "What it costs".
  1. Rights don't travel with the asset. Terms live in spreadsheets or free text; nothing stops an expired or wrong-market asset being published. (Legal, regional marketing)
  2. Nobody can tell what's final. Status fields go stale; several folders claim to be final, so every request ends in a Slack thread. (Marketing, e-commerce)
  3. The real work happens outside the DAM. Agencies lack seats and uploads demand 15+ fields, so production runs through SharePoint, Box and WeTransfer. (Creative, agencies)
  4. Metadata is missing in predictable ways: consumer colorway names, style links, rights, expiry, market, channel readiness. (DAM librarian)
  5. AI edits leave no trace. Generative fill is routine, but nothing records what changed or whether the talent contract allows it. (Legal, brand)

**4. It's an industry problem (paper band).**
- Headline: **"It isn't one company's problem. The industry data points the same way."**
- Five animated stat counters, each with its source underneath:
  - **13 days** a year lost per marketing staff member hunting for and filing assets (Canto, UK marketers)
  - **60%** of marketers and creatives surveyed still use incorrect versions of their company logos (Brandfolder / Demand Metric, 300 respondents)
  - **76%** of DAM users also rely on file-sharing tools like Dropbox or SharePoint (MediaValet DAM Trends Report)
  - **48%** of 420 DAM users name creating channel and device variants as a top blocker (Cloudinary 2024)
  - **30%** of organisations consistently enforce brand guidelines, though 85% have them (Lucidpress, cited by CreativeX)
- Note: "Most figures come from DAM vendors' own surveys. Treat them as direction, not precision."
- Subheading: **"Rights failures are being caught by outsiders, and AI is making them worse."** Four case cards, labeled "Allegations as reported":
  - Jockey: model alleged his image was used long after a one-year contract ended.
  - Clairol: model alleged her photo stayed on packaging for years after her contract expired.
  - Rainbow Shops, May 2026: model alleged AI-altered images of her were used after her contract expired. The brand denied wrongdoing; the parties moved to settle privately.
  - RomperJack, Nov 2026: model alleged an apparel brand turned 2021 shoot photos into AI-generated ads.
- A full-width **ink band** with a large red date: **"2 August 2026."** "EU AI Act Article 50 transparency rules now cover AI-generated or AI-manipulated marketing visuals, with fines up to €15 million or 3% of worldwide turnover. Can your DAM tell you which assets were AI-altered?"

**5. The gap (stone band).**
- Headline: **"Good tools exist, but each one sees only its own system."**
- Interactive comparison: six tool cards. Clicking a card shows "Strong at" and "Where it falls short":
  - Hyland Nuxeo: enrichment, RAG search, planned vertical ontologies / generic and repository-bound, not apparel rights across Scene7 and Snowflake.
  - Adobe AEM Assets: intent-based agentic search, governance agents / strongest inside Adobe; federated search still in development.
  - Bynder: multimodal search and AI agents / no link to contracts or placements elsewhere.
  - Aprimo: agentic content ops, MCP server / rights and performance still come from outside.
  - Snowflake Cortex: multimodal AI in SQL / building blocks, with no model of what an asset is allowed to do.
  - CreativeX and Vidmob: brand and creative scoring linked to performance / score finished ads, not the asset of record, and ignore rights and AI provenance.
- Then a big callout: **"The gap: one apparel-specific model at the system of record that links product, asset, talent, contract, market, channel, AI edit, brand evaluation and performance. A top-performing, on-brand image is still unusable if the contract has expired."**

**6. The solution (paper band).**
- Headline: **"An ontology that makes the DAM answer 'Can I use this?'"**
- Intro: "Nuxeo stays the system of record. A knowledge graph sits beside it, fed by the surrounding systems. Every search, score and recommendation is computed from the links in that graph."
- **Interactive ontology diagram** (SVG). Nodes: Product, Colorway, Asset (centre, highlighted), Rendition, Talent, Contract, Market and channel, Source and AI edit, Placement, Performance, Brand guideline v3. Labeled edges: has, depicts, has rendition, features, bound by, allows until expiry, derived from, used in, has result, evaluated against. Hovering or tapping a node highlights its connections and shows a one-line definition in a side card.
- Caption: "Performance and brand scores hang off placements and guideline versions, not off the asset, because an image doesn't have one performance or one score."
- **Four capability blocks**, each with a release tag:
  - R1 · Rights and AI provenance: hard rules. An asset that fails isn't returned for that market. Legal gets an audit view and expiry alerts.
  - R1 · Findability: search the way people think ("woman running, city, evening, black leggings") as well as by codes; results show final status and why. A metadata quality view for librarians.
  - R2 · Brand score: a checklist against a versioned brand guideline, with hard checks (logo, palette, colorway, AI disclosure) and judgment checks with written reasons for human review.
  - R3 · Creative intelligence: performance from Snowflake attached to placements; learnings transfer by visual attribute; a learning from one market becomes a recommended test in another.
- A **guardrails strip** with three items: "Performance never overrides rights." "The brand score is never trained on performance." "Room is kept for untested creative."
- An **architecture stack** (layered bars that animate in from bottom to top): Sources (Figma, Nuxeo bDAM, Scene7, product feed, contracts, Snowflake) → Knowledge graph → Enrichment → Rules → Interfaces (search, librarian view, legal audit, API and MCP for agents) → an "Orchestration layer" bar with a dashed border labeled "Design assumption".

**7. Try it (ink band, the interactive moment).**
- Headline: **"Try it: ask the DAM."** Small tag: "Synthetic demo data".
- A compact, realistic DAM search widget in a framed window:
  - Search bar plus 3 suggestion chips: "Black high-rise legging, Germany, Instagram, next month" · "Outdoor running shots for paid social in APAC" · "Assets edited with generative AI".
  - Clicking a chip shows 6–8 asset tiles (abstract SVG garment silhouettes on coloured backdrops), each with a badge: **Cleared** (green), **Blocked** (red, with reason: "Contract expired 14 Dec", "Not cleared for EMEA", "AI edit not permitted by talent contract"), or **Needs review** (amber: "AI-edited, disclosure missing").
  - A toggle, **"Compare with a plain search"**, that brings the blocked assets back in, so the difference is obvious.
  - Selecting a tile shows, beside the matrix: rights (talent, markets, channels, expiry), provenance (source shoot, AI edit, permission), a brand score checklist (e.g. 86/100 against guideline v3), small performance bars by market, and a **"Why this result?"** path (Asset → Talent → Contract → Market) that draws in with one sentence of explanation.
  - The brand-fit vs performance 2×2 sits at the centre of the widget, with four quadrants labeled Scale, Rework, Investigate: should guidelines change?, and Retire. Every asset that matched the request is a dot coloured by status (green cleared, amber needs review, red blocked, blocked included). Selecting a tile or a dot highlights it on the matrix and shows its details beside the matrix: advice, quadrant, brand fit and performance, rights checks, brand score and performance by market. Cleared assets in Scale are marked "Best pick" and listed first.
- Hardcode about 20 synthetic assets so each chip tells a clear story with a mix of statuses.

**8. Benefits (paper band).**
- Headline: **"Benefits, measured on the metrics the role already owns."**
- Six cards, each with "Today" and "How a pilot proves it". No invented numbers:
  - Time to find an asset: today, hours to confirm the final file and rights / proof, timed task studies on 10 common requests.
  - Search success: today, code-based search fails people who think in scenes / proof, share of searches ending in a download without a Slack follow-up.
  - Reuse: today, teams reshoot assets that exist / proof, briefs cancelled because a match was found.
  - Metadata quality: today, rights, expiry, colorway and channel fields often blank / proof, weekly completeness of required fields.
  - Legal and AI exposure: today, expired or AI-altered assets found by outsiders / proof, assets live past expiry; share of AI edits with recorded provenance.
  - Adoption: today, production lives in SharePoint and WeTransfer / proof, share of agency deliveries landing in bDAM first.

**9. Why me (stone band).** Fully positive: do NOT include any "gap" or weakness card.
- Headline: **"Why I'm the right person to build this."**
- Lede: "This role sits where engineering, data science, business and product meet. I've worked in each of them, and in marketing transformation, which is the blend a platform like this needs."
- **Four pillar cards** (2×2 on desktop and tablet, stacked on mobile), animating in one after another, in this order. Each card has a title, a one-line role, and 3 bullet points:
  - **Product management**, Management Consultant, Accenture Strategy & Consulting (July 2024–present):
    - Took a GenAI market research solution to pilot: wrote the PRDs, led product discovery, and aligned engineering, data science and business on scope, success metrics and a GTM roadmap. Users reported 15–20% time saved.
    - Built a joint product strategy across Microsoft's and Accenture's MarTech portfolio, using user research and a desirability, feasibility and value framework to prioritise.
    - Shaped an internal agentic marketplace: scope, use cases and a framework for future automation.
  - **Marketing transformation**, CRM and campaign performance work at Accenture, plus MarTech portfolio strategy:
    - Led campaign performance strategy for CRM programmes reaching 1M users: offer constructs, A/B tests, and SQL and Monte Carlo forecasts. Conversions rose 8% and customer reactivation 3%.
    - Owned the end-to-end design and rollout of a CRM performance measurement framework: reusable SQL tables from messy data, plus engagement, AOV and lifecycle metrics.
    - Built a marketing analytics workflow that evaluates creative performance and target vs. control groups.
  - **Data science and AI**, Senior Associate Consultant, Infosys (May 2022–July 2024):
    - Shaped a GenAI migration platform piloted with clients, with an LLM-as-a-judge evaluation framework and a composite quality score.
    - Built a transformer-based pilot that finds video clips from a text query for an e-commerce client. That's multimodal search, the core of this concept.
    - Led product development of an LLM fine-tuning data tool: roadmap, stakeholder alignment and API integrations.
  - **Engineering**, Robotics Engineer, Perception, Drishti Works (Nov 2017–Jan 2021):
    - Trained an unsupervised model to identify objects from scene geometry for warehouse robots.
    - Built a 3D tracking application with computer vision.
    - Still builds hands-on in Python and with Claude Code, Cursor and Lovable, including this page.
- Under the cards, a row of **four count-up stats**: **15–20%** time saved reported by users of the GenAI market research pilot · **+8%** conversions from the CRM campaign strategy (programmes reaching 1M users) · **+3%** customer reactivation · **7 years** across product, AI, data science and engineering. Small caption: "Results as reported on projects I led or contributed to. Champion of the Quarter, Accenture (2026). MBA (PGPEM), IIM Bangalore (2023–25)."
- A full-width highlighted callout: **"The blend:** I can talk model accuracy with data scientists, integration design with engineers, business cases with senior leaders and workflows with librarians and legal, then turn all of it into a prioritised roadmap."
- A **"What the role needs → my evidence"** matcher: clicking each need reveals the evidence. Needs: DAM concepts (metadata, taxonomy, rights, search, lifecycle); AI-enabled discovery; integrations (Figma, Snowflake, Scene7, CDNs); backlog and roadmap ownership; cross-functional leadership with Brand, Creative, Legal and Data; outcome metrics.
- **"My first 90 days"**: three columns on a horizontal line that fills as it scrolls into view. Caption: "Each release moves ahead only when it meets its agreed metrics and tolerance limits."
  - **Day 30 · Discover and plan:** learn the current state of bDAM and its integrations with Figma, Snowflake, Scene7 and the CDNs; run user discovery with librarians, creatives, marketers, e-commerce and legal; baseline today's time to find, search success and metadata quality; build the roadmap and implementation plan, with risks, implications, target metrics and tolerance limits for each release.
  - **Day 60 · Validate and pilot:** run feasibility analysis with engineering and data science; adjust the implementation plan based on what we learn; test internally with the team first, so users only see a version that works; launch a pilot that shows what the platform can do; then run UAT with business users, respecting their time.
  - **Day 90 · Launch and scale:** fold pilot and UAT feedback into the product; launch Release 1 to a wider group; add new feature requests to the roadmap and start to scale.

**10. Closing CTA (ink band).**
- Headline: **"Let's talk about bDAM."**
- Buttons: "Connect on LinkedIn" (https://www.linkedin.com/in/sagar-eidnani-008572121/), "View one-page summary" (opens a clean print-friendly view of the key points).

**11. Footer.** Disclaimers (above) and a numbered sources list:
1. Canto, People Cost of Content (via The Drum)
2. Brandfolder, Digital Asset Management Report 2023
3. MediaValet, DAM Trends Report
4. Cloudinary, DAM challenges guide (2024 survey)
5. CreativeX, Rethinking brand guidelines (Lucidpress figure)
6. Jockey case (Daily Mail, via Pitchmark)
7. Clairol case (Fox News)
8. Pujols v. Rainbow Shops (PetaPixel, June 2026)
9. RomperJack case (PPC Land, Nov 2026)
10. CMS Law, EU AI Act Article 50
11. Vendor product pages: Hyland, Adobe, Bynder, Aprimo, Snowflake, CreativeX, Vidmob

### Quality bar
It should look like a page from a top design studio, not a template: aligned columns, consistent spacing, no lorem ipsum, no broken states, no horizontal scroll on mobile, and dark mode as polished as light mode.

---

## PROMPT 2: Motion and polish pass
Do a polish pass. Make spacing follow the 8px grid everywhere, align all column edges, and give every interactive element hover, active and focus states. Make the scroll-linked timeline and counters smooth at 60fps on mobile. Remove any animation that doesn't help understanding, and confirm everything is off under prefers-reduced-motion.

## PROMPT 3: Mobile pass
Optimise for a hiring manager opening the link on a phone. The timeline's sticky clock becomes a slim sticky bar at the top of that section; the tool comparison becomes swipeable cards; the ontology diagram becomes a tap-to-explore list with the diagram above; the demo's details sit below the matrix; the 2×2 stays readable at 375px. Nothing scrolls sideways.

## PROMPT 4: Final audit
Audit the page: every statistic has its source shown; no company logo, product name or photography appears; the disclaimers are in the footer and the About link; the only placeholders left are LINKEDIN_URL and EMAIL; there are no console errors; Lighthouse performance and accessibility are 90+; every headline is a full sentence stating its point. Fix anything that fails.
