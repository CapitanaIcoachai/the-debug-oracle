import { useCallback, useState } from 'react';
import { CARDS, type OracleCard } from '../cards';

export type Draw = {
  number: number; // positive = ON, negative = OFF
  card: OracleCard;
  isOn: boolean;
};

function shuffledDeck(): number[] {
  const deck: number[] = [];
  for (let i = 1; i <= 72; i++) {
    deck.push(i);
    deck.push(-i);
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j] as number, deck[i] as number];
  }
  return deck;
}

function cardFor(n: number): Draw | null {
  const card = CARDS.find((c) => c.n === Math.abs(n));
  if (!card) return null;
  return { number: n, card, isOn: n > 0 };
}

export const useOracle = () => {
  const [deck, setDeck] = useState<number[]>(() => shuffledDeck());
  const [index, setIndex] = useState(0);
  const [drawn, setDrawn] = useState<Draw[]>([]);

  const draw = useCallback(() => {
    setDrawn((prev) => {
      if (prev.length >= 5) return prev;
      const n = deck[index];
      if (n === undefined) return prev;
      const d = cardFor(n);
      if (!d) return prev;
      setIndex((i) => i + 1);
      return [...prev, d];
    });
  }, [deck, index]);

  const reset = useCallback(() => {
    setDeck(shuffledDeck());
    setIndex(0);
    setDrawn([]);
  }, []);

  return { drawn, draw, reset, remaining: 5 - drawn.length } as const;
};
