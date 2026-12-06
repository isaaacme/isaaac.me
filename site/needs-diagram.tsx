import { Ink, Wash, blob, circle, gear, line, patch, rect, squiggle } from './sketch';

export type DiagramType = 'site' | 'flow' | 'ai';

function Scene({ type, active, label, children }: { type: DiagramType; active: boolean; label: string; children: React.ReactNode }) {
  return (
    <svg
      className={`sk sk-scene sk-scene--${type}${active ? ' is-active' : ''}`}
      viewBox="0 0 400 400"
      aria-labelledby={`needs-scene-${type}`}
      aria-hidden={active ? undefined : true}
    >
      <title id={`needs-scene-${type}`}>{label}</title>
      {children}
    </svg>
  );
}

function SiteScene({ active, label }: { active: boolean; label: string }) {
  return (
    <Scene type="site" active={active} label={label}>
      <Wash d={patch(66, 78, 280, 30, 1)} />
      <Wash d={blob(150, 196, 62, 42, 2)} delay={0.35} />
      <Wash d={patch(238, 242, 84, 30, 3)} delay={0.9} className="sk-cta-wash" />
      <Ink d={rect(56, 70, 288, 258, 10)} w={5} />
      <Ink d={line(56, 106, 344, 106, 14)} w={4.5} delay={0.2} />
      <Ink d={`${circle(78, 88, 5, 5, 15)} ${circle(96, 88, 5, 5, 16)} ${circle(114, 88, 5, 5, 17)}`} w={3.5} delay={0.25} />
      <Ink d={squiggle(140, 95, 7, 9, 18)} w={3} delay={0.3} />
      <Ink d={rect(82, 128, 132, 100, 20)} w={4} delay={0.35} />
      <Ink d="M86 224 C100 206 116 186 130 170 C140 182 148 192 156 200 C164 192 170 184 178 178 C190 192 200 206 210 222" w={4} delay={0.5} />
      <Ink d={circle(186, 150, 11, 11, 21)} w={3.5} delay={0.55} />
      <Ink d={`${line(238, 134, 318, 134, 22)} ${line(238, 154, 300, 154, 23)}`} w={5} delay={0.6} />
      <Ink d={`${squiggle(238, 190, 6, 9, 24)} ${squiggle(238, 214, 4, 9, 25)}`} w={3} delay={0.7} />
      <Ink d={rect(238, 242, 84, 30, 26)} w={4} delay={0.85} />
      <Ink d={squiggle(252, 262, 4, 7, 27)} w={2.6} delay={0.95} />
      <Ink d={`${line(82, 256, 204, 256, 28)} ${line(82, 276, 186, 276, 29)} ${line(82, 296, 200, 296, 30)}`} w={3.5} delay={0.75} />
      <g className="sk-burst">
        <Ink d={`${line(330, 236, 340, 228, 31)} ${line(334, 252, 346, 252, 32)} ${line(328, 268, 338, 276, 33)}`} w={3.5} />
      </g>
      <g className="sk-cursor">
        <path className="sk-cursor__fill" d="M0 0 L0 30 L8 22 L14 35 L20 32 L14 19 L25 19 Z" />
        <Ink d="M0 0 L0 30 L8 22 L14 35 L20 32 L14 19 L25 19 Z" w={3.5} delay={1.1} />
      </g>
    </Scene>
  );
}

