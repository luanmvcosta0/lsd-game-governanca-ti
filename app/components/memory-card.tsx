"use client";

interface MemoryCardProps {
  card: {
    id: number;
    term: string;
    definition: string;
  };
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export function MemoryCard({ card, isFlipped, isMatched, onClick }: MemoryCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isMatched || isFlipped}
      className={`relative w-full aspect-square rounded-lg font-semibold text-sm md:text-base transition-all duration-300 cursor-pointer ${
        isMatched ? "opacity-75 cursor-default" : "hover:shadow-lg active:scale-95"
      }`}
    >
      {/* Card Content - Always visible when matched */}
      <div
        className={`absolute inset-0 flex items-center justify-center p-4 rounded-lg transition-all duration-300 ${
          isFlipped || isMatched ? "opacity-100 scale-100" : "opacity-0 scale-0 pointer-events-none"
        }`}
      >
        <div className="text-center">
          <div className="text-sm md:text-base font-bold text-blue-700 mb-2">{card.term}</div>
          <div className="text-xs md:text-sm text-slate-600">{card.definition}</div>
        </div>
      </div>

      {/* Card Back - Hidden when matched */}
      <div
        className={`absolute inset-0 flex items-center justify-center rounded-lg transition-all duration-300 ${
          isFlipped || isMatched ? "opacity-0 scale-0 pointer-events-none" : "opacity-100 scale-100"
        } ${isMatched ? "bg-green-100" : "bg-gradient-to-br from-blue-500 to-blue-700"}`}
      >
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="text-xl md:text-2xl font-bold text-white">Σ</div>
          <div className="text-xs text-blue-100 font-semibold">Sigma</div>
        </div>
      </div>

      {isMatched && <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">✓</div>}
    </button>
  );
}
