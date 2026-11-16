# Creative Layer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio feel like the thing it describes: the router Reevon built becomes the page itself, so a visit is a request traced through a graph of agents.

**Architecture:** Keep the Astro + Tailwind v4 static site, the neo-brutalist brand (paper, ink, yellow/pink/green/blue, Archivo + JetBrains Mono, hard shadows) and every word in `src/data/resume.ts`. Add one shared `sections` list and one shared `findRoute()` helper, a sticky routing-graph column that lights the section you are reading, a request-trace upgrade of the route box, drawn interface fragments for each job and project, two credited real photographs, and a small motion layer. No new dependencies.

**Tech Stack:** Astro 7 (static), Tailwind CSS 4, TypeScript, inline SVG, IntersectionObserver. Browser checks in the built-in browser; `npm run build` is the type gate; the design skill's `inspect.mjs` is the visual gate.

**Spec:** The "Design" section below (no separate spec: the user said "just dive in").

## Design

**Idea sentence.** On this page, *the regex-before-LLM router Reevon built at Vyom-ni* becomes *the page's navigation, its fixed half and its scroll structure*. Competitor test: another AI engineer's portfolio has no "guardrail → regex fast path → agent → SSE" pipeline to be built from. Passes.

**The one live thing.** The route box becomes a request trace: type a word, watch the request travel guardrail → regex fast path → target agent on the graph with a real millisecond timing; a miss shows the ~1.2 s LLM fallback it would have cost. Works with a thumb, keeps the plain link list without JavaScript, never blocks reading.

**Direction dealt.** `split-stage` (seed 685420572, sector personal-portfolio, tone playful, `--keep palette,type`). Sheet saved at `.taste-skill/direction.json`; reprint with `node <skill>/scripts/draw.mjs --show`. The fixed half is the graph (an object on a flat field), not a photograph. Blueprints adopted: about as a first-person letter, how-it-works as an itinerary slip, work as a ledger with a preview, showcase as output sheets, contact as one field, footer as one line.

**Redraws / brand exceptions (recorded as the skill requires).**
- `stats` blueprint ("photograph with figure tiles") needs a photograph of the stats' subject; none exists honestly. Kept the existing four-tile stats grid instead.
- The dealt picsum photographs are not used: the site's CSP is `img-src 'self'` and the brand has no photography. Found pictures are downloaded into `src/assets/` instead.
- House rules on monospace labels, index numbers, thick rules and hard shadows are brand assets here and are kept. Pass `--allow` for those rules to `inspect.mjs` (Task 10) and say so in the report.

**Approaches considered.**
1. *Restyle only* (type, spacing, motion on the current layout). Cheapest, but the page would still be bullet lists; nothing new to look at.
2. *Full redesign to a dealt direction with house rules.* Would delete the brand the owner just spent five commits tuning. Rejected.
3. *Keep the brand, build the idea into the structure* (this plan): split stage with the graph, the trace as the live thing, drawn fragments as pictures, a motion layer. Chosen: it adds the most creativity per line of code and nothing the owner built is lost.

**Goals.** A visitor can say in five seconds what Reevon does and can play with the thing he is proudest of. Each section looks different from its neighbours. The page moves.
**Non-goals.** Dark mode, blog, CMS, analytics, a test framework, new dependencies.
**Anti-goals.** Cursor trails, gradient blobs, fake customer logos, fake numbers, any content not already true in `resume.ts`.

## Global Constraints

- Content-Security-Policy forbids inline scripts/styles and remote images: every script is an Astro `<script>` block (bundled), every image is in `src/assets/` or `public/` (`img-src 'self'`).
- No new npm dependencies. No test runner exists; verification is `npm run build` (runs `astro check`) plus the browser checks named in each task.
- Every word stays in `src/data/resume.ts`; components only arrange.
- Contrast: black text never on blue (`bg-blue` always `text-white`); accents only as fills.
- Without JavaScript every section, link and the route box's link list still work. `prefers-reduced-motion` is already honoured globally in `global.css` (transitions/animations cut to 0.01ms); new motion must only use transform/opacity and must not hide content when the script never runs.
- Phone width (390px) is its own composition for every new piece.
- Commit after each task with the attribution line `Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>`.

