# Mindoro in Month 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the four Mindoro memories a guided, one-by-one segment of Month 1, second to last, before the existing finale.

**Architecture:** Add a `MINDORO_TOUR` array (mirroring the existing `BAGUIO_TOUR`) and one `mindoro-door` stop to `MONTH_ONE_TOUR`. The Month 1 door starts the Mindoro tour; the engine shows only the current stop's memory, Tom waits beside it, the terminal exit is locked mid-segment, and after the coffee memory Tom walks out and the game returns to Month 1, which resumes at `mem-1-6`.

**Tech Stack:** Next.js 16 / React 19, Zustand store, procedural canvas 2D, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-01-mindoro-month-one-design.md`

## Global Constraints

- Plain JavaScript, no TypeScript, no new dependencies.
- Dialogue copy is Taglish, matching the surrounding lines.
- Do not commit: the tree already has uncommitted Baguio day-trip work and no commit was requested.
- Preserve the Baguio day trip (`BAGUIO_TOUR`, `baguioPhase`, `baguioStep`) exactly as is.
- Tests run with `node --test tests/` (there is no `npm test`).
- Verification commands: `node --test tests/`, `npm run lint`, `npm run build`.

## Review Focus

- Player tries to leave the terminal mid-segment: the exit target must be absent, so no half-finished tour leaks into Month 1.
- Player enters the wrong Mindoro room: no memory should be clickable there, and the room exit must return to the terminal.
- Player finishes the coffee memory: the game must return to Month 1 with the finale armed, not leave them stuck in the carnival.
- Free roam after the story: all Mindoro memories must remain visible and reachable with normal doors and exits.
- Player re-enters Month 1 from the hub after starting at Month 1: the tour must still resume the correct stop.

---

### Task 1: Tour data and regression test

**Files:**
- Modify: `src/data/tours.js`
- Test: `tests/sheriden.test.mjs`, `tests/month-one-tour.test.mjs`

**Interfaces:**
- Consumes: nothing.
- Produces: `MINDORO_TOUR` (`Array<{ memoryId: string, scene: string, tom: { x: number, y: number } }>`), `MINDORO_SCENES` (`string[]`), the `mindoro-door` stop in `MONTH_ONE_TOUR`, and `MONTH_ONE_STEP.mindoroDoor` (number).

- [x] **Step 1: Write the failing test**

Append to `tests/sheriden.test.mjs`:

```js
test("Mindoro memories play one by one before the Month 1 finale", async () => {
  const tours = asModule(
    await readFile(new URL("../src/data/tours.js", import.meta.url), "utf8"),
  );
  const { MONTH_ONE_TOUR, MONTH_ONE_STEP, MINDORO_TOUR, MINDORO_SCENES } =
    await import(tours);

  const roof = MONTH_ONE_TOUR.findIndex((stop) => stop.kind === "sheriden-roof");
  const door = MONTH_ONE_TOUR.findIndex((stop) => stop.kind === "mindoro-door");
  const final = MONTH_ONE_TOUR.length - 1;
  assert.ok(roof < door && door < final, "Mindoro sits after the roof and before the finale");
  assert.equal(MONTH_ONE_STEP.mindoroDoor, door);
  assert.equal(MONTH_ONE_TOUR[final].memoryId, "mem-1-6");

  assert.deepEqual(
    MINDORO_TOUR.map((stop) => stop.memoryId),
    [
      "mindoro-beach-memory",
      "mindoro-zion-memory",
      "mindoro-train-memory",
      "mindoro-kape-memory",
    ],
  );
  assert.deepEqual(MINDORO_SCENES, [
    "mindoro-terminal",
    "aroma-beach",
    "mindoro-zion",
    "mindoro-carnival",
  ]);

  const monthOne = mapForScene(1);
  const doorStop = MONTH_ONE_TOUR[door];
  assert.ok(canReach(monthOne, doorStop.tom, 10), "Tom's bus stop is walkable");
  assert.ok(
    Math.hypot(
      doorStop.tom.x - monthOne.doors[0].x,
      doorStop.tom.y - monthOne.doors[0].y,
    ) < 150,
    "Tom waits by the Mindoro door",
  );

  for (const stop of MINDORO_TOUR) {
    const room = mapForScene(stop.scene);
    assert.ok(
      room.memories.some((memory) => memory.id === stop.memoryId),
      `${stop.memoryId} lives in ${stop.scene}`,
    );
    assert.ok(canReach(room, stop.tom, 10), `${stop.memoryId} Tom spot is walkable`);
  }
});
```

- [x] **Step 2: Run the test to verify it fails**

Run: `node --test tests/sheriden.test.mjs`
Expected: FAIL — `MONTH_ONE_STEP.mindoroDoor` / `MINDORO_TOUR` undefined.

- [x] **Step 3: Add the Mindoro tour data**

In `src/data/tours.js`, after the `BAGUIO_TOUR` array, add:

```js
// Occidental Mindoro segment of Month 1. Each memory is visited one by one;
// `scene` is the room that holds it and `tom` is where Tom waits.
export const MINDORO_TOUR = [
  {
    memoryId: "mindoro-beach-memory",
    scene: "aroma-beach",
    tom: { x: 500, y: 470 },
  },
  {
    memoryId: "mindoro-zion-memory",
    scene: "mindoro-zion",
    tom: { x: 500, y: 460 },
  },
  {
    memoryId: "mindoro-train-memory",
    scene: "mindoro-carnival",
    tom: { x: 560, y: 420 },
  },
  {
    memoryId: "mindoro-kape-memory",
    scene: "mindoro-carnival",
    tom: { x: 300, y: 380 },
  },
];
export const MINDORO_SCENES = [
  "mindoro-terminal",
  ...new Set(MINDORO_TOUR.map((stop) => stop.scene)),
];
```

`MINDORO_SCENES` must come after `MINDORO_TOUR`; the spread is evaluated when
the module loads.

In `MONTH_ONE_TOUR`, insert the door stop between the roof and the finale:

```js
  { kind: "sheriden-roof", tom: { x: 1165, y: 480 } },
  { kind: "mindoro-door", tom: { x: 590, y: 170 } },
  { memoryId: "mem-1-6", tom: { x: 650, y: 380 } },
