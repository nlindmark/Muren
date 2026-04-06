export type GamePhase = "setup" | "loading" | "duel" | "duel_result" | "game_over";

export interface PanelMember {
  id: string;
  name: string;
  topic: string;
  defeated: boolean;
}

export interface Contestant {
  id: string;
  name: string;
  duelsWon: number;
}

export interface Question {
  text: string;
  answer: string;
}

export interface DuelState {
  panelMemberId: string;
  contestantScore: number;
  panelMemberScore: number;
  questions: Question[];
  currentQuestionIndex: number;
  buzzedIn: "contestant" | "panelMember" | null;
  answerRevealed: boolean;
  winner: "contestant" | "panelMember" | null;
}

export interface GameState {
  phase: GamePhase;
  panelMembers: PanelMember[];
  contestant: Contestant;
  currentPanelIndex: number;
  activeDuel: DuelState | null;
}

export type GameAction =
  | { type: "START_GAME" }
  | { type: "QUESTIONS_LOADED"; questions: Question[] }
  | { type: "BUZZ_IN"; player: "contestant" | "panelMember" }
  | { type: "REVEAL_ANSWER" }
  | { type: "SCORE_CORRECT" }
  | { type: "SCORE_WRONG" }
  | { type: "NEXT_QUESTION" }
  | { type: "NEXT_DUEL"; questions: Question[] }
  | { type: "GAME_OVER" };
