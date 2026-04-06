"use client";

const MAX_SCORE = 3;

interface ScoreTrackerProps {
  label: string;
  score: number;
  color: "blue" | "orange";
}

export default function ScoreTracker({ label, score, color }: ScoreTrackerProps) {
  const activeClass =
    color === "blue"
      ? "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
      : "bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]";

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">{label}</span>
      <div className="flex gap-2">
        {Array.from({ length: MAX_SCORE }).map((_, i) => (
          <div
            key={i}
            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${
              i < score
                ? `${activeClass} border-transparent`
                : "border-gray-600 bg-transparent"
            }`}
          />
        ))}
      </div>
      <span className="text-white text-2xl font-bold">{score}</span>
    </div>
  );
}