```

In `MONTH_ONE_STEP`, add:

```js
  mindoroDoor: MONTH_ONE_TOUR.findIndex(
    (stop) => stop.kind === "mindoro-door",
  ),
```

- [x] **Step 4: Run the test to verify it passes**

Run: `node --test tests/sheriden.test.mjs`
Expected: PASS, including the new test. `final` remains `mem-1-6`.

Task 1 ruling: the coffee-stall corridor is 30 px wide, too narrow for the test
player's 22 px collision box on the 10 px search grid, so Tom's kape spot moved
from `(250, 350)` to `(300, 380)`, just above the stall. Cost if wrong: purely
visual — Tom stands slightly farther from the coffee memory.

---

### Task 2: Mindoro tour engine

**Files:**
- Modify: `src/store/gameStore.js`
- Modify: `src/game/GameCanvas.jsx`

**Interfaces:**
- Consumes: `MINDORO_TOUR`, `MINDORO_SCENES`, `MONTH_ONE_STEP.mindoroDoor`, `MINDORO_TOUR_LINES`.
- Produces: store fields `mindoroStep: number`, `mindoroPhase: "idle" | "at" | "done"`; actions `startMindoroTour()` and `setMindoroProgress(step, phase)`. `MINDORO_EXIT_PATH` is a module constant in `GameCanvas.jsx`.

- [x] **Step 1: Add store state and actions**

In `src/store/gameStore.js`, next to `baguioStep`/`baguioPhase` in the initial
state, add:

```js
  mindoroStep: 0,
  mindoroPhase: "idle",
```

Add the same two lines to each reset object in `startStoryFromBeginning`,
`startStoryAtMonthOne`, and `startFreeMode` (next to `baguioStep`/`baguioPhase`).

After `setBaguioProgress`, add:

```js
  startMindoroTour: () => set({ mindoroStep: 0, mindoroPhase: "at" }),
  setMindoroProgress: (mindoroStep, mindoroPhase) =>
    set({ mindoroStep, mindoroPhase }),
