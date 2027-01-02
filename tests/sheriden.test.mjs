import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const asModule = (source) => `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const stages = asModule(await readFile(new URL("../src/data/stages.js", import.meta.url), "utf8"));
const memories = asModule(await readFile(new URL("../src/data/sheriden.js", import.meta.url), "utf8"));
const hubMemories = asModule(await readFile(new URL("../src/data/hub.js", import.meta.url), "utf8"));
const mindoroMemories = asModule(await readFile(new URL("../src/data/mindoro.js", import.meta.url), "utf8"));
const baguioMemories = asModule(await readFile(new URL("../src/data/baguio.js", import.meta.url), "utf8"));
const source = (await readFile(new URL("../src/game/maps.js", import.meta.url), "utf8"))
  .replace('"@/data/stages"', JSON.stringify(stages))
  .replace('"@/data/sheriden"', JSON.stringify(memories))
  .replace('"@/data/hub"', JSON.stringify(hubMemories))
  .replace('"@/data/mindoro"', JSON.stringify(mindoroMemories))
  .replace('"@/data/baguio"', JSON.stringify(baguioMemories));
const { mapForScene } = await import(asModule(source));
const { STAGES } = await import(stages);
const targets = asModule(await readFile(new URL("../src/game/memoryTargets.js", import.meta.url), "utf8"));
const { memoryTarget, targetDistance } = await import(targets);

// Match the player's collision box and check that a target's interaction radius is reachable.
function canReach(map, target, radius) {
  const step = 10;
  const queue = [{ x: Math.round(map.spawn.x / step) * step, y: Math.round(map.spawn.y / step) * step }];
  const seen = new Set();
  for (let i = 0; i < queue.length; i++) {
    const { x, y } = queue[i];
    const key = `${x},${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (x < 0 || x > (map.width || 960) || y < 0 || y > 576) continue;
    if (map.solids.some((s) => x + 11 > s.x && x - 11 < s.x + s.w && y + 6 > s.y && y - 14 < s.y + s.h)) continue;
    if (targetDistance(target, x, y) < radius) return true;
    queue.push({ x: x + step, y }, { x: x - step, y }, { x, y: y + step }, { x, y: y - step });
  }
  return false;
}

test("Sheriden entrance and both rooms have reachable memories and exits", () => {
  const monthOne = mapForScene(1);
  assert.ok(canReach(monthOne, monthOne.sheridenEntrance, 65));
  for (const name of ["sheriden-lobby", "sheriden-roof"]) {
    const room = mapForScene(name);
    assert.equal(room.returnScene, 1);
    assert.equal(room.memories.length, 1);
    const target = memoryTarget(room.memories[0], room);
    assert.ok(canReach(room, target, target.radius), `${name} memory is reachable`);
    if (name === "sheriden-lobby") assert.equal(target.landmark?.type, "lobby-memory-sofa");
    assert.ok(canReach(room, room.exit, 58), `${name} exit is reachable`);
    assert.match(room.memories[0].imageUrl, /^\/images\/sheriden-.+\.jpg$/);
  }
});

