"use client";

interface IntroScreenProps {
  onStartGame: () => void;
}

export function IntroScreen({ onStartGame }: IntroScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-slate-900 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Logo/Title */}
        <div className="mb-6">
          <div className="text-6xl mb-2 text-white font-bold">Σ</div>
          <h1 className="text-4xl font-bold text-white mb-1">Memory Game</h1>
          <p className="text-lg text-blue-100">Six Sigma & Qualidade</p>
        </div>

        {/* Message */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white border-opacity-20">
          <h2 className="text-lg font-bold text-black mb-4">Antes de jogar, aqui vai uma explicação rápida!</h2>

          <div className="text-left space-y-2 text-black text-sm leading-snug">
            <p>
              Este jogo da memória foi criado para mostrar, de forma simples e divertida, os princípios de Sigma e Qualidade. No mundo dos negócios, Sigma está ligado à melhoria contínua: é a ideia de
              reduzir erros, aumentar a precisão e fazer os processos funcionarem cada vez melhor. Já a Qualidade é garantir que tudo seja feito de forma correta, eficiente e com foco no cliente.
            </p>

            <p>
              Aqui, cada combinação correta representa um processo que deu certo. Cada erro mostra uma oportunidade de melhorar. A ideia é aprender jogando,memorizando conceitos, reforçando boas
              práticas e entendendo como pequenos detalhes fazem diferença no resultado final.
            </p>

            <p>Prepare-se, concentre-se e vamos mostrar que qualidade também pode ser um jogo inteligente!</p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStartGame}
          className="bg-white hover:bg-blue-50 text-blue-600 font-bold py-3 px-10 rounded-xl text-base transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl"
        >
          Começar a Jogar
        </button>

        <p className="text-blue-100 mt-4 text-xs">Boa sorte! 🚀🧠</p>
      </div>
    </div>
  );
}
