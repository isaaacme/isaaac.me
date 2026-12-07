import type { CSSProperties } from 'react';
import { Ink, Wash, blob, circle, gear, line, patch, rect, squiggle } from './sketch';

// Hand-drawn diagram scenes for the service pages, composed in the same
// sketch language as spots.tsx / needs-diagram.tsx. All scenes are drawn
// flowing left-to-right; [dir='rtl'] flips them so progress always follows
// the reading direction.

function Paper({ d }: { d: string }) {
  return <path className="sk-paper" d={d} />;
}

export type ServiceDiagramName = 'machine' | 'loop' | 'process' | 'dialogue' | 'cycle' | 'screenshare' | 'rescue';
export type BulletIconName =
  | 'storefront' | 'portfolio' | 'landing' | 'shop' | 'redesign'
  | 'form-collect' | 'documents' | 'tracking' | 'transfer' | 'reminder'
  | 'choose-tool' | 'prompt' | 'writing' | 'organize' | 'repeatable'
  | 'scheduling' | 'digital' | 'local'
  | 'bug' | 'deploy-fail' | 'search-drop' | 'card' | 'stack' | 'code'
  | 'video' | 'next-step' | 'key' | 'undo' | 'chart-down' | 'duplicate' | 'coins' | 'bandage';

function arrowHead(x: number, y: number, angleDeg: number, size = 12, seed = 1) {
  const a = (angleDeg * Math.PI) / 180;
  const spread = 0.5;
  const x1 = x - Math.cos(a - spread) * size;
  const y1 = y - Math.sin(a - spread) * size;
  const x2 = x - Math.cos(a + spread) * size;
  const y2 = y - Math.sin(a + spread) * size;
  return `${line(x1, y1, x, y, seed)} ${line(x2, y2, x, y, seed + 1)}`;
}

// -- Automation: scattered manual work goes in, organized results come out.
function MachineScene() {
  return (
    <>
      {/* scattered input: tilted papers, an envelope, chaos squiggles */}
      <g transform="rotate(-8 70 110)">
        <Paper d={patch(36, 66, 62, 78, 11)} />
        <Ink d={rect(36, 66, 62, 78, 12)} w={3.6} />
        <Ink d={`${squiggle(46, 92, 3, 8, 13)} ${squiggle(46, 112, 2, 8, 14)}`} w={2.4} delay={0.15} />
      </g>
      <g transform="rotate(7 112 150)">
        <Paper d={patch(84, 118, 58, 70, 15)} />
        <Ink d={rect(84, 118, 58, 70, 16)} w={3.6} delay={0.1} />
        <Ink d={squiggle(94, 144, 3, 8, 17)} w={2.4} delay={0.2} />
      </g>
      <Ink d={rect(30, 170, 52, 36, 18)} w={3.4} delay={0.15} />
      <Ink d="M32 172 C44 184 50 188 56 192 C62 188 70 182 80 172" w={3} delay={0.25} />
      <Ink d={squiggle(52, 224, 5, 9, 19)} w={3} delay={0.3} />
      {/* funnel into the gears */}
      <Ink d={`${line(150, 84, 208, 118, 20)} ${line(150, 176, 208, 142, 21)}`} w={5.5} delay={0.3} />
      <Ink d="M146 80 C152 78 158 80 160 86 M146 182 C152 184 158 182 160 176" w={3} delay={0.4} />
      {/* the machine: two interlocking gears, spinning */}
      <g className="sk-spin-slow">
        <Ink d={gear(300, 128, 52, 9, 11, 22)} w={5} delay={0.45} />
        <Ink d={circle(300, 128, 12, 12, 23)} w={4} delay={0.55} />
      </g>
      <g className="sk-spin-slow sk-spin-slow--rev">
        <Ink d={gear(382, 96, 34, 8, 9, 24)} w={4.5} delay={0.55} />
        <Ink d={circle(382, 96, 8, 8, 25)} w={3.4} delay={0.65} />
      </g>
      {/* out arrow */}
      <Ink d={line(430, 130, 492, 130, 28)} w={4.5} delay={0.7} className="sk-dash" />
      <Ink d={arrowHead(494, 130, 0, 13, 29)} w={4} delay={0.8} />
      {/* organized output: a neat aligned stack */}
      <Wash d={patch(516, 68, 96, 128, 30)} delay={0.8} />
      <Paper d={patch(516, 66, 96, 34, 31)} />
      <Ink d={rect(516, 66, 96, 34, 32)} w={4} delay={0.85} />
      <Paper d={patch(516, 106, 96, 34, 33)} />
      <Ink d={rect(516, 106, 96, 34, 34)} w={4} delay={0.95} />
      <Paper d={patch(516, 146, 96, 34, 35)} />
      <Ink d={rect(516, 146, 96, 34, 36)} w={4} delay={1.05} />
      <Ink d={`${line(530, 84, 574, 84, 37)} ${line(530, 124, 574, 124, 38)} ${line(530, 164, 574, 164, 39)}`} w={3} delay={1.1} />
      <path className="sk-ink sk-recheck" d="M588 76 L596 86 L608 68 M588 116 L596 126 L608 108 M588 156 L596 166 L608 148" pathLength={1} style={{ strokeWidth: 3.4, '--d': '1.25s' } as CSSProperties} />
    </>
  );
}

