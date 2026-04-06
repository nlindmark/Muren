import { GameState, GameAction, DuelState, Question } from "./types";

export function createInitialState(
  panelMembers: { name: string; topic: string }[],
  contestantName: string
): GameState {
  return {
    phase: "setup",
    panelMembers: panelMembers.map((pm, i) => ({
      id: `pm-${i}`,
      name: pm.name,
      topic: pm.topic,
      defeated: false,
    })),
    contestant: {
      id: "contestant",
      name: contestantName,
      duelsWon: 0,
    },
    currentPanelIndex: 0,
    activeDuel: null,
  };
}

function createDuel(panelMemberId: string, questions: Question[]): DuelState {
  return {
    panelMemberId,
    contestantScore: 0,
    panelMemberScore: 0,
    questions,
    currentQuestionIndex: 0,
    buzzedIn: null,
    answerRevealed: false,
    winner: null,
  };
}

function checkWinner(duel: DuelState): DuelState {
  if (duel.contestantScore >= 3) {
    return { ...duel, winner: "contestant" };
  }
  if (duel.panelMemberScore >= 3) {
    return { ...duel, winner: "panelMember" };
  }
  return duel;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME": {
      return { ...state, phase: "loading" };
    }

    case "QUESTIONS_LOADED": {
      const pm = state.panelMembers[state.currentPanelIndex];
      return {
        ...state,
        phase: "duel",
        activeDuel: createDuel(pm.id, action.questions),
      };
    }

    case "BUZZ_IN": {
      if (!state.activeDuel || state.activeDuel.buzzedIn !== null) return state;
      return {
        ...state,
        activeDuel: { ...state.activeDuel, buzzedIn: action.player },
      };
    }

    case "REVEAL_ANSWER": {
      if (!state.activeDuel) return state;
      return {
        ...state,
        activeDuel: { ...state.activeDuel, answerRevealed: true },
      };
    }

    case "SCORE_CORRECT": {
      if (!state.activeDuel || state.activeDuel.buzzedIn === null) return state;
      const scorer = state.activeDuel.buzzedIn;
      const updated: DuelState = {
        ...state.activeDuel,
        contestantScore:
          scorer === "contestant"
            ? state.activeDuel.contestantScore + 1
            : state.activeDuel.contestantScore,
        panelMemberScore:
          scorer === "panelMember"
            ? state.activeDuel.panelMemberScore + 1
            : state.activeDuel.panelMemberScore,
        buzzedIn: null,
        answerRevealed: false,
      };
      const withWinner = checkWinner(updated);
      if (withWinner.winner) {
        const isContestantWin = withWinner.winner === "contestant";
        return {
          ...state,
          phase: "duel_result",
          activeDuel: withWinner,
          panelMembers: state.panelMembers.map((pm) =>
            pm.id === state.activeDuel!.panelMemberId
              ? { ...pm, defeated: isContestantWin }
              : pm
          ),
          contestant: {
            ...state.contestant,
            duelsWon: isContestantWin
              ? state.contestant.duelsWon + 1
              : state.contestant.duelsWon,
          },
        };
      }
      return {
        ...state,
        activeDuel: { ...withWinner, currentQuestionIndex: withWinner.currentQuestionIndex + 1 },
      };
    }

    case "SCORE_WRONG": {
      if (!state.activeDuel || state.activeDuel.buzzedIn === null) return state;
      const wrongAnswerer = state.activeDuel.buzzedIn;
      const scorer = wrongAnswerer === "contestant" ? "panelMember" : "contestant";
      const updated: DuelState = {
        ...state.activeDuel,
        contestantScore:
          scorer === "contestant"
            ? state.activeDuel.contestantScore + 1
            : state.activeDuel.contestantScore,
        panelMemberScore:
          scorer === "panelMember"
            ? state.activeDuel.panelMemberScore + 1
            : state.activeDuel.panelMemberScore,
        buzzedIn: null,
        answerRevealed: false,
      };
      const withWinner = checkWinner(updated);
      if (withWinner.winner) {
        const isContestantWin = withWinner.winner === "contestant";
        return {
          ...state,
          phase: "duel_result",
          activeDuel: withWinner,
          panelMembers: state.panelMembers.map((pm) =>
            pm.id === state.activeDuel!.panelMemberId
              ? { ...pm, defeated: isContestantWin }
              : pm
          ),
          contestant: {
            ...state.contestant,
            duelsWon: isContestantWin
              ? state.contestant.duelsWon + 1
              : state.contestant.duelsWon,
          },
        };
      }
      return {
        ...state,
        activeDuel: { ...withWinner, currentQuestionIndex: withWinner.currentQuestionIndex + 1 },
      };
    }

    case "NEXT_QUESTION": {
      if (!state.activeDuel) return state;
      return {
        ...state,
        activeDuel: {
          ...state.activeDuel,
          currentQuestionIndex: state.activeDuel.currentQuestionIndex + 1,
          buzzedIn: null,
          answerRevealed: false,
        },
      };
    }

    case "NEXT_DUEL": {
      const nextIndex = state.currentPanelIndex + 1;
      if (nextIndex >= state.panelMembers.length) {
        return { ...state, phase: "game_over", activeDuel: null };
      }
      const pm = state.panelMembers[nextIndex];
      return {
        ...state,
        phase: "duel",
        currentPanelIndex: nextIndex,
        activeDuel: createDuel(pm.id, action.questions),
      };
    }

    case "GAME_OVER": {
      return { ...state, phase: "game_over", activeDuel: null };
    }

    default:
      return state;
  }
}
