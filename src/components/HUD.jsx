"use client";

import { useEffect } from "react";
import { useGame } from "@/store/gameStore";
import { STAGES } from "@/data/stages";
import { mapForScene } from "@/game/maps";
import {
  MONTH_ONE_TOUR,
  MONTH_ONE_STEP,
  MONTH_TWO_TOUR,
  BAGUIO_TOUR,
  MINDORO_TOUR,
  MINDORO_SCENES,
} from "@/data/tours";
import { startMusic, stopMusic, setMusicTrack } from "@/lib/music";

const TOUR_HINTS = {
  "lead-coffee": "Follow Tom to BOS Coffee",
  "at-coffee": "Order at BOS Coffee",
  "lead-pasalubong": "Follow Tom to Pasalubong",
  "at-pasalubong": "Browse the Pasalubong shop",
  "lead-souvenirs": "Follow Tom to Souvenirs",
  "at-souvenirs": "Browse the Souvenirs shop",
  "lead-prologue": "Follow Tom to the Prologue",
  "at-prologue": "Enter the Prologue with Tom",
  "lead-month-one": "Follow Tom to the Month 1 gate",
  "at-month-one": "Enter Month 1 with Tom",
  "lead-month-two": "Follow Tom to the Month 2 gate",
  "at-month-two": "Enter Month 2 with Tom",
};

