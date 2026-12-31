import { create } from "zustand";
import { STAGES, isStageUnlocked, formatUnlockDate } from "@/data/stages";
import {
  MONTH_ONE_TOUR,
  MONTH_ONE_STEP,
  MONTH_TWO_TOUR,
  BAGUIO_TOUR,
  MINDORO_TOUR,
  MINDORO_SCENES,
} from "@/data/tours";

export const useGame = create((set, get) => ({
  started: false,
  storyModePrompt: false,
  storyStartPrompt: false,
  storyMode: true,
  scene: "hub",
  recruited: false,
  tourStage: "meet",
  prologueStep: 0,
  prologuePhase: "idle",
  monthOnePrompt: false,
  pendingContinuePrompt: false,
  monthOneInvited: false,
  monthOneStep: 0,
  monthOnePhase: "idle",
  monthTwoStep: 0,
  monthTwoPhase: "idle",
  monthTwoClosing: false,
  pendingMonthTwoClosing: false,
  monthOneClosing: false,
  pendingMonthOneClosing: false,
  baguioStep: 0,
  baguioPhase: "idle",
  mindoroStep: 0,
  mindoroPhase: "idle",
  mindoroTravelTo: null,
  musicOn: true,
  dialogue: null,
  modal: null,
  choosingSheriden: false,
  sheridenMemoryDone: false,

  startGame: () => set({ started: true, storyModePrompt: true, storyStartPrompt: false }),
  startStoryMode: () => {
    const monthOne = STAGES.find((stage) => stage.id === 1);
    const monthOneOpen = Boolean(monthOne && isStageUnlocked(monthOne));
    set({
      storyModePrompt: false,
      storyMode: true,
      storyStartPrompt: monthOneOpen,
    });
  },
  startStoryFromBeginning: () =>
    set({
      storyStartPrompt: false,
      storyMode: true,
      scene: "hub",
      recruited: false,
      tourStage: "meet",
      prologueStep: 0,
      prologuePhase: "idle",
      monthOneStep: 0,
      monthOnePhase: "idle",
      monthTwoStep: 0,
      monthTwoPhase: "idle",
      monthTwoClosing: false,
      pendingMonthTwoClosing: false,
      monthOneInvited: false,
      monthOnePrompt: false,
      pendingContinuePrompt: false,
      monthOneClosing: false,
      pendingMonthOneClosing: false,
      baguioStep: 0,
      baguioPhase: "idle",
      mindoroStep: 0,
      mindoroPhase: "idle",
      mindoroTravelTo: null,
      dialogue: null,
      modal: null,
      choosingSheriden: false,
      sheridenMemoryDone: false,
    }),
  startStoryAtMonthOne: () =>
    set({
      storyStartPrompt: false,
      storyMode: true,
      scene: "hub",
      recruited: true,
      tourStage: "lead-month-one",
      prologueStep: 0,
      prologuePhase: "done",
      monthOneStep: 0,
      monthOnePhase: "idle",
      monthTwoStep: 0,
      monthTwoPhase: "idle",
      monthTwoClosing: false,
      pendingMonthTwoClosing: false,
      monthOneInvited: true,
      monthOnePrompt: false,
      pendingContinuePrompt: false,
      monthOneClosing: false,
      pendingMonthOneClosing: false,
      baguioStep: 0,
      baguioPhase: "idle",
      mindoroStep: 0,
      mindoroPhase: "idle",
      mindoroTravelTo: null,
      dialogue: {
        speaker: "Tom",
        lines: [
          { speaker: "Tom", text: "Tara sa Month 1, babe. Balikan natin yung first month natin." },
          { speaker: "Micah", text: "Tara, babe. Lead the way, guide." },
        ],
        index: 0,
        after: null,
        afterMemory: null,
      },
      modal: null,
      choosingSheriden: false,
      sheridenMemoryDone: false,
    }),
  startStoryAtMonthTwo: () =>
    set({
      storyStartPrompt: false,
      storyMode: true,
      scene: "hub",
      recruited: true,
      tourStage: "lead-month-two",
      prologueStep: 0,
      prologuePhase: "done",
      monthOneStep: 0,
      monthOnePhase: "done",
      monthTwoStep: 0,
      monthTwoPhase: "idle",
      monthTwoClosing: false,
      pendingMonthTwoClosing: false,
      monthOneInvited: false,
      monthOnePrompt: false,
      pendingContinuePrompt: false,
      monthOneClosing: false,
      pendingMonthOneClosing: false,
      baguioStep: 0,
      baguioPhase: "done",
      mindoroStep: 0,
      mindoroPhase: "done",
      mindoroTravelTo: null,
      dialogue: {
        speaker: "Tom",
        lines: [
          { speaker: "Tom", text: "Babe, ang Month 2 natin ay short pero meaningful. Balikan natin ang bawat lugar na napuntahan natin." },
          { speaker: "Micah", text: "Tara, babe. Lead the way, guide." },
        ],
        index: 0,
        after: null,
        afterMemory: null,
      },
      modal: null,
      choosingSheriden: false,
      sheridenMemoryDone: false,
    }),
  startFreeMode: () =>
    set({
      storyModePrompt: false,
      storyStartPrompt: false,
      storyMode: false,
      recruited: true,
      tourStage: "done",
      prologueStep: 0,
      prologuePhase: "done",
      monthOneStep: 0,
      monthOnePhase: "done",
      monthTwoStep: 0,
      monthTwoPhase: "done",
      monthTwoClosing: false,
      pendingMonthTwoClosing: false,
      monthOneInvited: false,
      baguioStep: 0,
      baguioPhase: "idle",
      mindoroStep: 0,
      mindoroPhase: "idle",
      mindoroTravelTo: null,
    }),

  setScene: (scene) => set({ scene }),
  setTourStage: (tourStage) => set({ tourStage }),
  startPrologueTour: () => set({ prologueStep: 0, prologuePhase: "lead" }),
  setPrologueProgress: (prologueStep, prologuePhase) =>
    set({ prologueStep, prologuePhase }),
  queueContinuePrompt: () => set({ pendingContinuePrompt: true }),
  dismissMonthOnePrompt: () => set({ monthOnePrompt: false }),
  goToMonthOne: () => {
    const monthOne = STAGES.find((stage) => stage.id === 1);
    if (!monthOne || !isStageUnlocked(monthOne)) {
      // Month 1 is locked: stop the guided tour and let Micah roam.
      // storyMode stays true so the guided month starts when the gate opens.
      set({
        monthOnePrompt: false,
        pendingContinuePrompt: false,
        monthOneInvited: false,
        scene: "hub",
        tourStage: "done",
        dialogue: {
          speaker: "Tom",
          lines: [
            {
              speaker: "Tom",
              text: `Month 1 isn't open yet, babe. It opens on ${monthOne ? formatUnlockDate(monthOne.unlockDate) : "a later date"}.`,
            },
            {
              speaker: "Micah",
              text: "Okay. Let's just roam around for now.",
            },
          ],
          index: 0,
          after: null,
          afterMemory: null,
        },
      });
      return;
    }

    set({
      monthOnePrompt: false,
      pendingContinuePrompt: false,
      monthOneInvited: true,
      scene: "hub",
      tourStage: "lead-month-one",
      dialogue: {
        speaker: "Tom",
        lines: [
          { speaker: "Tom", text: "Doon nagsimula yung story natin, babe." },
          { speaker: "Micah", text: "Ang dami nating memories hehe." },
          {
            speaker: "Tom",
            text: "Tara naman sa Month 1. Balikan natin yung first month na tayo na talaga.",
          },
        ],
        index: 0,
        after: null,
        afterMemory: null,
      },
    });
  },
  startMonthOneTour: () => set({ monthOneStep: 0, monthOnePhase: "lead" }),
  setMonthOneProgress: (monthOneStep, monthOnePhase) =>
    set({ monthOneStep, monthOnePhase }),
  startMonthTwoTour: () => set({ monthTwoStep: 0, monthTwoPhase: "lead" }),
  setMonthTwoProgress: (monthTwoStep, monthTwoPhase) =>
    set({ monthTwoStep, monthTwoPhase }),
  skipStoryStep: () =>
    set((state) => {
      const cleared = { dialogue: null, modal: null };
      if (
        state.scene === 0 &&
        (state.prologuePhase === "lead" || state.prologuePhase === "at")
      ) {
        const prologueMemories = STAGES.find((stage) => stage.id === 0)?.memories || [];
        const last = state.prologueStep >= prologueMemories.length - 1;
        return last
          ? {
            ...cleared,
            prologuePhase: "done",
            pendingContinuePrompt: true,
          }
          : {
            ...cleared,
            prologueStep: state.prologueStep + 1,
            prologuePhase: "lead",
          };
      }
      if (
        state.scene === 2 &&
        (state.monthTwoPhase === "lead" || state.monthTwoPhase === "at")
      ) {
        const last = state.monthTwoStep >= MONTH_TWO_TOUR.length - 1;
        return last
          ? { ...cleared, monthTwoPhase: "done" }
          : {
            ...cleared,
            monthTwoStep: state.monthTwoStep + 1,
            monthTwoPhase: "lead",
          };
      }
      if (
        state.scene === 1 &&
        (state.monthOnePhase === "lead" || state.monthOnePhase === "at")
      ) {
        const last = state.monthOneStep >= MONTH_ONE_TOUR.length - 1;
        if (last) return { ...cleared, monthOnePhase: "done" };
        const nextStep = state.monthOneStep + 1;
        const currentStop = MONTH_ONE_TOUR[state.monthOneStep];
        const nextStop = MONTH_ONE_TOUR[nextStep];
        if (
          currentStop?.kind === "mindoro-door" ||
          nextStop?.kind === "mindoro-door"
        ) {
          // Skipping into Mindoro enters the ferry terminal instead of
          // skipping past the whole Mindoro segment.
          return {
            ...cleared,
            monthOneStep: MONTH_ONE_STEP.mindoroDoor,
            monthOnePhase: "at",
            scene: "mindoro-terminal",
            mindoroStep: 0,
            mindoroPhase: "at",
            mindoroTravelTo: null,
          };
        }
        return {
          ...cleared,
          monthOneStep: nextStep,
          monthOnePhase: "lead",
        };
      }
      if (
        state.scene === "baguio-trip" &&
        (state.baguioPhase === "lead" || state.baguioPhase === "at")
      ) {
        const last = state.baguioStep >= BAGUIO_TOUR.length - 1;
        return last
          ? { ...cleared, baguioPhase: "done" }
          : {
            ...cleared,
            baguioStep: state.baguioStep + 1,
            baguioPhase: "lead",
          };
      }
      if (
        MINDORO_SCENES.includes(state.scene) &&
        state.monthOnePhase !== "done" &&
        (state.mindoroPhase === "lead" || state.mindoroPhase === "at")
      ) {
        const last = state.mindoroStep >= MINDORO_TOUR.length - 1;
        if (last) {
          return {
            ...cleared,
            mindoroPhase: "done",
            monthOneStep: MONTH_ONE_STEP.final,
            monthOnePhase: "lead",
          };
        }
        const nextStep = state.mindoroStep + 1;
        const nextStop = MINDORO_TOUR[nextStep];
        if (nextStop.scene === state.scene) {
          return { ...cleared, mindoroStep: nextStep, mindoroPhase: "lead" };
        }
        return {
          ...cleared,
          mindoroStep: nextStep,
          mindoroPhase: "at",
          mindoroTravelTo: nextStop.scene,
        };
      }
      return cleared;
    }),
  startBaguioTour: () => set({ baguioStep: 0, baguioPhase: "lead" }),
  setBaguioProgress: (baguioStep, baguioPhase) =>
    set({ baguioStep, baguioPhase }),
  startMindoroTour: () => set({ mindoroStep: 0, mindoroPhase: "at" }),
  setMindoroProgress: (mindoroStep, mindoroPhase) =>
    set({ mindoroStep, mindoroPhase }),
  setMindoroTravelTo: (mindoroTravelTo) => set({ mindoroTravelTo }),
  queueMonthOneClosing: () => set({ pendingMonthOneClosing: true }),
  dismissMonthOneClosing: () => set({ monthOneClosing: false }),
  queueMonthTwoClosing: () => set({ pendingMonthTwoClosing: true }),
  dismissMonthTwoClosing: () => set({ monthTwoClosing: false }),
  setChoosingSheriden: (choosingSheriden) => set({ choosingSheriden }),
  markSheridenMemoryDone: () => set({ sheridenMemoryDone: true }),
  resetSheridenMemoryDone: () => set({ sheridenMemoryDone: false }),

  toggleMusic: () => set((s) => ({ musicOn: !s.musicOn })),

  startDialogue: ({ speaker, lines, after = null, afterMemory = null }) =>
    set({ dialogue: { speaker, lines, index: 0, after, afterMemory } }),

  advanceDialogue: () => {
    const d = get().dialogue;
    if (!d) return;
    if (d.index < d.lines.length - 1) {
      set({ dialogue: { ...d, index: d.index + 1 } });
      return;
    }
    set({ dialogue: null });
    if (d.after === "recruit") set({ recruited: true });
    if (d.after === "startTour")
      set({ recruited: true, tourStage: "lead-coffee" });
    if (d.after === "enterPrologue")
      set({
        recruited: true,
        tourStage: "done",
        scene: 0,
        prologueStep: 0,
        prologuePhase: "lead",
      });
    if (d.after === "enterSheridenLobby") set({ scene: "sheriden-lobby" });
    if (d.after === "enterSheridenRoof") set({ scene: "sheriden-roof" });
    if (d.after?.startsWith("enter:")) set({ scene: d.after.slice(6) });
    if (d.after?.startsWith("mindoroTravel:"))
      set({ mindoroTravelTo: d.after.slice(14) });
    if (d.afterMemory) set({ modal: d.afterMemory });
  },

  openMemory: (memory) => set({ modal: memory }),
  closeModal: () =>
    set((state) => ({
      modal: null,
      ...(state.scene === "penthouse-date" ? { scene: 2 } : {}),
      monthOnePrompt: state.monthOnePrompt || state.pendingContinuePrompt,
      pendingContinuePrompt: false,
      monthOneClosing: state.monthOneClosing || state.pendingMonthOneClosing,
      pendingMonthOneClosing: false,
      monthTwoClosing: state.monthTwoClosing || state.pendingMonthTwoClosing,
      pendingMonthTwoClosing: false,
    })),
}));