## Review Focus

1. Script never runs (blocked, old browser): content inside `[data-reveal]` must be visible. Pinned by Task 9 step 3 (CSS only hides under `html.js`).
2. Route box input with regex special characters (`c++`, `(agent`): `findRoute` must not throw. Pinned by Task 6 step 1.
3. Reduced motion: the graph still shows the active node (fill changes, no travel). Pinned by Task 1 step 5.
4. Phone width: the sticky graph strip must not cover section headings (`scroll-padding-top` must grow). Pinned by Task 1 step 5.
5. Keyboard: the contact field submits with Enter and the skill links are real anchors. Pinned by Tasks 6 and 8.

---

### Task 1: One `sections` list and the routing graph as the fixed half

**Files:**
- Modify: `src/data/resume.ts` (export `sections`)
- Modify: `src/components/RouteBox.astro:10-18`, `src/components/Nav.astro:8-15`, `src/components/Terminal.astro:140` (use `sections`)
- Create: `src/components/Graph.astro`
- Modify: `src/pages/index.astro:36-40` (split layout), `src/styles/global.css` (graph styles)

**Interfaces:**
- Produces: `export const sections: { id: string; label: string; accent: 'yellow' | 'pink' | 'green' | 'blue' }[]` in `resume.ts`, in page order: about, trace (added in Task 3; include now), experience, projects, skills, education, resume, contact.
- Produces: `Graph.astro` renders `<svg data-graph>` with one `<g data-node="{id}">` per section plus a router node `data-node="router"`, and one `<path data-edge="{id}">` from router to each node. It sets `data-active="{id}"` on the svg from an IntersectionObserver over `section[id]`, and listens for the `window` event `route:trace` with `detail: { target: string }` to flash that edge (adds class `is-trace` for 900ms).

