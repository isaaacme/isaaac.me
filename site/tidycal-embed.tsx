'use client';

import { useEffect, useRef } from 'react';

const SCRIPT_SRC = 'https://asset-tidycal.b-cdn.net/js/embed.js';

type TidyCalGlobal = { init?: (el: Element) => void };

export function TidyCalEmbed({ path, title }: { path: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      // Client-side navigation back to the page: the script is loaded, so re-init this node.
      const tidy = (window as Window & { TidyCal?: TidyCalGlobal }).TidyCal;
      if (ref.current) tidy?.init?.(ref.current);
      return;
    }
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return <div ref={ref} className="tidycal-embed service-booking__embed" data-path={path} aria-label={title} />;
}
