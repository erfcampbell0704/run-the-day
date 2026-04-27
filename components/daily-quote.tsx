"use client";

import { useEffect, useState } from "react";

const QUOTES = [
  { text: "The morning is wiser than the evening.", author: "Russian proverb" },
  { text: "Every morning we are born again. What we do today matters most.", author: "Buddha" },
  { text: "First say to yourself what you would be, then do what you have to do.", author: "Epictetus" },
  { text: "You have power over your mind, not outside events. Realize this and you will find strength.", author: "Marcus Aurelius" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Well begun is half done.", author: "Aristotle" },
  { text: "The two most powerful warriors are patience and time.", author: "Leo Tolstoy" },
  { text: "One day or day one. You decide.", author: "Unknown" },
  { text: "Excellence is never an accident. It is always the result of high intention.", author: "Aristotle" },
  { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "The best time to plant a tree was twenty years ago. The second best time is now.", author: "Chinese proverb" },
  { text: "Knowing is not enough. We must apply. Willing is not enough. We must do.", author: "Goethe" },
  { text: "A ship in harbor is safe, but that is not what ships are for.", author: "John Shedd" },
  { text: "Make each day your masterpiece.", author: "John Wooden" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "The quality of a person's life is in direct proportion to their commitment to excellence.", author: "Vince Lombardi" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "Things which matter most must never be at the mercy of things which matter least.", author: "Goethe" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
  { text: "The purpose of life is to live it, to taste experience to the utmost.", author: "Eleanor Roosevelt" },
  { text: "Yesterday is not ours to recover, but tomorrow is ours to win or lose.", author: "Lyndon B. Johnson" },
  { text: "Waste no more time arguing about what a good person should be. Be one.", author: "Marcus Aurelius" },
  { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius" },
  { text: "Deserve your dream.", author: "Octavio Paz" },
];

export default function DailyQuote() {
  const [quote, setQuote] = useState<(typeof QUOTES)[0] | null>(null);

  useEffect(() => {
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 0);
    const day = Math.floor((d.getTime() - start.getTime()) / 86_400_000);
    setQuote(QUOTES[day % QUOTES.length]);
  }, []);

  if (!quote) return null;

  return (
    <blockquote className="border-l-2 border-muted pl-4 py-0.5">
      <p className="text-sm italic text-foreground/75 leading-relaxed">
        &ldquo;{quote.text}&rdquo;
      </p>
      <footer className="text-xs text-muted-foreground mt-1.5">
        — {quote.author}
      </footer>
    </blockquote>
  );
}
