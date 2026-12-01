import { create } from "zustand";
import { STAGES, isStageUnlocked, formatUnlockDate } from "@/data/stages";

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
  startBaguioTour: () => set({ baguioStep: 0, baguioPhase: "lead" }),
  setBaguioProgress: (baguioStep, baguioPhase) =>
    set({ baguioStep, baguioPhase }),
  startMindoroTour: () => set({ mindoroStep: 0, mindoroPhase: "at" }),
  setMindoroProgress: (mindoroStep, mindoroPhase) =>
    set({ mindoroStep, mindoroPhase }),
  setMindoroTravelTo: (mindoroTravelTo) => set({ mindoroTravelTo }),
  queueMonthOneClosing: () => set({ pendingMonthOneClosing: true }),
  dismissMonthOneClosing: () => set({ monthOneClosing: false }),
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
      monthOnePrompt: state.monthOnePrompt || state.pendingContinuePrompt,
      pendingContinuePrompt: false,
      monthOneClosing: state.monthOneClosing || state.pendingMonthOneClosing,
      pendingMonthOneClosing: false,
    })),
}));