```

- [x] **Step 2: Import the tour and add constants/dialogue**

In `src/game/GameCanvas.jsx`, extend the tours import:

```js
import {
  MONTH_ONE_TOUR,
  MONTH_ONE_STEP,
  BAGUIO_TOUR,
  BAGUIO_ENTRY,
  BAGUIO_EXIT_PATH,
  MINDORO_TOUR,
  MINDORO_SCENES,
} from "@/data/tours";
```

Next to `HOUSE_RIDE_PATH` / `SUNDO_RIDE_PATH`, add Tom's walk out of the
carnival:

```js
const MINDORO_EXIT_PATH = [
  { x: 300, y: 400 },
  { x: 420, y: 500 },
  { x: 480, y: 505 },
];
```

In `MONTH_ONE_TOUR_LINES`, add:

```js
  "mindoro-beach-memory": [
    { speaker: "Tom", text: "Aroma Beach, babe. Dito ka first na nakasama sa family reunion namin." },
    { speaker: "Micah", text: "Sobrang warm ng welcome nila, pati mga kaibigan mo pumunta." },
    { speaker: "Tom", text: "Tapos sa ferry pauwi, sabay pa nating naabutan yung rainbow habang papalubog yung araw." },
  ],
  "mindoro-zion-memory": [
    { speaker: "Tom", text: "Mt. Zion next, babe. Motor lang tayo, walang hiking." },
    { speaker: "Micah", text: "Ayoko nga mag-hike! Ang ganda ng view sa taas." },
    { speaker: "Tom", text: "Oo, pero yung tawa mo pa rin yung paborito kong tanawin." },
  ],
  "mindoro-train-memory": [
    { speaker: "Tom", text: "Horror train naman kasama sina Claire at Chase." },
    { speaker: "Micah", text: "Mas takot pa yata tayo sa mga bata hahaha." },
    { speaker: "Tom", text: "Hawak-hawak pa tayo nila tuwing may biglang gulat. Ang cute nila." },
  ],
  "mindoro-kape-memory": [
    { speaker: "Tom", text: "Pagkatapos ng carnival, nag-inom at nag-coffee muna tayo bago umuwi." },
    { speaker: "Micah", text: "Sobrang saya ng kwentuhan. Parang pamilya na talaga tayo." },
    { speaker: "Tom", text: "Pamilya na tayo, babe. Tara, balik na tayo." },
  ],
```

- [x] **Step 3: Route the Month 1 tour through the Mindoro door**

In `MONTH_ONE_PATHS`, insert an empty path for the door stop and keep the
finale path last:

```js
  [{ x: 1165, y: 480 }], // lobby entrance
  [], // roof: entered from the lobby exit
  [], // Mindoro door: Tom waits at the bus
  [{ x: 650, y: 480 }, { x: 650, y: 380 }],
