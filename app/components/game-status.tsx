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
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      <div className="grid grid-cols-3 gap-6 md:gap-12">
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-blue-700">{moves}</div>
          <div className="text-xs md:text-sm text-slate-600 font-semibold mt-2 uppercase tracking-wider">Movimentos</div>
        </div>

        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-blue-700">{formatTime(time)}</div>
          <div className="text-xs md:text-sm text-slate-600 font-semibold mt-2 uppercase tracking-wider">Tempo</div>
        </div>

        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-blue-700">{progress}%</div>
          <div className="text-xs md:text-sm text-slate-600 font-semibold mt-2 uppercase tracking-wider">Progresso</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 w-full bg-slate-200 rounded-full h-2">
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
