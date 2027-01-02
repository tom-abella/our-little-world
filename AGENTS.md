<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Our Little World

Browser-only top-down RPG (Next.js 16 App Router, React 19, Zustand). Static and backend-free: no API routes, database, auth, or persistence. A refresh restarts the story.

## Commands

- `npm run dev` — dev server at http://localhost:3000.
- `npm run build` / `npm start` — production build/serve; the page is prerendered static.
- `npm run lint` — ESLint flat config (`eslint-config-next/core-web-vitals`). There is no Prettier or typecheck; the project is plain JS (no TypeScript).
- `node --test tests/` — run all tests. **There is no `npm test` script.** Covers `month-one-tour.test.mjs`, `month-unlock.test.mjs`, and `sheriden.test.mjs`.

## Tests

Tests use Node's built-in runner, not Jest/Vitest. They read `src/**/*.js` as text and import it through `data:` URLs, manually replacing `@/...` aliases (see the top of `tests/sheriden.test.mjs`). Adding an aliased import to a tested module (`src/game/maps.js`, `src/game/sheridenRender.js`) breaks the suite unless you extend that replacement chain.

`tests/sheriden.test.mjs` flood-fills each map from spawn using the player collision box (11 px half-width, 14 top / 6 bottom) and asserts that memories, exits, Sheriden entrances, and Tom's tour stops are reachable within their interaction radius. It also asserts concrete content: landmark prop types per memory, captions, tour membership, PNG/JPG/GIF image files, and exact image paths. Moving props/solids/coordinates, changing tour stops, or editing copy can fail tests — run them after data or map changes and update assertions only for intentional changes. Current coverage includes Mindoro scenes/memories/photos, Month 2 landmarks and its guided tour, and the cinematic `penthouse-date` scene.

`tests/month-unlock.test.mjs` hardcodes Month 1 unlocking early via `unlockedOverride` and Month 2 unlocking at local midnight on 2027-01-02.

## Where things live

- `src/data/stages.js` — stage and memory copy, photo paths, coordinates, unlock dates. Stage 2 has a `scene: "penthouse-date"` memory for the Year-End Date. Memories may define `lines` (Tom/Micah dialogue shown before opening the modal) and `scene` (enter a room/scene instead of opening the modal immediately). `UNLOCK_ALL_STAGES` and per-stage `unlockedOverride` bypass dates for preview.
- `src/data/tours.js` — Baguio, Mindoro, Month 1, and Month 2 tour orders and Tom's waiting spots/paths. `MONTH_TWO_TOUR` leads through My House → Luneta Park → Noo Bar → The Penthouse → Our Away Bati → New Year's Eve Oncall, then shows the Month 2 closing message. `MINDORO_TOUR` includes both Aroma Beach memories, both Mt. Zion memories, Inside the Carnival, Horror Train, and Coffee After Carnival.
- `src/data/mindoro.js`, `baguio.js`, `hub.js`, `sheriden.js` — memory definitions for their respective scenes.
- `src/game/maps.js` — map geometry for base themes `greenfield`, `baguio`, `park`, `night`, plus the hub, `month2` town map, and rooms/scenes `"sheriden-lobby"`, `"sheriden-roof"`, `"baguio-trip"`, `"mindoro-terminal"`, `"mindoro-zion"`, `"aroma-beach"`, `"mindoro-carnival"`, and `"penthouse-date"`. `mapForScene` accepts `"hub"`, any room key, or a numeric stage id.
- `src/game/GameCanvas.jsx` (~2k lines) — imperative game loop and story state machine: movement, interaction, Tom's paths, prologue/Month 1/Month 2 tours, auto-rides, Sheriden guides, Mindoro interactive memories, exit-door scene transitions, the cinematic `penthouse-date` scene, and skip handling. Story changes generally require coordinated edits here and in `maps.js`, `tours.js`, `render.js`/render modules, and the store.
- `src/store/gameStore.js` — Zustand store for scene/dialogue/modal/tour progress (`monthOneStep/Phase`, `monthTwoStep/Phase`, `baguio*`, `mindoro*`), `startStoryAtMonthTwo`, `skipStoryStep`, and `closeModal` (auto-returns from `penthouse-date` to Month 2). Per-frame positions and path state live in `gameRef` inside `GameCanvas`; keep transient state there.
- `src/game/render.js`, `sheridenRender.js`, `mindoroRender.js`, `month2Render.js` — all art is procedural canvas 2D. `month2Render.js` owns the custom Month 2 town map (including the Mountain Soil/Viewdeck replacement and landmarks) and the open-air `penthouse-date` restaurant scene. There are no character or world sprites: add a prop type plus a `draw*` function rather than an image. `MemoryModal` renders GIF memories with `unoptimized` so animations play.
- `public/images/` — memory photos referenced by `imageUrl`; missing files fall back to a heart placeholder. Mindoro and Month 2 memories have custom images/GIFs. `screenshots/` holds verification captures.
- `src/components/StoryStartPrompt.jsx` — Story Mode start choices: **Start over**, **Proceed to Month 1**, and **Proceed to Month 2** (shown when Month 2 is unlocked).
- `src/components/HUD.jsx` — title, contextual subtitle, **Skip** button during active story tours, and music toggle.
- `src/app/page.js` is the entire UI shell and is `"use client"`; it composes the canvas with overlays (`StartScreen`, `DialogueBox`, `MemoryModal`, `TouchControls`, etc.).

## Quirks

- Tailwind 4 is wired through a Turbopack rule in `next.config.mjs` (`@tailwindcss/turbopack`), not PostCSS. No `tailwind.config`; theme tokens are in `src/app/globals.css`.
- The world is a fixed 960×576 logical canvas scaled by devicePixelRatio (capped at 2); the hub is 1280 wide and uses a scrolling camera. The canvas is CSS-scaled into a 5:3 box.
- Story Mode Mindoro scenes use interactive memory landmarks and Tom waits near the current interaction target; transitions between Aroma Beach / Mt. Zion / Carnival (and back to Month 1) now require Tom to wait at the exit and the player to walk out through the exit door.
- `MemoryModal` uses Next Image; replacing a same-path image can appear stale in dev because Next caches optimized images under `.next/dev/cache/images/`. Clear/restart dev when swapping an image at an existing URL.
- Audio is generated with Web Audio (`src/lib/music.js`, `src/lib/sfx.js`) and only starts after a user gesture (`unlockSfx` in `StartScreen`). Expect silence until the start button is clicked.
- `next.config.mjs` enables `cacheComponents` and `partialPrefetching`; keep pages statically prerenderable.
- Input is handled via module-level key state in `src/game/input.js`; touch controls call the same `setKey`/`pressInteract` functions, so both paths must keep working.
