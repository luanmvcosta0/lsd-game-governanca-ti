"use client";

import { useEffect, useState } from "react";
import { GameStats } from "./game-status";
import { MemoryCard } from "./memory-card";
import { WinModal } from "./win-modal";

export interface Card {
  id: number;
  term: string;
  definition: string;
  flipped: boolean;
  matched: boolean;
}

const CARD_PAIRS = [
  {
    term: "DMAIC",
    definition: "Define, Measure, Analyze, Improve, Control",
  },
  { term: "Six Sigma", definition: "6 sigma = 3.4 defeitos por milhão" },
  { term: "Muda", definition: "Desperdício em processos" },
  { term: "Kaizen", definition: "Melhoria contínua" },
  { term: "Controle", definition: "Gráfico de controle de processos" },
  { term: "Qualidade", definition: "Conformidade com especificações" },
];

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, []);

  // Timer
  useEffect(() => {
    if (!gameStarted || gameWon) return;

    const timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameWon]);

  // Check win condition
  useEffect(() => {
    if (cards.length > 0 && matched.length === cards.length && gameStarted) {
      setGameWon(true);
    }
  }, [matched, cards.length, gameStarted]);

  const initializeGame = () => {
    const shuffledCards = [...CARD_PAIRS, ...CARD_PAIRS]
      .map((card, index) => ({
        id: index,
        ...card,
        flipped: false,
        matched: false,
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffledCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setGameWon(false);
    setGameStarted(false);
  };

  const handleCardClick = (id: number) => {
    if (!gameStarted) setGameStarted(true);

    // Prevent clicking already flipped or matched
    if (flipped.includes(id) || matched.includes(id)) return;

    // Prevent more than 2 cards flipped
    if (flipped.length >= 2) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    // When 2 cards are flipped, compare them
    if (newFlipped.length === 2) {
      const card1 = cards.find((c) => c.id === newFlipped[0]);
      const card2 = cards.find((c) => c.id === newFlipped[1]);

      // Safety check
      if (!card1 || !card2) return;

      if (card1.term === card2.term) {
        // Correct match
        setMatched([...matched, newFlipped[0], newFlipped[1]]);
        setFlipped([]);
      } else {
        // Wrong match — flip back after delay
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }

      setMoves((m) => m + 1);
    }
  };

  const resetGame = () => {
    initializeGame();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <GameStats moves={moves} time={time} matched={matched.length / 2} total={CARD_PAIRS.length} />

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 mt-8 mb-8">
        {cards.map((card) => (
          <MemoryCard key={card.id} card={card} isFlipped={flipped.includes(card.id) || matched.includes(card.id)} isMatched={matched.includes(card.id)} onClick={() => handleCardClick(card.id)} />
        ))}
      </div>

      {gameWon && <WinModal moves={moves} time={time} pairsFound={CARD_PAIRS.length} onRestart={resetGame} />}
    </div>
  );
}