test("Occidental Mindoro terminal routes to its scenes and memories", () => {
  const monthOne = mapForScene(1);
  assert.equal(monthOne.doors?.[0]?.scene, "mindoro-terminal");
  assert.ok(canReach(monthOne, { x: monthOne.doors[0].x, y: monthOne.doors[0].y }, 72));

  const terminal = mapForScene("mindoro-terminal");
  assert.equal(terminal.returnScene, 1);
  assert.deepEqual(
    terminal.doors.map((door) => door.scene),
    ["mindoro-zion", "aroma-beach", "mindoro-carnival"],
  );
  for (const door of terminal.doors) {
    assert.ok(canReach(terminal, door, 72), `${door.scene} door is reachable`);
  }
  assert.ok(canReach(terminal, terminal.exit, 58), "terminal exit is reachable");

  for (const [scene, landmark] of [
    ["mindoro-zion", "mindoro-bike"],
    ["aroma-beach", "beach-friends"],
  ]) {
    const room = mapForScene(scene);
    assert.equal(room.returnScene, "mindoro-terminal");
    const target = memoryTarget(room.memories[0], room);
    assert.equal(target.landmark?.type, landmark);
    assert.ok(canReach(room, target, target.radius), `${scene} memory is reachable`);
    assert.ok(canReach(room, room.exit, 58), `${scene} exit is reachable`);
  }

  const beach = mapForScene("aroma-beach");
  assert.equal(beach.memories.length, 2);
  for (const memory of beach.memories) {
    const target = memoryTarget(memory, beach);
    assert.ok(canReach(beach, target, target.radius), `${memory.id} is reachable`);
  }

  const zion = mapForScene("mindoro-zion");
  assert.equal(zion.memories.length, 2);
  const zionView = memoryTarget(zion.memories[1], zion);
  assert.equal(zionView.memory.id, "mindoro-zion-view-memory");
  assert.equal(zionView.landmark?.type, "mountain-seat");
  assert.ok(canReach(zion, zionView, zionView.radius), "Mt. Zion view memory is reachable");
  const beachFamily = memoryTarget(beach.memories[1], beach);
  assert.equal(beachFamily.landmark?.type, "beach-family");
  assert.ok(canReach(beach, beachFamily, beachFamily.radius), "Aroma Beach family memory is reachable");
  assert.match(beach.memories[1].caption, /Oriental Mindoro/i);
  assert.match(beach.memories[1].caption, /Mama Thel/i);
  assert.match(beach.memories[1].caption, /huwag gayahin sina Kuya at Ate/i);
  assert.doesNotMatch(beach.memories[1].caption, /Hindi ka nila tinanong/i);
  assert.doesNotMatch(beach.memories[1].caption, /Aroma Beach ginanap/i);

  const carnival = mapForScene("mindoro-carnival");
  assert.equal(carnival.returnScene, "mindoro-terminal");
  assert.deepEqual(
    carnival.memories.map((memory) => memoryTarget(memory, carnival).landmark?.type).sort(),
    ["carnival-fence", "carnival-kape", "horror-train"],
  );
  for (const memory of carnival.memories) {
    const target = memoryTarget(memory, carnival);
    assert.ok(canReach(carnival, target, target.radius), `${memory.id} is reachable`);
  }
  assert.ok(canReach(carnival, carnival.exit, 58), "carnival exit is reachable");
});

test("Baguio trip scene memories are reachable", () => {
  const room = mapForScene("baguio-trip");
  assert.equal(room.returnScene, 1);
  assert.ok(
    mapForScene(1).props.some((prop) => prop.type === "mountain"),
    "Month 1 has the Baguio mountain backdrop",
  );
  assert.ok(
    room.props.some((prop) => prop.type === "mountain"),
    "the Baguio scene shares Month 1's mountain backdrop",
  );
  assert.deepEqual(
    room.memories.map((memory) => memoryTarget(memory, room).landmark?.type).sort(),
    ["camp-gate", "cinema", "night-market", "samgyupsal"],
  );
  for (const memory of room.memories) {
    const target = memoryTarget(memory, room);
    assert.ok(canReach(room, target, target.radius), `${memory.id} is reachable`);
  }
  assert.ok(canReach(room, room.exit, 58), "Baguio scene exit is reachable");
});

test("Baguio tour leads through every trip memory in order", async () => {
  const { BAGUIO_TOUR, BAGUIO_ENTRY } = await import(
    asModule(await readFile(new URL("../src/data/tours.js", import.meta.url), "utf8"))
  );
  const room = mapForScene("baguio-trip");
  assert.deepEqual(
    BAGUIO_TOUR.map((stop) => stop.memoryId),
    [
      "baguio-cinema-memory",
      "baguio-market-memory",
      "baguio-samgyupsal-memory",
      "baguio-camp-memory",
    ],
  );
  assert.ok(canReach(room, BAGUIO_ENTRY, 10), "Tom's Baguio entry is walkable");
  for (const stop of BAGUIO_TOUR) {
    const memory = room.memories.find((item) => item.id === stop.memoryId);
    assert.ok(memory, `${stop.memoryId} exists in the Baguio scene`);
    const wait = stop.path.at(-1);
    assert.ok(wait, `${stop.memoryId} has a Tom path`);
    for (const point of stop.path) {
      assert.ok(
        canReach(room, point, 10),
        `${stop.memoryId} waypoint ${point.x},${point.y} is walkable`,
      );
    }
    const target = memoryTarget(memory, room);
    assert.ok(
      targetDistance(target, wait.x, wait.y) < target.radius,
      `Tom waits within reach of ${stop.memoryId}`,
    );
  }
});

