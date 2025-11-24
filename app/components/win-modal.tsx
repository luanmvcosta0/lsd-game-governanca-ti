"use client";

interface WinModalProps {
  moves: number;
  time: number;
  pairsFound: number;
  onRestart: () => void;
}

export function WinModal({ moves, time, pairsFound, onRestart }: WinModalProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const calculateScore = () => {
    // Score based on fewer moves and time
    const baseScore = 1000;
    const movesPenalty = (moves - pairsFound) * 10;
    const timePenalty = Math.floor(time / 5);
    return Math.max(0, baseScore - movesPenalty - timePenalty);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-in fade-in zoom-in duration-300">
        <div className="mb-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-blue-700 mb-2">Você Venceu!</h2>
          <p className="text-slate-600">Parabéns! Você encontrou todos os pares.</p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <div className="text-2xl font-bold text-blue-700">{pairsFound}</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Pares</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-700">{moves}</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Movimentos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-700">{formatTime(time)}</div>
              <div className="text-xs text-slate-600 font-semibold mt-1">Tempo</div>
            </div>
          </div>

          <div className="border-t border-blue-200 pt-4">
            <div className="text-sm text-slate-600 mb-1">Pontuação Final</div>
            <div className="text-3xl font-bold text-blue-700">{calculateScore()} pts</div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 active:scale-95"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}