function FlowScene({ active, label }: { active: boolean; label: string }) {
  const rows = [266, 294, 322];
  return (
    <Scene type="flow" active={active} label={label}>
      <Wash d={patch(46, 82, 98, 64, 40)} />
      <Wash d={blob(206, 214, 50, 48, 41)} delay={0.3} />
      <Wash d={patch(300, 240, 76, 112, 42)} delay={0.6} />
      <Ink d={rect(38, 74, 104, 70, 43)} w={5} />
      <Ink d="M40 78 C58 92 76 106 90 116 C106 104 124 92 140 76" w={4.5} delay={0.15} />
      <Ink d="M150 106 C182 96 198 110 204 140" w={4} delay={0.3} className="sk-dash" />
      <Ink d="M194 132 L204 144 L212 130" w={4} delay={0.45} />
      <g className="sk-spin">
        <Ink d={gear(206, 210, 54, 10, 12, 44)} w={4.5} delay={0.4} />
        <Ink d={circle(206, 210, 17, 17, 45)} w={4} delay={0.55} />
      </g>
      <g className="sk-spin sk-spin--reverse">
        <Ink d={gear(282, 140, 28, 8, 8, 46)} w={4} delay={0.5} />
        <Ink d={circle(282, 140, 8, 8, 47)} w={3.5} delay={0.6} />
      </g>
      <Ink d="M226 276 C236 304 258 318 286 310" w={4} delay={0.6} className="sk-dash" />
      <Ink d="M276 300 L290 310 L278 322" w={4} delay={0.7} />
      <Ink d={rect(292, 232, 86, 124, 48)} w={5} delay={0.65} />
      <Ink d={rect(316, 222, 38, 18, 49)} w={4} delay={0.75} />
      {rows.map((y, i) => (
        <g key={y}>
          <Ink d={rect(304, y - 12, 15, 15, 50 + i)} w={3} delay={0.8 + i * 0.05} />
          <Ink d={squiggle(330, y + 2, 3, 8, 53 + i)} w={2.8} delay={0.85 + i * 0.05} />
          <path className="sk-ink sk-check" d={`M302 ${y - 6} C305 ${y - 3} 307 ${y} 309 ${y + 3} C313 ${y - 5} 318 ${y - 12} 324 ${y - 17}`} pathLength={1} style={{ strokeWidth: 4, '--d': `${i * 0.5}s` } as React.CSSProperties} />
        </g>
      ))}
      <g className="sk-token">
        <path className="sk-wash sk-token__wash" d={patch(-14, -10, 28, 20, 60)} />
        <path className="sk-ink" d={`${rect(-14, -10, 28, 20, 61)} M-13 -8 L0 2 L13 -9`} pathLength={1} style={{ strokeWidth: 3 }} />
        <animateMotion dur="3.6s" repeatCount="indefinite" path="M150 106 C182 96 198 110 204 150 C206 200 210 250 226 276 C236 304 258 318 286 310" rotate="0" />
      </g>
    </Scene>
  );
}

function AiScene({ active, label }: { active: boolean; label: string }) {
  return (
    <Scene type="ai" active={active} label={label}>
      <Wash d={blob(156, 196, 50, 46, 70)} />
      <Wash d={blob(334, 106, 46, 32, 71)} delay={0.5} />
      <Ink
        d="M112 360 C100 322 78 282 80 222 C82 142 140 94 200 96 C252 100 284 140 282 190 C284 206 298 224 302 236 C304 244 292 246 288 248 C292 258 286 264 290 272 C292 284 282 290 270 292 C258 294 252 302 252 318 L254 360"
        w={5}
      />
      <g className="sk-spin">
        <Ink d={gear(156, 196, 38, 9, 10, 72)} w={4.5} delay={0.35} />
        <Ink d={circle(156, 196, 12, 12, 73)} w={4} delay={0.5} />
      </g>
      <g className="sk-spin sk-spin--reverse">
        <Ink d={gear(212, 150, 20, 7, 7, 74)} w={4} delay={0.45} />
      </g>
      <g className="sk-idea">
        <Ink d={`${line(150, 72, 142, 54, 75)} ${line(186, 66, 188, 46, 76)} ${line(222, 74, 234, 58, 77)}`} w={4} delay={0.6} />
      </g>
      <Ink d="M300 76 C330 64 374 68 380 98 C386 128 352 142 326 138 L304 162 L310 134 C290 128 282 114 284 100 C286 88 290 80 300 76" w={4.5} delay={0.4} />
      <g className="sk-bubble-q">
        <Ink d="M322 94 C322 82 346 80 346 94 C346 106 333 104 333 116 M333 126 L333 127" w={4.5} delay={0.7} />
      </g>
      <g className="sk-bubble-a">
        <path className="sk-ink sk-bubble-line" d={squiggle(304, 96, 5, 8, 78)} pathLength={1} style={{ strokeWidth: 3, '--d': '0s' } as React.CSSProperties} />
        <path className="sk-ink sk-bubble-line" d={squiggle(304, 118, 3, 8, 79)} pathLength={1} style={{ strokeWidth: 3, '--d': '0.25s' } as React.CSSProperties} />
        <path className="sk-ink sk-bubble-line" d="M340 116 C343 119 345 122 347 125 C351 117 356 110 362 104" pathLength={1} style={{ strokeWidth: 4, '--d': '0.5s' } as React.CSSProperties} />
      </g>
    </Scene>
  );
}

export function NeedsDiagram({ active, labels }: { active: DiagramType; labels: readonly string[] }) {
  return (
    <div className="needs-stage__canvas">
      <SiteScene active={active === 'site'} label={labels[0]} />
      <FlowScene active={active === 'flow'} label={labels[1]} />
      <AiScene active={active === 'ai'} label={labels[2]} />
    </div>
  );
}