test("every room map has props and solids arrays", () => {
  for (const scene of [
    "sheriden-lobby",
    "sheriden-roof",
    "baguio-trip",
    "mindoro-terminal",
    "mindoro-zion",
    "aroma-beach",
    "mindoro-carnival",
  ]) {
    const room = mapForScene(scene);
    assert.ok(Array.isArray(room.props), `${scene} has a props array`);
    assert.ok(Array.isArray(room.solids), `${scene} has a solids array`);
  }
});

test("requested landmarks open reachable memories without changing ordinary orbs", () => {
  for (const [stageId, expected] of [
    [0, {
      "mem-0-2": "cafe",
      "mem-0-3": "cinema",
      "mem-0-4": "samgyupsal",
      "mem-0-6": "sidewalk",
      "mem-0-7": "apartment",
    }],
    [1, { "mem-1-1": "sign", "mem-1-2": "steakhouse", "mem-1-3": "photobooth", "mem-1-4": "cafe", "mem-1-facetime": "videocall" }],
  ]) {
    const stage = STAGES.find((item) => item.id === stageId);
    const map = mapForScene(stageId);
    for (const [id, type] of Object.entries(expected)) {
      const memory = stage.memories.find((item) => item.id === id);
      assert.ok(memory, `${id} exists`);
      const target = memoryTarget(memory, map);
      assert.equal(target.landmark?.type, type);
      assert.ok(canReach(map, target, target.radius), `${id} is reachable at its landmark`);
      assert.equal(targetDistance(target, target.x, target.y), 0);
    }
    for (const memory of stage.memories.filter((item) => !item.landmark)) {
      assert.equal(memoryTarget(memory, map).landmark, undefined);
    }
  }
});

test("Mark's memory is on a walkable sidewalk, not at Megamall", () => {
  const map = mapForScene(0);
  const stage = STAGES.find((item) => item.id === 0);
  const sidewalk = map.props.find((prop) => prop.type === "sidewalk");
  const mark = stage.memories.find((item) => item.id === "mem-0-6");
  assert.ok(sidewalk);
  assert.equal(memoryTarget(mark, map).landmark, sidewalk);
  assert.ok(!stage.memories.some((memory) => memory.landmark === "megamall"));
  assert.ok(canReach(map, { x: sidewalk.x + sidewalk.w / 2, y: sidewalk.y + sidewalk.h / 2 }, 10));
});

test("flower exchange is reachable in Month 1 and included in the tour", async () => {
  const stage = STAGES.find((item) => item.id === 1);
  const memory = stage.memories.find((item) => item.id === "mem-1-flowers");
  assert.ok(memory);
  assert.match(memory.caption, /first time kong makatanggap ng flower/i);
  assert.ok(Math.hypot(memory.x - mapForScene(1).sheridenEntrance.x, memory.y - mapForScene(1).sheridenEntrance.y) < 150, "flowers are near Sheriden Tower");
  assert.ok(canReach(mapForScene(1), memoryTarget(memory, mapForScene(1)), 64));
  const flowerImage = await readFile(
    new URL(`../public${memory.imageUrl}`, import.meta.url),
  );
  assert.match(memory.imageUrl, /\.(svg|jpe?g|png|webp)$/i);
  assert.ok(flowerImage.length > 0, "the flower memory has its photo");
  const { MONTH_ONE_TOUR } = await import(asModule(await readFile(new URL("../src/data/tours.js", import.meta.url), "utf8")));
  const stop = MONTH_ONE_TOUR.find((item) => item.memoryId === memory.id);
  assert.ok(stop);
  assert.ok(canReach(mapForScene(1), stop.tom, 10), "Tom's flower stop is walkable");
  assert.ok(Math.hypot(stop.tom.x - memory.x, stop.tom.y - memory.y) < 64);
});

