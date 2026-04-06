"use client";

import { useReducer, useEffect, useCallback } from "react";
import { gameReducer, createInitialState } from "@/lib/reducer";
import { fetchQuestions } from "@/lib/api";
import DuelView from "./DuelView";
import ResultsView from "@/components/results/ResultsView";

interface GameViewProps {
  panelMembers: { name: string; topic: string }[];
  contestantName: string;
  onRestart: () => void;
}

export default function GameView({ panelMembers, contestantName, onRestart }: GameViewProps) {
  const [state, dispatch] = useReducer(
    gameReducer,
    createInitialState(panelMembers, contestantName)
  );

  const loadQuestionsForIndex = useCallback(
    async (index: number) => {
      const topic = panelMembers[index].topic;
      try {
        const questions = await fetchQuestions(topic, 10);
        return questions;
      } catch (err) {
        console.error("Failed to load questions:", err);
        return [];
      }
    },
    [panelMembers]
  );

  // Kick off the first game load
  useEffect(() => {
    if (state.phase === "setup") {
      dispatch({ type: "START_GAME" });
    }
  }, [state.phase]);

  // Load questions when entering loading phase
  useEffect(() => {
    if (state.phase === "loading") {
      loadQuestionsForIndex(state.currentPanelIndex).then((questions) => {
        dispatch({ type: "QUESTIONS_LOADED", questions });
      });
    }
  }, [state.phase, state.currentPanelIndex, loadQuestionsForIndex]);

  const handleNextDuel = useCallback(async () => {
    const nextIndex = state.currentPanelIndex + 1;
    if (nextIndex >= panelMembers.length) {
      dispatch({ type: "GAME_OVER" });
      return;
    }
    const questions = await loadQuestionsForIndex(nextIndex);
    dispatch({ type: "NEXT_DUEL", questions });
  }, [state.currentPanelIndex, panelMembers.length, loadQuestionsForIndex]);

  if (state.phase === "loading") {
    const topic = panelMembers[state.currentPanelIndex]?.topic ?? "";
    return (
      <div className="min-h-screen bg-muren-bg flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-bold text-white tracking-wider">MUREN</h1>
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-blue-400 text-lg">Laddar frågor om {topic}…</p>
        </div>
      </div>
    );
  }

  if (state.phase === "game_over") {
    return (
      <ResultsView
        panelMembers={state.panelMembers}
        contestant={state.contestant}
        onRestart={onRestart}
      />
    );
  }

  return (
    <DuelView
      state={state}
      dispatch={dispatch}
      onNextDuel={handleNextDuel}
    />
  );
}
