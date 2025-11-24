"use client";

import { Header } from "./components/header";
import { MemoryGame } from "./components/memory-game";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <MemoryGame />
    </main>
  );
}