- [ ] **Step 1: Add `sections` to `resume.ts` and replace the three hand-written lists in RouteBox, Nav (Nav omits `contact`, which is its yellow action) and Terminal (`sections.map(s => s.id)`).**
- [ ] **Step 2: Build `Graph.astro`.** SVG viewBox 0 0 320 480: router node at top centre (ink square, label "router"), a guardrail bar under it, section nodes stacked below in page order, each a 3px-ink-bordered rect with its `accent` fill at 25% opacity at rest and 100% when active, label in `font-mono`. Edges are elbow paths with `stroke-dasharray` for the trace flash. A `compact` prop renders the phone strip variant used in Step 4.
- [ ] **Step 3: Split layout in `index.astro`.** Wrap the page in `lg:grid lg:grid-cols-12`: `<aside class="hidden lg:block lg:col-span-4 lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">` holding `<Graph />` on a flat `bg-paper` field with a 3px right border; `<main>` takes `lg:col-span-8`. The hero stays full width above the grid (keep the h1 as the first screen's title).
- [ ] **Step 4: Phone composition.** `<Graph compact />` renders as a horizontal strip of nodes (`sticky top-14 z-30`, 48px tall, overflow-x scroll with scroll-snap) under the nav. Raise `scroll-padding-top` in `global.css` to `8rem` below `lg`.
- [ ] **Step 5: Verify.** `npm run build` passes. In the browser at 1440 and 390: scrolling to Projects fills the Projects node; at 390 the strip never covers a heading after a nav click; with `prefers-reduced-motion` emulated the active fill still changes. Note observations.
- [ ] **Step 6: Commit** `feat: routing graph as the sticky half of a split stage`.

### Task 2: The live thing: a request trace in the route box

**Files:**
- Modify: `src/components/RouteBox.astro` (markup for the trace rows, script)

**Interfaces:**
- Consumes: `route:trace` event from Task 1; `findRoute` from Task 6 (until Task 6 lands, keep the local `findRoute` and swap it in Task 6).
- Produces: the status area `[data-router-status]` becomes an `<ol data-trace>` of three rows: `guardrail`, `regex fast path`, `target`, each with a right-aligned value cell.

- [ ] **Step 1: Markup.** Replace the one-line status with three rows (label left, value right, `font-mono text-sm`), default values `ok 0.0 ms`, `waiting`, `—`. Keep `aria-live="polite"` on the list.
- [ ] **Step 2: Script.** On input: measure `findRoute` as now; on hit set row 2 to `matched "${word}" in ${ms} ms`, row 3 to the route label, and dispatch `window.dispatchEvent(new CustomEvent('route:trace', { detail: { target: hit.route.target } }))`. On miss: row 2 `no fast path`, row 3 `LLM router · ~1.2 s` with a 1.2 s `scaleX` transition on a 4px ink bar under the row, then the existing hint text. Submit behaviour unchanged.
- [ ] **Step 3: Verify.** Build passes. Typing `rag` lights the Projects edge on the graph within a second; typing `zzz` shows the 1.2 s bar; the Go button still jumps; with JavaScript disabled the link list shows and the form stays hidden.
- [ ] **Step 4: Commit** `feat: route box traces the request through the graph`.

### Task 3: "How a request travels" section (itinerary slip)

**Files:**
- Modify: `src/data/resume.ts` (add `requestTrace`, `requestTraceResult`, `requestTraceIntro`)
- Modify: `src/pages/index.astro` (new `<Section id="trace" index={2} …>` after About; renumber later sections 3–8)
- Modify: `src/styles/global.css` (`@utility slip`)

**Interfaces:**
- Produces: `export const requestTrace: { group: string; rows: { step: string; value: string }[] }[]`, `export const requestTraceResult: { label: string; value: string }`, `export const requestTraceIntro: string`.

- [ ] **Step 1: Data.** Groups and rows, all from the Vyom-ni bullets already in the file: `Entry` → `Guardrail nodes` / `scope + injection check`; `Routing` → `Regex fast path` / `< 1 ms`, `Gemini router (no match only)` / `~1.2 s`; `Agents` → `property · site-visit · support · HR` / `one per intent`; `Reply` → `FastAPI SSE stream` / `token by token`. Result row: `Common queries routed` / `< 1 ms, was 1.2 s`. Intro: one sentence, 30ch-ish lines, on why the regex sits before the LLM.
- [ ] **Step 2: Section.** Heading "How a request travels" (two lines max). Left 5 columns: the intro paragraph. Right 6 columns: the slip, `bg-white brut` 460px max, zigzag bottom edge via `clip-path: polygon(...)` in `global.css` as `@utility slip`, rows with dotted leaders (`border-bottom: 3px dotted` on a flex spacer), final row `bg-ink text-paper`. Phone: heading, paragraph, then the slip full width.
- [ ] **Step 3: Verify.** Build passes; the Section numbers read 01–08 in order; the slip's zigzag renders at 390 and 1440.
- [ ] **Step 4: Commit** `feat: request itinerary section`.

### Task 4: Experience as log fragments

**Files:**
- Modify: `src/data/resume.ts` (`WorkGroup.log?: string[]`)
- Create: `src/components/LogPane.astro`
- Modify: `src/pages/index.astro` (experience article)

**Interfaces:**
- Produces: `<LogPane lines={string[]} title={string} />` renders `<figure data-ui class="bg-ink text-paper font-mono text-sm">` with the Terminal's three-dot title bar and one `<p data-reveal>` per line.

- [ ] **Step 1: Data.** Three logs, each 5–7 lines, every value true to the bullets: property assistant (`POST /chat "can I visit on Saturday?"` → `guardrail ok` → `regex: "visit" → site_visit_agent 0.4 ms` → `SSE 52 tokens 0.8 s` → `ticket created`), SEO platform (`cron weekly index-coverage` → `GSC API: 1 site, 312 urls` → `scorecard ai-visibility 74/100` → `claude agent: report saved`), NITK (`hackrf_sweep 88–108 MHz` → `samples 2.4 M ok` → `demod FM vs benchmark: pass`). Mark the illustrative numbers (52 tokens, 312 urls, 74/100, 2.4 M) as sample content in the final report.
- [ ] **Step 2: Layout.** Each work group becomes `grid lg:grid-cols-12`: points and stack in 7 columns, `LogPane` in 5, so no group is text alone. Alternate: first group log on the right, second on the left (section variety).
- [ ] **Step 3: Verify.** Build passes; each log is legible at 390 (no horizontal scroll: `break-words`).
- [ ] **Step 4: Commit** `feat: work shown as request logs`.

### Task 5: Projects as output sheets

**Files:**
- Modify: `src/data/resume.ts` (`Project.output: { title: string; lines: string[]; footer: string }`)
- Modify: `src/pages/index.astro` (projects article)

- [ ] **Step 1: Data.** `research-agents`: title `report.md`, three lines of a section outline for a sample topic (listed as sample content in the report), footer `Critic: 2 revisions · 4 agents`. `pdf-chatbot`: title `chat`, lines `you: what does clause 4 say?`, `retrieved 3 chunks (p. 2, 7, 7) · re-ranked`, one answer line, footer `Gemma 2B via Ollama · offline`.
- [ ] **Step 2: Layout.** Replace the pipeline column with a two-piece object: the pipeline boxes (kept) feeding into a white `brut` sheet (`data-ui`, rotated -1° like the résumé preview) that carries `output`. Pipeline boxes get `data-reveal` so they light in sequence (Task 9).
- [ ] **Step 3: Verify.** Build passes; sheet crops cleanly at 390.
- [ ] **Step 4: Commit** `feat: project output sheets`.

### Task 6: Shared `findRoute` and skills that route

**Files:**
- Create: `src/lib/routes.ts`
- Modify: `src/components/RouteBox.astro`, `src/components/Terminal.astro` (import it), `src/pages/index.astro` (skills)

**Interfaces:**
- Produces: `export function findRoute(query: string, routes: Route[]): { route: Route; word: string } | null` (case-insensitive, first match wins, compiled regexes cached per `routes` array in a `WeakMap`). Never throws on any input string.

- [ ] **Step 1: Write a self-check** at the bottom of `src/lib/routes.ts` guarded by `if (import.meta.env.DEV)`: `console.assert(findRoute('c++ (agent', routes)?.route.target === 'vyom-ni')` and `console.assert(findRoute('', routes) === null)`.
- [ ] **Step 2: Implement** and replace the two inline `findRoute` / `routes.find` copies in RouteBox and Terminal.
- [ ] **Step 3: Skills route.** In `index.astro` at build time, for each skill item: `const hit = findRoute(item, routes)`; render `<a href="#${hit.route.target}" title="Used in ${hit.route.label}">` with the existing tag classes plus `press` when hit, else the plain `<li>`. The graph's observer handles the active node after the jump.
- [ ] **Step 4: Verify.** `npm run dev` console shows no failed assert; build passes; clicking `LangGraph` in Skills lands on Vyom-ni; `Java` stays plain.
- [ ] **Step 5: Commit** `refactor: one findRoute; skills link to where they were used`.

### Task 7: Two real pictures, credited

**Files:**
- Create: `src/assets/hackrf.jpg`, `src/assets/coast.jpg` (downloaded)
- Modify: `src/data/resume.ts` (`export const credits: { title: string; by: string; licence: string; href: string }[]`), `src/pages/index.astro` (NITK group, a band before Résumé, footer)

- [ ] **Step 1: Search** with `node <skill>/scripts/assets.mjs "HackRF One"` and `"Mangalore beach"` (fallbacks: `"Surathkal beach"`, `"Udupi coast"`). Look at the candidates; pick one landscape of each; `--get` into `src/assets/`; `--credits` for the lines. If the network is unavailable, skip this task and say so in the report.
- [ ] **Step 2: Place.** HackRF photo in the NITK group's 5-column slot above its log, captioned "HackRF One, the SDR used in the research" (never claimed as his). Coast photo as a full-width band between Education and Résumé captioned "Mangalore coast" (the page's one deliberate rest). `<Picture>` with avif/webp, `loading="lazy"`, width and height set.
- [ ] **Step 3: Credit** line in the footer from `credits`, `label` size, each title a link to its source page.
- [ ] **Step 4: Verify.** Build passes; images serve from `/_astro/`; no CSP error in the console.
- [ ] **Step 5: Commit** `feat: two credited photographs`.

