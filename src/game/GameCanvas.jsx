"use client";

import { useEffect, useRef } from "react";
import { useGame } from "@/store/gameStore";
import { STAGES, isStageUnlocked, formatUnlockDate } from "@/data/stages";
import { WORLD_W, WORLD_H, mapForScene } from "./maps";
import { memoryTarget, targetDistance } from "./memoryTargets";
import {
  MONTH_ONE_TOUR,
  MONTH_ONE_STEP,
  MONTH_TWO_TOUR,
  BAGUIO_TOUR,
  BAGUIO_ENTRY,
  MINDORO_TOUR,
  MINDORO_SCENES,
  MINDORO_DOOR_PATH,
} from "@/data/tours";
import {
  consumeInteract,
  clearKeys,
  moveVector,
  pressInteract,
  setKey,
} from "./input";
import {
  drawWorld,
  drawOrb,
  drawFlowerMemory,
  drawCharacter,
  drawPrompt,
  drawBubble,
  drawBike,
  MICAH_LOOK,
  TOM_LOOK,
} from "./render";

const SPEED = 195;
const BODY_HW = 11;
const BODY_TOP = 14;
const BODY_BOTTOM = 6;
const MOVE_CODES = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
]);
const ACTION_CODES = new Set(["KeyE", "Space", "Enter"]);

const SHOP_LINES = {
  PASALUBONG: [
    "Bili na po kayo ng pasalubong!",
    "Meron kaming yema, espasol, muffins, pastillas, at marami pang iba.",
    "Wala po kaming yema na square, puro triangle lang. Sorry.",
  ],
  SOUVENIRS: [
    "Keychains, magnets, tiny jeepneys.",
    "Everything here says you went somewhere. Thats right!.",
  ],
  "BOS COFFEE": [
    "Good morning! What can I get for you?",
    "Two coffees for the flight? Coming right up.",
    "Here you go. Take care, you two.",
  ],
};

const TOUR_LINES = {
  "BOS COFFEE": [
    { speaker: "BOS COFFEE", text: "Good morning! What can I get for you?" },
    { speaker: "BOS COFFEE", text: "Sorry sir, wala po kaming iced coffee, puro hot lang po." },
    { speaker: "Tom", text: "Okay lang sayo hot babe?" },
    { speaker: "Micah", text: "It's okay, cafe latte hot nalang din sakin babe." },
    { speaker: "Tom", text: "Two hot cafe latte po XL." },
    { speaker: "BOS COFFEE", text: "Name nalang po." },
    { speaker: "Micah", text: "MJ :)" },
    { speaker: "BOS COFFEE", text: "Tawagin nalang po kayo pag okay na. Thank you." },
    { speaker: "BOS COFFEE", text: "Two hot cafe latte po for MJ :)" },
    { speaker: "Tom", text: "Perfect." },
    { speaker: "Tom", text: "Next stop pasalubong." },
    { speaker: "Tom", text: "Bili lang ako babe ng mga pasalubong ko kila tita." },
    { speaker: "Micah", text: "Let's go babe. Sama lang me sayo." },
  ],
  PASALUBONG: [
    { speaker: "PASALUBONG", text: "Bili na po kayo ng pasalubong!" },
    { speaker: "Tom", text: "Meron po ba kayong yema na square?" },
    { speaker: "PASALUBONG", text: "Wala po kaming yema na square, puro triangle lang. Sorry." },
    { speaker: "Tom", text: "Macapuno, pastillas, espasol nalang po." },
    { speaker: "PASALUBONG", text: "Ito na po lahat sir. Thank you!" },
    { speaker: "Micah", text: "Paano yan babe wala yung square? Check nalang natin sa iba." },
    { speaker: "Tom", text: "Okay babe, Next stop: souvenirs." },
  ],
  SOUVENIRS: [
    { speaker: "SOUVENIRS", text: "Keychains, magnets, tiny jeepneys." },
    { speaker: "SOUVENIRS", text: "Bili na po kayo mam/sir." },
    { speaker: "Tom", text: "Browse lang po." },
    { speaker: "Micah", text: "I already have the best souvenir babe, It's you! Hehe" },
    { speaker: "Tom", text: "Love you babe hehe." },
    { speaker: "Micah", text: "Love you too babe." },
    { speaker: "Tom", text: "Let's go babe to prologue." },
    { speaker: "Tom", text: "Kung saan natin makikita yung mga some experience during our courting stage hehe." },
  ],
};

const INTRO_LINES = [
  { speaker: "Tom", text: "Hi babe. You actually made it." },
  { speaker: "Micah", text: "You said you'd be my guide?" },
  { speaker: "Tom", text: "That's the plan. Follow me—I'll show you around first." },
  { speaker: "Micah", text: "Okay. Lead the way, guide." },
];

const FINAL_LINES = [
  { speaker: "Tom", text: "We're here babe, to our courting stage A.K.A as the Prologue." },
  { speaker: "Micah", text: "Where it all started." },
  { speaker: "Tom", text: "Ready? Let's go in together." },
];

const TOM_SPEED = 125;
const TOM_PATHS = {
  "lead-coffee": [{ x: 640, y: 370 }, { x: 1080, y: 370 }],
  "lead-pasalubong": [{ x: 371, y: 370 }],
  "lead-souvenirs": [{ x: 891, y: 370 }],
  "lead-prologue": [{ x: 240, y: 370 }, { x: 240, y: 180 }],
  "lead-month-one": [{ x: 500, y: 300 }, { x: 500, y: 205 }],
  "lead-month-two": [{ x: 760, y: 300 }, { x: 760, y: 205 }],
};
const NEXT_TOUR_STAGE = {
  "lead-coffee": "at-coffee",
  "lead-pasalubong": "at-pasalubong",
  "lead-souvenirs": "at-souvenirs",
  "lead-prologue": "at-prologue",
  "lead-month-one": "at-month-one",
  "lead-month-two": "at-month-two",
};

// Where Tom walks to once you enter a Sheriden room, so Micah can follow him
// to that room's memory instead of wandering the lobby alone.
const SHERIDEN_GUIDES = {
  "sheriden-lobby": {
    start: { x: 480, y: 380 },
    path: [{ x: 470, y: 320 }, { x: 445, y: 235 }, { x: 445, y: 205 }],
  },
  "sheriden-roof": {
    start: { x: 480, y: 380 },
    path: [{ x: 400, y: 360 }, { x: 280, y: 260 }, { x: 175, y: 185 }],
  },
};

// After a room's memory is seen, Tom walks back to the exit so Micah can follow.
const SHERIDEN_EXIT_PATHS = {
  "sheriden-lobby": [
    { x: 455, y: 265 },
    { x: 480, y: 320 },
    { x: 480, y: 480 },
  ],
  "sheriden-roof": [
    { x: 280, y: 260 },
    { x: 400, y: 360 },
    { x: 480, y: 450 },
    { x: 480, y: 480 },
  ],
};