// -- Automation: the repetitive manual loop straightens into one clean flow.
function LoopScene() {
  return (
    <>
      {/* the loop: circular chase of arrows around copied documents */}
      <Ink d="M130 70 C176 62 206 92 202 134 C198 178 158 202 112 194 C70 186 44 152 52 108" w={4.5} delay={0.1} className="sk-dash" />
      <Ink d={arrowHead(202, 136, 78, 13, 41)} w={4} delay={0.5} />
      <Ink d={arrowHead(51, 106, 262, 13, 42)} w={4} delay={0.6} />
      <g transform="rotate(-5 110 120)">
        <Paper d={patch(84, 92, 52, 62, 43)} />
        <Ink d={rect(84, 92, 52, 62, 44)} w={3.6} delay={0.2} />
      </g>
      <g transform="rotate(6 122 132)">
        <Paper d={patch(98, 102, 52, 62, 45)} />
        <Ink d={rect(98, 102, 52, 62, 46)} w={3.6} delay={0.3} />
        <Ink d={squiggle(108, 128, 3, 7, 47)} w={2.4} delay={0.4} />
      </g>
      {/* the untangling transition */}
      <Ink d="M230 128 C264 118 288 138 306 128 C324 118 344 136 368 128" w={4.5} delay={0.7} className="sk-dash" />
      {/* the straight automated flow: one highlighted start node, clean steps */}
      <Wash d={patch(392, 106, 58, 44, 50)} delay={0.85} />
      <Ink d={rect(392, 106, 58, 44, 51)} w={4.5} delay={0.9} />
      <Ink d={squiggle(402, 130, 3, 7, 52)} w={2.6} delay={1} />
      <Ink d={line(450, 128, 492, 128, 53)} w={4} delay={1.05} className="sk-dash" />
      <Ink d={arrowHead(494, 128, 0, 12, 54)} w={3.6} delay={1.1} />
      <Ink d={rect(502, 106, 58, 44, 55)} w={4} delay={1.1} />
      <Ink d={squiggle(512, 130, 3, 7, 56)} w={2.6} delay={1.15} />
      <Ink d={line(560, 128, 590, 128, 57)} w={4} delay={1.2} className="sk-dash" />
      <Ink d={arrowHead(592, 128, 0, 12, 58)} w={3.6} delay={1.25} />
      <g className="sk-pop sk-pop--a">
        <Ink d="M604 106 L612 128 L604 150 L596 128 Z" w={3.6} delay={1.3} />
      </g>
    </>
  );
}

// -- Websites: the road from first conversation to launch, feedback looping back.
function ProcessScene() {
  return (
    <>
      {/* 1. the conversation */}
      <Ink d={rect(28, 74, 96, 62, 61)} w={4.5} />
      <Ink d="M58 136 C54 152 46 162 36 168 C48 168 62 162 70 150" w={3.6} delay={0.15} />
      <Ink d={`${squiggle(44, 100, 4, 8, 62)} ${squiggle(44, 118, 5, 8, 63)}`} w={2.6} delay={0.2} />
      <Ink d={line(124, 104, 172, 104, 64)} w={4} delay={0.35} className="sk-dash" />
      <Ink d={arrowHead(174, 104, 0, 12, 65)} w={3.6} delay={0.45} />
      {/* 2. scope: frame with pencil and ruler marks */}
      <Ink d={rect(184, 66, 104, 76, 66)} w={4.5} delay={0.4} />
      <Ink d={`${line(196, 88, 256, 88, 67)} ${line(196, 106, 240, 106, 68)}`} w={3} delay={0.5} />
      <g transform="rotate(-38 262 118)">
        <Ink d={rect(250, 108, 44, 12, 69)} w={3.6} delay={0.55} />
        <Ink d="M294 108 L302 114 L294 120" w={3.2} delay={0.6} />
      </g>
      <Ink d={line(288, 104, 336, 104, 70)} w={4} delay={0.65} className="sk-dash" />
      <Ink d={arrowHead(338, 104, 0, 12, 71)} w={3.6} delay={0.75} />
      {/* 3. design & build: browser under construction */}
      <Ink d={rect(348, 58, 116, 92, 72)} w={4.5} delay={0.7} />
      <Ink d={line(348, 82, 464, 82, 73)} w={3.6} delay={0.8} />
      <Ink d={`${circle(360, 70, 3.4, 3.4, 74)} ${circle(372, 70, 3.4, 3.4, 75)}`} w={2.8} delay={0.85} />
      <Ink d={rect(362, 94, 52, 34, 76)} w={3.4} delay={0.9} />
      <Ink d={`${line(362, 138, 434, 138, 77)} ${squiggle(424, 106, 3, 7, 78)}`} w={3} delay={0.95} />
      {/* feedback loop back from build to scope */}
      <Ink d="M404 152 C400 196 260 200 240 148" w={3.8} delay={1} className="sk-dash" />
      <Ink d={arrowHead(239, 146, 108, 11, 79)} w={3.4} delay={1.1} />
      {/* 4. launch */}
      <Ink d={line(464, 104, 510, 104, 80)} w={4} delay={1.1} className="sk-dash" />
      <Ink d={arrowHead(512, 104, 0, 12, 81)} w={3.6} delay={1.2} />
      <g className="sk-bob">
        <Ink d="M556 44 C580 66 588 106 576 142 C560 150 540 150 524 142 C512 106 520 66 544 44 C548 40 552 40 556 44" w={4.5} delay={1.2} />
        <Ink d={circle(550, 88, 11, 11, 82)} w={3.6} delay={1.3} />
        <Ink d="M524 142 C516 152 514 162 518 172 M576 142 C584 152 586 162 582 172" w={3.4} delay={1.35} />
        <Ink d="M540 152 C538 164 542 176 550 184 C558 176 562 164 560 152" w={3.8} delay={1.45} />
      </g>
      <Wash d={blob(550, 218, 40, 12, 83)} delay={1.4} />
      <Ink d="M508 214 C524 206 576 206 592 214" w={3.4} delay={1.5} />
    </>
  );
}

