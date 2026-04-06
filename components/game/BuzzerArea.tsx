"use client";

import { useEffect } from "react";

interface BuzzerAreaProps {
  leftLabel: string;
  rightLabel: string;
  buzzedIn: "contestant" | "panelMember" | null;
  onBuzz: (player: "contestant" | "panelMember") => void;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function BuzzerArea({
  leftLabel,
  rightLabel,
  buzzedIn,
  onBuzz,
  onCorrect,
  onWrong,
  disabled,
}: BuzzerAreaProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (disabled) return;
      if (buzzedIn !== null) return;
      if (e.key === "z" || e.key === "Z") onBuzz("contestant");
      if (e.key === "/" || e.key === "?") onBuzz("panelMember");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [buzzedIn, onBuzz, disabled]);

  const canBuzz = !disabled && buzzedIn === null;

  return (
    <div className="w-full">
      {buzzedIn === null ? (
        <div className="flex gap-4 w-full">
          {/* Contestant buzzer */}
          <button
            disabled={!canBuzz}
            onClick={() => onBuzz("contestant")}
            className={`flex-1 py-10 rounded-2xl text-xl font-bold transition-all
              ${canBuzz
                ? "bg-blue-600 hover:bg-blue-500 active:scale-95 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                : "bg-gray-800 text-gray-600 cursor-not-allowed"}`}
          >
            <div className="text-3xl mb-1">🔵</div>
            <div>{leftLabel}</div>
            <div className="text-xs mt-1 opacity-60">Tryck Z</div>
          </button>

          {/* Panel member buzzer */}
          <button
            disabled={!canBuzz}
            onClick={() => onBuzz("panelMember")}
            className={`flex-1 py-10 rounded-2xl text-xl font-bold transition-all
              ${canBuzz
                ? "bg-orange-600 hover:bg-orange-500 active:scale-95 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                : "bg-gray-800 text-gray-600 cursor-not-allowed"}`}
          >
            <div className="text-3xl mb-1">🟠</div>
            <div>{rightLabel}</div>
            <div className="text-xs mt-1 opacity-60">Tryck /</div>
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div
            className={`text-2xl font-bold px-8 py-3 rounded-xl ${
              buzzedIn === "contestant"
                ? "bg-blue-900/50 text-blue-300 border border-blue-500"
                : "bg-orange-900/50 text-orange-300 border border-orange-500"
            }`}
          >
            {buzzedIn === "contestant" ? leftLabel : rightLabel} buzzade in!
          </div>
          <div className="flex gap-4">
            <button
              onClick={onCorrect}
              className="px-10 py-4 text-xl font-bold rounded-xl bg-green-600 hover:bg-green-500 active:bg-green-700 text-white transition-all"
            >
              ✅ Rätt
            </button>
            <button
              onClick={onWrong}
              className="px-10 py-4 text-xl font-bold rounded-xl bg-red-600 hover:bg-red-500 active:bg-red-700 text-white transition-all"
            >
              ❌ Fel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
