# ANANTA — Enhancement Master Prompt (v2 · "WOW" edition)
*Use this prompt to implement all next-level enhancements in one pass.*

---

## CONTEXT
You are enhancing **ANANTA — "The Art of Healing, Organised."** — a premium, mobile-first React 18 + Vite + react-router-dom 6 demo app at `/home/user/ananta` for therapist **Shanthi Akula** (Life Mastery Coaching, Hypnotherapy, Past Life Regression, Narcissistic Abuse Recovery; approaches: REBT, Psychodynamic, ACT, Trauma-Informed Care). It is a **personal healing practice & client intelligence workspace** and will be **gifted to Shanthi** — the goal is a "wow, this was made for me" reaction.

Her live brand (transformwithshanthi.vercel.app): tagline **"Find Your Way Back to Yourself."**, pillars **Healing · Empowerment · Growth**, her real quote: *"I can't make your problems disappear. But I can facilitate you in CREATING the life you DESIRE from the most AUTHENTIC and HONEST parts of you! I can show you how to find the ROAD BACK TO YOU."* Real testimonials: SmithA Pallavi (Vizag), Vijaya Kumar (Pondicherry), Yalla Sita (Kakinada). Real CTA: free 30-min Calendly discovery call. Aesthetic: warm living-nature × luxury editorial.

