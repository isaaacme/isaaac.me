import type { CSSProperties } from 'react';
import { Ink, Wash, blob, circle, line, patch, rect, squiggle } from './sketch';

export type SpotName = 'talk' | 'proposal' | 'launch' | 'balloon' | 'calendar' | 'results' | 'notebook' | 'signpost';

function cloud(x: number, y: number, s = 1) {
  const p = (dx: number, dy: number) => `${x + dx * s} ${y + dy * s}`;
  return `M${p(0, 0)} C${p(-10, 0)} ${p(-12, -14)} ${p(0, -16)} C${p(2, -30)} ${p(24, -32)} ${p(28, -18)} C${p(38, -24)} ${p(50, -14)} ${p(44, -2)} C${p(46, 4)} ${p(40, 6)} ${p(36, 4)} L${p(0, 0)}`;
}

function Paper({ d }: { d: string }) {
  return <path className="sk-paper" d={d} />;
}

const drawings: Record<SpotName, () => React.ReactNode> = {
  talk: () => (
    <>
      <Wash d={blob(96, 84, 58, 38, 101)} />
      <Wash d={blob(170, 160, 44, 30, 102)} delay={0.4} />
      <g className="sk-pop sk-pop--a">
        <Ink d="M40 72 C42 44 122 36 152 56 C178 74 160 116 120 120 L88 146 L94 118 C58 116 38 98 40 72" w={5} />
        <Ink d={squiggle(66, 88, 5, 10, 103)} w={3.2} delay={0.4} />
      </g>
      <g className="sk-pop sk-pop--b">
        <Paper d="M122 150 C120 128 170 120 196 134 C220 148 212 182 186 186 L200 210 L170 190 C140 190 124 172 122 150" />
        <Ink d="M122 150 C120 128 170 120 196 134 C220 148 212 182 186 186 L200 210 L170 190 C140 190 124 172 122 150" w={5} delay={0.3} />
        <Ink d="M160 146 C160 136 178 136 178 148 C178 158 168 158 168 166 M168 176 L168 177" w={4.5} delay={0.6} />
      </g>
    </>
  ),
  proposal: () => (
    <>
      <Wash d={patch(64, 50, 104, 148, 111)} />
      <Wash d={blob(172, 160, 30, 30, 112)} delay={0.5} />
      <Ink d={rect(52, 38, 116, 164, 113)} w={5} />
      <Ink d={line(70, 66, 150, 66, 114)} w={5.5} delay={0.2} />
      <Ink d={`${squiggle(70, 98, 6, 9, 115)} ${squiggle(70, 122, 5, 9, 116)} ${squiggle(70, 146, 3, 9, 117)}`} w={3.2} delay={0.3} />
      <Paper d={blob(172, 160, 28, 28, 118)} />
      <Ink d={circle(172, 160, 28, 28, 118)} w={4.5} delay={0.6} />
      <path className="sk-ink sk-recheck" d="M157 160 C161 164 164 168 167 172 C173 162 180 153 189 145" pathLength={1} style={{ strokeWidth: 5, '--d': '0.8s' } as CSSProperties} />
    </>
  ),
  launch: () => (
    <>
      <Wash d={patch(42, 112, 118, 88, 121)} />
      <Wash d="M152 74 L212 46 L184 104 Z" delay={0.5} />
      <Ink d={rect(32, 104, 128, 98, 122)} w={5} />
      <Ink d={line(32, 126, 160, 126, 123)} w={4.5} delay={0.2} />
      <Ink d={`${circle(46, 115, 3.5, 3.5, 124)} ${circle(58, 115, 3.5, 3.5, 125)}`} w={3} delay={0.25} />
      <Ink d={`${squiggle(48, 160, 6, 9, 126)} ${line(48, 182, 124, 182, 127)}`} w={3.4} delay={0.3} />
      <Ink d="M98 102 C96 74 124 66 146 78" w={4} delay={0.5} className="sk-dash" />
      <g className="sk-float">
        <Paper d="M146 78 L218 40 L186 110 L172 90 Z" />
        <Ink d="M146 78 L218 40 L186 110 L172 90 Z M172 90 L218 40" w={4.5} delay={0.6} />
      </g>
    </>
  ),
  balloon: () => (
    <>
      <g className="sk-drift">
        <Ink d={cloud(28, 160, 1)} w={4} delay={0.7} />
        <Ink d={cloud(176, 96, 0.8)} w={4} delay={0.8} />
      </g>
      <g className="sk-bob">
        <Wash d={patch(62, 42, 122, 82, 131)} />
        <Wash d={patch(104, 172, 36, 26, 132)} delay={0.5} />
        <Ink d={rect(56, 36, 128, 90, 133)} w={5} />
        <Ink d="M58 40 C82 64 104 82 120 94 C138 82 160 62 182 38" w={4.5} delay={0.2} />
        <Ink d={`${line(74, 126, 108, 170, 134)} ${line(166, 126, 134, 170, 135)}`} w={3.6} delay={0.4} />
        <Ink d={rect(104, 168, 36, 30, 136)} w={4.5} delay={0.5} />
        <Ink d={line(110, 182, 134, 182, 137)} w={3} delay={0.6} />
      </g>
    </>
  ),
  calendar: () => (
    <>
      <Wash d={patch(40, 52, 140, 34, 141)} />
      <Wash d={blob(128, 170, 20, 18, 142)} delay={0.6} />
      <Ink d={rect(34, 46, 152, 146, 143)} w={5} />
      <Ink d={`${line(34, 86, 186, 86, 144)} ${line(66, 34, 66, 58, 145)} ${line(154, 34, 154, 58, 146)}`} w={4.5} delay={0.2} />
      <Ink d={`${line(72, 86, 72, 192, 147)} ${line(110, 86, 110, 192, 148)} ${line(148, 86, 148, 192, 149)} ${line(34, 122, 186, 122, 150)} ${line(34, 158, 186, 158, 151)}`} w={3} delay={0.3} />
      <Ink d="M44 94 L62 114 M62 94 L44 114 M82 94 L100 114 M100 94 L82 114 M120 94 L138 114 M138 94 L120 114" w={3.6} delay={0.45} />
      <path className="sk-ink sk-recheck" d={circle(129, 175, 20, 16, 152, 0.6)} pathLength={1} style={{ strokeWidth: 4.5, '--d': '0.7s' } as CSSProperties} />
      <Wash d={blob(200, 196, 26, 26, 153)} delay={0.8} />
      <Paper d={blob(196, 192, 26, 26, 154)} />
      <Ink d={circle(196, 192, 26, 26, 154)} w={4.5} delay={0.8} />
      <g className="sk-hand">
        <Ink d="M196 192 L196 174" w={4} delay={1} />
      </g>
      <Ink d="M196 192 L208 198" w={4} delay={1} />
    </>
  ),
  results: () => (
    <>
      <Wash d={patch(50, 142, 26, 58, 161)} />
      <Wash d={patch(126, 122, 26, 78, 162)} delay={0.3} />
      <Ink d={line(26, 202, 214, 202, 163)} w={5} />
      <Ink d={`${rect(48, 140, 28, 62, 164)} ${rect(86, 100, 28, 102, 165)} ${rect(124, 120, 28, 82, 166)} ${rect(162, 70, 28, 132, 167)}`} w={4.5} delay={0.2} />
      <g className="sk-sway">
        <Wash d={blob(104, 88, 32, 32, 168)} delay={0.6} />
        <Ink d={circle(104, 88, 34, 34, 169)} w={5} delay={0.6} />
        <Ink d="M128 112 L166 150" w={10} delay={0.8} />
      </g>
    </>
  ),
  notebook: () => (
    <>
      <Wash d={patch(52, 42, 114, 30, 171)} />
      <Wash d="M150 186 L196 84 L210 90 L164 192 Z" delay={0.5} />
      <Ink d={rect(46, 36, 122, 170, 172)} w={5} />
      <Ink d={line(46, 76, 168, 76, 173)} w={4.5} delay={0.2} />
      <Ink d={`${squiggle(64, 108, 6, 10, 174)} ${squiggle(64, 136, 6, 10, 175)} ${squiggle(64, 164, 4, 10, 176)}`} w={3.4} delay={0.3} />
      <g className="sk-write">
        <Paper d="M150 190 L198 82 L214 90 L166 198 Z" />
        <Ink d="M150 190 L198 82 L214 90 L166 198 Z M150 190 L156 214 L166 198 M192 96 L208 104" w={4.5} delay={0.6} />
      </g>
    </>
  ),
  signpost: () => (
    <>
      <Wash d={patch(58, 90, 128, 56, 181)} />
      <Wash d={patch(114, 150, 14, 68, 182)} delay={0.3} />
      <Ink d={line(120, 34, 120, 220, 183)} w={5} />
      <g className="sk-nudge">
        <Paper d="M66 46 L160 46 L160 34 L188 58 L160 82 L160 70 L66 70 Z" />
        <Ink d="M66 46 L160 46 L160 34 L188 58 L160 82 L160 70 L66 70 Z" w={4.5} delay={0.2} />
      </g>
      <Paper d={patch(52, 86, 136, 64, 184)} />
      <Wash d={patch(60, 92, 124, 52, 185)} delay={0.35} />
      <Ink d={rect(52, 86, 136, 64, 186)} w={5} delay={0.3} />
      <Ink d={`${squiggle(68, 112, 7, 10, 187)} ${squiggle(68, 134, 5, 10, 188)}`} w={3.2} delay={0.5} />
      <Ink d="M82 176 C108 170 130 182 158 174 L152 196 C126 204 106 192 78 198 Z" w={4.5} delay={0.6} />
      <Ink d={line(76, 222, 164, 222, 189)} w={4} delay={0.7} />
    </>
  ),
};

export function Spot({ name, className = '' }: { name: SpotName; className?: string }) {
  return (
    <span className={`sk-spot sk-spot--${name} ${className}`} data-reveal aria-hidden="true">
      <svg className="sk" viewBox="0 0 240 240" width="240" height="240">
        {drawings[name]()}
      </svg>
    </span>
  );
}