test("prologue phone advice memory is reachable and has its chat image", async () => {
  const stage = STAGES.find((item) => item.id === 0);
  const memory = stage.memories.find((item) => item.id === "mem-0-5");
  assert.ok(memory);
  assert.equal(memory.landmark, "phone");
  const map = mapForScene(0);
  const target = memoryTarget(memory, map);
  assert.equal(target.landmark?.type, "phone");
  assert.ok(canReach(map, target, target.radius));
  assert.match(
    await readFile(new URL(`../public${memory.imageUrl}`, import.meta.url), "utf8"),
    /<svg/,
  );
});

test("hub BOS Coffee has a reachable memory beside both pasalubong shops", () => {
  const map = mapForScene("hub");
  const coffee = map.props.find((prop) => prop.type === "bos-coffee");
  assert.ok(coffee?.memory);
  assert.equal(coffee.label, "BOS COFFEE");
  const target = memoryTarget(coffee.memory, map);
  assert.equal(target.landmark?.type, "bos-coffee");
  assert.ok(canReach(map, target, target.radius));
  assert.deepEqual(
    map.props.filter((prop) => prop.type === "shop").map((prop) => prop.label).sort(),
    ["PASALUBONG", "SOUVENIRS"],
  );
});

test("lobby seesaw renders a circular handle at each end", async () => {
  const renderSource = (await readFile(new URL("../src/game/sheridenRender.js", import.meta.url), "utf8"))
    .replace('"./maps"', JSON.stringify(asModule(source)));
  const { drawSheridenWorld } = await import(asModule(renderSource));
  const circles = [];
  const ctx = new Proxy({}, {
    get(object, property) {
      if (property in object) return object[property];
      if (property === "arc") return (x, y, radius) => circles.push({ x, y, radius });
      return () => {};
    },
  });
  const lobby = mapForScene("sheriden-lobby");
  const seesaw = lobby.props.find((prop) => prop.type === "seesaw");
  drawSheridenWorld(ctx, lobby);
  for (const x of [seesaw.x + 25, seesaw.x + seesaw.w - 25]) {
    assert.ok(circles.some((circle) => circle.x === x && circle.y === seesaw.y + 10 && circle.radius === 9));
  }
});

test("new furniture stays positioned and solid without blocking either room", () => {
  const lobby = mapForScene("sheriden-lobby");
  const seesaw = lobby.props.find((prop) => prop.type === "seesaw");
  assert.ok(seesaw);
  assert.ok(Math.abs(seesaw.x + seesaw.w / 2 - 116) < 5, "seesaw is centered on the marked spot horizontally");
  assert.ok(Math.abs(seesaw.y + seesaw.h / 2 - 239) < 5, "seesaw is centered on the marked spot vertically");
  assert.ok(lobby.solids.some((solid) => solid.x === seesaw.x && solid.y === seesaw.y));

  const roof = mapForScene("sheriden-roof");
  const store = roof.props.find((prop) => prop.type === "sari-sari");
  const seating = roof.props.find((prop) => prop.type === "roof-seating");
  const trees = roof.props.filter((prop) => prop.type === "roof-tree");
  assert.ok(store && seating);
  assert.ok(Math.abs(store.x + store.w / 2 - 480) < 10, "store is in the middle");
  assert.ok(Math.hypot(seating.x - (store.x + store.w / 2), seating.y - (store.y + store.h / 2)) < 250);
  assert.equal(trees.length, 4);
  assert.ok(trees.every(({ x, y }) => (x < 300 || x > 700) && (y < 180 || y > 380)), "trees are near the edges");
  assert.ok(roof.solids.some((solid) => solid.x === store.x && solid.y === store.y));
  for (const { x, y } of trees) {
    assert.ok(roof.solids.some((solid) => x > solid.x && x < solid.x + solid.w && y > solid.y && y < solid.y + solid.h));
  }
  const lobbyMemory = memoryTarget(lobby.memories[0], lobby);
  assert.ok(canReach(lobby, lobbyMemory, lobbyMemory.radius));
  assert.ok(canReach(roof, roof.memories[0], 64));
  assert.ok(canReach(roof, roof.exit, 58));
});