// -- AI training: a working dialogue — rough draft in, refined result out.
function DialogueScene() {
  return (
    <>
      {/* the person */}
      <Ink d={circle(76, 84, 20, 20, 91)} w={4.5} />
      <Ink d="M76 106 C60 122 52 148 54 178 M76 106 C94 120 100 146 98 178 M54 178 C66 186 88 186 98 178" w={4} delay={0.15} />
      {/* their rough question bubble */}
      <Ink d={rect(120, 52, 120, 54, 92)} w={4} delay={0.25} />
      <Ink d="M128 100 C122 114 112 122 100 126 C112 127 124 123 131 112" w={3.2} delay={0.35} />
      <Ink d={squiggle(134, 76, 5, 8, 93)} w={2.6} delay={0.4} />
      <Ink d={`${squiggle(134, 92, 2, 8, 94)} ${line(190, 92, 214, 92, 95)}`} w={2.6} delay={0.45} />
      {/* travel arrow to the AI */}
      <Ink d={line(244, 80, 310, 80, 96)} w={4} delay={0.55} className="sk-dash" />
      <Ink d={arrowHead(312, 80, 0, 12, 97)} w={3.6} delay={0.65} />
      {/* the AI spark */}
      <g className="sk-pop sk-pop--a">
        <Ink d="M360 40 L371 66 L398 70 L378 88 L384 116 L360 102 L336 116 L342 88 L322 70 L349 66 Z" w={4.5} delay={0.7} />
      </g>
      <Ink d={`${line(360, 16, 360, 28, 98)} ${line(408, 42, 398, 50, 99)} ${line(312, 42, 322, 50, 100)}`} w={3.2} delay={0.85} />
      {/* refined answer: cleaner, fuller bubble coming back */}
      <Ink d="M398 130 C410 132 418 140 420 152" w={3.8} delay={0.9} className="sk-dash" />
      <Ink d={arrowHead(420, 154, 96, 11, 101)} w={3.4} delay={1} />
      <Ink d={rect(254, 162, 250, 66, 103)} w={4.5} delay={1.05} />
      <Ink d="M254 176 C244 172 236 162 234 150 C244 156 252 162 256 168" w={3.2} delay={1.15} />
      <Ink d={`${line(274, 186, 420, 186, 104)} ${line(274, 206, 484, 206, 105)}`} w={3.2} delay={1.2} />
      {/* the person applies it on a document */}
      <g transform="rotate(-3 130 196)">
        <Paper d={patch(104, 166, 56, 66, 106)} />
        <Ink d={rect(104, 166, 56, 66, 107)} w={3.6} delay={1.2} />
        <Ink d={`${squiggle(114, 190, 3, 7, 108)} ${squiggle(114, 208, 2, 7, 109)}`} w={2.4} delay={1.3} />
      </g>
      <path className="sk-ink sk-recheck" d="M118 160 L128 172 L146 148" pathLength={1} style={{ strokeWidth: 4, '--d': '1.4s' } as CSSProperties} />
    </>
  );
}

