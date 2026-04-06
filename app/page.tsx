"use client";

import { useState } from "react";
import GameSetup from "@/components/setup/GameSetup";
import GameView from "@/components/game/GameView";

interface PanelMemberInput {
  name: string;
  topic: string;
}

interface GameConfig {
  panelMembers: PanelMemberInput[];
  contestantName: string;
}

export default function Home() {
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);
  const [gameKey, setGameKey] = useState(0);

  const handleSetupComplete = (
    panelMembers: PanelMemberInput[],
    contestantName: string
  ) => {
    setGameConfig({ panelMembers, contestantName });
  };

  const handleRestart = () => {
    setGameConfig(null);
    setGameKey((k) => k + 1);
  };

  if (!gameConfig) {
    return <GameSetup key={gameKey} onComplete={handleSetupComplete} />;
  }

  return (
    <GameView
      key={gameKey}
      panelMembers={gameConfig.panelMembers}
      contestantName={gameConfig.contestantName}
      onRestart={handleRestart}
    />
  );
}
