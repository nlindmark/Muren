"use client";

import { useState } from "react";

interface ContestantSetupProps {
  onComplete: (name: string) => void;
}

export default function ContestantSetup({ onComplete }: ContestantSetupProps) {
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen bg-muren-bg flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-white mb-2 tracking-wider">MUREN</h1>
      <p className="text-blue-400 text-lg mb-10">Vem utmanar muren idag?</p>

      <div className="w-full max-w-md">
        <input
          type="text"
          placeholder="Ditt namn"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && name.trim() && onComplete(name.trim())}
          autoFocus
          className="w-full bg-muren-card text-white placeholder-gray-500 border border-blue-800 rounded-xl px-6 py-4 text-xl text-center focus:outline-none focus:border-blue-400"
        />
      </div>

      <button
        disabled={!name.trim()}
        onClick={() => onComplete(name.trim())}
        className="mt-8 px-12 py-4 text-xl font-bold rounded-xl transition-all
          disabled:opacity-30 disabled:cursor-not-allowed
          bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white"
      >
        Börja spela!
      </button>
    </div>
  );
}