// -- AI training: the practice cycle — try, review, improve — around a real task.
function CycleScene() {
  return (
    <>
      {/* the real task at the center */}
      <Wash d={patch(288, 96, 72, 76, 111)} delay={0.9} />
      <Paper d={patch(288, 94, 72, 76, 112)} />
      <Ink d={rect(288, 94, 72, 76, 113)} w={4.5} delay={0.95} />
      <Ink d={`${squiggle(300, 120, 4, 7, 114)} ${squiggle(300, 140, 3, 7, 115)}`} w={2.6} delay={1.05} />
      {/* the orbit */}
      <Ink d="M324 36 C424 38 498 88 502 150 C506 212 438 236 348 234 C240 232 140 222 138 150 C136 86 224 34 324 36" w={4} delay={0.1} className="sk-dash" />
      {/* direction arrowheads, clear of the stations: clockwise */}
      <Ink d={arrowHead(452, 66, 48, 13, 118)} w={3.8} delay={0.45} />
      <Ink d={arrowHead(316, 233, 178, 13, 119)} w={3.8} delay={0.75} />
      <Ink d={arrowHead(156, 92, 262, 13, 120)} w={3.8} delay={1.05} />
      {/* station 1 (top): try — a pencil writing */}
      <Ink d={squiggle(272, 20, 3, 8, 121)} w={2.8} delay={0.3} />
      <g transform="rotate(-32 344 22)">
        <Ink d={rect(330, 15, 34, 11, 122)} w={3.6} delay={0.35} />
        <Ink d="M364 15 L374 20.5 L364 26" w={3.2} delay={0.4} />
      </g>
      {/* station 2 (right): review — a magnifier */}
      <Ink d={circle(516, 138, 19, 19, 123)} w={4.2} delay={0.6} />
      <Ink d={line(530, 153, 546, 169, 124)} w={4.4} delay={0.65} />
      <Ink d={squiggle(507, 134, 2, 6, 125)} w={2.4} delay={0.7} />
      {/* station 3 (left): improve — a spark rising */}
      <Ink d={line(106, 168, 106, 142, 126)} w={3.8} delay={0.85} />
      <Ink d={arrowHead(106, 140, 90, 11, 127)} w={3.4} delay={0.9} />
      <g className="sk-pop sk-pop--a">
        <Ink d="M106 104 L112 118 L127 120 L115 130 L118 145 L106 137 L94 145 L97 130 L85 120 L100 118 Z" w={3.6} delay={1} />
      </g>
    </>
  );
}

// -- Help calls: your broken screen, a live call, the same screen fixed.
function ScreenshareScene() {
  return (
    <>
      {/* your screen: something broke */}
      <Paper d={patch(40, 56, 176, 114, 501)} />
      <Ink d={rect(40, 56, 176, 114, 502)} w={4.5} />
      <Ink d={line(40, 80, 216, 80, 503)} w={3.4} delay={0.1} />
      <Ink d={`${circle(53, 68, 3.4, 3.4, 504)} ${circle(65, 68, 3.4, 3.4, 505)}`} w={2.6} delay={0.15} />
      <Ink d={`${squiggle(58, 104, 4, 8, 506)} ${line(58, 132, 142, 132, 507)}`} w={2.8} delay={0.2} />
      <Wash d={blob(178, 122, 24, 22, 508)} delay={0.3} />
      <Ink d={`${line(167, 111, 189, 133, 509)} ${line(189, 111, 167, 133, 510)}`} w={4.2} delay={0.35} />
      <Ink d={line(20, 186, 236, 186, 511)} w={4.5} delay={0.1} />
      <Ink d="M30 170 L20 186 M226 170 L236 186" w={3.6} delay={0.15} />
      {/* the call: talk goes both ways, a face in the middle */}
      <Ink d="M248 112 C290 88 350 88 392 112" w={4} delay={0.45} className="sk-dash" />
      <Ink d={arrowHead(394, 113, 28, 12, 512)} w={3.6} delay={0.6} />
      <Ink d="M392 150 C350 174 290 174 248 150" w={4} delay={0.55} className="sk-dash" />
      <Ink d={arrowHead(246, 149, 208, 12, 513)} w={3.6} delay={0.7} />
      <g className="sk-pop sk-pop--a">
        <Ink d={circle(320, 131, 20, 20, 514)} w={3.8} delay={0.6} />
        <Ink d={`${circle(313, 126, 1.6, 1.6, 515)} ${circle(327, 126, 1.6, 1.6, 516)}`} w={2.6} delay={0.7} />
        <Ink d="M311 136 C316 143 324 143 329 136" w={3} delay={0.75} />
      </g>
      {/* the same screen, working */}
      <Wash d={patch(424, 58, 176, 112, 517)} delay={0.9} />
      <Paper d={patch(424, 56, 176, 114, 518)} />
      <Ink d={rect(424, 56, 176, 114, 519)} w={4.5} delay={0.85} />
      <Ink d={line(424, 80, 600, 80, 520)} w={3.4} delay={0.9} />
      <Ink d={`${circle(437, 68, 3.4, 3.4, 521)} ${circle(449, 68, 3.4, 3.4, 522)}`} w={2.6} delay={0.95} />
      <Ink d={`${line(442, 104, 520, 104, 523)} ${line(442, 132, 534, 132, 524)}`} w={2.8} delay={1} />
      <path className="sk-ink sk-recheck" d="M552 118 L562 129 L582 104" pathLength={1} style={{ strokeWidth: 4.4, '--d': '1.15s' } as CSSProperties} />
      <Ink d="M500 140 L500 162 L506 156 L510 165 L514 163 L510 154 L518 154 Z" w={2.8} delay={1.1} />
      <Ink d={line(404, 186, 620, 186, 525)} w={4.5} delay={0.85} />
      <Ink d="M414 170 L404 186 M610 170 L620 186" w={3.6} delay={0.9} />
    </>
  );
}

