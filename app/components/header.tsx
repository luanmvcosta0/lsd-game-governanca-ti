export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 py-3">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">Σ Memory Game</h1>
            <p className="text-slate-600 text-xs mt-0.5">Six Sigma & Qualidade</p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Aprenda</p>
            <p className="text-lg font-bold text-slate-900">Jogando</p>
          </div>
        </div>
      </div>
    </header>
  );
}