test("Mindoro memories play one by one before the Month 1 finale", async () => {
  const tours = asModule(
    await readFile(new URL("../src/data/tours.js", import.meta.url), "utf8"),
  );
  const { MONTH_ONE_TOUR, MONTH_ONE_STEP, MINDORO_TOUR, MINDORO_SCENES, MINDORO_DOOR_PATH } =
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
      "mindoro-beach-family-memory",
      "mindoro-zion-memory",
      "mindoro-zion-view-memory",
      "mindoro-carnival-memory",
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
  assert.ok(
    canReach(monthOne, doorStop.tom, 10),
    "Tom's walk starts on walkable ground",
  );
  assert.ok(
    Math.hypot(
      doorStop.tom.x - monthOne.sheridenEntrance.x,
      doorStop.tom.y - monthOne.sheridenEntrance.y,
    ) < 80,
    "Tom starts by the Sheriden entrance after the roof",
  );
  for (const point of MINDORO_DOOR_PATH) {
    assert.ok(canReach(monthOne, point, 10), `Tom can walk through ${point.x},${point.y}`);
  }
  const pathEnd = MINDORO_DOOR_PATH.at(-1);
  assert.ok(
    Math.hypot(pathEnd.x - monthOne.doors[0].x, pathEnd.y - monthOne.doors[0].y) < 150,
    "Tom leads Micah to the Mindoro door",
  );

  for (const stop of MINDORO_TOUR) {
    const room = mapForScene(stop.scene);
    const memory = room.memories.find((item) => item.id === stop.memoryId);
    assert.ok(memory, `${stop.memoryId} lives in ${stop.scene}`);
    assert.ok(canReach(room, stop.tom, 10), `${stop.memoryId} Tom spot is walkable`);
    assert.ok(stop.path?.length, `${stop.memoryId} has a lead path`);
    assert.deepEqual(stop.path.at(-1), stop.tom);
    for (const point of stop.path) {
      assert.ok(
        canReach(room, point, 10),
        `${stop.memoryId} path waypoint ${point.x},${point.y} is walkable`,
      );
    }
    const target = memoryTarget(memory, room);
    assert.ok(
      targetDistance(target, stop.tom.x, stop.tom.y) < target.radius,
      `${stop.memoryId} Tom waits next to the interaction target`,
    );
  }
});

test("Month 2 has interactive landmarks and unlocks on January 2", async () => {
  const stage = STAGES.find((item) => item.id === 2);
  assert.equal(stage.unlockDate, "2027-01-02");
  assert.notEqual(stage.unlockedOverride, true);
  assert.equal(mapForScene(2).type, "month2");
  const map = mapForScene(2);
  assert.equal(map.props.find((prop) => prop.type === "megamall")?.label, "SM GRAND CENTRAL");
  const landmarks = {
    "mem-2-house": "house",
    "mem-2-away": "makeup-bench",
    "mem-2-noodle-bar": "noodle-bar",
    "mem-2-year-end": "penthouse",
    "mem-2-new-year-oncall": "new-year-oncall",
    "mem-2-luneta": "luneta",
  };
  assert.equal(stage.memories.length, Object.keys(landmarks).length);
  for (const [id, type] of Object.entries(landmarks)) {
    const memory = stage.memories.find((item) => item.id === id);
    assert.ok(memory, `${id} exists`);
    const target = memoryTarget(memory, map);
    assert.equal(target.landmark?.type, type);
    assert.ok(canReach(map, target, target.radius), `${id} is reachable at its landmark`);
  }
  assert.ok(!map.props.some((prop) => ["swing", "pond", "bench", "lawn"].includes(prop.type)));
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-house").caption,
    /mini live in natin kasi walang pasok kinabukasan/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-house").caption,
    /SM Grand Central habang kumakain tayo ng brunch sa food court/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-house").caption,
    /first meal of the day natin yun kaya medyo sumakit ang ulo mo/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-luneta").caption,
    /Los Baños, Laguna/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-noodle-bar").caption,
    /madalas mong kinakainan kila Ate Blessie/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-noodle-bar").caption,
    /Pareho lang silang noodle bar, iba lang yung pangalan/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-new-year-oncall").caption,
    /Hindi tayo nag-countdown together/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-new-year-oncall").caption,
    /magpapaputok/i,
  );
  assert.match(
    stage.memories.find((memory) => memory.id === "mem-2-new-year-oncall").caption,
    /tatalon pa para tumangkad pa/i,
  );
  for (const id of [
    "mem-2-house",
    "mem-2-away",
    "mem-2-noodle-bar",
    "mem-2-year-end",
    "mem-2-new-year-oncall",
    "mem-2-luneta",
  ]) {
    const memory = stage.memories.find((item) => item.id === id);
    assert.ok(memory, `${id} exists`);
    assert.ok(memory.lines?.length, `${id} has dialogue lines`);
    const image = await readFile(new URL(`../public${memory.imageUrl}`, import.meta.url));
    assert.ok(image.length > 0, `${id} has its photo`);
  }
});

