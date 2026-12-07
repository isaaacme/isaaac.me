'use client';

import { useEffect, useState } from 'react';

/**
 * Booking bar pinned to the bottom of the viewport. Shows once the hero has
 * scrolled away and hides again when the target section comes into view.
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
    const target = document.querySelector(href);
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 400;
      const beforeTarget = target ? target.getBoundingClientRect().top > window.innerHeight * 0.85 : true;
      setVisible(pastHero && beforeTarget);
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
  }, [href]);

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
