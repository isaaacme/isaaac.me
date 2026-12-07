'use client';

import { useEffect, useState } from 'react';

/**
 * Booking bar pinned to the bottom of the viewport. Appears as soon as the
 * visitor scrolls down and stays visible regardless of direction changes
 * mid-page; scrolling back up hides it only once the hero is back in view.
 */
export function StickyCta({
  text,
  cta,
  href,
  arrow,
}: {
  text: string;
  cta: string;
  href: string;
  arrow: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.service-hero');
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y <= 24) {
        setVisible(false);
        return;
      }
      const heroInView = hero ? hero.getBoundingClientRect().bottom > 0 : y < 400;
      setVisible(!heroInView);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside className="sticky-cta" data-visible={visible} aria-hidden={!visible} inert={!visible}>
      <div className="sticky-cta__inner">
        <p className="sticky-cta__text">{text}</p>
        <a className="sticky-cta__btn" href={href}>
          {cta} <span aria-hidden="true">{arrow}</span>
        </a>
      </div>
    </aside>
  );
}
