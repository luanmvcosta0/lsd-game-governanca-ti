"use client";
import { useState } from "react";
import { Header } from "./components/header";
import { IntroScreen } from "./components/into-screen";
import { MemoryGame } from "./components/memory-game";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const handleStartGame = () => {
    setShowIntro(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {showIntro ? (
        <IntroScreen onStartGame={handleStartGame} />
      ) : (
        <>
          <Header />
          <MemoryGame />
        </>
      )}
    </main>
  );
}