## STACK & CONSTRAINTS (non-negotiable)
- React 18 + Vite + react-router-dom 6. **Minimal dependencies** — no UI kits, no chart libs, no animation libs. Hand-rolled SVG charts, CSS transitions/keyframes only.
- **UI-first demo**: no backend, auth, real AI, real voice/WhatsApp/email. All AI/automation = scripted simulation, every such feature labeled with an elegant gold **"Concept Preview"** chip.
- **Mobile-first**: perfect at 390px, one-handed use, **zero horizontal overflow**, bottom nav 5 items (Sanctuary, Journeys, Sessions, AVA orb, More), floating elements must never cover content.
- **Zero console errors/warnings, zero broken routes.** Every control must do something (toast/sheet/animation) — no dead buttons.
- **Simple to use**: max 3 taps to any feature; no new menus or nested navigation; smart but quiet.
- No fragile external image URLs — only local assets in `public/` (self-hosted fonts in `public/fonts/`, Shanthi's 9 photos `public/photos/shanthi-01..09.jpg`, nature `public/nature/*.jpg`).

## EXISTING FOUNDATION (do not rebuild)
- Design tokens (CSS vars): --forest #143D35, --emerald #24664E, --ocean #155A68, --turquoise #50AAA0, --midnight #25374B, --sunset #DDA96D, --peach #E9B9A4, --cloud #F1EDE3, --charcoal #222D2A + --ink/--paper/--sand/--champagne/--terracotta/--danger/--good; fonts: Instrument Serif (display), Cormorant Garamond (quotes), Manrope (body), DM Sans (accents); radii --r-*; --ease; shadows --shadow-sm/md/lg.
- Styles split: `src/styles/{tokens,shell,components,pages,pages-b,pages-c,pages-d}.css`. Page prefixes: sx-, cj-, cp-, ss-, gg-, ic-, fu-, pt-, jl-, fl-, ps-, av-, nf-.
- Shared: `src/components/{icons,ui,charts,AppShell}.jsx` — ui.jsx exports toast/demo, fmtDay, fmtTime, greeting, Sheet, SecHead, Bar, Ring, Empty, Avatar, Badge (auto tone-map). charts.jsx exports LineChart, BarChart, Donut, RankBars, TagField, Spark.
- Data: `src/data/ananta.js` — 10 fictional clients, 23 sessions, 13 assignments, 10 followups, 4 questionnaires, 12 library items, 3 workflows, insights, avaPrompts/avaResponses, encouragements, PHOTOS (authoritative mapping: mountain=01, saree=02, indoor=03, rock=04, award=05, profile=06 blazer, marble=07, chair=08, floral=09), NATURE (hero-himalaya, alpine-lake, ocean-sunset, underwater-light, forest-mist, waterfall, wildflower-meadow, galaxy-sky, river-aerial, glacier-peaks).
- Routes: /sanctuary, /clients, /clients/:id, /sessions, /growth, /compass, /followups, /patterns, /library, /flows, /personal, /ava, * → NotFound.

## ENHANCEMENTS TO BUILD

### A. AI "Patterns in Progress" (highest priority — new, on Pattern Observatory + Client Profile)
Per-client living insight cards, simulated from the fictional dataset:
- **Detected pattern** name + type tag (Relational / Cognitive / Behavioural / Somatic)
- **Evidence line**: *"3 mentions across last 4 sessions · journal + session notes"* (compute plausibly from data)
- **Trajectory sparkline** with state: **Rising / Steady / Easing** + color (danger/neutral/good)
- **Confidence %** (60–92, deterministic per client — no Math.random at render)
- **"Suggested next focus"** one-liner + a "Discuss with AVA" button that routes to /ava prefilled
- Header card: **"Practice-wide patterns this week"** — top 3 across clients with mini-sparklines
- All wrapped in the gold **Concept Preview** chip: *"AI analysis is simulated for this demo."*

### B. AVA upgrades (Sanctuary quick-entry + /ava)
1. **Session Prep Brief**: on /ava, a "Prepare me for…" client picker → scripted 3-part brief (Mood trend, Open loops, Suggested opening question) rendered as an elegant card, ~900ms typing animation.
2. **Context chips** in chat: when a message matches a client name, show chips (View journey · Pattern · Next session) that route to the right page — AVA feels "connected" without being real AI.
3. Keep existing chat + visual-only voice call exactly as-is (no real voice).

### C. Transformation Arc (Client Profile → Journey tab)
- Multi-series line chart across sessions: client self-rating (from timeline data) vs. session frequency, annotated milestones (first boundary set, 10th session, stage change).
- Milestone chips tappable → toast with a one-line story.
- For clients with <4 data points, show honest "journey just beginning" state.

### D. Weekly Practice Intelligence Report (Sanctuary)
A full-width editorial card: week label, 4 count-up stats (sessions held, patterns surfaced, assignments due, followups sent), one scripted AI reflection paragraph in Cormorant italic, nature-photo background with dark scrim. Button "Open full report" → toast "Concept Preview · arrives in Version 2".

### E. Milestone celebrations
When a client detail shows progress ≥60% or session count ≥10: gentle CSS confetti burst (no lib — keyframed particles) + congratulation card with her palette. One-time per view, subtle, mobile-safe.

### F. Brand-emotion touches (tiny but essential)
1. Sanctuary + Personal: her **real quote** as a large Cormorant pull-quote block with champagne quote marks.
2. **Discovery Call card** (Sanctuary rail): real Calendly link `https://calendly.com/shanthi-studio-discovery-call-with-life-coach-regression-therapist` (target _blank, rel noreferrer) — "Free 30 minutes · No obligation".
3. **Shanthi filmstrip**: bottom of Sanctuary — horizontal scroll strip of ALL 9 photos, 9:12 tiles, snap scrolling, names hidden (pure editorial), tap → lightbox (simple fixed overlay).
4. Optional: 2 of her real testimonials (SmithA Pallavi, Vijaya Kumar — truncated to ~180 chars) as a rotating quote card on Clients page, labeled "Real words, from her site".

### G. Motion & feel (whole app)
- Route transition: fade + 12px rise, 240ms (wrap <Outlet/> in AppShell).
- Staggered card entrance per page (CSS animation-delay via nth-child, first paint only).
- Count-up numbers on all stat blocks (small JS hook, respects prefers-reduced-motion).
- Bottom-nav active pill slides between items; AVA orb soft breathing glow.
- Sticky bar: blur + hairline after 8px scroll.
- Press feedback: `:active { transform: scale(.98) }` on cards/buttons.
- Respect `prefers-reduced-motion`: disable transforms, keep opacity fades.

### H. Image art direction
- **Portrait system** (use real photos, never placeholders): Sanctuary hero = blazer (06) half-bleed; Personal mural = saree (02); Sessions header polaroid = chair (08); Growth recognition = award (05); Patterns accent = rock (04); Compass/AVA = floral (09); Client profile rail = marble (07); Clients header = indoor (03); journey card = mountain (01).
- Nature: keep per-page distinct scenes; add **one fixed-attachment parallax band per page** (mobile-safe: background-attachment: fixed only ≥768px, else scroll); unify all photos with a **12% forest-green multiply overlay** on decorative use (never on faces in hero).
- Quote cards on nature textures with dark gradient scrims.
- If new images can be generated in your session, add: sunrise-forest, bamboo-grove, lotus-pond, starlit-valley, zen-stones, calm-desert-dawn (one per remaining page for total uniqueness).

### I. UI polish pass
- Type: Sanctuary hero clamp(36px, 9vw, 56px), optical letter-spacing -0.02em on display.
- Cards: 1px hairline `color-mix(in srgb, var(--ink) 10%)` borders + layered shadows (0 1px 2px rgba + 0 12px 32px -16px).
- Kickers: tracked uppercase 11px/0.18em with ✦ prefix, consistent across sections.
- Concept Preview chip: gold outline, 10px, uppercase, non-interactive.
- Empty states: small nature image (48px, rounded) + line of copy.
- Time-of-day palette shift: `:root[data-time="evening"]` deepens paper→sand background and warms shadows (auto-set once on load).
- Focus-visible rings on all interactive elements (accessibility).

## ACCEPTANCE CRITERIA (verify before done)
1. `npm run build` passes; no console errors/warnings at any route.
2. Playwright (installed): screenshot all 13 routes at 390×844 and 1440×900 — no horizontal overflow (`scrollWidth ≤ viewport+2`), no content under bottom nav.
3. Every new control produces visible feedback (navigation, sheet, toast, animation).
4. All AI features show the Concept Preview chip; no claim of real AI.
5. All 9 Shanthi photos + ≥10 nature images visibly used across the app; no broken images.
6. Navigation unchanged (5 bottom-nav items, rail with 10 links) — enhancements add zero new top-level destinations.
7. First meaningful paint stays fast: no blocking requests, fonts preloaded locally.

## DELIVERY
Incremental commits of working code; after each major group (A–D, E–G, H–I), run the build + Playwright pass. Deliver a short changelog mapping each enhancement → files touched.
