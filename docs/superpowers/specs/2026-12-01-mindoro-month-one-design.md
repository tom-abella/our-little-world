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
→ Aroma Beach: family    (memory 2: the family reunion by the sea)
→ Mt. Zion: motorcycle   (memory 3)
→ Mt. Zion: viewdeck     (memory 4)
→ Carnival: train        (memory 5)
→ Carnival: coffee       (memory 6)
→ auto-return to Baguio → "Magkasama for Almost Two Weeks" → Month 1 closing
```

## Decisions

- **Placement:** second to last. `mem-1-6` stays the finale and still triggers
  the existing closing screen.
- **Order inside Mindoro:** the friends meeting at Aroma Beach, then the family
  reunion at the same beach, then Mt. Zion (motorcycle, then viewdeck) →
  horror train → coffee. Both beach memories sit by the sea and contain no
  ferry references.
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
- The finale "Magkasama for Almost Two Weeks" opens a collage of the main Month 1
  photos (the stage-1 memories). Sub-scene photos (Baguio trip interior,
  Mindoro, Sheriden) are not part of the collage.
