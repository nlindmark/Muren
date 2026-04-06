"use client";

import { useState } from "react";
import PanelSetup from "./PanelSetup";
import ContestantSetup from "./ContestantSetup";

interface PanelMemberInput {
  name: string;
  topic: string;
}

interface GameSetupProps {
  onComplete: (panelMembers: PanelMemberInput[], contestantName: string) => void;
}

type SetupStep = "panel" | "contestant";

export default function GameSetup({ onComplete }: GameSetupProps) {
  const [step, setStep] = useState<SetupStep>("panel");
  const [panelMembers, setPanelMembers] = useState<PanelMemberInput[]>([]);

  const handlePanelComplete = (members: PanelMemberInput[]) => {
    setPanelMembers(members);
    setStep("contestant");
  };

  const handleContestantComplete = (name: string) => {
    onComplete(panelMembers, name);
  };

  if (step === "panel") {
    return <PanelSetup onComplete={handlePanelComplete} />;
  }

  return <ContestantSetup onComplete={handleContestantComplete} />;
}
