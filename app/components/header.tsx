export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 py-6">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">Σ Memory Game</h1>
            <p className="text-slate-600 text-sm mt-1">Six Sigma & Qualidade - Sistemas da Informação</p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Aprenda</p>
            <p className="text-2xl font-bold text-slate-900">Jogando</p>
          </div>
        </div>
      </div>
    </header>
  );
}
