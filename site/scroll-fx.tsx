'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const root = document.documentElement;
    root.classList.add('isa-fx');

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const siblings = new Map<HTMLElement, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('rv-in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    for (const el of elements) {
      const parent = (el.parentElement ?? el) as HTMLElement;
      const index = siblings.get(parent) ?? 0;
      siblings.set(parent, index + 1);
      el.style.setProperty('--rvd', `${Math.min(index, 5) * 80}ms`);
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
