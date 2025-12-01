interface GameStatsProps {
  moves: number;
  time: number;
  matched: number;
  total: number;
}

export function GameStats({ moves, time, matched, total }: GameStatsProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((matched / total) * 100).toFixed(0);

  return (
    <div className="bg-white rounded-lg shadow-md p-3 md:p-4">
      <div className="grid grid-cols-3 gap-4 md:gap-6">
        <div className="text-center">
          <div className="text-2xl md:text-2xl font-bold text-blue-700">{moves}</div>
          <div className="text-xs text-slate-600 font-semibold mt-1 uppercase tracking-wider">Movimentos</div>
        </div>

        <div className="text-center">
          <div className="text-2xl md:text-2xl font-bold text-blue-700">{formatTime(time)}</div>
          <div className="text-xs text-slate-600 font-semibold mt-1 uppercase tracking-wider">Tempo</div>
        </div>

        <div className="text-center">
          <div className="text-2xl md:text-2xl font-bold text-blue-700">{progress}%</div>
          <div className="text-xs text-slate-600 font-semibold mt-1 uppercase tracking-wider">Progresso</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 w-full bg-slate-200 rounded-full h-1.5">
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 h-1.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