const PROLOGUE_MEMORIES = STAGES.find((stage) => stage.id === 0)?.memories ?? [];
const PROLOGUE_ENTRY = { x: 480, y: 430 };
const PROLOGUE_PATHS = {
  "mem-0-1": [{ x: 480, y: 360 }],
  "mem-0-2": [{ x: 190, y: 360 }, { x: 190, y: 220 }],
  "mem-0-3": [{ x: 490, y: 220 }],
  "mem-0-4": [{ x: 490, y: 450 }, { x: 300, y: 450 }],
  "mem-0-5": [{ x: 380, y: 450 }, { x: 450, y: 480 }],
  "mem-0-6": [{ x: 610, y: 410 }],
  "mem-0-7": [{ x: 610, y: 300 }, { x: 800, y: 220 }],
  "mem-0-8": [{ x: 660, y: 300 }, { x: 660, y: 460 }],
};
const PROLOGUE_TOUR_LINES = {
  "mem-0-1": [
    { speaker: "Tom", text: "Walking in greenfield." },
    { speaker: "Tom", text: "One of my memorable moments with you babe." },
    { speaker: "Micah", text: "Me too haha." },
    { speaker: "Tom", text: "From time na gusto mo na ako tumigil at patigilin na napunta sa dun pala mag sisimula ang lahat." },
    { speaker: "Micah", text: "I know, at sa paglalakad natin din kita mas lalong nakilala." },
    { speaker: "Tom", text: "Me too babe." },
  ],
  "mem-0-2": [
    { speaker: "Tom", text: "Our coffee dates, kabisado mo na agad yung usual kong order sa Starbucks" },
    { speaker: "Micah", text: "Syempre ako pa." },
    { speaker: "Tom", text: "Pati yung customization eh aa." },
    { speaker: "Micah", text: "Love you babe." },
    { speaker: "Tom", text: "I love you more my babe." },
  ],
  "mem-0-3": [
    { speaker: "Tom", text: "Our cinema dates." },
    { speaker: "Micah", text: "Mostly horror kasi i dont watch marvel movies haha." },
    { speaker: "Tom", text: "I know, atleast meron tayong genre na both gustong panoorin." },
    { speaker: "Tom", text: "Kahit ano pa yan basta kasama ikaw hehe." },
  ],
  "mem-0-4": [
    { speaker: "Tom", text: "Samgyupsal at Soban your favourite place." },
    { speaker: "Micah", text: "Inasar pa natin si Dad." },
    { speaker: "Tom", text: "Gulat na gulat sya e hahaha." },
  ],
  "mem-0-5": [
    { speaker: "Tom", text: "Babe, bago pa tayo naging official, nag message ako sa bestfriend mo para mag ask ng advice." },
    { speaker: "Micah", text: "Talaga? Ano naman pinag usapan niyo?" },
    { speaker: "Tom", text: "Tinanong ko kung paano ka mas maiintindihan, ano yung mga nagpapasaya sayo, at paano ba kita mamahalin ng tama — yung ramdam mo talaga at hindi ka magdududa." },
    { speaker: "Micah", text: "Grabe ka naman mag effort. Tapos ano sabi niya?" },
    { speaker: "Tom", text: "Sabi niya hayaan ko lang daw at be yourself lang raw. Tapos secret na namin yung iba" },
    { speaker: "Micah", text: "Ay talaga lang ha. Effort naman ng bebe ko" },
    { speaker: "Tom", text: "Syempre, anything for my babe. I love you" },
    { speaker: "Micah", text: "I love you more baby" },
  ],
  "mem-0-6": [
    { speaker: "Tom", text: "This time na meet mo na si Mark" },
    { speaker: "Micah", text: "Your best friend." },
    { speaker: "Tom", text: "Happy ako na naging comfortable kayo sa isa't-isa" },
    { speaker: "Micah", text: "Happy rin ako na na meet ko si Mark hehe." },
  ],
  "mem-0-7": [
    { speaker: "Tom", text: "Movie nights at the Airbnb." },
    { speaker: "Micah", text: "Movies or documentaries na mostly ako lang nanonood." },
    { speaker: "Tom", text: "Nanonood kaya ako and my favourite is watching you." },
    { speaker: "Micah", text: "Ang landi mo talaga babe." },
    { speaker: "Tom", text: "Syempre sayo lang." },
    { speaker: "Micah", text: "Aba dapat lang!" },
  ],
  "mem-0-8": [
    { speaker: "Tom", text: "Holding Hands after away?" },
    { speaker: "Tom", text: "Actually hindi ito yung first time we hold hands but ito yung pinakamatagal haha" },
    { speaker: "Tom", text: "But ito yung time na akala ko mawawala na kita." },
    { speaker: "Tom", text: "Kaya pinaramdam ko nalang sayo na ayaw kita pakawalan hehe." },
    { speaker: "Micah", text: "I love you babe." },
    { speaker: "Tom", text: "I love you more my babe." },
  ],
};

const MONTH_ONE_MEMORIES = STAGES.find((stage) => stage.id === 1)?.memories ?? [];
const MONTH_ONE_ENTRY = { x: 600, y: 430 };
const HOUSE_RIDE_START = { x: 370, y: 490 };
const HOUSE_RIDE_PATH = [
  { x: 650, y: 500 },
  { x: 880, y: 500 },
  { x: 880, y: 240 },
  { x: 1165, y: 240 },
];
const SUNDO_RIDE_START = { x: 1165, y: 240 };
const SUNDO_RIDE_PATH = [
  { x: 880, y: 240 },
  { x: 880, y: 500 },
  { x: 1165, y: 500 },
];
const MINDORO_EXIT_PATH = [
  { x: 300, y: 400 },
  { x: 420, y: 500 },
  { x: 480, y: 505 },
];
const AUTO_RIDE_SPEED = 240;
const MONTH_ONE_PATHS = [
  [{ x: 600, y: 300 }, { x: 230, y: 300 }],
  [{ x: 400, y: 300 }, { x: 400, y: 390 }],
  [{ x: 400, y: 300 }, { x: 600, y: 220 }, { x: 880, y: 220 }],
  [{ x: 780, y: 270 }],
  [{ x: 980, y: 300 }],
  [{ x: 880, y: 300 }, { x: 880, y: 480 }, { x: 650, y: 500 }, { x: 450, y: 500 }, { x: 370, y: 490 }],
  [], // flowers: reached by the automatic sundo ride
  [{ x: 1165, y: 480 }], // lobby entrance
  [], // roof: entered from the lobby exit
  // Mindoro door: Tom leads the way from the Sheriden entrance to the bus.
  MINDORO_DOOR_PATH,
  [{ x: 650, y: 480 }, { x: 650, y: 380 }],
];
const MONTH_ONE_TOUR_LINES = {
  "mem-1-1": [
    { speaker: "Tom", text: "First Baguio trip natin together, babe. Hinintay natin yung check-in kaya nanood muna tayo ng sine sa SM Baguio." },
    { speaker: "Micah", text: "Tapos night market, samgyupsal, at Camp John Hay!" },
    { speaker: "Tom", text: "Tara, balikan natin yung araw na yun." },
  ],
  "mem-1-3": [
    { speaker: "Tom", text: "Ito naman yung first photobooth natin, babe." },
    { speaker: "Micah", text: "Ang cute natin dito hehe." },
    { speaker: "Tom", text: "Ikaw talaga yung cute. Nakisama lang ako hahaha." },
  ],
  "mem-1-4": [
    { speaker: "Tom", text: "Marami na tayong coffee dates, pero ito, couple na tayo." },
    { speaker: "Micah", text: "May label na pati kasama mong magkape hahaha." },
    { speaker: "Tom", text: "At ikaw na palagi kong gustong kasama, babe." },
  ],
  "mem-1-2": [
    { speaker: "Tom", text: "Balikan naman natin yung first date natin as a couple — sa Aston Steakhouse pa." },
    { speaker: "Micah", text: "Official na tayo noon, babe hehe." },
    { speaker: "Tom", text: "Dati wish ko lang ito. Ngayon girlfriend na kita." },
  ],
  "mem-1-facetime": [
    { speaker: "Tom", text: "Syempre kasama dito yung FaceTime calls natin." },
    { speaker: "Micah", text: "Para kahit malayo, kita pa rin kita." },
    { speaker: "Tom", text: "Oo babe. Pero mas gusto pa rin kitang katabi hehe." },
  ],
  "mem-1-5": [
    { speaker: "Tom", text: "Ito naman yung first sundo ko sayo sa Studio iKwaMe." },
    { speaker: "Micah", text: "Thank you sa pagsundo, babe." },
    { speaker: "Tom", text: "Happy ako na ako yung kasama mong umuwi. Tara?" },
  ],
  "mem-1-flowers": [
    { speaker: "Tom", text: "Purple tulips para sayo, tapos may blue flower din ako galing sayo." },
    { speaker: "Micah", text: "Syempre babe, may flowers ka rin." },
    { speaker: "Tom", text: "First time ko yun. Thank you, babe. Sobrang na-appreciate ko." },
  ],
  "mem-1-6": [
    { speaker: "Tom", text: "Halos two weeks din tayong magkasama, babe." },
    { speaker: "Micah", text: "Ang bilis lang ng araw." },
    { speaker: "Tom", text: "Oo nga. Bitin pa rin ako hahaha. More days together pa, babe." },
  ],
  "mindoro-beach-memory": [
    { speaker: "Tom", text: "Aroma Beach, babe. Dito mo first na na-meet yung mga kaibigan ko." },
    { speaker: "Micah", text: "Grabe, ang dami nilang tanong! Paano daw tayo nagkakilala?" },
    { speaker: "Tom", text: "Curious sila sa atin. Tapos tumambay lang tayo sa pavement sa tabi ng dagat, nakaupo, puro kwentuhan at tawa." },
    { speaker: "Micah", text: "Ang saya lang. Ramdam ko na tinatanggap na nila ako." },
  ],
  "mindoro-beach-family-memory": [
    { speaker: "Tom", text: "Babe, yung family reunion namin ay sa isang beach sa Oriental Mindoro — hindi sa Aroma Beach." },
    { speaker: "Tom", text: "Nagkagulatan pa tayo nila Mama Thel kasi hindi ako makahanap ng tiempo kung paano kita ipapakilala." },
    { speaker: "Tom", text: "Nalaman nalang ni Mama Thel nung tinawag na ako sa harapan, at ang pakilala niya pa ay binatang binata!" },
    { speaker: "Micah", text: "Hala! Tapos ano nangyari?" },
    { speaker: "Tom", text: "Sinabi nalang ni Tito Eli na may kasama ako — at kasama kita. Ayun, nakilala ka tuloy nila bigla." },
    { speaker: "Tom", text: "Ang paalala lang ni Mama Thel sa amin ay huwag ka munang pagbubuntisin at huwag gayahin sina Kuya at Ate." },
    { speaker: "Micah", text: "Hahaha noted, babe! Pero ang warm pa rin ng pag-welcome nila sa akin." },
    { speaker: "Tom", text: "Oo, ramdam ko na parte ka na ng pamilya." },
  ],
  "mindoro-zion-memory": [
    { speaker: "Tom", text: "Mt. Zion next, babe. Motor lang tayo, walang hiking." },
    { speaker: "Micah", text: "Ayoko nga mag-hike! Ang ganda ng view sa taas." },
    { speaker: "Tom", text: "Oo, pero yung tawa mo pa rin yung paborito kong tanawin." },
  ],
  "mindoro-zion-view-memory": [
    { speaker: "Tom", text: "Dito naman sa taas ng Mt. Zion, babe. Ang lamig ng hangin pero ang ganda ng tanawin." },
    { speaker: "Micah", text: "Kita mo yung buong bayan? Parang ang liit lang ng lahat mula dito." },
    { speaker: "Tom", text: "Kaya nga. Pero ikaw pa rin yung paborito kong view." },
    { speaker: "Micah", text: "Ang cheesy mo talaga hahaha." },
  ],
  "mindoro-carnival-memory": [
    { speaker: "Tom", text: "Ito na yung loob ng carnival, babe. Hawak mo kamay ko ha." },
    { speaker: "Micah", text: "Syempre! Ang saya ng mga ilaw at rides!" },
    { speaker: "Tom", text: "Kahit maingay at magulo, ikaw pa rin ang focus ko." },
  ],
  "mindoro-train-memory": [
    { speaker: "Tom", text: "Carnival naman, babe. Dito tayo sumakay sa horror train kasama sina Chase at Claire." },
    { speaker: "Micah", text: "Grabe, takot na takot silang dalawa! Hawak-hawak pa nila tayo tuwing may biglang gulat." },
    { speaker: "Tom", text: "Puro sigaw at tawa kami sa loob. Ang cute nilang tingnan kapag natatakot." },
  ],
  "mindoro-kape-memory": [
    { speaker: "Tom", text: "Pagkatapos ng carnival, nag-inom at nag-coffee muna tayo bago umuwi." },
    { speaker: "Micah", text: "Kasama natin sina Kuya Ian, Ate Ann, Chase, at Cleng — kasama ka pa!" },
    { speaker: "Tom", text: "Ang saya ng kwentuhan at tawanan. Pakiramdam ko, isang pamilya na talaga tayo. Tara, balik na tayo." },
  ],
};
const SHERIDEN_ROOM_LINES = {
  "sheriden-lobby": [
    { speaker: "Tom", text: "Dito mo ako sinagot, babe. Dito naging tayo." },
    { speaker: "Micah", text: "Ang dami na ring nangyari sa spot na ’to hahaha." },
    { speaker: "Tom", text: "From away to deep talks. Ang dami nating napag-usapan dito." },
    { speaker: "Micah", text: "Pero special pa rin itong lugar." },
    { speaker: "Tom", text: "Oo naman. Dito naging girlfriend ko yung gusto ko lang dati hehe." },
  ],
  "sheriden-roof": [
    { speaker: "Tom", text: "Dito rin tayo nagplano ng mga pupuntahan natin, babe." },
    { speaker: "Micah", text: "Pati yung mga first time nating gagawin together." },
    { speaker: "Tom", text: "Ang saya lang na may mga plano na akong kasama ka." },
    { speaker: "Micah", text: "Isa-isahin natin yan, babe hehe." },
    { speaker: "Tom", text: "Oo babe. Marami pa tayong first times na pagsasamahan." },
  ],
};
const SHERIDEN_ENTRY_LINES = {
  "sheriden-lobby": [
    { speaker: "Tom", text: "Balikan naman natin yung lobby, babe." },
    { speaker: "Micah", text: "Sige babe. Lead the way." },
  ],
  "sheriden-roof": [
    { speaker: "Tom", text: "Tara naman sa roof deck, babe. Balikan natin yung view." },
    { speaker: "Micah", text: "Tara, babe." },
  ],
};
const DOOR_LINES = {
  "mindoro-terminal": [
    { speaker: "Tom", text: "Babe, eto na yung terminal papunta sa mga lugar na pinuntahan natin sa Mindoro. Sunod-sunod natin silang balikan." },
    { speaker: "Micah", text: "Sige, lead the way, guide." },
    { speaker: "Tom", text: "Aroma Beach muna." },
  ],
  "aroma-beach": [
    { speaker: "Tom", text: "Aroma Beach. Dito mo na-meet yung mga kaibigan ko." },
    { speaker: "Micah", text: "Grabe, ang dami nilang tanong tungkol sa atin. Ang ganda pa ng beach!" },
  ],
  "mindoro-zion": [
    { speaker: "Tom", text: "Mt. Zion next. Sakay ka sa likod, motor lang tayo papunta sa taas." },
    { speaker: "Micah", text: "Ayoko mag-hike ha, motor lang!" },
  ],
  "mindoro-carnival": [
    { speaker: "Tom", text: "Babe, may carnival dito sa bayan. Tara, isama natin si Kuya at yung pamilya niya." },
    { speaker: "Micah", text: "Yung wife niya at yung dalawang anak nila? Sige, gusto ko silang makasama." },
    { speaker: "Tom", text: "Oo! Sina Claire at Chase yung pamangkin ko, magugustuhan ka agad nila." },
    { speaker: "Tom", text: "Let's go, babe. Sa carnival tayo." },
  ],
};

