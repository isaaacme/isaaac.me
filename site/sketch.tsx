import type { CSSProperties } from 'react';

type Point = [number, number];

function random(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (value: number) => Math.round(value * 10) / 10;
const pt = ([x, y]: Point) => `${n(x)} ${n(y)}`;

function smooth(points: Point[]) {
  let d = `M${pt(points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}

export function line(x1: number, y1: number, x2: number, y2: number, seed = 1) {
  const r = random(seed);
  const jitter = () => (r() - 0.5) * 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const bow = length * 0.018 * jitter();
  const start: Point = [x1 - ux * 2 + jitter(), y1 - uy * 2 + jitter()];
  const end: Point = [x2 + ux * 2 + jitter(), y2 + uy * 2 + jitter()];
  const mid: Point = [(x1 + x2) / 2 - uy * bow, (y1 + y2) / 2 + ux * bow];
  return `M${pt(start)} Q${pt(mid)} ${pt(end)}`;
}

export function rect(x: number, y: number, w: number, h: number, seed = 1) {
  return [
    line(x, y, x + w, y, seed),
    line(x + w, y, x + w, y + h, seed + 1),
    line(x + w, y + h, x, y + h, seed + 2),
    line(x, y + h, x, y, seed + 3),
  ].join(' ');
}

export function circle(cx: number, cy: number, rx: number, ry = rx, seed = 1, overshoot = 0.45) {
  const r = random(seed);
  const start = r() * Math.PI * 2;
  const p1 = r() * Math.PI * 2;
  const p2 = r() * Math.PI * 2;
  const steps = 20;
  const sweep = Math.PI * 2 + overshoot;
  const points: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (sweep * i) / steps;
    const k = 1 + 0.035 * Math.sin(2 * a + p1) + 0.02 * Math.sin(3 * a + p2);
    points.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smooth(points);
}

export function blob(cx: number, cy: number, rx: number, ry = rx, seed = 1) {
  return `${circle(cx, cy, rx, ry, seed, 0)} Z`;
}

export function patch(x: number, y: number, w: number, h: number, seed = 1) {
  const r = random(seed);
  const j = () => (r() - 0.5) * 6;
  return `M${pt([x + j(), y + j()])} L${pt([x + w + j(), y + j()])} L${pt([x + w + j(), y + h + j()])} L${pt([x + j(), y + h + j()])} Z`;
}

export function squiggle(x: number, y: number, loops: number, size = 10, seed = 1) {
  const r = random(seed);
  let d = `M${n(x)} ${n(y)} l${n(size * 0.3)} ${n(-size * 0.15)}`;
  for (let i = 0; i < loops; i++) {
    const h = size * (0.85 + r() * 0.3);
    d += ` c${n(size * 0.5)} ${n(-h * 0.2)} ${n(size * 0.75)} ${n(-h)} ${n(size * 0.35)} ${n(-h)}`;
    d += ` c${n(-size * 0.4)} 0 ${n(-size * 0.45)} ${n(h)} ${n(size * 0.55)} ${n(h)}`;
  }
  return d;
}

export function gear(cx: number, cy: number, radius: number, teeth: number, depth: number, seed = 1) {
  const r = random(seed);
  const step = (Math.PI * 2) / teeth;
  const points: Point[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const wobble = () => 1 + (r() - 0.5) * 0.04;
    for (const [offset, rad] of [
      [-0.32, radius - depth],
      [-0.16, radius],
      [0.16, radius],
      [0.32, radius - depth],
    ] as const) {
      const k = rad * wobble();
      points.push([cx + Math.cos(a + offset * step) * k, cy + Math.sin(a + offset * step) * k]);
    }
  }
  return `M${points.map(pt).join(' L')} Z`;
}

type StrokeProps = { d: string; w?: number; delay?: number; className?: string };

export function Ink({ d, w = 4, delay = 0, className = '' }: StrokeProps) {
  return (
    <path
      className={`sk-ink ${className}`}
      d={d}
      pathLength={1}
      style={{ strokeWidth: w, '--d': `${delay}s` } as CSSProperties}
    />
  );
}

export function Wash({ d, delay = 0, className = '' }: Omit<StrokeProps, 'w'>) {
  return <path className={`sk-wash ${className}`} d={d} style={{ '--d': `${delay}s` } as CSSProperties} />;
}

export function SketchFilters() {
  return (
    <>
      <filter id="sk-wash" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="3" seed="11" result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="13" xChannelSelector="R" yChannelSelector="G" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="5" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.9 1.25" result="grainAlpha" />
        <feComposite in="shape" in2="grainAlpha" operator="in" />
      </filter>
      <filter id="sk-wash-icon" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="3" xChannelSelector="R" yChannelSelector="G" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="2" seed="2" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.8 1.2" result="grainAlpha" />
        <feComposite in="shape" in2="grainAlpha" operator="in" />
      </filter>
    </>
  );
}

function Icon({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <svg className={`sk sk--icon ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      {children}
    </svg>
  );
}

export function SketchCheck({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={blob(26, 26, 17, 16, 3)} /></g>
      <Ink d="M12 25 C15 28 17 31 19.5 34.5 C25 26 30 19 38 12" w={4.5} />
    </Icon>
  );
}

export function SketchMail({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={patch(10, 15, 33, 25, 2)} /></g>
      <Ink d={rect(6, 11, 35, 26, 4)} w={3.6} />
      <Ink d="M7 13 C14 19 19 23 23.5 26 C28 23 34 18 40 12" w={3.6} />
    </Icon>
  );
}

export function SketchChat({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={blob(26, 22, 17, 13, 6)} /></g>
      <Ink d="M10 9 C22 7 38 8 40 18 C42 29 30 31 22 30 L13 38 L15 29 C8 27 5 22 6 17 C7 12 8 10 10 9" w={3.6} />
      <Ink d={squiggle(13, 22, 4, 6, 7)} w={2.6} />
    </Icon>
  );
}

export function SketchCalendar({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={patch(9, 12, 33, 11, 5)} /><Wash d={blob(31, 32, 5, 5, 8)} /></g>
      <Ink d={rect(7, 10, 34, 31, 9)} w={3.6} />
      <Ink d={`${line(7, 20, 41, 20, 13)} ${line(16, 6, 16, 13, 14)} ${line(32, 6, 32, 13, 15)}`} w={3.6} />
      <Ink d="M13 27 l5 5 M18 27 l-5 5 M21 27 l5 5 M26 27 l-5 5" w={2.6} />
    </Icon>
  );
}

export function SketchClock({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={blob(26, 26, 16, 16, 10)} /></g>
      <Ink d={circle(24, 24, 17, 17, 11)} w={4} />
      <Ink d="M24 12.5 L24 24 L32 29" w={4} />
    </Icon>
  );
}

export function SketchTimer({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <g className="sk-wash-layer"><Wash d={blob(26, 29, 15, 15, 12)} /></g>
      <Ink d={circle(24, 28, 15, 15, 13)} w={3.6} />
      <Ink d="M19 5.5 L29 5.5 M24 6 L24 12 M37 14 L40 11" w={3.6} />
      <g className="sk-timer-hand"><Ink d="M24 28 L24 18" w={3.6} /></g>
    </Icon>
  );
}