test("Year-End Date enters a cinematic Penthouse restaurant scene", () => {
  const memory = STAGES.find((stage) => stage.id === 2).memories.find(
    (item) => item.id === "mem-2-year-end",
  );
  assert.equal(memory.scene, "penthouse-date");
  const room = mapForScene("penthouse-date");
  assert.equal(room.returnScene, undefined);
  assert.equal(room.cinematic, true);
  assert.equal(room.memories.length, 1);
  const target = memoryTarget(room.memories[0], room);
  assert.equal(target.landmark?.type, "gift-table");
  assert.ok(canReach(room, target, target.radius), "the gift table is reachable from spawn");
});

test("every Mindoro memory has its own interaction and photo", async () => {
  for (const scene of ["aroma-beach", "mindoro-zion", "mindoro-carnival"]) {
    const room = mapForScene(scene);
    for (const memory of room.memories) {
      const target = memoryTarget(memory, room);
      assert.ok(target.landmark, `${memory.id} has a landmark interaction`);
      assert.ok(canReach(room, target, target.radius), `${memory.id} is reachable`);
      const image = await readFile(new URL(`../public${memory.imageUrl}`, import.meta.url));
      assert.ok(image.length > 0, `${memory.id} has its own photo`);
    }
  }
});

test("Month 2 story tour leads through every Month 2 memory in order", async () => {
  const { MONTH_TWO_TOUR } = await import(
    asModule(await readFile(new URL("../src/data/tours.js", import.meta.url), "utf8"))
  );
  assert.deepEqual(
    MONTH_TWO_TOUR.map((stop) => stop.memoryId),
    ["mem-2-house", "mem-2-luneta", "mem-2-noodle-bar", "mem-2-year-end", "mem-2-away", "mem-2-new-year-oncall"],
  );
  const room = mapForScene(2);
  const stage = STAGES.find((item) => item.id === 2);
  for (const stop of MONTH_TWO_TOUR) {
    const memory = stage.memories.find((item) => item.id === stop.memoryId);
    assert.ok(memory, `${stop.memoryId} exists`);
    assert.ok(canReach(room, stop.tom, 10), `${stop.memoryId} Tom spot is walkable`);
    assert.ok(stop.path.length > 0, `${stop.memoryId} has a path`);
    assert.deepEqual(stop.path.at(-1), stop.tom);
    for (const point of stop.path) {
      assert.ok(
        canReach(room, point, 10),
        `${stop.memoryId} waypoint ${point.x},${point.y} is walkable`,
      );
    }
    const target = memoryTarget(memory, room);
    assert.ok(
      targetDistance(target, stop.tom.x, stop.tom.y) < target.radius,
      `Tom waits within reach of ${stop.memoryId}`,
    );
  }
});
