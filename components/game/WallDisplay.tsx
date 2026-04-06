"use client";

import { PanelMember } from "@/lib/types";

interface WallDisplayProps {
  panelMembers: PanelMember[];
  currentPanelIndex: number;
}

export default function WallDisplay({ panelMembers, currentPanelIndex }: WallDisplayProps) {
  return (
    <div className="flex gap-3 justify-center w-full">
      {panelMembers.map((pm, i) => {
        const isActive = i === currentPanelIndex;
        const isPast = i < currentPanelIndex;

        return (
          <div
            key={pm.id}
            className={`
              flex-1 max-w-[180px] rounded-xl border-2 p-3 text-center transition-all duration-300
              ${isActive
                ? "border-blue-400 bg-blue-900/40 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                : pm.defeated
                ? "border-green-700 bg-green-900/20"
                : isPast
                ? "border-red-700 bg-red-900/20"
                : "border-blue-900 bg-muren-card opacity-60"}
            `}
          >
            <div className="text-2xl mb-1">
              {pm.defeated ? "✓" : isPast && !pm.defeated ? "✗" : isActive ? "⚡" : "●"}
            </div>
            <div className={`font-bold text-sm truncate ${isActive ? "text-white" : "text-gray-400"}`}>
              {pm.name}
            </div>
            <div className={`text-xs mt-1 truncate ${isActive ? "text-blue-300" : "text-gray-600"}`}>
              {pm.topic}
            </div>
          </div>
        );
      })}
    </div>
  );
}