// -- Help calls: what goes wrong alone — a warning, a tangle, then plugged back in.
function RescueScene() {
  return (
    <>
      {/* the warning */}
      <Wash d={blob(104, 128, 58, 50, 531)} />
      <Ink d="M104 54 C126 92 146 128 166 166 C124 168 82 168 42 166 C62 128 82 92 104 54" w={4.5} />
      <Ink d={line(104, 92, 104, 132, 532)} w={5} delay={0.15} />
      <Ink d={circle(104, 150, 3.4, 3.4, 533)} w={4} delay={0.2} />
      {/* the tangle */}
      <Ink d="M178 140 C206 86 244 196 268 132 C288 76 322 204 348 130 C362 92 384 104 400 130" w={4.2} delay={0.35} />
      <Ink d="M226 118 C240 104 258 112 252 128 C246 142 226 138 230 124" w={3} delay={0.5} />
      {/* plug meets socket */}
      <Ink d={rect(400, 108, 46, 44, 534)} w={4.5} delay={0.6} />
      <Ink d={`${line(446, 120, 470, 120, 535)} ${line(446, 140, 470, 140, 536)}`} w={4} delay={0.7} />
      <Wash d={patch(470, 92, 66, 76, 537)} delay={0.8} />
      <Paper d={patch(470, 92, 66, 76, 538)} />
      <Ink d={rect(470, 92, 66, 76, 539)} w={4.5} delay={0.75} />
      <Ink d={line(536, 130, 572, 130, 540)} w={4} delay={0.9} className="sk-dash" />
      <g className="sk-pop sk-pop--a">
        <Ink d={circle(598, 130, 22, 22, 541)} w={4} delay={1} />
      </g>
      <path className="sk-ink sk-recheck" d="M587 130 L595 139 L610 120" pathLength={1} style={{ strokeWidth: 4.2, '--d': '1.15s' } as CSSProperties} />
    </>
  );
}

const SCENES: Record<ServiceDiagramName, () => React.ReactElement> = {
  machine: MachineScene,
  loop: LoopScene,
  process: ProcessScene,
  dialogue: DialogueScene,
  cycle: CycleScene,
  screenshare: ScreenshareScene,
  rescue: RescueScene,
};

export function ServiceDiagram({ name, className = '' }: { name: ServiceDiagramName; className?: string }) {
  const Scene = SCENES[name];
  return (
    <span className={`service-diagram service-diagram--${name} ${className}`} data-reveal aria-hidden="true">
      <svg className="sk" viewBox="0 0 640 260">
        <Scene />
      </svg>
    </span>
  );
}