function shopReady(shop, tourStage) {
  if (tourStage === "done") return true;
  if (shop.type === "bos-coffee") return tourStage === "at-coffee";
  if (shop.label === "PASALUBONG") return tourStage === "at-pasalubong";
  if (shop.label === "SOUVENIRS") return tourStage === "at-souvenirs";
  return false;
}

function blocked(x, y, solids) {
  return solids.some(
    (s) =>
      x + BODY_HW > s.x &&
      x - BODY_HW < s.x + s.w &&
      y + BODY_BOTTOM > s.y &&
      y - BODY_TOP < s.y + s.h,
  );
}

function fillTrailBehind(g) {
  const vec = {
    up: [0, 1],
    down: [0, -1],
    left: [1, 0],
    right: [-1, 0],
  }[g.dir] || [0, 1];
  g.trail = [];
  for (let i = 0; i < 20; i++) {
    g.trail.push({ x: g.x + vec[0] * i * 3, y: g.y + vec[1] * i * 3, dir: g.dir });
  }
}

function getTargets(map, scene, st, g) {
  if (scene === "hub") {
    const list = [];
    if (st.tourStage === "meet") {
      list.push({
        kind: "npc",
        x: map.npc.x,
        y: map.npc.y,
        promptY: map.npc.y - 70,
        label: "Talk to Tom",
        radius: 80,
      });
    }
    for (const portal of map.portals) {
      const stage = STAGES.find((s) => s.id === portal.stageId);
      if (!stage) continue;
      const portalAvailable =
        st.tourStage === "done" ||
        (portal.stageId === 0 && st.tourStage === "at-prologue") ||
        (portal.stageId === 1 && st.tourStage === "at-month-one") ||
        (portal.stageId === 2 && st.tourStage === "at-month-two");
      if (!portalAvailable) continue;
      const unlocked = isStageUnlocked(stage);
      const gateName = stage.gateLabel || `Month ${stage.id}`;
      list.push({
        kind: "portal",
        stageId: portal.stageId,
        x: portal.x,
        y: portal.y + 38,
        promptY: portal.y - 58,
        label: unlocked ? `Enter ${gateName}` : "Locked",
        radius: 86,
      });
    }
    for (const shop of map.props) {
      if (shop.type !== "shop" && shop.type !== "bos-coffee") continue;
      if (!shopReady(shop, st.tourStage)) continue;
      const coffee = shop.type === "bos-coffee";
      list.push({
        kind: "shop",
        name: shop.label,
        ...(coffee
          ? {
            landmark: shop,
            x: shop.x + shop.w / 2,
            y: shop.y + shop.h / 2,
            promptY: shop.y - 8,
            memory: shop.memory,
          }
          : {
            x: shop.x + shop.w / 2,
            y: shop.y + shop.h + 26,
            promptY: shop.y + 30,
          }),
        label: "Browse",
        radius: coffee ? 55 : 66,
      });
    }
    return list;
  }

  const stage = STAGES.find((s) => s.id === scene);
  const prologueTour =
    scene === 0 &&
    (st.prologuePhase === "lead" || st.prologuePhase === "at");
  const monthOneTour =
    scene === 1 &&
    (st.monthOnePhase === "lead" || st.monthOnePhase === "at");
  const monthTwoTour =
    scene === 2 &&
    (st.monthTwoPhase === "lead" || st.monthTwoPhase === "at");
  const baguioTour =
    scene === "baguio-trip" &&
    (st.baguioPhase === "lead" || st.baguioPhase === "at");
  const monthOneStop = monthOneTour
    ? MONTH_ONE_TOUR[st.monthOneStep]
    : null;
  const monthTwoStop = monthTwoTour
    ? MONTH_TWO_TOUR[st.monthTwoStep]
    : null;
  const baguioStop = baguioTour ? BAGUIO_TOUR[st.baguioStep] : null;
  const mindoroTour =
    MINDORO_SCENES.includes(scene) &&
    st.mindoroPhase !== "idle" &&
    st.monthOnePhase !== "done";
  const mindoroStop = mindoroTour ? MINDORO_TOUR[st.mindoroStep] : null;
  const memories = prologueTour
    ? st.prologuePhase === "at" && PROLOGUE_MEMORIES[st.prologueStep]
      ? [PROLOGUE_MEMORIES[st.prologueStep]]
      : []
    : monthOneTour
      ? st.monthOnePhase === "at" && monthOneStop?.memoryId
        ? [
          MONTH_ONE_MEMORIES.find(
            (memory) => memory.id === monthOneStop.memoryId,
          ),
        ].filter(Boolean)
        : []
      : baguioTour
        ? st.baguioPhase === "at" && baguioStop?.memoryId
          ? [
            (map.memories || []).find(
              (memory) => memory.id === baguioStop.memoryId,
            ),
          ].filter(Boolean)
          : []
        : monthTwoTour
          ? st.monthTwoPhase === "at" && monthTwoStop?.memoryId
            ? [
              (map.memories || stage?.memories || []).find(
                (memory) => memory.id === monthTwoStop.memoryId,
              ),
            ].filter(Boolean)
            : []
          : mindoroTour
            ? st.mindoroPhase === "at" &&
              mindoroStop?.memoryId &&
              mindoroStop.scene === scene
              ? (map.memories || []).filter(
                (memory) => memory.id === mindoroStop.memoryId,
              )
              : []
            : map.memories || stage?.memories || [];
  const list = memories.map((memory) => memoryTarget(memory, map));

  const sheridenReady =
    !monthOneTour ||
    (st.monthOnePhase === "at" &&
      (monthOneStop?.kind === "sheriden-lobby" ||
        monthOneStop?.kind === "sheriden-roof"));
  if (map.sheridenEntrance && sheridenReady) {
    list.push({
      kind: "sheriden",
      x: map.sheridenEntrance.x,
      y: map.sheridenEntrance.y,
      promptY: map.sheridenEntrance.y - 55,
      label: "Enter Sheriden",
      radius: 65,
    });
  }

  const mindoroDoorOpen =
    monthOneTour &&
    st.monthOnePhase === "at" &&
    monthOneStop?.kind === "mindoro-door";
  if (map.doors && (!monthOneTour || mindoroDoorOpen)) {
    for (const door of map.doors) {
      if (
        mindoroTour &&
        mindoroStop?.scene &&
        door.scene !== mindoroStop.scene
      ) {
        continue;
      }
      list.push({
        kind: "door",
        x: door.x,
        y: door.y,
        promptY: door.promptY ?? door.y - 55,
        label: door.label,
        radius: door.radius ?? 65,
        scene: door.scene,
      });
    }
  }

  if (map.bike) {
    const parked = g.bike || map.bike;
    list.push({
      kind: "bike",
      x: g.riding ? g.x : parked.x,
      y: g.riding ? g.y : parked.y,
      promptY: g.riding ? g.y - 76 : parked.y - 34,
      label: g.riding ? "Dismount" : "Ride",
      radius: 60,
    });
  }

  const mindoroStoryExit =
    map.exit &&
    MINDORO_SCENES.includes(scene) &&
    st.monthOnePhase !== "done" &&
    g.mindoroExitReady &&
    (st.mindoroPhase === "done" || Boolean(st.mindoroTravelTo));
  if (mindoroStoryExit) {
    const destination = st.mindoroPhase === "done" ? 1 : st.mindoroTravelTo;
    const place =
      destination === 1
        ? "Month 1"
        : (mapForScene(destination).title || "Next Stop").split(": ").slice(-1)[0];
    list.push({
      kind: "exit",
      x: map.exit.x,
      y: map.exit.y,
      promptY: map.exit.y - 78,
      label: `Exit to ${place}`,
      destination,
      radius: 58,
      mindoroExit: true,
    });
  }

  if (
    map.exit &&
    !mindoroStoryExit &&
    !prologueTour &&
    !monthOneTour &&
    !baguioTour &&
    !(
      MINDORO_SCENES.includes(scene) &&
      st.mindoroPhase !== "idle" &&
      st.monthOnePhase !== "done"
    )
  ) {
    const goToCityView =
      scene === "sheriden-lobby" && st.monthOnePhase !== "done";
    list.push({
      kind: "exit",
      x: map.exit.x,
      y: map.exit.y,
      promptY: map.exit.y - 78,
      label: goToCityView
        ? "Go to City View"
        : map.exitLabel || "Back to Hub",
      destination: map.returnScene ?? "hub",
      radius: 58,
    });
  }
  return list;
}

