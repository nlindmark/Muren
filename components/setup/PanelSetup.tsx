"use client";

import { useState } from "react";

interface PanelMemberInput {
  name: string;
  topic: string;
}

interface PanelSetupProps {
  onComplete: (members: PanelMemberInput[]) => void;
}

const PANEL_COUNT = 5;

export default function PanelSetup({ onComplete }: PanelSetupProps) {
  const [members, setMembers] = useState<PanelMemberInput[]>(
    Array.from({ length: PANEL_COUNT }, () => ({ name: "", topic: "" }))
  );

  const update = (index: number, field: keyof PanelMemberInput, value: string) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const isValid = members.every((m) => m.name.trim() && m.topic.trim());

  return (
    <div className="min-h-screen bg-muren-bg flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-white mb-2 tracking-wider">MUREN</h1>
      <p className="text-blue-400 text-lg mb-10">Panelmedlemmarna registrerar sig</p>

      <div className="w-full max-w-2xl space-y-4">
        {members.map((member, i) => (
          <div
            key={i}
            className="bg-muren-card border border-blue-900 rounded-xl p-5 flex gap-4 items-center"
          >
            <span className="text-blue-400 font-bold text-xl w-6">{i + 1}</span>
            <div className="flex-1 flex gap-3">
              <input
                type="text"
                placeholder="Namn"
                value={member.name}
                onChange={(e) => update(i, "name", e.target.value)}
                className="flex-1 bg-[#1a1a3a] text-white placeholder-gray-500 border border-blue-800 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
              />
              <input
                type="text"
                placeholder="Expertämne (t.ex. Fotboll)"
                value={member.topic}
                onChange={(e) => update(i, "topic", e.target.value)}
                className="flex-1 bg-[#1a1a3a] text-white placeholder-gray-500 border border-blue-800 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        disabled={!isValid}
        onClick={() => onComplete(members)}
        className="mt-10 px-12 py-4 text-xl font-bold rounded-xl transition-all
          disabled:opacity-30 disabled:cursor-not-allowed
          bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white"
      >
        Nästa →
      </button>
    </div>
  );
}