export default function HUD() {
  const scene = useGame((s) => s.scene);
  const recruited = useGame((s) => s.recruited);
  const tourStage = useGame((s) => s.tourStage);
  const prologueStep = useGame((s) => s.prologueStep);
  const prologuePhase = useGame((s) => s.prologuePhase);
  const monthOneInvited = useGame((s) => s.monthOneInvited);
  const monthOneStep = useGame((s) => s.monthOneStep);
  const monthOnePhase = useGame((s) => s.monthOnePhase);
  const monthTwoStep = useGame((s) => s.monthTwoStep);
  const monthTwoPhase = useGame((s) => s.monthTwoPhase);
  const baguioStep = useGame((s) => s.baguioStep);
  const baguioPhase = useGame((s) => s.baguioPhase);
  const mindoroStep = useGame((s) => s.mindoroStep);
  const mindoroPhase = useGame((s) => s.mindoroPhase);
  const sheridenMemoryDone = useGame((s) => s.sheridenMemoryDone);
  const storyMode = useGame((s) => s.storyMode);
  const skipStoryStep = useGame((s) => s.skipStoryStep);
  const musicOn = useGame((s) => s.musicOn);
  const toggleMusic = useGame((s) => s.toggleMusic);

  const stage = scene === "hub" ? null : STAGES.find((s) => s.id === scene);
  const title = stage ? stage.title : mapForScene(scene).title || "Our Little World";
  const prologueMemories = STAGES.find((s) => s.id === 0)?.memories || [];
  const prologueMemory = prologueMemories[prologueStep];
  const monthOneMemories = STAGES.find((s) => s.id === 1)?.memories || [];
  const monthOneStop = MONTH_ONE_TOUR[monthOneStep];
  const baguioMemories = mapForScene("baguio-trip").memories || [];
  const baguioStop = BAGUIO_TOUR[baguioStep];
  const baguioTitle = baguioMemories.find((m) => m.id === baguioStop?.memoryId)?.title;
  const mindoroStop = MINDORO_TOUR[mindoroStep];
  const mindoroTitle = MINDORO_SCENES.includes(scene)
    ? (mapForScene(scene).memories || []).find(
      (memory) => memory.id === mindoroStop?.memoryId,
    )?.title
    : null;
  const mindoroPlace = mindoroStop?.scene
    ? mapForScene(mindoroStop.scene).title?.split(": ")[1]
    : null;
  const monthTwoMemories = STAGES.find((s) => s.id === 2)?.memories || [];
  const monthTwoStop = MONTH_TWO_TOUR[monthTwoStep];
  const monthTwoTitle = monthTwoMemories.find(
    (memory) => memory.id === monthTwoStop?.memoryId,
  )?.title;
  const monthOneTitle =
    monthOneStop?.memoryId
      ? monthOneMemories.find((m) => m.id === monthOneStop.memoryId)?.title
      : monthOneStop?.kind === "sheriden-lobby"
        ? "the Sheriden lobby"
        : monthOneStop?.kind === "sheriden-roof"
          ? "the Sheriden roof deck"
          : monthOneStop?.kind === "mindoro-door"
            ? "the Mindoro ferry"
            : "memory";
  const subtitle =
    scene === "hub"
      ? tourStage === "meet"
        ? "Find Tom by the gates"
        : tourStage === "done"
          ? monthOneInvited
            ? "Head to the Month 1 gate"
            : recruited
              ? "Tom is walking with you"
              : "Find Tom by the gates"
          : TOUR_HINTS[tourStage] || "Follow Tom"
      : scene === 0 && prologuePhase === "lead"
        ? `Follow Tom to ${prologueMemory?.title || "memory"}`
        : scene === 0 && prologuePhase === "at"
          ? `Remember ${prologueMemory?.title || "memory"}`
          : scene === 0 && prologuePhase === "done"
            ? "Explore the memories, then head home"
            : scene === 1 && monthOnePhase === "lead"
              ? monthOneStep === MONTH_ONE_STEP.sundo
                ? "Go to Tom's house and ride the motorcycle"
                : monthOneStep === MONTH_ONE_STEP.flowers
                  ? "Riding with Tom to the flowers"
                  : `Follow Tom to ${monthOneTitle}`
              : scene === 1 && monthOnePhase === "at"
                ? monthOneStop?.kind
                  ? `Enter ${monthOneTitle}`
                  : `Remember ${monthOneTitle}`
                : scene === 1 && monthOnePhase === "done"
                  ? "Explore the month, then head home"
                  : (scene === "sheriden-lobby" || scene === "sheriden-roof") &&
                      monthOnePhase !== "done"
                    ? scene === "sheriden-lobby"
                      ? sheridenMemoryDone
                        ? "Follow Tom to the city view"
                        : "Remember our lobby memory"
                      : sheridenMemoryDone
                        ? "Follow Tom back to Month 1"
                        : "Remember the roof-deck memory"
                    : scene === "baguio-trip" && baguioPhase === "lead"
                      ? `Follow Tom to ${baguioTitle || "memory"}`
                      : scene === "baguio-trip" && baguioPhase === "at"
                        ? `Remember ${baguioTitle || "memory"}`
                        : scene === "baguio-trip" && baguioPhase === "done"
                          ? "Heading back to Month 1"
                          : MINDORO_SCENES.includes(scene) &&
                              mindoroPhase === "lead" &&
                              monthOnePhase !== "done"
                            ? `Follow Tom to ${mindoroTitle || "memory"}`
                            : MINDORO_SCENES.includes(scene) &&
                                mindoroPhase === "at" &&
                                monthOnePhase !== "done"
                              ? mindoroStop?.scene === scene
                                ? `Remember ${mindoroTitle || "memory"}`
                                : mindoroPlace
                                  ? `Follow Tom to ${mindoroPlace}`
                                  : "Choose where to go next"
                              : MINDORO_SCENES.includes(scene) &&
                                  mindoroPhase === "done" &&
                                  monthOnePhase !== "done"
                                ? "Follow Tom back to Month 1"
                                : scene === 2 && monthTwoPhase === "lead"
                                  ? `Follow Tom to ${monthTwoTitle || "memory"}`
                                  : scene === 2 && monthTwoPhase === "at"
                                    ? `Remember ${monthTwoTitle || "memory"}`
                                    : scene === 2 && monthTwoPhase === "done"
                                      ? "Explore the month, then head home"
                                      : scene === "penthouse-date"
                                        ? "Enjoy the view and open the gifts"
                                        : "Collect the memories, then head home";

  useEffect(() => {
    setMusicTrack(
      scene === 1 ||
        scene === "baguio-trip" ||
        scene === "sheriden-lobby" ||
        scene === "sheriden-roof" ||
        (MINDORO_SCENES.includes(scene) && monthOnePhase !== "done")
        ? "monthOne"
        : "default",
    );
  }, [scene, monthOnePhase]);

  useEffect(() => {
    if (!musicOn) {
      stopMusic();
      return;
    }

    startMusic();
    const unlock = () => startMusic();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [musicOn]);

  useEffect(() => () => stopMusic(), []);

  const onMusic = toggleMusic;
  const canSkipStory =
    storyMode &&
    ((scene === 0 && (prologuePhase === "lead" || prologuePhase === "at")) ||
      (scene === 1 && (monthOnePhase === "lead" || monthOnePhase === "at")) ||
      (scene === 2 && (monthTwoPhase === "lead" || monthTwoPhase === "at")) ||
      (scene === "baguio-trip" &&
        (baguioPhase === "lead" || baguioPhase === "at")) ||
      (MINDORO_SCENES.includes(scene) &&
        monthOnePhase !== "done" &&
        (mindoroPhase === "lead" || mindoroPhase === "at")));

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <h1 className="truncate text-sm font-bold uppercase tracking-[0.2em] text-pink-100 sm:text-base">
          {title}
        </h1>
        <p className="truncate text-[10px] tracking-wide text-pink-200/60 sm:text-xs">
          {subtitle}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {canSkipStory && (
          <button
            type="button"
            onClick={skipStoryStep}
            title="Skip to the next memory"
            className="rounded-full border border-pink-200/30 bg-pink-200/10 px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-pink-100 transition hover:border-pink-200/60 hover:bg-pink-200/20 sm:text-xs"
          >
            Skip
          </button>
        )}
        <button
          type="button"
          onClick={onMusic}
          aria-pressed={musicOn}
          className="flex shrink-0 items-center gap-2 rounded-full border border-pink-200/20 bg-white/5 px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-pink-100 transition hover:border-pink-200/50 hover:bg-white/10 sm:text-xs"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            {musicOn ? (
              <>
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </>
            ) : (
              <path d="M16 9l5 6M21 9l-5 6" />
            )}
          </svg>
          {musicOn ? "Music on" : "Music off"}
        </button>
      </div>
    </div>
  );
}
