'use client';

import { useEffect, useState } from 'react';

const TOTAL_MS = 2900;

export function KineticIntro({ words, mark }: { words: readonly string[]; mark: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const skip = reduced || sessionStorage.getItem('ki-done');
    const timer = setTimeout(
      () => {
        if (!skip) sessionStorage.setItem('ki-done', '1');
        setDone(true);
      },
      skip ? 0 : TOTAL_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="kinetic-intro" aria-hidden="true">
      <div className="kinetic-intro__stack">
        {words.map((word, i) => (
          <span key={word} className="kinetic-intro__word" style={{ '--i': i } as React.CSSProperties}>
            {word}
          </span>
        ))}
      </div>
      <span className="kinetic-intro__mark">{mark}</span>
      <span className="kinetic-intro__bar" />
    </div>
  );
}