### Task 8: Letter sign-off, one-field contact, footer line

**Files:**
- Modify: `src/data/resume.ts` (`contactPrompt: { lead: string; ask: string }`), `src/pages/index.astro` (about, contact, footer)

- [ ] **Step 1: About as a letter.** Keep the big statement; the paragraphs get a sign-off: `person.name` in `font-display text-2xl` and `person.role` beneath. No portrait (none exists; do not fake one).
- [ ] **Step 2: Contact field.** Prompt two lines (`lead` regular weight, `ask` bold, both full ink). One `<form data-contact action="mailto:{email}" method="get">` with a single `<input name="body">` 64px tall, white, `brut`, placeholder "Tell me what you're building", and a square ink submit button inside its right end (`aria-label="Send"`). Script: on submit, `preventDefault` and set `location.href` to `mailto:${email}?subject=${encodeURIComponent('From your site')}&body=${encodeURIComponent(value)}`. Without JavaScript the form's own `mailto:` action still opens mail. Below the field: `Or press the backtick key for the terminal.` and the three contact cards kept.
- [ ] **Step 3: Footer line.** Under the giant name add one `label` line: `Built {buildDate} · {commit}` where `buildDate = new Date().toISOString().slice(0, 10)` and `commit = (process.env.COMMIT_REF ?? 'local').slice(0, 7)` (Netlify sets `COMMIT_REF`). Credits from Task 7 follow.
- [ ] **Step 4: Verify.** Build passes; Enter in the field opens the mail client with the typed text; the terminal hint is accurate.
- [ ] **Step 5: Commit** `feat: letter sign-off, one-field contact, build line`.