// -- Tiny per-bullet icons for the websites "what we can build" list (48x48).
const BULLET_ICONS: Record<BulletIconName, () => React.ReactElement> = {
  // storefront business site: browser frame with an awning
  storefront: () => (
    <>
      <Ink d={rect(6, 8, 36, 32, 201)} w={3.4} />
      <Ink d="M8 8 C10 16 14 18 18 14 C20 18 26 18 28 14 C31 18 37 18 40 13" w={2.8} delay={0.1} />
      <Ink d={rect(20, 24, 10, 16, 202)} w={2.6} delay={0.2} />
    </>
  ),
  // portfolio: grid of thumbnails
  portfolio: () => (
    <>
      <Ink d={rect(6, 8, 36, 32, 203)} w={3.4} />
      <Ink d={`${rect(11, 14, 12, 10, 204)} ${rect(26, 14, 12, 10, 205)} ${rect(11, 27, 12, 10, 206)} ${rect(26, 27, 12, 10, 207)}`} w={2.4} delay={0.1} />
      <Ink d="M13 22 L17 17 L20 21 M28 22 L32 17 L35 21" w={2} delay={0.2} />
    </>
  ),
  // landing page: single page funneling to one CTA button
  landing: () => (
    <>
      <Ink d={rect(9, 5, 30, 38, 208)} w={3.4} />
      <Ink d={`${line(14, 13, 34, 13, 209)} ${line(14, 19, 30, 19, 210)}`} w={2.2} delay={0.1} />
      <Ink d="M24 22 L24 28 M21 25 L24 29 L27 25" w={2.4} delay={0.2} />
      <Ink d={rect(15, 31, 18, 7, 211)} w={2.6} delay={0.3} />
    </>
  ),
  // shop: browser with a cart
  shop: () => (
    <>
      <Ink d={rect(6, 8, 36, 32, 212)} w={3.4} />
      <Ink d="M12 16 L15 16 L19 30 L33 30 L36 20 L17 20" w={2.6} delay={0.1} />
      <Ink d={`${circle(22, 35, 2.4, 2.4, 213)} ${circle(30, 35, 2.4, 2.4, 214)}`} w={2.2} delay={0.2} />
    </>
  ),
  // redesign: messy frame arrowing into a clean one
  redesign: () => (
    <>
      <Ink d={rect(3, 12, 16, 20, 215)} w={2.8} />
      <Ink d={`${squiggle(6, 18, 2, 5, 216)} ${squiggle(5, 25, 2, 5, 217)}`} w={2} delay={0.1} />
      <Ink d={line(21, 22, 27, 22, 218)} w={2.4} delay={0.15} />
      <Ink d="M25 19 L28 22 L25 25" w={2.4} delay={0.2} />
      <Ink d={rect(30, 10, 16, 24, 219)} w={2.8} delay={0.2} />
      <Ink d={`${line(33, 17, 43, 17, 220)} ${line(33, 23, 43, 23, 221)} ${rect(33, 26, 10, 5, 222)}`} w={1.8} delay={0.3} />
    </>
  ),
  // automation: form data collection — a form sliding into a tray
  'form-collect': () => (
    <>
      <Ink d={rect(12, 5, 24, 24, 301)} w={3.2} />
      <Ink d={`${line(17, 12, 31, 12, 302)} ${line(17, 18, 28, 18, 303)}`} w={2.2} delay={0.1} />
      <Ink d="M24 29 L24 36 M21 33 L24 37 L27 33" w={2.6} delay={0.2} />
      <Ink d="M8 38 L40 38 L36 44 L12 44 Z" w={3} delay={0.25} />
    </>
  ),
  // automation: documents and reports — sheet with folded corner and lines
  documents: () => (
    <>
      <Ink d="M12 6 L30 6 L38 14 L38 42 L12 42 Z" w={3.2} />
      <Ink d="M30 6 L30 14 L38 14" w={2.6} delay={0.1} />
      <Ink d={`${line(17, 21, 33, 21, 304)} ${line(17, 27, 31, 27, 305)} ${line(17, 33, 33, 33, 306)}`} w={2.2} delay={0.15} />
    </>
  ),
  // automation: task tracking — checklist with checks
  tracking: () => (
    <>
      <Ink d={`${line(14, 12, 20, 18, 307)} ${line(19, 17, 28, 8, 308)}`} w={2.8} />
      <Ink d={`${line(14, 30, 20, 36, 309)} ${line(19, 35, 28, 26, 310)}`} w={2.8} delay={0.15} />
      <Ink d={`${line(31, 13, 42, 13, 311)} ${line(31, 31, 40, 31, 312)}`} w={2.4} delay={0.2} />
    </>
  ),
  // automation: data transfer between tools — two windows, arrows both ways
  transfer: () => (
    <>
      <Ink d={rect(4, 10, 16, 14, 313)} w={3} />
      <Ink d={rect(28, 24, 16, 14, 314)} w={3} delay={0.1} />
      <Ink d="M22 13 L34 13 M31 10 L35 13 L31 16" w={2.6} delay={0.2} />
      <Ink d="M26 35 L14 35 M17 32 L13 35 L17 38" w={2.6} delay={0.3} />
    </>
  ),
  // automation: reminders — a bell
  reminder: () => (
    <>
      <Ink d="M24 8 C15 8 12 17 12 26 L10 32 L38 32 L36 26 C36 17 33 8 24 8" w={3.2} />
      <Ink d="M20 37 C20 41 28 41 28 37" w={2.8} delay={0.15} />
      <Ink d={`${line(8, 12, 4, 8, 315)} ${line(40, 12, 44, 8, 316)}`} w={2.4} delay={0.25} />
    </>
  ),
  // ai training: choosing the right tool — one of three shapes picked
  'choose-tool': () => (
    <>
      <Ink d={rect(4, 18, 11, 11, 317)} w={2.8} />
      <Ink d={circle(39, 23.5, 5.5, 5.5, 318)} w={2.8} delay={0.05} />
      <Ink d="M20 29 L25.5 18 L31 29 Z" w={2.8} delay={0.1} />
      <Ink d={circle(25.5, 23.5, 12, 12, 319)} w={2.4} delay={0.2} className="sk-dash" />
      <path className="sk-ink sk-recheck" d="M21 23 L24.5 27 L30 18" pathLength={1} style={{ strokeWidth: 2.6, '--d': '0.35s' } as CSSProperties} />
    </>
  ),
  // ai training: prompting — chat bubble with a spark
  prompt: () => (
    <>
      <Ink d={rect(7, 10, 30, 22, 320)} w={3.2} />
      <Ink d="M15 32 C13 38 9 41 5 42 C11 43 17 40 19 34" w={2.6} delay={0.1} />
      <Ink d={squiggle(13, 20, 3, 6, 321)} w={2.2} delay={0.15} />
      <Ink d="M38 4 L39.5 8 L43.5 9 L39.5 10.5 L38 14.5 L36.5 10.5 L32.5 9 L36.5 8 Z" w={2.4} delay={0.25} />
    </>
  ),
  // ai training: writing and editing — pencil over a sheet
  writing: () => (
    <>
      <Ink d="M12 8 L34 8 L34 40 L12 40 Z" w={3.2} />
      <Ink d={`${line(16, 15, 30, 15, 322)} ${line(16, 21, 27, 21, 323)}`} w={2.2} delay={0.1} />
      <g transform="rotate(-35 30 32)">
        <Ink d={rect(24, 27, 22, 7, 324)} w={2.6} delay={0.2} />
        <Ink d="M46 27 L51 30.5 L46 34" w={2.4} delay={0.25} />
      </g>
    </>
  ),
  // ai training: organizing information — a tidy aligned stack
  organize: () => (
    <>
      <Ink d={rect(10, 8, 28, 9, 325)} w={3} />
      <Ink d={rect(10, 20, 28, 9, 326)} w={3} delay={0.1} />
      <Ink d={rect(10, 32, 28, 9, 327)} w={3} delay={0.2} />
      <Ink d={`${line(15, 12.5, 26, 12.5, 328)} ${line(15, 24.5, 26, 24.5, 329)} ${line(15, 36.5, 26, 36.5, 330)}`} w={2} delay={0.3} />
    </>
  ),
  // ai training: repeatable process — circular arrow around a dot
  repeatable: () => (
    <>
      <Ink d="M24 10 C33 10 39 17 39 24 C39 32 32 38 24 38 C16 38 9 32 9 24 C9 19 12 14 17 12" w={3.2} />
      <Ink d="M14 8 L18 13 L22 8" w={2.8} delay={0.15} />
      <Ink d={circle(24, 24, 3.5, 3.5, 331)} w={2.8} delay={0.25} />
    </>
  ),
  // business types: appointment scheduling — calendar page with a clock
  scheduling: () => (
    <>
      <Ink d={rect(8, 8, 32, 30, 401)} w={3.2} />
      <Ink d={`${line(8, 17, 40, 17, 402)} ${line(16, 4, 16, 10, 403)} ${line(32, 4, 32, 10, 404)}`} w={2.6} delay={0.1} />
      <Ink d={circle(24, 28, 7, 7, 405)} w={2.8} delay={0.15} />
      <Ink d="M24 24 L24 28 L27.5 30" w={2.4} delay={0.25} />
    </>
  ),
  // business types: fully digital — cursor clicking a screen
  digital: () => (
    <>
      <Ink d={rect(7, 7, 30, 22, 406)} w={3.2} />
      <Ink d={squiggle(12, 15, 3, 6, 407)} w={2.2} delay={0.1} />
      <Ink d={`${line(18, 34, 26, 34, 408)} ${line(22, 29, 22, 34, 409)}`} w={2.6} delay={0.15} />
      <Ink d="M32 22 L32 38 L36 33.5 L38.5 39 L41 37.5 L38.5 32 L43 32 Z" w={2.6} delay={0.25} />
    </>
  ),
  // business types: local brick-and-mortar — storefront with a map pin
  local: () => (
    <>
      <Ink d="M10 20 L10 40 L34 40 L34 20" w={3.2} />
      <Ink d="M8 20 C9 13 12 10 14 12 C15 8 20 8 22 11 C25 8 30 9 31 13 C34 12 36 15 36 20" w={2.8} delay={0.1} />
      <Ink d={rect(19, 26, 8, 14, 410)} w={2.4} delay={0.2} />
      <Ink d="M35 4 C38.5 4 40.5 6.5 40.5 9.5 C40.5 13.5 35 18 35 18 C35 18 29.5 13.5 29.5 9.5 C29.5 6.5 31.5 4 35 4" w={2.4} delay={0.25} />
      <Ink d={circle(35, 9.5, 2, 2, 411)} w={2} delay={0.3} />
    </>
  ),
  // help calls: AI-written code that broke — a bug
  bug: () => (
    <>
      <Ink d={circle(24, 28, 9, 12, 601)} w={3.2} />
      <Ink d={circle(24, 13, 5, 4.5, 602)} w={2.8} delay={0.1} />
      <Ink d={`${line(15, 22, 7, 18, 603)} ${line(15, 29, 6, 29, 604)} ${line(15, 35, 8, 40, 605)} ${line(33, 22, 41, 18, 606)} ${line(33, 29, 42, 29, 607)} ${line(33, 35, 40, 40, 608)}`} w={2.4} delay={0.2} />
      <Ink d={line(24, 18, 24, 39, 609)} w={2} delay={0.3} />
    </>
  ),
  // help calls: a deploy that won't go live — cloud, arrow stuck below it
  'deploy-fail': () => (
    <>
      <Ink d="M12 28 C5 28 4 19 11 18 C11 10 20 8 23 14 C26 7 37 8 37 17 C44 17 45 28 37 28 Z" w={3} />
      <Ink d="M24 46 L24 34 M19 38 L24 33 L29 38" w={2.8} delay={0.15} />
      <Ink d={`${line(34, 34, 42, 42, 610)} ${line(42, 34, 34, 42, 611)}`} w={2.8} delay={0.25} />
    </>
  ),
  // help calls: a site that dropped out of search — magnifier, falling line
  'search-drop': () => (
    <>
      <Ink d={circle(20, 20, 13, 13, 612)} w={3.2} />
      <Ink d={line(30, 30, 42, 42, 613)} w={4} delay={0.1} />
      <Ink d="M12 15 L18 21 L22 18 L28 26 M24 26 L28 26 L28 22" w={2.4} delay={0.2} />
    </>
  ),
  // help calls: a paid tool that never got used — credit card
  card: () => (
    <>
      <Ink d={rect(5, 12, 38, 26, 614)} w={3.2} />
      <Ink d={line(5, 20, 43, 20, 615)} w={3} delay={0.1} />
      <Ink d={`${line(11, 30, 22, 30, 616)} ${line(28, 30, 33, 30, 617)}`} w={2.6} delay={0.2} />
    </>
  ),
  // help calls: too many tools — stacked, misaligned layers
  stack: () => (
    <>
      <Ink d="M24 8 L42 16 L24 24 L6 16 Z" w={3} />
      <Ink d="M8 23 L24 31 L40 23" w={2.8} delay={0.12} />
      <Ink d="M10 31 L24 38 L38 30" w={2.8} delay={0.22} />
      <Ink d={squiggle(36, 40, 2, 5, 618)} w={2.2} delay={0.3} />
    </>
  ),
  // help calls: vibe coding — code brackets
  code: () => (
    <>
      <Ink d="M16 13 L6 24 L16 35" w={3.4} />
      <Ink d="M32 13 L42 24 L32 35" w={3.4} delay={0.1} />
      <Ink d={line(28, 9, 20, 39, 619)} w={3} delay={0.2} />
    </>
  ),
  // help calls: the call itself — video camera
  video: () => (
    <>
      <Ink d={rect(4, 13, 28, 22, 620)} w={3.2} />
      <Ink d="M32 20 L44 13 L44 35 L32 28" w={3} delay={0.1} />
      <Ink d={circle(14, 21, 3, 3, 621)} w={2.4} delay={0.2} />
    </>
  ),
  // help calls: what comes next — a signpost
  'next-step': () => (
    <>
      <Ink d={line(14, 6, 14, 44, 622)} w={3.2} />
      <Ink d="M14 10 L35 10 L42 16.5 L35 23 L14 23" w={3} delay={0.1} />
      <Ink d={line(6, 44, 22, 44, 623)} w={3} delay={0.2} />
      <path className="sk-ink sk-recheck" d="M20 16.5 L24 20 L31 13" pathLength={1} style={{ strokeWidth: 2.4, '--d': '0.3s' } as CSSProperties} />
    </>
  ),
  // help calls risk: a leaked API key
  key: () => (
    <>
      <Ink d={circle(14, 24, 8, 8, 624)} w={3.2} />
      <Ink d={line(22, 24, 43, 24, 625)} w={3.2} delay={0.1} />
      <Ink d={`${line(35, 24, 35, 31, 626)} ${line(41, 24, 41, 30, 627)}`} w={3} delay={0.2} />
      <Ink d={circle(14, 24, 2.5, 2.5, 628)} w={2.4} delay={0.25} />
    </>
  ),
  // help calls risk: work overwritten — an arrow turning back
  undo: () => (
    <>
      <Ink d="M10 20 L30 20 C38 20 43 26 43 32 C43 38 38 42 31 42 L20 42" w={3.2} />
      <Ink d="M17 12 L9 20 L17 28" w={3.2} delay={0.15} />
    </>
  ),
  // help calls risk: traffic drop after a change — falling chart
  'chart-down': () => (
    <>
      <Ink d="M6 6 L6 42 L44 42" w={3} />
      <Ink d="M10 12 L19 20 L26 16 L38 32" w={3} delay={0.15} />
      <Ink d="M31 32 L38 32 L38 25" w={2.8} delay={0.25} />
    </>
  ),
  // help calls risk: an automation that runs twice — two envelopes
  duplicate: () => (
    <>
      <Ink d={rect(4, 9, 26, 18, 629)} w={3} />
      <Ink d="M5 10 L17 19 L29 10" w={2.4} delay={0.1} />
      <Paper d={patch(17, 22, 26, 18, 630)} />
      <Ink d={rect(17, 22, 26, 18, 631)} w={3} delay={0.15} />
      <Ink d="M18 23 L30 32 L42 23" w={2.4} delay={0.25} />
    </>
  ),
  // help calls risk: a ballooning AI bill — stacked coins
  coins: () => (
    <>
      <Ink d={circle(20, 34, 13, 5, 632)} w={3} />
      <Ink d="M7 34 L7 40 C7 46 33 46 33 40 L33 34" w={2.8} delay={0.1} />
      <Ink d={circle(26, 20, 13, 5, 633)} w={3} delay={0.15} />
      <Ink d="M13 20 L13 26 C13 31 39 31 39 26 L39 20" w={2.8} delay={0.2} />
      <Ink d="M40 4 L40 13 M36 8 L40 4 L44 8" w={2.4} delay={0.3} />
    </>
  ),
  // help calls risk: a fix that hides the problem — a bandage
  bandage: () => (
    <>
      <g transform="rotate(-38 24 24)">
        <Ink d={rect(5, 17, 38, 14, 634)} w={3} />
        <Ink d={rect(18, 17, 12, 14, 635)} w={2.6} delay={0.1} />
        <Ink d={`${circle(21.5, 21.5, 0.8, 0.8, 636)} ${circle(26.5, 26.5, 0.8, 0.8, 637)}`} w={2.2} delay={0.2} />
      </g>
    </>
  ),
};



export function BulletIcon({ name }: { name: BulletIconName }) {
  const Icon = BULLET_ICONS[name];
  return (
    <span className="service-bullet-icon" aria-hidden="true">
      <svg className="sk" viewBox="0 0 48 48">
        <Icon />
      </svg>
    </span>
  );
}
