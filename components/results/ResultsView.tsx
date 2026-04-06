"use client";

import { PanelMember, Contestant } from "@/lib/types";

interface ResultsViewProps {
  panelMembers: PanelMember[];
  contestant: Contestant;
  onRestart: () => void;
}

export default function ResultsView({ panelMembers, contestant, onRestart }: ResultsViewProps) {
  const totalDuels = panelMembers.length;
  const won = contestant.duelsWon;
  const wonAll = won === totalDuels;

  return (
    <div className="min-h-screen bg-muren-bg flex flex-col items-center justify-center p-6 gap-8">
      <h1 className="text-5xl font-bold text-white tracking-wider">MUREN</h1>

      {wonAll ? (
        <div className="text-center">
          <div className="text-7xl mb-4">🏆</div>
          <h2 className="text-4xl font-bold text-yellow-400 mb-2">
            {contestant.name} rev muren!
          </h2>
          <p className="text-2xl text-white">
            Grattis! Du vinner{" "}
            <span className="text-yellow-400 font-bold">100 000 kr</span>!
          </p>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-7xl mb-4">💀</div>
          <h2 className="text-3xl font-bold text-red-400 mb-2">
            Muren höll!
          </h2>
          <p className="text-xl text-gray-300">
            {contestant.name} vann {won} av {totalDuels} dueller.
          </p>
        </div>
      )}

      {/* Panel summary */}
      <div className="w-full max-w-xl bg-muren-card border border-blue-900 rounded-2xl p-6">
        <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-4">Resultatsummering</h3>
        <div className="space-y-3">
          {panelMembers.map((pm) => (
            <div key={pm.id} className="flex items-center justify-between">
              <div>
                <span className="text-white font-medium">{pm.name}</span>
                <span className="text-gray-500 text-sm ml-2">({pm.topic})</span>
              </div>
              <span className={`font-bold ${pm.defeated ? "text-green-400" : "text-red-400"}`}>
                {pm.defeated ? "✓ Besegrad" : "✗ Höll"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="px-12 py-4 text-xl font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all"
      >
        Spela igen
      </button>
    </div>
  );
}