```

Replace both `MONTH_ONE_STEP.final` uses that follow the roof with
`MONTH_ONE_STEP.mindoroDoor` (in `interactWith`'s `exit` branch and in the
`SHERIDEN_GUIDES` completion block). Leave `MONTH_ONE_STEP.final` in
`tours.js` untouched; it is the finale stop.

In `getTargets` (scene 1 branch), allow the Mindoro door only at its stop:

```js
  const mindoroDoorOpen =
    monthOneTour &&
    st.monthOnePhase === "at" &&
    monthOneStop?.kind === "mindoro-door";
  if (map.doors && (!monthOneTour || mindoroDoorOpen)) {
```

- [x] **Step 4: Start the tour from the door**

In `interactWith`'s `door` branch:

```js
  } else if (target.kind === "door") {
    if (
      st.monthOnePhase === "at" &&
      MONTH_ONE_TOUR[st.monthOneStep]?.kind === "mindoro-door"
    ) {
      st.startMindoroTour();
    }
    st.startDialogue({
      speaker: "Tom",
      lines: DOOR_LINES[target.scene] || [],
      after: `enter:${target.scene}`,
    });
```

- [x] **Step 5: Show and advance only the current Mindoro memory**

In `getTargets`, add after the `baguioTour` declarations:

```js
  const mindoroTour =
    MINDORO_SCENES.includes(scene) && st.mindoroPhase === "at";
  const mindoroStop = mindoroTour ? MINDORO_TOUR[st.mindoroStep] : null;
```

Insert this branch into the `memories` chain: replace the existing final
fallback `: map.memories || stage?.memories || [];` with the new
`mindoroTour` branch followed by that same fallback:

```js
      : mindoroTour
        ? mindoroStop?.memoryId && mindoroStop.scene === scene
          ? (map.memories || []).filter(
            (memory) => memory.id === mindoroStop.memoryId,
          )
          : []
        : map.memories || stage?.memories || [];
```

Lock the terminal exit while the segment is in progress by extending the exit
condition:

```js
  if (
    map.exit &&
    !prologueTour &&
    !monthOneTour &&
    !baguioTour &&
    !(scene === "mindoro-terminal" && st.mindoroPhase === "at")
  ) {
```

In `interactWith`, add a branch before the `target.memory.scene` branch:

```js
    } else if (MINDORO_SCENES.includes(st.scene) && st.mindoroPhase === "at") {
      const stop = MINDORO_TOUR[st.mindoroStep];
      if (stop?.memoryId === target.memory.id) {
        const last = st.mindoroStep >= MINDORO_TOUR.length - 1;
        st.setMindoroProgress(
          last ? st.mindoroStep : st.mindoroStep + 1,
          last ? "done" : "at",
        );
        if (last) {
          st.setMonthOneProgress(MONTH_ONE_STEP.final, "lead");
        }
      }
      st.startDialogue({
        speaker: "Tom",
        lines: MONTH_ONE_TOUR_LINES[target.memory.id] || [
          { speaker: "Tom", text: "I remember this, babe." },
        ],
        afterMemory: target.memory,
      });
```

Advancing Month 1 here (not on the walk-out) keeps the story consistent if the
player skips Tom's exit walk by walking out themself.

- [x] **Step 6: Place Tom and drive the segment in the loop**

In `gameRef`, next to `baguioPathIndex`, add:

```js
    mindoroStep: -1,
    mindoroPhase: "idle",
    mindoroPath: null,
    mindoroPathIndex: 0,
```

In the scene-change effect, after the `baguio-trip` block and before
`if (scene === 1)`, add:

```js
    g.mindoroStep = -1;
    g.mindoroPhase = "idle";
    g.mindoroPath = null;
    g.mindoroPathIndex = 0;
    if (
      MINDORO_SCENES.includes(scene) &&
      useGame.getState().monthOnePhase !== "done"
    ) {
      let mindoro = useGame.getState();
      if (mindoro.mindoroPhase === "idle" && mindoro.storyMode) {
        mindoro.startMindoroTour();
        mindoro = useGame.getState();
      }
      const stop = MINDORO_TOUR[mindoro.mindoroStep];
      g.tom =
        mindoro.mindoroPhase === "at" && stop?.scene === scene
          ? { ...stop.tom, dir: "down", moving: false }
          : null;
    }
```

In the frame loop, after the `sceneNow === "baguio-trip"` block, add:

```js
        if (MINDORO_SCENES.includes(sceneNow) && st.mindoroPhase !== "idle") {
          if (
            st.mindoroPhase !== g.mindoroPhase ||
            st.mindoroStep !== g.mindoroStep
          ) {
            g.mindoroPhase = st.mindoroPhase;
            g.mindoroStep = st.mindoroStep;
            g.mindoroPath = null;
            g.mindoroPathIndex = 0;
            if (st.mindoroPhase === "done") {
              g.mindoroPath = MINDORO_EXIT_PATH.map((point) => ({ ...point }));
            }
          }
          if (
            g.tom &&
            g.mindoroPath &&
            g.mindoroPathIndex < g.mindoroPath.length
          ) {
            const target = g.mindoroPath[g.mindoroPathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.mindoroPathIndex += 1;
              g.tom.moving = false;
              if (g.mindoroPathIndex >= g.mindoroPath.length) {
                g.mindoroPath = null;
                if (st.mindoroPhase === "done") {
                  useGame.getState().setScene(1);
                }
              }
            } else {
              g.tom.x += (dx / dist) * step;
              g.tom.y += (dy / dist) * step;
              g.tom.dir =
                Math.abs(dx) > Math.abs(dy)
                  ? dx > 0
                    ? "right"
                    : "left"
                  : dy > 0
                    ? "down"
                    : "up";
              g.tom.moving = true;
            }
          } else if (g.tom && st.mindoroPhase === "at") {
            const stop = MINDORO_TOUR[st.mindoroStep];
            if (stop?.scene === sceneNow) {
              g.tom.x = stop.tom.x;
              g.tom.y = stop.tom.y;
            }
          }
        }
```

- [x] **Step 7: Render the current memory and Tom**

In the render section, after `baguioStop`:

```js
      const mindoroTourActive =
        MINDORO_SCENES.includes(sceneNow) && st.mindoroPhase === "at";
      const mindoroStop = mindoroTourActive
        ? MINDORO_TOUR[st.mindoroStep]
        : null;
```

Insert into `visibleMemories` after the `baguioTourActive` branch:

```js
          : mindoroTourActive
            ? mindoroStop?.memoryId && mindoroStop.scene === sceneNow
              ? (map.memories || []).filter(
                (memory) => memory.id === mindoroStop.memoryId,
              )
              : []
            : map.memories || stage?.memories || [];
```

Add Tom to the leader condition:

```js
        (MINDORO_SCENES.includes(sceneNow) && g.tom) ||
```

Update the door bubble condition so the Mindoro bus shows its bubble at the
door stop:

```js
      if (
        map.doors &&
        (!monthOneTourActive ||
          (st.monthOnePhase === "at" && monthOneStop?.kind === "mindoro-door"))
      ) {
```

- [x] **Step 8: Run checks**

Run: `node --test tests/` → all pass.
Run: `npm run lint` → no errors.

---

### Task 3: HUD hints and music

**Files:**
- Modify: `src/components/HUD.jsx`

**Interfaces:**
- Consumes: `MINDORO_TOUR`, `MINDORO_SCENES`, store `mindoroStep`/`mindoroPhase`.
- Produces: nothing.

- [x] **Step 1: Read the state and title**

Update the tours import:

```js
import {
  MONTH_ONE_TOUR,
  MONTH_ONE_STEP,
  BAGUIO_TOUR,
  MINDORO_TOUR,
  MINDORO_SCENES,
} from "@/data/tours";
```

Add next to the baguio selectors:

```js
  const mindoroStep = useGame((s) => s.mindoroStep);
  const mindoroPhase = useGame((s) => s.mindoroPhase);
```

After `baguioTitle`:

```js
  const mindoroStop = MINDORO_TOUR[mindoroStep];
  const mindoroTitle = MINDORO_SCENES.includes(scene)
    ? (mapForScene(scene).memories || []).find(
      (memory) => memory.id === mindoroStop?.memoryId,
    )?.title
    : null;
```

- [x] **Step 2: Add the subtitle branches**

Insert before the final `"Collect the memories, then head home"` fallback by
replacing that last `: "Collect the memories, then head home";` with:

```js
                      : MINDORO_SCENES.includes(scene) && mindoroPhase === "at"
                        ? mindoroStop?.scene === scene
                          ? `Remember ${mindoroTitle || "memory"}`
                          : "Choose where to go next"
                        : MINDORO_SCENES.includes(scene) && mindoroPhase === "done"
                          ? "Follow Tom back to Month 1"
                          : "Collect the memories, then head home";
```

- [x] **Step 3: Play Month 1 music in Mindoro**

Extend the music track condition:

```js
      scene === 1 ||
        scene === "sheriden-lobby" ||
        scene === "sheriden-roof" ||
        MINDORO_SCENES.includes(scene)
        ? "monthOne"
        : "default",
```

- [x] **Step 4: Run checks**

Run: `npm run lint` → no errors.

---

### Task 4: End-to-end verification

**Files:** none.

- [x] **Step 1: Run the full suite**

Run: `node --test tests/`
Expected: all tests pass, including the new Mindoro test.

- [x] **Step 2: Build**

Run: `npm run build`
Expected: production build succeeds; the page stays statically prerenderable.

- [x] **Step 3: Play the segment**

Start the dev server and play Month 1 to the Sheriden roof. Confirm:

1. Tom walks to the Mindoro bus; the door appears only then.
2. Entering the terminal shows the three doors and no exit.
3. Each memory appears alone, in order, with its dialogue and photo.
4. Tom waits beside each memory; the carnival shows train, then coffee.
5. After coffee, the game returns to Month 1, Tom leads to "Magkasama for
   Almost Two Weeks", and the closing screen appears.
6. Leaving the terminal early is impossible; visiting the wrong room shows no
   memory and its exit returns to the terminal.

- [x] **Step 4: Report**

Summarize what changed, the test/lint/build results, and any manual steps that
could not be performed. Do not commit.

## Rulings made during execution

- The coffee-stall corridor is 30 px wide, too narrow for the 22 px collision
  box on the test's 10 px grid, so Tom's kape spot is `(300, 380)`, just above
  the stall. Cost if wrong: visual only.
- Month 1 advances to the finale when the last Mindoro memory is read, not when
  Tom finishes walking out, so an interrupted walk-out cannot leave the story
  between phases. Cost if wrong: the finale is armed one interaction early —
  harmless.
- The door interaction starts the Mindoro tour only when `st.scene === 1`;
  otherwise every terminal door would reset the segment to the first memory.
- Reused `g.baguioReturn` as the generic "resume Tom at the path start" flag for
  the Mindoro return instead of adding a second identical flag.
- Tom walks from the Sheriden entrance to the Mindoro bus (`MINDORO_DOOR_PATH`);
  the door stop's `tom` is his starting spot, and the door only appears when
  he finishes the walk. Cost if wrong: he stops slightly short of the bus.

## Final review

A fresh reviewer read the diff and the spec. Result: no Critical findings, three
Important, two Minor.

Fixed:

- After the coffee memory the tour fell back to `map.memories` while Tom walked
  out, so the train memory could be re-read. The segment is now active for
  `"at"` and `"done"` (while Month 1 is not done), and only `"at"` exposes the
  current memory.
- `mindoroPhase` stayed `"done"` into free roam, showing a stale
  "Follow Tom back to Month 1" hint and playing Month 1 music. The HUD and music
  now require `monthOnePhase !== "done"`, so free roam uses the normal fallback.
- Leaving the carnival during the walk-out dropped Tom, so the automatic return
  never ran. Any Mindoro scene entered while `"done"` and without Tom now
  returns to Month 1 directly (the finale is already armed).

Deferred minor: Tom teleports between the train and coffee waiting spots instead
of walking (purely visual).

## Verification

- `node --test tests/` — 15/15 pass.
- `npm run lint` — clean.
- `npm run build` — succeeds, `/` stays static.
- Manual playthrough of the Mindoro segment — not run by the agent. The
  component has no DOM test harness, so the interaction fixes are verified by
  lint, build, and code-path review rather than a browser run.


## Follow-up: Tom leads to the bus

The user asked that Tom visibly lead Micah from the Sheriden roof to the Mindoro
bus instead of already waiting there. The door stop's `tom` is now the Sheriden
entrance `(1165, 490)` and `MINDORO_DOOR_PATH` in `tours.js` walks him to
`(590, 170)` by the bus. `MONTH_ONE_PATHS` uses that exported path, and the
regression test asserts the start is near the entrance, every waypoint is
walkable, and the path ends by the door.


## Follow-up: Tom leads through each memory

Entering the bus now routes Tom and Micah through every Mindoro place in order.
Each `MINDORO_TOUR` stop has a `path`; on entering a room Tom starts at the
room entrance, walks to the memory (`lead`), and only then exposes it (`at`).
The terminal shows just the door for the current place, with Tom waiting by it.
The same-room train -> coffee step also uses a lead walk. Tests assert every
path waypoint is reachable and each path ends at the stop's waiting spot.


## Follow-up: Aroma Beach rewrite and second Mt. Zion memory

- Aroma Beach now covers the first meeting with the friends: they ask about the
  couple, then everyone sits by the sea on the rocks. Removed the family
  reunion, relatives, ferry, and rainbow lines from the caption and dialogue.
- Added `mindoro-zion-view-memory` ("Mt. Zion Viewdeck") after the motorcycle
  memory, with its own Tom walk and tour stop, so the segment now has five
  memories. The viewdeck copy and its photo path are easy to edit.
- Tests cover the new order and the viewdeck memory's reachability.


## Follow-up: Baguio scene background

The Baguio day-trip scene now uses Month 1's mountain backdrop prop, and its
background music is the Month 1 track, so the detour feels like the same place.


## Follow-up: two Aroma Beach memories

Aroma Beach now has two memories by the sea: meeting the core friends (interview
on the rocks) and the family reunion (meeting the relatives, welcome, food, and
kwentuhan). The tour order is friends -> family -> Mt. Zion bike -> viewdeck ->
train -> coffee. Tests cover both beach memories and their tour stops.


## Follow-up: dialogue-only Mindoro and finale collage

- Hides the Mindoro memory interactions during the story: when Tom reaches each
  spot, the dialogue auto-plays and the tour advances; no memory card opens.
- `mem-1-6` now has `gallery: true`, and the memory modal renders a grid of the
  stage-1 Month 1 photos (inside sub-scene photos excluded).


## Follow-up: family dialogue removed, auto-proceed

- The family-reunion dialogue and its tour stop were removed from the guided
  story; the memory still exists for free roam.
- After each Mindoro dialogue closes, the tour continues automatically:
  same-scene stops walk Tom ahead, cross-scene stops switch scene immediately.


## Follow-up: exit walks, hidden memories

- Cross-scene Mindoro transitions now set `mindoroTravelTo` when the dialogue
  closes; Tom walks to the room exit and only then does the scene switch.
- Mindoro room exits are hidden while the segment is active.
- The Aroma Beach, Mt. Zion, and Carnival memories no longer appear after the
  story (free roam included).