### Task 9: Motion layer

**Files:**
- Modify: `src/layouts/Base.astro` (`html.js` flag and `reveal` import), `src/styles/global.css` (`[data-reveal]` rules, headline wipe), `src/components/Section.astro`, `src/pages/index.astro` (add `data-reveal` to the heading, text and figure of each section; pipeline boxes; log lines)
- Create: `src/scripts/reveal.ts` (IntersectionObserver that adds `is-in`)

- [ ] **Step 1: Flag.** An Astro `<script>` in `Base.astro`: `document.documentElement.classList.add('js')` then `import '../scripts/reveal'` (bundled, CSP-safe).
- [ ] **Step 2: Observer.** `reveal.ts`: observe every `[data-reveal]`, threshold 0.2, add `is-in` once, unobserve. Siblings stagger via `style="--i: n"` set at render time.
- [ ] **Step 3: CSS.** `html.js [data-reveal] { opacity: 0; translate: 0 24px; transition: opacity 500ms, translate 500ms; transition-delay: calc(var(--i, 0) * 70ms) }` and `html.js [data-reveal].is-in { opacity: 1; translate: 0 }`. Without `html.js` nothing is hidden. Reduced motion is already cut globally.
- [ ] **Step 4: Signature move.** The hero `highlight` span's yellow becomes a `background-size` wipe 0→100% over 600ms after load (`html.js` only); the graph's active edge already flashes (Task 1).
- [ ] **Step 5: Verify.** Build passes; at least 16 elements move during a scroll (section headings ×8, log lines, pipeline boxes); with JavaScript off all content is visible; reduced motion shows content without travel.
- [ ] **Step 6: Commit** `feat: entrance motion and headline wipe`.

### Task 10: Gate and report

**Files:**
- Modify: `.gitignore` (add `.taste-skill/`)

- [ ] **Step 1:** `npm run build` then `npm run preview`; run `node <skill>/scripts/inspect.mjs http://localhost:4321 --allow <the brand rules: monospace, index numbers, rules, shadows, labels>` and `node <skill>/scripts/lint.mjs src`. Fix every FAIL that is not a listed brand exception.
- [ ] **Step 2:** Open every screenshot in `.taste-skill/inspect/` at 1440, 768 and 390; write the critique in the skill's `references/critique.md` §4 shape into `.taste-skill/critique.md`; fix the top three; inspect again (three rounds max).
- [ ] **Step 3:** Click every link, the route box, the terminal commands `help`, `cd projects`, `ping`, the contact field, the skill links. Lighthouse in the browser: performance and accessibility both at 95 or above.
- [ ] **Step 4:** Report: direction and seed, redraws, idea sentence, live thing, final critique scores, every picture with licence and where its credit sits, sample content to confirm (Task 4 numbers, Task 5 report topic).
- [ ] **Step 5: Commit** `chore: ignore design working files` and push.