function findNear(map, scene, st, g) {
  let best = null;
  let bestDist = Infinity;
  for (const t of getTargets(map, scene, st, g)) {
    const dist = targetDistance(t, g.x, g.y);
    if (dist < t.radius && dist < bestDist) {
      best = t;
      bestDist = dist;
    }
  }
  return best;
}

function interactWith(target, st, g) {
  if (target.kind === "npc") {
    st.startDialogue({
      speaker: "Tom",
      lines: INTRO_LINES,
      after: "startTour",
    });
  } else if (target.kind === "portal") {
    const stage = STAGES.find((s) => s.id === target.stageId);
    if (stage.id === 0 && st.tourStage === "at-prologue") {
      st.startDialogue({
        speaker: "Tom",
        lines: FINAL_LINES,
        after: "enterPrologue",
      });
    } else if (isStageUnlocked(stage)) {
      if (stage.id === 1 || stage.id === 2) st.setTourStage("done");
      st.setScene(stage.id);
    } else {
      st.startDialogue({
        speaker: "A locked gate",
        lines: [
          `${stage.title.split(":")[0]} isn't open yet.`,
          `This gate opens on ${formatUnlockDate(stage.unlockDate)}.`,
          "Come back then — I'll be waiting right here.",
        ],
      });
    }
  } else if (target.kind === "shop") {
    let lines =
      SHOP_LINES[target.name] || ["Come in, come in. Everything must go."];
    if (target.name === "BOS COFFEE" && st.tourStage === "at-coffee") {
      lines = TOUR_LINES["BOS COFFEE"];
      st.setTourStage("lead-pasalubong");
    } else if (
      target.name === "PASALUBONG" &&
      st.tourStage === "at-pasalubong"
    ) {
      lines = TOUR_LINES.PASALUBONG;
      st.setTourStage("lead-souvenirs");
    } else if (
      target.name === "SOUVENIRS" &&
      st.tourStage === "at-souvenirs"
    ) {
      lines = TOUR_LINES.SOUVENIRS;
      st.setTourStage("lead-prologue");
    }
    st.startDialogue({
      speaker: target.name,
      lines,
      afterMemory: target.memory || null,
    });
  } else if (target.kind === "sheriden") {
    g.sheridenReturn = {
      x: g.x,
      y: g.y,
      dir: g.dir,
      bike: g.bike && { ...g.bike },
      tom: g.tom && { ...g.tom },
    };
    const stop = MONTH_ONE_TOUR[st.monthOneStep];
    if (
      st.scene === 1 &&
      st.monthOnePhase === "at" &&
      (stop?.kind === "sheriden-lobby" || stop?.kind === "sheriden-roof")
    ) {
      st.startDialogue({
        speaker: "Tom",
        lines: SHERIDEN_ENTRY_LINES[stop.kind] || [],
        after:
          stop.kind === "sheriden-lobby"
            ? "enterSheridenLobby"
            : "enterSheridenRoof",
      });
    } else {
      st.setChoosingSheriden(true);
    }
  } else if (target.kind === "door") {
    if (
      st.scene === 1 &&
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
  } else if (target.kind === "bike") {
    g.riding = !g.riding;
    if (!g.riding) {
      const side = g.dir === "left" ? 22 : g.dir === "right" ? -22 : 12;
      g.bike = { x: g.x + side, y: g.y + 10, dir: g.dir };
    }
  } else if (target.kind === "memory") {
    if (st.scene === 0 && st.prologuePhase === "at") {
      const last = st.prologueStep >= PROLOGUE_MEMORIES.length - 1;
      if (last) st.queueContinuePrompt();
      st.setPrologueProgress(
        last ? st.prologueStep : st.prologueStep + 1,
        last ? "done" : "lead",
      );
      st.startDialogue({
        speaker: "Tom",
        lines: PROLOGUE_TOUR_LINES[target.memory.id] || [
          { speaker: "Tom", text: "Look at this one, babe." },
        ],
        afterMemory: target.memory,
      });
    } else if (
      (st.scene === "sheriden-lobby" || st.scene === "sheriden-roof") &&
      st.monthOnePhase !== "done"
    ) {
      if (!st.sheridenMemoryDone) {
        st.markSheridenMemoryDone();
        g.sheridenPath = (SHERIDEN_EXIT_PATHS[st.scene] || []).map(
          (point) => ({ ...point }),
        );
        g.sheridenPathIndex = 0;
      }
      st.startDialogue({
        speaker: "Tom",
        lines: SHERIDEN_ROOM_LINES[st.scene] || [],
        afterMemory: target.memory,
      });
    } else if (st.scene === 1 && st.monthOnePhase === "at") {
      const stop = MONTH_ONE_TOUR[st.monthOneStep];
      if (stop?.memoryId === target.memory.id) {
        const last = st.monthOneStep >= MONTH_ONE_TOUR.length - 1;
        if (last) st.queueMonthOneClosing();
        st.setMonthOneProgress(
          last ? st.monthOneStep : st.monthOneStep + 1,
          last ? "done" : "lead",
        );
        st.startDialogue({
          speaker: "Tom",
          lines: MONTH_ONE_TOUR_LINES[target.memory.id] || [
            { speaker: "Tom", text: "I remember this, babe." },
          ],
          ...(target.memory.scene
            ? { after: `enter:${target.memory.scene}` }
            : { afterMemory: target.memory }),
        });
      } else {
        st.openMemory(target.memory);
      }
    } else if (st.scene === "baguio-trip" && st.baguioPhase === "at") {
      const stop = BAGUIO_TOUR[st.baguioStep];
      if (stop?.memoryId === target.memory.id) {
        const last = st.baguioStep >= BAGUIO_TOUR.length - 1;
        st.setBaguioProgress(
          last ? st.baguioStep : st.baguioStep + 1,
          last ? "done" : "lead",
        );
      }
      st.openMemory(target.memory);
    } else if (MINDORO_SCENES.includes(st.scene) && st.mindoroPhase === "at") {
      const stop = MINDORO_TOUR[st.mindoroStep];
      let nextScene = null;
      if (stop?.memoryId === target.memory.id) {
        const last = st.mindoroStep >= MINDORO_TOUR.length - 1;
        const nextStop = MINDORO_TOUR[st.mindoroStep + 1];
        nextScene = !last && nextStop?.scene !== st.scene ? nextStop.scene : null;
        st.setMindoroProgress(
          last ? st.mindoroStep : st.mindoroStep + 1,
          last ? "done" : nextStop?.scene === st.scene ? "lead" : "at",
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
        ...(nextScene ? { after: `mindoroTravel:${nextScene}` } : {}),
        afterMemory: target.memory,
      });
    } else if (st.scene === 2 && st.monthTwoPhase === "at") {
      const stop = MONTH_TWO_TOUR[st.monthTwoStep];
      if (stop?.memoryId === target.memory.id) {
        const last = st.monthTwoStep >= MONTH_TWO_TOUR.length - 1;
        if (last) st.queueMonthTwoClosing();
        st.setMonthTwoProgress(
          last ? st.monthTwoStep : st.monthTwoStep + 1,
          last ? "done" : "lead",
        );
        st.startDialogue({
          speaker: "Tom",
          lines: target.memory.lines?.length
            ? target.memory.lines
            : [{ speaker: "Tom", text: "I remember this, babe." }],
          ...(target.memory.scene
            ? { after: `enter:${target.memory.scene}` }
            : { afterMemory: target.memory }),
        });
      } else {
        st.openMemory(target.memory);
      }
    } else if (target.memory.scene) {
      st.startDialogue({
        speaker: "Tom",
        lines: target.memory.lines?.length
          ? target.memory.lines
          : MONTH_ONE_TOUR_LINES[target.memory.id] || [
            { speaker: "Tom", text: "I remember this, babe." },
          ],
        after: `enter:${target.memory.scene}`,
      });
    } else if (target.memory.lines?.length) {
      st.startDialogue({
        speaker: "Tom",
        lines: target.memory.lines,
        afterMemory: target.memory,
      });
    } else {
      st.openMemory(target.memory);
    }
  } else if (target.kind === "exit") {
    if (target.mindoroExit) {
      st.setMindoroTravelTo(null);
      if (target.destination === 1) {
        g.baguioReturn = true;
        st.setScene(1);
      } else if (target.destination) {
        st.setScene(target.destination);
      }
      return;
    }
    if (st.scene === "sheriden-lobby" && st.monthOnePhase !== "done") {
      st.setMonthOneProgress(MONTH_ONE_STEP.roof, "at");
      st.setScene("sheriden-roof");
      return;
    }
    if (st.scene === "sheriden-roof" && st.monthOnePhase !== "done") {
      st.setMonthOneProgress(MONTH_ONE_STEP.mindoroDoor, "lead");
    }
    st.setScene(target.destination);
  }
}

export default function GameCanvas() {
  const canvasRef = useRef(null);
  const scene = useGame((s) => s.scene);
  const sceneRef = useRef(scene);
  const isTouchRef = useRef(false);
  const gameRef = useRef({
    x: 640,
    y: 460,
    dir: "up",
    moving: false,
    near: null,
    trail: [],
    camX: 0,
    riding: false,
    bike: null,
    sheridenReturn: null,
    tom: null,
    tomPath: null,
    tomStep: 0,
    tourStage: "meet",
    prologueStep: -1,
    prologuePhase: "idle",
    prologuePath: null,
    prologuePathIndex: 0,
    monthOneStep: -1,
    monthOnePhase: "idle",
    monthOnePath: null,
    monthOnePathIndex: 0,
    monthTwoStep: -1,
    monthTwoPhase: "idle",
    monthTwoPath: null,
    monthTwoPathIndex: 0,
    autoRide: null,
    sundoRideReady: false,
    baguioStep: -1,
    baguioPhase: "idle",
    baguioPath: null,
    baguioPathIndex: 0,
    mindoroStep: -1,
    mindoroPhase: "idle",
    mindoroPath: null,
    mindoroPathIndex: 0,
    mindoroTravelPath: null,
    mindoroTravelIndex: 0,
    mindoroExitReady: false,
    baguioReturn: false,
    sheridenPath: null,
    sheridenPathIndex: 0,
  });

  useEffect(() => {
    sceneRef.current = scene;
    const g = gameRef.current;
    const map = mapForScene(scene);
    const returning = scene === 1 && g.sheridenReturn;
    g.x = returning ? returning.x : map.spawn.x;
    g.y = returning ? returning.y : map.spawn.y;
    g.dir = returning ? returning.dir : "up";
    g.moving = false;
    g.near = null;
    g.trail = [];
    g.riding = false;
    g.bike = returning ? returning.bike : map.bike ? { ...map.bike } : null;
    const returnTom = returning?.tom;
    g.tom = returnTom
      ? { ...returnTom }
      : map.npc
        ? { x: map.npc.x, y: map.npc.y, dir: "down", moving: false }
        : null;
    g.tourStage = useGame.getState().tourStage;
    if (
      scene === "hub" &&
      g.tourStage === "at-prologue" &&
      useGame.getState().prologuePhase === "done"
    ) {
      const monthOne = STAGES.find((stage) => stage.id === 1);
      if (monthOne && isStageUnlocked(monthOne)) {
        useGame.getState().setTourStage("lead-month-one");
        g.tourStage = "lead-month-one";
      } else {
        useGame.getState().setTourStage("done");
        g.tourStage = "done";
      }
    }
    g.tomPath = TOM_PATHS[g.tourStage]
      ? TOM_PATHS[g.tourStage].map((point) => ({ ...point }))
      : null;
    g.tomStep = 0;
    g.prologueStep = -1;
    g.prologuePhase = "idle";
    g.prologuePath = null;
    g.prologuePathIndex = 0;
    if (scene === 0) {
      let prologue = useGame.getState();
      if (prologue.prologuePhase === "idle" && prologue.storyMode) {
        prologue.startPrologueTour();
        prologue = useGame.getState();
      }
      if (prologue.prologuePhase === "lead") {
        g.tom = { ...PROLOGUE_ENTRY, dir: "up", moving: false };
      } else if (prologue.prologuePhase === "at") {
        const memory = PROLOGUE_MEMORIES[prologue.prologueStep];
        const stop =
          PROLOGUE_PATHS[memory?.id]?.at(-1) || PROLOGUE_ENTRY;
        g.tom = { x: stop.x, y: stop.y, dir: "down", moving: false };
      } else {
        g.tom = null;
      }
    }
    g.monthOneStep = -1;
    g.monthOnePhase = "idle";
    g.monthOnePath = null;
    g.monthOnePathIndex = 0;
    g.monthTwoStep = -1;
    g.monthTwoPhase = "idle";
    g.monthTwoPath = null;
    g.monthTwoPathIndex = 0;
    g.autoRide = null;
    g.sundoRideReady = false;
    g.baguioStep = -1;
    g.baguioPhase = "idle";
    g.baguioPath = null;
    g.baguioPathIndex = 0;
    if (scene === "baguio-trip") {
      let baguio = useGame.getState();
      if (baguio.storyMode && baguio.monthOnePhase !== "done") {
        baguio.startBaguioTour();
        baguio = useGame.getState();
      }
      g.tom =
        baguio.baguioPhase === "lead" || baguio.baguioPhase === "at"
          ? { ...BAGUIO_ENTRY, dir: "down", moving: false }
          : null;
    }
    g.mindoroStep = -1;
    g.mindoroPhase = "idle";
    g.mindoroPath = null;
    g.mindoroPathIndex = 0;
    g.mindoroTravelPath = null;
    g.mindoroTravelIndex = 0;
    g.mindoroExitReady = false;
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
      if (stop?.scene === scene && mindoro.mindoroPhase !== "done") {
        // Tom leads Micah from the room entrance to this memory.
        mindoro.setMindoroProgress(mindoro.mindoroStep, "lead");
        g.tom = {
          ...(stop.path?.[0] || stop.tom),
          dir: "down",
          moving: false,
        };
      } else if (scene === "mindoro-terminal" && mindoro.mindoroPhase !== "done") {
        // Tom waits by the only open ferry door.
        mindoro.setMindoroProgress(mindoro.mindoroStep, "at");
        const door = map.doors?.find((item) => item.scene === stop?.scene);
        g.tom = door
          ? { x: door.x, y: door.y + 42, dir: "down", moving: false }
          : null;
      } else {
        g.tom = null;
      }
    }
    if (scene === 1) {
      useGame.setState({ monthOneInvited: false });
      let monthOne = useGame.getState();
      if (monthOne.monthOnePhase === "idle" && monthOne.storyMode) {
        monthOne.startMonthOneTour();
        monthOne = useGame.getState();
      }
      if (
        !returnTom &&
        (monthOne.monthOnePhase === "lead" ||
          monthOne.monthOnePhase === "at")
      ) {
        const stop = MONTH_ONE_TOUR[monthOne.monthOneStep];
        const pathStart = MONTH_ONE_PATHS[monthOne.monthOneStep]?.[0];
        if (g.baguioReturn && pathStart) {
          // Resume Tom at the start of the next walk so the return from
          // Baguio does not make him backtrack.
          g.tom = { ...pathStart, dir: "down", moving: false };
        } else if (monthOne.monthOneStep === 0 || !stop?.tom) {
          g.tom = { ...MONTH_ONE_ENTRY, dir: "down", moving: false };
        } else {
          g.tom = { ...stop.tom, dir: "down", moving: false };
        }
      } else if (monthOne.monthOnePhase === "done" && !returnTom) {
        g.tom = null;
      }
      g.baguioReturn = false;
    }
    if (scene === 2) {
      let monthTwo = useGame.getState();
      if (monthTwo.monthTwoPhase === "idle" && monthTwo.storyMode) {
        monthTwo.startMonthTwoTour();
        monthTwo = useGame.getState();
      }
      if (monthTwo.monthTwoPhase === "lead" || monthTwo.monthTwoPhase === "at") {
        const stop = MONTH_TWO_TOUR[monthTwo.monthTwoStep];
        if (monthTwo.monthTwoPhase === "at" && stop) {
          g.tom = { ...stop.tom, dir: "down", moving: false };
        } else {
          g.tom = {
            ...(stop?.path?.[0] || stop?.tom || { x: 480, y: 460 }),
            dir: "down",
            moving: false,
          };
        }
      } else {
        g.tom = null;
      }
    }
    g.sheridenPath = null;
    g.sheridenPathIndex = 0;
    const sheridenGuide = SHERIDEN_GUIDES[scene];
    if (sheridenGuide) {
      useGame.getState().resetSheridenMemoryDone();
      g.tom = {
        x: sheridenGuide.start.x,
        y: sheridenGuide.start.y,
        dir: "down",
        moving: false,
      };
      g.sheridenPath = sheridenGuide.path.map((point) => ({ ...point }));
    }
    if (scene !== "sheriden-lobby" && scene !== "sheriden-roof") g.sheridenReturn = null;
    const maxCam = (map.width || WORLD_W) - WORLD_W;
    g.camX = Math.max(0, Math.min(maxCam, g.x - WORLD_W / 2));
    if (useGame.getState().recruited) fillTrailBehind(g);
    clearKeys();
  }, [scene]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WORLD_W * dpr;
    canvas.height = WORLD_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    isTouchRef.current = window.matchMedia("(pointer: coarse)").matches;

    const onKeyDown = (e) => {
      if (MOVE_CODES.has(e.code)) {
        e.preventDefault();
        setKey(e.code, true);
      }
      if (e.code === "KeyE") {
        e.preventDefault();
        if (!e.repeat) pressInteract();
      } else if (ACTION_CODES.has(e.code)) {
        const onButton =
          e.target instanceof HTMLElement && e.target.closest("button");
        if (!onButton) {
          e.preventDefault();
          if (!e.repeat) pressInteract();
        }
      }
    };
    const onKeyUp = (e) => {
      if (MOVE_CODES.has(e.code)) setKey(e.code, false);
    };
    const onBlur = () => clearKeys();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);

    let rafId;
    let last = performance.now();

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const g = gameRef.current;
      let st = useGame.getState();

      if (
        consumeInteract() &&
        st.started &&
        !st.choosingSheriden &&
        !st.storyModePrompt &&
        !st.storyStartPrompt &&
        !st.monthOneClosing &&
        !st.monthTwoClosing &&
        !g.autoRide &&
        !st.monthOnePrompt
      ) {
        if (st.modal) st.closeModal();
        else if (st.dialogue) st.advanceDialogue();
        else if (g.near) interactWith(g.near, st, g);
      }

      st = useGame.getState();
      const paused =
        !st.started ||
        Boolean(
          st.dialogue ||
          st.modal ||
          st.choosingSheriden ||
          st.storyModePrompt ||
          st.storyStartPrompt ||
          st.monthOneClosing ||
          st.monthTwoClosing ||
          st.monthOnePrompt,
        );
      const sceneNow = sceneRef.current;
      const map = mapForScene(sceneNow);

      if (!paused) {
        if (map.cinematic) clearKeys();
        if (g.autoRide) {
          clearKeys();
          g.moving = false;
          const ride = g.autoRide;
          const target = ride.path[ride.index];
          if (!target) {
            const rideStep = ride.step;
            g.autoRide = null;
            g.riding = false;
            if (rideStep === 5) {
              g.bike = { x: g.x - 70, y: g.y - 12, dir: "right" };
            } else {
              g.bike = { x: g.x + 46, y: g.y + 12, dir: "left" };
            }
            g.tom = { x: g.x - 24, y: g.y + 4, dir: "left", moving: false };
            useGame.getState().setMonthOneProgress(rideStep, "at");
          } else {
            const rdx = target.x - g.x;
            const rdy = target.y - g.y;
            const dist = Math.hypot(rdx, rdy);
            const step = AUTO_RIDE_SPEED * dt;
            if (dist <= step) {
              g.x = target.x;
              g.y = target.y;
              ride.index += 1;
            } else {
              g.x += (rdx / dist) * step;
              g.y += (rdy / dist) * step;
              g.dir =
                Math.abs(rdx) > Math.abs(rdy)
                  ? rdx > 0
                    ? "right"
                    : "left"
                  : rdy > 0
                    ? "down"
                    : "up";
            }
          }
        } else {
          const { dx, dy } = moveVector();
          g.moving = dx !== 0 || dy !== 0;
          if (g.moving) {
            if (Math.abs(dx) > Math.abs(dy)) g.dir = dx > 0 ? "right" : "left";
            else if (dy !== 0) g.dir = dy > 0 ? "down" : "up";

            const step = SPEED * (g.riding ? 1.65 : 1) * dt;
            const solids =
              !st.recruited && map.npc
                ? map.solids.concat({
                  x: map.npc.x - 12,
                  y: map.npc.y - 20,
                  w: 24,
                  h: 40,
                })
                : map.solids;
            const nx = g.x + dx * step;
            if (!blocked(nx, g.y, solids)) g.x = nx;
            const ny = g.y + dy * step;
            if (!blocked(g.x, ny, solids)) g.y = ny;
          }

          if (st.recruited) {
            if (g.trail.length === 0) fillTrailBehind(g);
            g.trail.unshift({ x: g.x, y: g.y, dir: g.dir });
            if (g.trail.length > 21) g.trail.length = 21;
          }
        }

        if (sceneNow === "hub") {
          if (st.tourStage !== g.tourStage) {
            g.tourStage = st.tourStage;
            g.tomStep = 0;
            g.tomPath = TOM_PATHS[st.tourStage]
              ? TOM_PATHS[st.tourStage].map((point) => ({ ...point }))
              : null;
          }
          if (g.tom && g.tomPath && g.tomStep < g.tomPath.length) {
            const target = g.tomPath[g.tomStep];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.tomStep += 1;
              g.tom.moving = false;
              if (g.tomStep >= g.tomPath.length) {
                g.tomPath = null;
                const next = NEXT_TOUR_STAGE[st.tourStage];
                if (next) useGame.getState().setTourStage(next);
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
          }
        }

        if (sceneNow === 0) {
          if (
            st.prologuePhase !== g.prologuePhase ||
            st.prologueStep !== g.prologueStep
          ) {
            g.prologuePhase = st.prologuePhase;
            g.prologueStep = st.prologueStep;
            g.prologuePath = null;
            g.prologuePathIndex = 0;
            if (st.prologuePhase === "lead") {
              const memory = PROLOGUE_MEMORIES[st.prologueStep];
              g.prologuePath = (PROLOGUE_PATHS[memory?.id] || []).map(
                (point) => ({ ...point }),
              );
            }
          }
          if (
            g.tom &&
            st.prologuePhase === "lead" &&
            g.prologuePath &&
            g.prologuePathIndex < g.prologuePath.length
          ) {
            const target = g.prologuePath[g.prologuePathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.prologuePathIndex += 1;
              g.tom.moving = false;
              if (g.prologuePathIndex >= g.prologuePath.length) {
                g.prologuePath = null;
                useGame
                  .getState()
                  .setPrologueProgress(st.prologueStep, "at");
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
          }
        }

        if (sceneNow === 1) {
          if (
            st.monthOnePhase !== g.monthOnePhase ||
            st.monthOneStep !== g.monthOneStep
          ) {
            g.monthOnePhase = st.monthOnePhase;
            g.monthOneStep = st.monthOneStep;
            g.monthOnePath = null;
            g.monthOnePathIndex = 0;
            g.autoRide = null;
            g.sundoRideReady = false;
            if (st.monthOnePhase === "lead") {
              if (
                st.storyMode &&
                st.monthOneStep === MONTH_ONE_STEP.flowers
              ) {
                // First sundo -> the flowers/Sheriden area: a short automatic ride.
                g.autoRide = {
                  path: SUNDO_RIDE_PATH.map((point) => ({ ...point })),
                  index: 0,
                  step: MONTH_ONE_STEP.flowers,
                };
                g.riding = true;
                g.moving = false;
                g.x = SUNDO_RIDE_START.x;
                g.y = SUNDO_RIDE_START.y;
                g.dir = "left";
                g.trail = [];
              } else {
                if (
                  st.storyMode &&
                  st.monthOneStep === MONTH_ONE_STEP.sundo
                ) {
                  // Before the first sundo, go to Tom's house for his motorcycle.
                  g.riding = false;
                  g.bike = map.bike ? { ...map.bike } : g.bike;
                }
                g.monthOnePath = (MONTH_ONE_PATHS[st.monthOneStep] || []).map(
                  (point) => ({ ...point }),
                );
                if (g.monthOnePath.length === 0) {
                  useGame
                    .getState()
                    .setMonthOneProgress(st.monthOneStep, "at");
                }
              }
            }
          }
          if (
            g.tom &&
            st.monthOnePhase === "lead" &&
            g.monthOnePath &&
            g.monthOnePathIndex < g.monthOnePath.length
          ) {
            const target = g.monthOnePath[g.monthOnePathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.monthOnePathIndex += 1;
              g.tom.moving = false;
              if (g.monthOnePathIndex >= g.monthOnePath.length) {
                g.monthOnePath = null;
                if (
                  st.storyMode &&
                  st.monthOneStep === MONTH_ONE_STEP.sundo
                ) {
                  g.sundoRideReady = true;
                } else {
                  useGame
                    .getState()
                    .setMonthOneProgress(st.monthOneStep, "at");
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
          }
        }

        if (sceneNow === 2) {
          if (
            st.monthTwoPhase !== g.monthTwoPhase ||
            st.monthTwoStep !== g.monthTwoStep
          ) {
            g.monthTwoPhase = st.monthTwoPhase;
            g.monthTwoStep = st.monthTwoStep;
            g.monthTwoPath = null;
            g.monthTwoPathIndex = 0;
            if (st.monthTwoPhase === "lead") {
              g.monthTwoPath = (MONTH_TWO_TOUR[st.monthTwoStep]?.path || []).map(
                (point) => ({ ...point }),
              );
              if (g.monthTwoPath.length === 0) {
                useGame
                  .getState()
                  .setMonthTwoProgress(st.monthTwoStep, "at");
              }
            }
          }
          if (
            g.tom &&
            st.monthTwoPhase === "lead" &&
            g.monthTwoPath &&
            g.monthTwoPathIndex < g.monthTwoPath.length
          ) {
            const target = g.monthTwoPath[g.monthTwoPathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.monthTwoPathIndex += 1;
              g.tom.moving = false;
              if (g.monthTwoPathIndex >= g.monthTwoPath.length) {
                g.monthTwoPath = null;
                useGame
                  .getState()
                  .setMonthTwoProgress(st.monthTwoStep, "at");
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
          } else if (g.tom && st.monthTwoPhase === "at") {
            const stop = MONTH_TWO_TOUR[st.monthTwoStep];
            if (stop) {
              g.tom.x = stop.tom.x;
              g.tom.y = stop.tom.y;
            }
          }
        }

        if (sceneNow === "baguio-trip") {
          if (
            st.baguioPhase !== g.baguioPhase ||
            st.baguioStep !== g.baguioStep
          ) {
            g.baguioPhase = st.baguioPhase;
            g.baguioStep = st.baguioStep;
            g.baguioPath = null;
            g.baguioPathIndex = 0;
            if (st.baguioPhase === "lead") {
              g.baguioPath = (BAGUIO_TOUR[st.baguioStep]?.path || []).map(
                (point) => ({ ...point }),
              );
              if (g.baguioPath.length === 0) {
                useGame.getState().setBaguioProgress(st.baguioStep, "at");
              }
            } else if (st.baguioPhase === "done") {
              // The trip ends as soon as the last memory is closed; Tom does
              // not walk off to the exit first.
              g.baguioReturn = true;
              useGame.getState().setScene(1);
            }
          }
          if (
            g.tom &&
            g.baguioPath &&
            g.baguioPathIndex < g.baguioPath.length
          ) {
            const target = g.baguioPath[g.baguioPathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.baguioPathIndex += 1;
              g.tom.moving = false;
              if (g.baguioPathIndex >= g.baguioPath.length) {
                g.baguioPath = null;
                useGame.getState().setBaguioProgress(st.baguioStep, "at");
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
          }
        }

        if (
          MINDORO_SCENES.includes(sceneNow) &&
          st.mindoroPhase !== "idle" &&
          st.monthOnePhase !== "done"
        ) {
          if (
            st.mindoroPhase !== g.mindoroPhase ||
            st.mindoroStep !== g.mindoroStep
          ) {
            g.mindoroPhase = st.mindoroPhase;
            g.mindoroStep = st.mindoroStep;
            g.mindoroPath = null;
            g.mindoroPathIndex = 0;
            g.mindoroExitReady = false;
            if (st.mindoroPhase === "lead") {
              g.mindoroPath = (MINDORO_TOUR[st.mindoroStep]?.path || []).map(
                (point) => ({ ...point }),
              );
            } else if (st.mindoroPhase === "done") {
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
                  // Wait by the exit door so Micah can walk out with Tom.
                  g.mindoroExitReady = true;
                  g.tom.dir = "up";
                } else if (st.mindoroPhase === "lead") {
                  // Tom waits at the memory until Micah interacts with it.
                  useGame
                    .getState()
                    .setMindoroProgress(st.mindoroStep, "at");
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

        if (
          st.mindoroTravelTo &&
          MINDORO_SCENES.includes(sceneNow) &&
          g.tom &&
          !g.mindoroExitReady
        ) {
          if (!g.mindoroTravelPath) {
            g.mindoroTravelPath = [{ x: 480, y: 505 }];
            g.mindoroTravelIndex = 0;
          }
          const target = g.mindoroTravelPath[g.mindoroTravelIndex];
          const dx = target.x - g.tom.x;
          const dy = target.y - g.tom.y;
          const dist = Math.hypot(dx, dy);
          const step = TOM_SPEED * dt;
          if (dist <= step) {
            g.tom.x = target.x;
            g.tom.y = target.y;
            g.mindoroTravelIndex += 1;
            g.tom.moving = false;
            if (g.mindoroTravelIndex >= g.mindoroTravelPath.length) {
              g.mindoroTravelPath = null;
              g.mindoroTravelIndex = 0;
              g.mindoroExitReady = true;
              g.tom.dir = "up";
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
        }

        if (
          MINDORO_SCENES.includes(sceneNow) &&
          st.mindoroPhase === "done" &&
          st.monthOnePhase !== "done" &&
          !g.tom
        ) {
          // Left mid walk-out: finish the trip without Tom.
          g.baguioReturn = true;
          useGame.getState().setScene(1);
        }

        if (
          g.sundoRideReady &&
          g.tom &&
          !g.autoRide &&
          Math.hypot(g.x - g.tom.x, g.y - g.tom.y) < 120
        ) {
          g.sundoRideReady = false;
          g.autoRide = {
            path: HOUSE_RIDE_PATH.map((point) => ({ ...point })),
            index: 0,
            step: MONTH_ONE_STEP.sundo,
          };
          g.riding = true;
          g.moving = false;
          g.x = HOUSE_RIDE_START.x;
          g.y = HOUSE_RIDE_START.y;
          g.dir = "right";
          g.trail = [];
        }

        if (SHERIDEN_GUIDES[sceneNow] && g.tom) {
          if (
            g.sheridenPath &&
            g.sheridenPathIndex < g.sheridenPath.length
          ) {
            const target = g.sheridenPath[g.sheridenPathIndex];
            const dx = target.x - g.tom.x;
            const dy = target.y - g.tom.y;
            const dist = Math.hypot(dx, dy);
            const step = TOM_SPEED * dt;
            if (dist <= step) {
              g.tom.x = target.x;
              g.tom.y = target.y;
              g.sheridenPathIndex += 1;
              g.tom.moving = false;
              if (g.sheridenPathIndex >= g.sheridenPath.length) {
                g.sheridenPath = null;
                // Once the room memory is read, Tom heads for the exit and
                // the story continues automatically so it cannot stall here.
                if (st.sheridenMemoryDone && st.monthOnePhase !== "done") {
                  if (sceneNow === "sheriden-lobby") {
                    useGame
                      .getState()
                      .setMonthOneProgress(MONTH_ONE_STEP.roof, "at");
                    useGame.getState().setScene("sheriden-roof");
                  } else if (sceneNow === "sheriden-roof") {
                    useGame
                      .getState()
                      .setMonthOneProgress(MONTH_ONE_STEP.mindoroDoor, "lead");
                    useGame.getState().setScene(1);
                  }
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
          }
        }

        g.near = g.autoRide ? null : findNear(map, sceneNow, st, g);

        const maxCam = (map.width || WORLD_W) - WORLD_W;
        const targetCam = Math.max(0, Math.min(maxCam, g.x - WORLD_W / 2));
        g.camX += (targetCam - g.camX) * Math.min(1, dt * 8);
      } else {
        g.moving = false;
        clearKeys();
      }

      ctx.clearRect(0, 0, WORLD_W, WORLD_H);
      ctx.save();
      ctx.translate(-Math.round(g.camX), 0);

      drawWorld(ctx, sceneNow, map);
      const monthOneTourActive =
        sceneNow === 1 &&
        (st.monthOnePhase === "lead" || st.monthOnePhase === "at");
      const baguioTourActive =
        sceneNow === "baguio-trip" &&
        (st.baguioPhase === "lead" || st.baguioPhase === "at");
      const monthOneStop = monthOneTourActive
        ? MONTH_ONE_TOUR[st.monthOneStep]
        : null;
      const monthTwoTourActive =
        sceneNow === 2 &&
        (st.monthTwoPhase === "lead" || st.monthTwoPhase === "at");
      const monthTwoStop = monthTwoTourActive
        ? MONTH_TWO_TOUR[st.monthTwoStep]
        : null;
      const baguioStop = baguioTourActive ? BAGUIO_TOUR[st.baguioStep] : null;
      const mindoroTourActive =
        MINDORO_SCENES.includes(sceneNow) &&
        st.mindoroPhase !== "idle" &&
        st.monthOnePhase !== "done";
      const mindoroStop = mindoroTourActive
        ? MINDORO_TOUR[st.mindoroStep]
        : null;
      const sheridenReady =
        !monthOneTourActive ||
        (st.monthOnePhase === "at" &&
          (monthOneStop?.kind === "sheriden-lobby" ||
            monthOneStop?.kind === "sheriden-roof"));
      if (
        map.sheridenEntrance &&
        sheridenReady &&
        g.near?.kind !== "sheriden"
      ) {
        drawBubble(ctx, map.sheridenEntrance.x, map.sheridenEntrance.y, now);
      }
      if (
        map.doors &&
        (!monthOneTourActive ||
          (st.monthOnePhase === "at" && monthOneStop?.kind === "mindoro-door"))
      ) {
        for (const door of map.doors) {
          if (
            mindoroTourActive &&
            mindoroStop?.scene &&
            door.scene !== mindoroStop.scene
          ) {
            continue;
          }
          if (g.near?.kind !== "door" || g.near.scene !== door.scene) {
            drawBubble(ctx, door.x, door.y, now);
          }
        }
      }
      const stage = sceneNow === "hub" ? null : STAGES.find((s) => s.id === sceneNow);
      const prologueTourActive =
        sceneNow === 0 &&
        (st.prologuePhase === "lead" || st.prologuePhase === "at");
      for (const shop of map.props || []) {
        if (shop.type !== "shop" && shop.type !== "bos-coffee") continue;
        if (!shopReady(shop, st.tourStage)) continue;
        if (g.near?.kind === "shop" && g.near.name === shop.label) continue;
        drawBubble(ctx, shop.x + shop.w - 14, shop.y + 80, now);
      }
      if (sceneNow === "hub" && st.tourStage === "at-prologue") {
        const prologue = map.portals.find((portal) => portal.stageId === 0);
        if (prologue && g.near?.kind !== "portal") {
          drawBubble(ctx, prologue.x, prologue.y, now);
        }
      }

      const flowerMemory = sceneNow === 1 && MONTH_ONE_MEMORIES.find((memory) => memory.id === "mem-1-flowers");
      if (flowerMemory) drawFlowerMemory(ctx, flowerMemory);

      const visibleMemories = prologueTourActive
        ? st.prologuePhase === "at" && PROLOGUE_MEMORIES[st.prologueStep]
          ? [PROLOGUE_MEMORIES[st.prologueStep]]
          : []
        : monthOneTourActive
          ? st.monthOnePhase === "at" && monthOneStop?.memoryId
            ? [
              MONTH_ONE_MEMORIES.find(
                (memory) => memory.id === monthOneStop.memoryId,
              ),
            ].filter(Boolean)
            : []
          : monthTwoTourActive
            ? st.monthTwoPhase === "at" && monthTwoStop?.memoryId
              ? (map.memories || stage?.memories || []).filter(
                (memory) => memory.id === monthTwoStop.memoryId,
              )
              : []
            : baguioTourActive
              ? st.baguioPhase === "at" && baguioStop?.memoryId
                ? (map.memories || []).filter(
                  (memory) => memory.id === baguioStop.memoryId,
                )
                : []
                : mindoroTourActive
                ? st.mindoroPhase === "at" &&
                  mindoroStop?.memoryId &&
                  mindoroStop.scene === sceneNow
                  ? (map.memories || []).filter(
                    (memory) => memory.id === mindoroStop.memoryId,
                  )
                  : []
                : map.memories || stage?.memories || [];
      for (const memory of visibleMemories) {
        const target = memoryTarget(memory, map);
        if (memory.id === "mem-1-flowers") {
          if (g.near?.memory?.id !== memory.id) drawBubble(ctx, memory.x, memory.y - 30, now);
        } else if (target.landmark) {
          if (g.near?.memory?.id !== memory.id) {
            drawBubble(ctx, target.landmark.x + target.landmark.w - 14, target.landmark.y + 80, now);
          }
        } else {
          drawOrb(ctx, memory, now);
        }
      }

      if (map.bike) {
        if (g.riding) drawBike(ctx, g.x, g.y, g.dir, now);
        else if (g.bike) drawBike(ctx, g.bike.x, g.bike.y, g.bike.dir, now);
      }

      if (sceneNow === "hub" && !st.recruited) {
        drawCharacter(ctx, map.npc.x, map.npc.y, "down", TOM_LOOK, now, false);
        if (g.near?.kind !== "npc") drawBubble(ctx, map.npc.x, map.npc.y, now);
      }

      const showingLeader =
        (sceneNow === "hub" &&
          st.tourStage !== "meet" &&
          st.tourStage !== "done") ||
        prologueTourActive ||
        monthOneTourActive ||
        monthTwoTourActive ||
        (MINDORO_SCENES.includes(sceneNow) && g.tom) ||
        baguioTourActive ||
        sceneNow === "sheriden-lobby" ||
        sceneNow === "sheriden-roof";

      if (showingLeader && g.tom && !g.riding) {
        drawCharacter(
          ctx,
          g.tom.x,
          g.tom.y,
          g.tom.dir,
          TOM_LOOK,
          now,
          g.tom.moving,
        );
      }

      if (st.recruited && !g.riding && !showingLeader && !map.cinematic) {
        const c = g.trail[Math.min(18, g.trail.length - 1)] || {
          x: g.x,
          y: g.y + 18,
          dir: g.dir,
        };
        let cx = c.x;
        let cy = c.y;
        if (Math.hypot(cx - g.x, cy - g.y) < 6) {
          const back = {
            up: [16, 20],
            down: [-16, -20],
            left: [20, 12],
            right: [-20, 12],
          }[g.dir];
          cx += back[0];
          cy += back[1];
        }
        drawCharacter(ctx, cx, cy, c.dir, TOM_LOOK, now, g.moving);
      }

      if (map.cinematic) {
        // Seated couple is drawn as part of the scene.
      } else if (g.riding) {
        const fx = g.dir === "right" ? 1 : g.dir === "left" ? -1 : 0;
        const fy = g.dir === "down" ? 1 : g.dir === "up" ? -1 : 0;
        drawCharacter(
          ctx,
          g.x + fx * 13,
          g.y + fy * 13 - 9,
          g.dir,
          TOM_LOOK,
          now,
          g.moving,
        );
        drawCharacter(
          ctx,
          g.x - fx * 11,
          g.y - fy * 11 - 9,
          g.dir,
          MICAH_LOOK,
          now,
          g.moving,
        );
      } else {
        drawCharacter(ctx, g.x, g.y, g.dir, MICAH_LOOK, now, g.moving);
      }

      const sundoRideReady =
        sceneNow === 1 &&
        st.monthOnePhase === "lead" &&
        st.monthOneStep === MONTH_ONE_STEP.sundo &&
        !g.riding;
      if (g.autoRide) {
        drawBubble(ctx, g.x, g.y, now);
      } else if (sundoRideReady) {
        const parked = g.bike || map.bike;
        if (parked) drawBubble(ctx, parked.x, parked.y, now);
      }

      if (!paused && g.near) {
        drawPrompt(
          ctx,
          g.near.x,
          g.near.promptY,
          g.near.label,
          isTouchRef.current,
          now,
        );
      }

      ctx.restore();

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      clearKeys();
    };
  }, []);

  return (
    <div className="relative aspect-[5/3] w-full overflow-hidden bg-[#1a1424]">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        aria-label="Our Little World game world"
        role="img"
      />
    </div>
  );
}
