// Baguio day-trip tour. Tom walks Micah through each stop in the order the
// trip happened, then the game returns to Month 1.
export const BAGUIO_ENTRY = { x: 480, y: 430 };
export const BAGUIO_TOUR = [
  {
    memoryId: "baguio-cinema-memory",
    path: [{ x: 300, y: 300 }, { x: 200, y: 260 }, { x: 170, y: 215 }],
  },
  {
    memoryId: "baguio-market-memory",
    path: [{ x: 170, y: 330 }, { x: 165, y: 365 }],
  },
  {
    memoryId: "baguio-samgyupsal-memory",
    path: [{ x: 420, y: 300 }, { x: 700, y: 250 }, { x: 800, y: 190 }],
  },
  {
    memoryId: "baguio-camp-memory",
    path: [{ x: 800, y: 330 }],
  },
];

// Occidental Mindoro segment of Month 1. Each memory is visited one by one;
// `scene` is the room that holds it and `tom` is where Tom waits.
export const MINDORO_TOUR = [
  {
    memoryId: "mindoro-beach-memory",
    scene: "aroma-beach",
    tom: { x: 352, y: 430 },
    path: [{ x: 480, y: 430 }, { x: 352, y: 430 }],
  },
  {
    memoryId: "mindoro-beach-family-memory",
    scene: "aroma-beach",
    tom: { x: 760, y: 462 },
    path: [{ x: 620, y: 470 }, { x: 760, y: 462 }],
  },
  {
    memoryId: "mindoro-zion-memory",
    scene: "mindoro-zion",
    tom: { x: 540, y: 400 },
    path: [{ x: 480, y: 430 }, { x: 540, y: 400 }],
  },
  {
    memoryId: "mindoro-zion-view-memory",
    scene: "mindoro-zion",
    tom: { x: 280, y: 410 },
    path: [{ x: 360, y: 430 }, { x: 280, y: 410 }],
  },
  {
    memoryId: "mindoro-carnival-memory",
    scene: "mindoro-carnival",
    tom: { x: 480, y: 282 },
    path: [{ x: 480, y: 430 }, { x: 480, y: 330 }, { x: 480, y: 282 }],
  },
  {
    memoryId: "mindoro-train-memory",
    scene: "mindoro-carnival",
    tom: { x: 600, y: 455 },
    path: [{ x: 480, y: 430 }, { x: 560, y: 440 }, { x: 600, y: 455 }],
  },
  {
    memoryId: "mindoro-kape-memory",
    scene: "mindoro-carnival",
    tom: { x: 325, y: 400 },
    path: [{ x: 480, y: 430 }, { x: 400, y: 410 }, { x: 325, y: 400 }],
  },
];
export const MINDORO_SCENES = [
  "mindoro-terminal",
  ...new Set(MINDORO_TOUR.map((stop) => stop.scene)),
];

// Month 2 story tour. Tom walks Micah through the Month 2 places, ending with
// the New Year's Eve Oncall memory before the Month 2 closing message.
export const MONTH_TWO_TOUR = [
  {
    memoryId: "mem-2-house",
    tom: { x: 136, y: 225 },
    path: [
      { x: 480, y: 470 },
      { x: 480, y: 380 },
      { x: 360, y: 380 },
      { x: 360, y: 250 },
      { x: 230, y: 240 },
      { x: 136, y: 225 },
    ],
  },
  {
    memoryId: "mem-2-luneta",
    tom: { x: 300, y: 398 },
    path: [
      { x: 360, y: 300 },
      { x: 360, y: 398 },
      { x: 300, y: 398 },
    ],
  },
  {
    memoryId: "mem-2-noodle-bar",
    tom: { x: 720, y: 300 },
    path: [
      { x: 450, y: 390 },
      { x: 640, y: 420 },
      { x: 690, y: 380 },
      { x: 720, y: 300 },
    ],
  },
  {
    memoryId: "mem-2-year-end",
    tom: { x: 766, y: 232 },
    path: [
      { x: 710, y: 230 },
      { x: 766, y: 232 },
    ],
  },
  {
    memoryId: "mem-2-away",
    tom: { x: 640, y: 420 },
    path: [
      { x: 480, y: 460 },
      { x: 600, y: 440 },
      { x: 640, y: 420 },
    ],
  },
  {
    memoryId: "mem-2-new-year-oncall",
    tom: { x: 350, y: 512 },
    path: [
      { x: 520, y: 460 },
      { x: 450, y: 430 },
      { x: 450, y: 520 },
      { x: 350, y: 512 },
    ],
  },
];

// Tom's walk from the Sheriden entrance to the Mindoro bus, so he leads Micah
// there after the roof instead of waiting at the bus in advance.
export const MINDORO_DOOR_PATH = [
  { x: 900, y: 500 },
  { x: 650, y: 500 },
  { x: 650, y: 250 },
  { x: 590, y: 170 },
];

// Month 1 tour order. Coordinates are Tom's waiting spots.
export const MONTH_ONE_TOUR = [
  { memoryId: "mem-1-1", tom: { x: 230, y: 300 } },
  { memoryId: "mem-1-3", tom: { x: 400, y: 390 } },
  { memoryId: "mem-1-4", tom: { x: 880, y: 220 } },
  { memoryId: "mem-1-2", tom: { x: 780, y: 270 } },
  { memoryId: "mem-1-facetime", tom: { x: 980, y: 300 } },
  { memoryId: "mem-1-5", tom: { x: 1165, y: 230 } },
  { memoryId: "mem-1-flowers", tom: { x: 1040, y: 490 } },
  { kind: "sheriden-lobby", tom: { x: 1165, y: 480 } },
  { kind: "sheriden-roof", tom: { x: 1165, y: 480 } },
  { kind: "mindoro-door", tom: { x: 1165, y: 490 } },
  { memoryId: "mem-1-6", tom: { x: 650, y: 380 } },
];

// Derived step numbers so adding/moving a stop cannot silently break the
// lobby -> city view -> final memory progression.
export const MONTH_ONE_STEP = {
  sundo: MONTH_ONE_TOUR.findIndex((stop) => stop.memoryId === "mem-1-5"),
  flowers: MONTH_ONE_TOUR.findIndex(
    (stop) => stop.memoryId === "mem-1-flowers",
  ),
  lobby: MONTH_ONE_TOUR.findIndex((stop) => stop.kind === "sheriden-lobby"),
  roof: MONTH_ONE_TOUR.findIndex((stop) => stop.kind === "sheriden-roof"),
  mindoroDoor: MONTH_ONE_TOUR.findIndex(
    (stop) => stop.kind === "mindoro-door",
  ),
  final: MONTH_ONE_TOUR.length - 1,
};
