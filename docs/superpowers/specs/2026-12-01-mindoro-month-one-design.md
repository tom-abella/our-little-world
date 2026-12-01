# Mindoro in Month 1 — Design

**Status:** Approved by the user on 2026-12-01.

## Intent

The Occidental Mindoro memories already exist as a free-roam side area
(`src/data/mindoro.js`, the ferry terminal and its three rooms). Fold them into
the guided Month 1 story as a single segment, second to last, so each memory is
visited one by one before the finale.

## Flow

```
… → Sheriden roof → Tom leads to the Mindoro bus
→ Ferry terminal
→ Aroma Beach: friends   (memory 1: meeting the core friends)
→ Mt. Zion: motorcycle   (memory 2)
→ Mt. Zion: viewdeck     (memory 3)
→ Carnival: train        (memory 4)
→ Carnival: coffee       (memory 5)
→ auto-return to Baguio → "Magkasama for Almost Two Weeks" → Month 1 closing
```

## Decisions

- **Placement:** second to last. `mem-1-6` stays the finale and still triggers
  the existing closing screen.
- **Order inside Mindoro:** the friends meeting at Aroma Beach, then Mt. Zion
  (motorcycle, then viewdeck) → horror train → coffee. The family-reunion
  dialogue was dropped from the guided story.
- **One by one:** only the current stop's memory target is visible. The
  carnival exposes the train memory, then the coffee memory.
- **Separate tour state:** a `MINDORO_TOUR` array mirrors the existing
  `BAGUIO_TOUR` pattern rather than expanding `MONTH_ONE_TOUR`, keeping the
  Month 1 state machine untouched except for one door stop.
- **Gating:** the terminal exit is unavailable while the segment is in
  progress, and the terminal only opens the door to the current place, so the
  route follows Aroma Beach -> Mt. Zion -> Carnival in order.
- **Exit:** after the coffee memory Tom walks to the carnival exit and the game
  returns to Month 1 automatically, as the Baguio day trip does. The Month 1
  tour then advances to the finale.
- **Tom:** he leads Micah from each room's entrance to its memory, then waits
  beside it (lead -> at), so every memory is approached on foot.
- **Reuse:** existing Mindoro maps, props, photos, door dialogue, and music.
  No new art or assets.

## Non-goals

- No changes to free roam after the story; it keeps showing all Mindoro
  memories with the current doors and exits.
- No changes to the prologue, Month 2, Month 3, or the Baguio day trip.
- No new dependencies.

## Constraints

- Plain JavaScript, project style (2-space indent, Taglish dialogue).
- The working tree already contains uncommitted Baguio day-trip work; preserve
  it and do not commit (no commit was requested).


## Follow-up decisions

- The Mindoro room memories are dialogue-only for now. Tom walks to each spot,
  the Tom/Micah exchange plays, and the tour advances without opening a memory
  card or showing a memory target. The story still runs through every place.
- When a dialogue ends, the tour proceeds by itself: same-scene stops make Tom
  walk ahead, and cross-scene stops make Tom walk to the room exit before the
  scene switches (no walking back through the ferry terminal).
- After Month 1 is finished, the Aroma Beach, Mt. Zion, and Carnival memories
  are no longer interactable; the rooms stay as places to walk through.
- Room exits are hidden during the Mindoro segment because Tom drives every
  transition.
- The finale "Magkasama for Almost Two Weeks" opens a collage of the main Month 1
  photos (the stage-1 memories). Sub-scene photos (Baguio trip interior,
  Mindoro, Sheriden) are not part of the collage.
