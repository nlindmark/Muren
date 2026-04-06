"use client";

import { GameState, GameAction } from "@/lib/types";
import WallDisplay from "./WallDisplay";
import ScoreTracker from "./ScoreTracker";
import QuestionCard from "./QuestionCard";
import BuzzerArea from "./BuzzerArea";

interface DuelViewProps {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  onNextDuel: () => void;
}

export default function DuelView({ state, dispatch, onNextDuel }: DuelViewProps) {
  const { activeDuel, panelMembers, contestant, currentPanelIndex, phase } = state;
  const currentPanelMember = panelMembers[currentPanelIndex];

  if (!activeDuel) return null;

  const currentQuestion =
    activeDuel.questions[activeDuel.currentQuestionIndex] ??
    activeDuel.questions[activeDuel.questions.length - 1];

  const isDuelOver = phase === "duel_result";

  return (
    <div className="min-h-screen bg-muren-bg flex flex-col items-center p-6 gap-6">
      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-white tracking-wider">MUREN</h1>
        <div className="text-gray-400 text-sm">
          Duell {currentPanelIndex + 1} av {panelMembers.length}
        </div>
      </div>

      {/* Wall */}
      <WallDisplay
        panelMembers={panelMembers}
        currentPanelIndex={currentPanelIndex}
      />

      {/* Scoreboard */}
      <div className="flex items-center gap-12 bg-muren-card border border-blue-900 rounded-2xl px-10 py-6 w-full max-w-2xl justify-between">
        <ScoreTracker
          label={contestant.name}
          score={activeDuel.contestantScore}
          color="blue"
        />
        <div className="text-gray-500 text-4xl font-light">vs</div>
        <ScoreTracker
          label={currentPanelMember.name}
          score={activeDuel.panelMemberScore}
          color="orange"
        />
      </div>

      {/* Topic badge */}
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-blue-400">Ämne: </span>
        <span className="text-white font-semibold">{currentPanelMember.topic}</span>
      </div>

      {/* Duel result overlay */}
      {isDuelOver && activeDuel.winner ? (
        <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
          <div
            className={`w-full text-center py-8 rounded-2xl border-2 text-3xl font-bold ${
              activeDuel.winner === "contestant"
                ? "border-green-500 bg-green-900/30 text-green-400"
                : "border-red-500 bg-red-900/30 text-red-400"
            }`}
          >
            {activeDuel.winner === "contestant"
              ? `🏆 ${contestant.name} vann duellen!`
              : `💀 ${currentPanelMember.name} vann duellen!`}
          </div>
          <button
            onClick={onNextDuel}
            className="px-12 py-4 text-xl font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all"
          >
            {currentPanelIndex + 1 < panelMembers.length ? "Nästa duell →" : "Se resultat →"}
          </button>
        </div>
      ) : (
        <>
          {/* Question */}
          <QuestionCard
            question={currentQuestion}
            answerRevealed={activeDuel.answerRevealed}
            onReveal={() => dispatch({ type: "REVEAL_ANSWER" })}
            questionNumber={activeDuel.currentQuestionIndex + 1}
          />

          {/* Buzzers */}
          <div className="w-full max-w-2xl">
            <BuzzerArea
              leftLabel={contestant.name}
              rightLabel={currentPanelMember.name}
              buzzedIn={activeDuel.buzzedIn}
              onBuzz={(player) => dispatch({ type: "BUZZ_IN", player })}
              onCorrect={() => dispatch({ type: "SCORE_CORRECT" })}
              onWrong={() => dispatch({ type: "SCORE_WRONG" })}
              disabled={isDuelOver}
            />
          </div>
        </>
      )}
    </div>
  );
}
