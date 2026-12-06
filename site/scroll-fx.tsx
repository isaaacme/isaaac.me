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
    const seen = new WeakSet<Element>();
    const watch = (root: ParentNode) => {
      for (const el of root.querySelectorAll<HTMLElement>('[data-reveal]:not(.rv-in)')) {
        if (seen.has(el)) continue;
        seen.add(el);
        const parent = (el.parentElement ?? el) as HTMLElement;
        const index = siblings.get(parent) ?? 0;
        siblings.set(parent, index + 1);
        el.style.setProperty('--rvd', `${Math.min(index, 5) * 80}ms`);
        observer.observe(el);
      }
    };
    watch(document);
    const mutations = new MutationObserver(() => watch(document));
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
