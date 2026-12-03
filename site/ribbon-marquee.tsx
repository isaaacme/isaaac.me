'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function RibbonMarquee({ children, hebrew }: { children: ReactNode; hebrew: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const hovered = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const source = sourceRef.current;
    const track = trackRef.current;
    if (!root || !source || !track) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let offset = 0;
    let itemWidth = 0;
    let inView = true;

    const fill = () => {
      const count = Math.ceil((root.clientWidth + offset) / itemWidth) + 1;
      while (track.children.length < count) {
        const clone = source.cloneNode(true) as HTMLDivElement;
        clone.classList.remove('max-ribbon__source');
        track.append(clone);
      }
    };
    const tick = (now: number) => {
      frame = 0;
      if (!inView || reduced.matches) return;
      if (last && !paused.current && !hovered.current) {
        offset += Math.min(now - last, 64) * 0.052;
        while (offset >= itemWidth && track.firstElementChild) {
          offset -= itemWidth;
          track.firstElementChild.remove();
        }
        fill();
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || !inView || reduced.matches || !itemWidth) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      offset = 0;
      track.replaceChildren();
      track.style.removeProperty('transform');
      root.removeAttribute('data-marquee-ready');
      if (reduced.matches) return;
      itemWidth = source.getBoundingClientRect().width;
      if (!itemWidth) return;
      fill();
      root.dataset.marqueeReady = 'true';
      start();
    };
    const resize = new ResizeObserver(reset);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    resize.observe(root);
    resize.observe(source);
    visibility.observe(root);
    reduced.addEventListener('change', reset);
    reset();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      reduced.removeEventListener('change', reset);
      track.replaceChildren();
      track.style.removeProperty('transform');
      root.removeAttribute('data-marquee-ready');
    };
  }, [children]);

  return (
    <div className="max-ribbon" ref={rootRef} onMouseEnter={() => { hovered.current = true; }} onMouseLeave={() => { hovered.current = false; }}>
      <div className="max-ribbon__group max-ribbon__source" ref={sourceRef} aria-hidden="true">{children}</div>
      <div className="max-ribbon__track" ref={trackRef} aria-hidden="true" />
      <label className="max-ribbon__pause">
        <input type="checkbox" aria-label={hebrew ? 'השהיית תנועת הפס' : 'Pause ribbon animation'} onChange={(event) => { paused.current = event.target.checked; }} />
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path className="max-ribbon__pause-icon" d="M6 4h4v16H6zm8 0h4v16h-4z" /><path className="max-ribbon__play-icon" d="m7 4 13 8-13 8z" /></svg>
      </label>
    </div>
  );
}
