// Generates OG share-card HTML in the site's hand-drawn illustration language.
// Usage: node scripts/generate-og.mjs   — writes /tmp/og-render/*.html + manifest.json
// Render with: python3 scripts/render-og.py public/og
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

/* ---------- seeded sketch generators (ported from site/sketch.tsx) ---------- */
function random(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v) => Math.round(v * 10) / 10;
const pt = ([x, y]) => `${n(x)} ${n(y)}`;
function smooth(points) {
  let d = `M${pt(points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}
function line(x1, y1, x2, y2, seed = 1) {
  const r = random(seed);
  const jitter = () => (r() - 0.5) * 2;
  const dx = x2 - x1, dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length, uy = dy / length;
  const bow = length * 0.018 * jitter();
  const start = [x1 - ux * 2 + jitter(), y1 - uy * 2 + jitter()];
  const end = [x2 + ux * 2 + jitter(), y2 + uy * 2 + jitter()];
  const mid = [(x1 + x2) / 2 - uy * bow, (y1 + y2) / 2 + ux * bow];
  return `M${pt(start)} Q${pt(mid)} ${pt(end)}`;
}
function rect(x, y, w, h, seed = 1) {
  return [line(x, y, x + w, y, seed), line(x + w, y, x + w, y + h, seed + 1), line(x + w, y + h, x, y + h, seed + 2), line(x, y + h, x, y, seed + 3)].join(' ');
}
function circle(cx, cy, rx, ry = rx, seed = 1, overshoot = 0.45) {
  const r = random(seed);
  const start = r() * Math.PI * 2, p1 = r() * Math.PI * 2, p2 = r() * Math.PI * 2;
  const steps = 20, sweep = Math.PI * 2 + overshoot;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (sweep * i) / steps;
    const k = 1 + 0.035 * Math.sin(2 * a + p1) + 0.02 * Math.sin(3 * a + p2);
    points.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smooth(points);
}
const blob = (cx, cy, rx, ry = rx, seed = 1) => `${circle(cx, cy, rx, ry, seed, 0)} Z`;
function patch(x, y, w, h, seed = 1) {
  const r = random(seed);
  const j = () => (r() - 0.5) * 6;
  return `M${pt([x + j(), y + j()])} L${pt([x + w + j(), y + j()])} L${pt([x + w + j(), y + h + j()])} L${pt([x + j(), y + h + j()])} Z`;
}
function squiggle(x, y, loops, size = 10, seed = 1) {
  const r = random(seed);
  let d = `M${n(x)} ${n(y)} l${n(size * 0.3)} ${n(-size * 0.15)}`;
  for (let i = 0; i < loops; i++) {
    const h = size * (0.85 + r() * 0.3);
    d += ` c${n(size * 0.5)} ${n(-h * 0.2)} ${n(size * 0.75)} ${n(-h)} ${n(size * 0.35)} ${n(-h)}`;
    d += ` c${n(-size * 0.4)} 0 ${n(-size * 0.45)} ${n(h)} ${n(size * 0.55)} ${n(h)}`;
  }
  return d;
}
function cloud(x, y, s = 1) {
  const p = (dx, dy) => `${x + dx * s} ${y + dy * s}`;
  return `M${p(0, 0)} C${p(-10, 0)} ${p(-12, -14)} ${p(0, -16)} C${p(2, -30)} ${p(24, -32)} ${p(28, -18)} C${p(38, -24)} ${p(50, -14)} ${p(44, -2)} C${p(46, 4)} ${p(40, 6)} ${p(36, 4)} L${p(0, 0)}`;
}

/* ---------- drawings: faithful ports of site/spots.tsx, animation dropped ---------- */
const ink = (d, w) => `<path class="ink" stroke-width="${w}" d="${d}"/>`;
const wash = (d) => `<path class="wash" d="${d}"/>`;
const paper = (d) => `<path class="paperfill" d="${d}"/>`;
const spots = {
  talk: () =>
    wash(blob(96, 84, 58, 38, 101)) + wash(blob(170, 160, 44, 30, 102)) +
    ink('M40 72 C42 44 122 36 152 56 C178 74 160 116 120 120 L88 146 L94 118 C58 116 38 98 40 72', 5) +
    ink(squiggle(66, 88, 5, 10, 103), 3.2) +
    paper('M122 150 C120 128 170 120 196 134 C220 148 212 182 186 186 L200 210 L170 190 C140 190 124 172 122 150') +
    ink('M122 150 C120 128 170 120 196 134 C220 148 212 182 186 186 L200 210 L170 190 C140 190 124 172 122 150', 5) +
    ink('M160 146 C160 136 178 136 178 148 C178 158 168 158 168 166 M168 176 L168 177', 4.5),
  proposal: () =>
    wash(patch(64, 50, 104, 148, 111)) + wash(blob(172, 160, 30, 30, 112)) +
    ink(rect(52, 38, 116, 164, 113), 5) +
    ink(line(70, 66, 150, 66, 114), 5.5) +
    ink(`${squiggle(70, 98, 6, 9, 115)} ${squiggle(70, 122, 5, 9, 116)} ${squiggle(70, 146, 3, 9, 117)}`, 3.2) +
    paper(blob(172, 160, 28, 28, 118)) +
    ink(circle(172, 160, 28, 28, 118), 4.5) +
    ink('M157 160 C161 164 164 168 167 172 C173 162 180 153 189 145', 5),
  launch: () =>
    wash(patch(42, 112, 118, 88, 121)) + wash('M152 74 L212 46 L184 104 Z') +
    ink(rect(32, 104, 128, 98, 122), 5) +
    ink(line(32, 126, 160, 126, 123), 4.5) +
    ink(`${circle(46, 115, 3.5, 3.5, 124)} ${circle(58, 115, 3.5, 3.5, 125)}`, 3) +
    ink(`${squiggle(48, 160, 6, 9, 126)} ${line(48, 182, 124, 182, 127)}`, 3.4) +
    ink('M98 102 C96 74 124 66 146 78', 4) +
    paper('M146 78 L218 40 L186 110 L172 90 Z') +
    ink('M146 78 L218 40 L186 110 L172 90 Z M172 90 L218 40', 4.5),
  balloon: () =>
    ink(cloud(28, 160, 1), 4) + ink(cloud(176, 96, 0.8), 4) +
    wash(patch(62, 42, 122, 82, 131)) + wash(patch(104, 172, 36, 26, 132)) +
    ink(rect(56, 36, 128, 90, 133), 5) +
    ink('M58 40 C82 64 104 82 120 94 C138 82 160 62 182 38', 4.5) +
    ink(`${line(74, 126, 108, 170, 134)} ${line(166, 126, 134, 170, 135)}`, 3.6) +
    ink(rect(104, 168, 36, 30, 136), 4.5) +
    ink(line(110, 182, 134, 182, 137), 3),
  calendar: () =>
    wash(patch(40, 52, 140, 34, 141)) + wash(blob(128, 170, 20, 18, 142)) +
    ink(rect(34, 46, 152, 146, 143), 5) +
    ink(`${line(34, 86, 186, 86, 144)} ${line(66, 34, 66, 58, 145)} ${line(154, 34, 154, 58, 146)}`, 4.5) +
    ink(`${line(72, 86, 72, 192, 147)} ${line(110, 86, 110, 192, 148)} ${line(148, 86, 148, 192, 149)} ${line(34, 122, 186, 122, 150)} ${line(34, 158, 186, 158, 151)}`, 3) +
    ink('M44 94 L62 114 M62 94 L44 114 M82 94 L100 114 M100 94 L82 114 M120 94 L138 114 M138 94 L120 114', 3.6) +
    ink(circle(129, 175, 20, 16, 152, 0.6), 4.5) +
    wash(blob(200, 196, 26, 26, 153)) +
    paper(blob(196, 192, 26, 26, 154)) +
    ink(circle(196, 192, 26, 26, 154), 4.5) +
    ink('M196 192 L196 174 M196 192 L208 198', 4),
  results: () =>
    wash(patch(50, 142, 26, 58, 161)) + wash(patch(126, 122, 26, 78, 162)) +
    ink(line(26, 202, 214, 202, 163), 5) +
    ink(`${rect(48, 140, 28, 62, 164)} ${rect(86, 100, 28, 102, 165)} ${rect(124, 120, 28, 82, 166)} ${rect(162, 70, 28, 132, 167)}`, 4.5) +
    wash(blob(104, 88, 32, 32, 168)) +
    ink(circle(104, 88, 34, 34, 169), 5) +
    ink('M128 112 L166 150', 10),
  notebook: () =>
    wash(patch(52, 42, 114, 30, 171)) + wash('M150 186 L196 84 L210 90 L164 192 Z') +
    ink(rect(46, 36, 122, 170, 172), 5) +
    ink(line(46, 76, 168, 76, 173), 4.5) +
    ink(`${squiggle(64, 108, 6, 10, 174)} ${squiggle(64, 136, 6, 10, 175)} ${squiggle(64, 164, 4, 10, 176)}`, 3.4) +
    paper('M150 190 L198 82 L214 90 L166 198 Z') +
    ink('M150 190 L198 82 L214 90 L166 198 Z M150 190 L156 214 L166 198 M192 96 L208 104', 4.5),
  signpost: () =>
    wash(patch(58, 90, 128, 56, 181)) + wash(patch(114, 150, 14, 68, 182)) +
    ink(line(120, 34, 120, 220, 183), 5) +
    paper('M66 46 L160 46 L160 34 L188 58 L160 82 L160 70 L66 70 Z') +
    ink('M66 46 L160 46 L160 34 L188 58 L160 82 L160 70 L66 70 Z', 4.5) +
    paper(patch(52, 86, 136, 64, 184)) +
    wash(patch(60, 92, 124, 52, 185)) +
    ink(rect(52, 86, 136, 64, 186), 5) +
    ink(`${squiggle(68, 112, 7, 10, 187)} ${squiggle(68, 134, 5, 10, 188)}`, 3.2) +
    ink('M82 176 C108 170 130 182 158 174 L152 196 C126 204 106 192 78 198 Z', 4.5) +
    ink(line(76, 222, 164, 222, 189), 4),
  cliff: () =>
    wash(patch(150, 42, 52, 46, 191)) +
    ink(circle(176, 64, 22, 22, 192), 4.5) +
    ink(`${line(150, 42, 150, 30, 193)} ${line(174, 34, 176, 22, 194)} ${line(200, 42, 202, 32, 195)} ${line(154, 88, 148, 98, 196)} ${line(198, 88, 206, 96, 197)}`, 3.4) +
    ink(cloud(30, 74, 0.85), 4) +
    wash(blob(96, 182, 110, 40, 198)) +
    ink('M20 150 C60 138 120 136 168 142 C196 146 216 144 226 138', 5) +
    ink('M168 142 L196 194 L20 194 L40 164 C90 156 140 150 168 142', 5) +
    ink(squiggle(58, 172, 6, 8, 199), 2.8) +
    ink(squiggle(52, 184, 8, 8, 200), 2.8) +
    ink('M26 210 C36 204 48 204 58 210 C68 216 80 216 90 210 C100 204 112 204 122 210 C132 216 144 216 154 210 C164 204 176 204 186 210 C196 216 208 216 218 210', 4) +
    ink('M40 226 C50 220 62 220 72 226 C82 232 94 232 104 226 C114 220 126 220 136 226 C146 232 158 232 168 226', 3.4) +
    ink(line(186, 142, 186, 116, 201), 3.6) +
    ink('M186 116 C186 108 196 104 202 108 C210 112 208 122 200 124 M186 116 C192 118 198 118 202 114', 3.2),
  elevator: () =>
    wash(patch(66, 30, 84, 170, 211)) + wash(blob(180, 200, 34, 26, 212)) +
    ink('M24 56 C70 46 130 42 190 46 C206 47 218 44 226 38', 5) +
    ink(rect(84, 48, 58, 152, 213), 5) +
    ink(line(113, 48, 113, 200, 214), 3.4) +
    ink(`${line(84, 86, 142, 86, 215)} ${line(84, 124, 142, 124, 216)} ${line(84, 162, 142, 162, 217)}`, 3) +
    paper(patch(92, 96, 42, 52, 218)) +
    ink(rect(92, 96, 42, 52, 219), 4.5) +
    ink(line(113, 96, 113, 148, 220), 3) +
    ink('M101 122 L110 131 M110 122 L101 131', 3.4) +
    ink(line(142, 200, 84, 200, 221), 5) +
    ink('M150 216 C160 210 172 210 182 216 C192 222 204 222 214 216', 3.8) +
    ink('M164 228 C174 222 186 222 196 228', 3) +
    ink('M46 176 C44 162 60 156 70 162 C80 156 96 162 94 176 L88 196 L82 178 C66 180 48 188 46 176', 3.4),
  paraglider: () =>
    ink(cloud(150, 62, 0.9), 4) + ink(cloud(24, 116, 0.7), 4) +
    wash('M40 60 C74 30 150 26 192 52 C200 58 198 66 190 66 C150 50 84 54 50 74 C40 78 34 68 40 60 Z') +
    ink('M40 60 C74 30 150 26 192 52 C200 58 198 66 190 66 C150 50 84 54 50 74 C40 78 34 68 40 60 Z', 5) +
    ink('M56 72 C86 58 146 54 182 62', 3.2) +
    ink(`${line(58, 74, 96, 128, 231)} ${line(176, 64, 132, 128, 232)} ${line(96, 62, 108, 128, 233)} ${line(138, 58, 120, 128, 234)}`, 2.8) +
    ink('M104 128 L128 128 L124 138 L108 138 Z', 4) +
    ink(circle(116, 152, 6.5, 6.5, 235), 3.6) +
    ink('M116 158 C112 166 110 174 112 182 M116 158 C122 164 126 170 126 178 M112 168 L104 162 M120 166 L128 160 M112 182 C110 190 112 196 116 200 M126 178 C128 188 124 194 118 200', 3.2) +
    ink('M16 226 C28 220 40 220 52 226 C64 232 76 232 88 226 C100 220 112 220 124 226 C136 232 148 232 160 226 C172 220 184 220 196 226 C208 232 218 232 226 228', 4),
};
function spotSvg(name) {
  return `<svg viewBox="0 0 240 240" style="width:100%;height:auto;display:block">${spots[name]()}</svg>`;
}

/* ---------- fonts ---------- */
const b64 = (p) => readFileSync(p).toString('base64');
const fonts = [
  ['Heblock', 900, 'public/fonts/Heblock-Black-v2.woff2'],
  ['Heblock', 700, 'public/fonts/Heblock-Bold-v2.woff2'],
  ['Heblock', 400, 'public/fonts/Heblock-Regular-v2.woff2'],
  ['Heebo', '200 900', 'public/fonts/Heebo-hebrew.woff2'],
  ['Heebo', '200 900', 'public/fonts/Heebo-latin.woff2'],
  ['Anton', 400, 'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2'],
  ['Instrument Serif', 400, 'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2'],
  ['JetBrains Mono', 400, 'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'],
].map(([fam, weight, path]) => `@font-face{font-family:'${fam}';font-style:normal;font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${b64(path)}) format('woff2');}`).join('\n');

/* ---------- template ---------- */
function template(cfg) {
  const rtl = cfg.dir === 'rtl';
  const titleLines = cfg.lines.map(([text, accent]) =>
    `<div class="tline${accent ? ' accent' : ''}">${text}</div>`).join('');
  return `<!doctype html><html dir="${cfg.dir}" lang="${cfg.lang}"><head><meta charset="utf-8"><style>
${fonts}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{
  font-family:'Heebo',sans-serif;
  background:#f2efe9;
  background-image:radial-gradient(rgb(22 22 20 / 8%) 1.2px, transparent 1.2px);
  background-size:26px 26px;
  color:#161614;
  display:flex;flex-direction:column;
  padding:58px 72px 42px;
}
.top{flex:1;display:flex;gap:56px;min-height:0}
.textcol{flex:1;display:flex;flex-direction:column;min-width:0}
.eyebrow{
  font-family:'JetBrains Mono','Heebo',monospace;
  font-size:25px;font-weight:400;letter-spacing:${rtl ? '0.02em' : '0.08em'};
  color:#c22a10;
  direction:${cfg.dir};
}
.eyebrow::before{content:'[ ';color:#f03017}
.eyebrow::after{content:' ]';color:#f03017}
.titlewrap{flex:1;display:flex;flex-direction:column;justify-content:center;padding:18px 0}
.title{
  font-family:${rtl ? "'Heblock','Anton',sans-serif" : "'Anton','Heblock',sans-serif"};
  font-weight:${rtl ? '900' : '400'};
  font-size:92px;
  line-height:1.12;
  color:#161614;
}
.tline{white-space:nowrap;width:fit-content}
.accent{color:#f03017}
.art{width:400px;flex-shrink:0;display:flex;align-items:center;justify-content:center}
.art svg{width:370px;filter:drop-shadow(0 6px 0 rgb(240 48 23 / 7%))}
.ink{fill:none;stroke:#161614;stroke-linecap:round;stroke-linejoin:round}
.wash{fill:color-mix(in srgb, #f03017 52%, #f2efe9)}
.paperfill{fill:#f2efe9}
.footer{
  display:flex;align-items:baseline;justify-content:space-between;
  border-top:2px solid rgb(22 22 20 / 14%);padding-top:22px;
}
.wordmark{font-family:'Instrument Serif',serif;font-size:44px;color:#161614;letter-spacing:-0.01em;direction:ltr}
.domain{font-family:'JetBrains Mono','Heebo',monospace;font-size:22px;color:rgb(22 22 20 / 55%);direction:ltr}
</style></head><body>
<div class="top">
  <div class="textcol">
    <div class="eyebrow">${cfg.eyebrow}</div>
    <div class="titlewrap"><div class="title">${titleLines}</div></div>
  </div>
  <div class="art">${spotSvg(cfg.spot)}</div>
</div>
<div class="footer">
  <div class="wordmark">isaaac/ai</div>
  <div class="domain">isaaac.me</div>
</div>
<script>
(function(){
  var lines=[].slice.call(document.querySelectorAll('.tline'));
  var col=document.querySelector('.textcol');
  var size=92;
  function fits(){
    var max=col.clientWidth;
    return lines.every(function(l){return l.scrollWidth<=max;});
  }
  while(size>38){
    lines.forEach(function(l){l.style.fontSize=size+'px';});
    if(fits())break;
    size-=2;
  }
  if(!fits()){
    lines.forEach(function(l){l.style.whiteSpace='normal';l.style.width='auto';});
  }
})();
</script>
</body></html>`;
}

/* ---------- card configs ---------- */
// lines: [text, accent]. Titles are hand-crafted short renditions for share-card
// legibility — not necessarily the full article titles.
const POST_CARDS = {
  '10-things-every-vibe-coder-should-know': {
    spot: 'notebook',
    he: ['10 דברים שכל', 'Vibe Coder', 'חייב להכיר.'],
    en: ['10 THINGS EVERY', 'VIBE CODER', 'SHOULD KNOW.'],
  },
  'ai-design-field-guide': {
    spot: 'proposal',
    he: ['Design MD', 'מסגרת עבודה', 'לעיצוב עם AI.'],
    en: ['DESIGN MD', 'A WORKING FRAMEWORK', 'FOR DESIGNING WITH AI.'],
    es: ['DESIGN MD:', 'GUÍA PRÁCTICA', 'DE DISEÑO CON IA.'],
  },
  'claude-code-multiplier': {
    spot: 'talk',
    he: ['AGENTS.md אחד', 'שהופך ריפו לחדר', 'עבודה משותף.'],
    en: ['ONE AGENTS.MD TURNS', 'A REPO INTO A SHARED', 'WORKROOM FOR AGENTS.'],
  },
  'design-clone-to-system': {
    spot: 'results',
    en: ['FROM ONE REFERENCE', 'TO A SYSTEM THAT', 'KEEPS ITS DIRECTION.'],
  },
  'field-guide-v2': {
    spot: 'signpost',
    he: ['ההקשר שלכם,', 'במסמך אחד.'],
    en: ['YOUR CONTEXT,', 'IN ONE DOCUMENT.'],
  },
  'free-ai-model-slow-great-result': {
    spot: 'launch',
    he: ['פרומפט אחד טוב.', 'זה מה שהוא בנה.'],
    en: ['ONE GOOD PROMPT,', 'ONE FREE MODEL.', 'THIS IS WHAT IT BUILT.'],
  },
  'how-much-does-a-token-cost': {
    spot: 'results',
    he: ['כמה עולה', 'טוקן?'],
    en: ['HOW MUCH DOES', 'A TOKEN COST?'],
  },
  'how-to-choose-a-website-vendor-2026': {
    spot: 'signpost',
    he: ['אפיון אתר', 'לפני בחירת ספק.'],
    en: ['SPEC YOUR SITE BEFORE', 'CHOOSING A VENDOR.'],
    ru: ['КАК ВЫБРАТЬ', 'РАЗРАБОТЧИКА', 'САЙТА В 2026.'],
  },
  'pi-coding-agent-ai-agent-harness-local-models': {
    spot: 'paraglider',
    he: ['AI Agent משלך,', 'בלי להתחייב', 'למודל אחד.'],
    en: ['YOUR OWN AI AGENT,', 'WITHOUT COMMITTING', 'TO ONE MODEL.'],
    ru: ['PI CODING AGENT:', 'СВОЙ АГЕНТ ИИ', 'БЕЗ ОДНОЙ МОДЕЛИ.'],
    es: ['PI CODING AGENT:', 'TU AGENTE DE IA', 'CON VARIOS MODELOS.'],
  },
  'pi-ollama-local-llm-m1-pro-real-test': {
    spot: 'balloon',
    he: ['ניסיתי לבנות אתר עם AI', 'על המחשב שלי.', 'בסוף עברתי לענן.'],
    en: ['I TRIED LOCAL AI', 'ON MY OWN MACHINE.', 'ENDED UP IN THE CLOUD.'],
    ru: ['ЛОКАЛЬНЫЙ ИИ', 'НА MAC:', 'РЕАЛЬНЫЙ ТЕСТ.'],
  },
  'technical-seo-checklist': {
    spot: 'proposal',
    he: ['SEO טכני:', 'הצ׳קליסט', 'לבעלי אתרים.'],
    en: ['TECHNICAL SEO:', 'THE CHECKLIST', 'FOR SITE OWNERS.'],
    ru: ['ТЕХНИЧЕСКОЕ SEO:', 'ЧЕК-ЛИСТ', 'ВЛАДЕЛЬЦА САЙТА.'],
  },
  'technical-seo-guide': {
    spot: 'notebook',
    he: ['SEO טכני:', 'המדריך המלא', 'לבעלי אתרים.'],
    en: ['TECHNICAL SEO:', 'THE COMPLETE GUIDE', 'FOR SITE OWNERS.'],
    ru: ['ТЕХНИЧЕСКОЕ SEO:', 'ПОЛНОЕ', 'РУКОВОДСТВО.'],
  },
  'vibe-coding-open-source-resource-guide': {
    spot: 'signpost',
    he: ['10 שאלות Vibe Coding:', 'מאיפה מתחילים בפועל?'],
    en: ['10 VIBE CODING QUESTIONS:', 'WHERE DO YOU', 'ACTUALLY START?'],
  },
  'vibe-coding-visual-website-builders': {
    spot: 'launch',
    he: ['5 כלים שמחזירים', 'את העורך החזותי', 'למעצבים.'],
    en: ['VIBE CODING FOR DESIGNERS:', '5 TOOLS THAT BRING BACK', 'THE VISUAL EDITOR.'],
    es: ['VIBE CODING PARA DISEÑADORES:', '5 HERRAMIENTAS QUE RECUPERAN', 'EL EDITOR VISUAL.'],
    ru: ['VIBE CODING:', '5 ВИЗУАЛЬНЫХ', 'РЕДАКТОРОВ.'],
  },
  'what-is-a-website-specification': {
    spot: 'proposal',
    he: ['מה זה אפיון אתר?', 'ההחלטות, כשהן', 'עוד זולות.'],
    en: ['WHAT IS A WEBSITE SPEC?', 'MAKE THE DECISIONS', 'WHILE THEY ARE CHEAP.'],
  },
  'how-to-spot-false-ai-promises': {
    spot: 'cliff',
    he: ['הבטחות AI:', 'איך מסננים', 'לפני שמשלמים.'],
    en: ['AI PROMISES:', 'HOW TO FILTER THEM', 'BEFORE YOU PAY.'],
  },
  'escaping-wordpress': {
    spot: 'cliff',
    he: ['להשתחרר מוורדפרס:', 'לבנות זה קל.', 'לנהל זה הסיפור.'],
    en: ['ESCAPING WORDPRESS:', 'BUILDING IS EASY.', 'MANAGING IS THE STORY.'],
  },
  'off-the-shelf-or-custom-software': {
    spot: 'signpost',
    he: ['כלי מדף', 'או פיתוח מותאם?', 'איך מחליטים.'],
    en: ['OFF-THE-SHELF', 'OR CUSTOM BUILD?', 'HOW TO DECIDE.'],
  },
  'adding-ai-to-a-business-website': {
    spot: 'talk',
    he: ['AI באתר העסקי:', 'מה שווה,', 'ומה לבדוק לפני.'],
    en: ['AI ON YOUR SITE:', 'WHAT IS WORTH IT,', 'WHAT TO CHECK FIRST.'],
  },
  'what-to-automate-first': {
    spot: 'elevator',
    he: ['מה לאטמט קודם,', 'ומה עדיף', 'להשאיר ידני.'],
    en: ['WHAT TO AUTOMATE', 'FIRST, AND WHAT', 'TO KEEP MANUAL.'],
  },
  'website-payments-israel': {
    spot: 'results',
    he: ['סליקה באתר', 'לעסק ישראלי:', 'לפני שבוחרים ספק.'],
    en: ['WEBSITE PAYMENTS', 'FOR ISRAELI BUSINESSES:', 'BEFORE YOU CHOOSE.'],
  },
  'your-thoughts-are-the-best-ui': {
    spot: 'talk',
    he: ['המחשבות שלכם הן', 'הממשק הטוב ביותר', 'ל־AI.'],
    en: ['YOUR THOUGHTS ARE', 'THE BEST INTERFACE', 'FOR AI.'],
    ru: ['ВАШИ МЫСЛИ —', 'ЛУЧШИЙ ИНТЕРФЕЙС', 'ДЛЯ ИИ.'],
  },
};

const POST_EYEBROW = { he: 'כתיבה מעשית', en: 'PRACTICAL WRITING', es: 'ESCRITURA PRÁCTICA', ru: 'ПРАКТИЧЕСКИЕ МАТЕРИАЛЫ' };

const PAGE_CARDS = {
  home: {
    spot: 'balloon',
    he: { eyebrow: 'עיצוב · פיתוח · AI', lines: [['פחות עבודה ידנית.', 0], ['יותר עבודה שמתקדמת.', 1]] },
    en: { eyebrow: 'DESIGN · CODE · AI', lines: [['LESS MANUAL WORK.', 0], ['MORE WORK THAT MOVES FORWARD.', 1]] },
  },
  posts: {
    spot: 'notebook',
    he: { eyebrow: 'פוסטים', lines: [['כתיבה מעשית', 0], ['על AI ועל עיצוב דיגיטלי.', 1]] },
    en: { eyebrow: 'POSTS', lines: [['PRACTICAL WRITING', 0], ['ON AI AND DIGITAL DESIGN.', 1]] },
  },
  contact: {
    spot: 'talk',
    he: { eyebrow: 'צור קשר', lines: [['מתחילים בשיחה.', 1]] },
    en: { eyebrow: 'CONTACT', lines: [['IT STARTS WITH', 0], ['A CONVERSATION.', 1]] },
  },
  projects: {
    spot: 'results',
    he: { eyebrow: 'עבודות', lines: [['פרויקטים שנבנו', 0], ['כדי לעבוד.', 1]] },
    en: { eyebrow: 'WORK', lines: [['PROJECTS BUILT', 0], ['TO WORK.', 1]] },
  },
  privacy: {
    spot: 'proposal',
    he: { eyebrow: 'משפטי', lines: [['מדיניות פרטיות.', 1]] },
    en: { eyebrow: 'LEGAL', lines: [['PRIVACY POLICY.', 1]] },
  },
  'services-ai-for-business': {
    spot: 'notebook',
    he: { eyebrow: 'בינה מלאכותית לעסקים', lines: [['מה AI יכול לעשות', 0], ['בעסק שלכם, בפועל.', 1]] },
    en: { eyebrow: 'AI FOR BUSINESS', lines: [['WHAT AI CAN ACTUALLY DO', 0], ['IN YOUR BUSINESS.', 1]] },
  },
  'services-ai-research': {
    spot: 'signpost',
    he: { eyebrow: 'מחקר עם AI', lines: [['ממידע', 0], ['לתובנות שאפשר לבדוק.', 1]] },
    en: { eyebrow: 'AI RESEARCH', lines: [['FROM INFORMATION', 0], ['TO VERIFIABLE INSIGHTS.', 1]] },
  },
  'services-ai-marketing': {
    spot: 'balloon',
    he: { eyebrow: 'שיווק עם AI', lines: [['מתכנון תוכן', 0], ['לקמפיין שאפשר למדוד.', 1]] },
    en: { eyebrow: 'AI MARKETING', lines: [['FROM CONTENT PLANNING', 0], ['TO MEASURABLE CAMPAIGNS.', 1]] },
  },
  'services-ai-web-development': {
    spot: 'elevator',
    he: { eyebrow: 'בניית אתרים עם AI', lines: [['לא רק לייצר אתר —', 0], ['לדעת לנהל אותו.', 1]] },
    en: { eyebrow: 'BUILDING WEBSITES WITH AI', lines: [['NOT JUST GENERATING A SITE —', 0], ['LEARNING TO RUN IT.', 1]] },
  },
  'services-ai-training': {
    spot: 'talk',
    he: { eyebrow: 'isaaac/ai Education', lines: [['ללמוד AI', 0], ['דרך העבודה שלך.', 1]] },
    en: { eyebrow: 'isaaac/ai Education', lines: [['LEARN AI', 0], ['THROUGH YOUR OWN WORK.', 1]] },
  },
  'locations-netanya': {
    spot: 'signpost',
    he: { eyebrow: 'נתניה · השרון', lines: [['בניית אתרים בנתניה,', 0], ['עם בסיס SEO שעובד.', 1]] },
    en: { eyebrow: 'NETANYA · HASHARON', lines: [['WEBSITE DESIGN IN NETANYA,', 0], ['BUILT TO BE FOUND.', 1]] },
  },
  'services-websites': {
    spot: 'launch',
    he: { eyebrow: 'בניית אתרים', lines: [['אתר שמסביר את העסק', 0], ['ומקל לפנות אליכם.', 1]] },
    en: { eyebrow: 'WEBSITES', lines: [['A WEBSITE THAT EXPLAINS', 0], ['YOUR BUSINESS.', 1]] },
  },
  'services-automation': {
    spot: 'calendar',
    he: { eyebrow: 'אוטומציה לעסקים', lines: [['פחות עבודה ידנית', 0], ['שחוזרת על עצמה.', 1]] },
    en: { eyebrow: 'AUTOMATION', lines: [['LESS MANUAL WORK', 0], ['THAT REPEATS ITSELF.', 1]] },
  },
  'services-custom-development': {
    spot: 'results',
    he: { eyebrow: 'פיתוח SaaS ותוכנה', lines: [['כשהכלי שצריך לא קיים,', 0], ['בונים אותו.', 1]] },
    en: { eyebrow: 'CUSTOM SOFTWARE', lines: [["WHEN THE TOOL YOU NEED DOESN'T EXIST,", 0], ['WE BUILD IT.', 1]] },
  },
  accessibility: {
    spot: 'elevator',
    he: { eyebrow: 'נגישות', lines: [['הצהרת נגישות.', 1]] },
    en: { eyebrow: 'ACCESSIBILITY', lines: [['ACCESSIBILITY', 0], ['STATEMENT.', 1]] },
  },
  'archive-home': {
    spot: 'balloon',
    ru: { eyebrow: 'СТАТЬИ НА РУССКОМ', lines: [['ИИ, ДИЗАЙН', 0], ['И ВЕБ-РАЗРАБОТКА', 0], ['НА РУССКОМ.', 1]] },
    es: { eyebrow: 'ARTÍCULOS EN ESPAÑOL', lines: [['IA, DISEÑO', 0], ['Y DESARROLLO WEB', 0], ['EN ESPAÑOL.', 1]] },
  },
  'archive-resources': {
    spot: 'notebook',
    ru: { eyebrow: 'АРХИВ СТАТЕЙ', lines: [['СТАТЬИ ОБ ИИ,', 0], ['САЙТАХ И SEO', 0], ['НА РУССКОМ.', 1]] },
    es: { eyebrow: 'ARCHIVO DE ARTÍCULOS', lines: [['ARTÍCULOS SOBRE IA,', 0], ['DISEÑO Y VIBE CODING', 0], ['EN ESPAÑOL.', 1]] },
  },
};

const PROJECT_CARDS = {
  'alchemiq': { name: 'Alchemiq', spot: 'results' },
  'cheetah-restaurant': { name: 'Cheetah', spot: 'launch' },
  'bridgify': { name: 'Bridgify', spot: 'signpost' },
  'douglas-bloomberg': { name: 'Douglas Bloomberg', spot: 'proposal' },
  'enhance': { name: 'Enhance', spot: 'paraglider' },
  'feministit': { name: 'Feministit', spot: 'talk' },
  'trek-market': { name: 'Trek Market', spot: 'balloon' },
};

/* ---------- emit ---------- */
mkdirSync('/tmp/og-render', { recursive: true });
const manifest = [];
function emit(name, cfg) {
  writeFileSync(`/tmp/og-render/${name}.html`, template(cfg));
  manifest.push(name);
}

// posts — one card per slug per locale that exists in content
for (const [slug, card] of Object.entries(POST_CARDS)) {
  for (const locale of ['he', 'en', 'es', 'ru']) {
    const raw = card[locale];
    if (!raw) continue;
    const dir = locale === 'he' ? 'rtl' : 'ltr';
    const lines = raw.map((t, i) => [t, i === raw.length - 1 ? 1 : 0]);
    emit(`posts-${slug}-${locale}`, {
      dir, lang: locale, eyebrow: POST_EYEBROW[locale], spot: card.spot, lines,
    });
  }
}
// pages — he + en each
for (const [page, card] of Object.entries(PAGE_CARDS)) {
  for (const locale of ['he', 'en', 'es', 'ru']) {
    const c = card[locale];
    if (!c) continue;
    emit(`${page}-${locale}`, {
      dir: locale === 'he' ? 'rtl' : 'ltr', lang: locale,
      eyebrow: c.eyebrow, spot: card.spot, lines: c.lines,
    });
  }
}
// projects — language-neutral, Latin names
for (const [slug, p] of Object.entries(PROJECT_CARDS)) {
  emit(`projects-${slug}`, {
    dir: 'ltr', lang: 'en', eyebrow: 'CASE STUDY', spot: p.spot,
    lines: [[p.name.toUpperCase() + '.', 1]],
  });
}

writeFileSync('/tmp/og-render/manifest.json', JSON.stringify(manifest, null, 1));
console.log('wrote', manifest.length, 'cards');

/* ---------- generated manifest for lib/seo.ts fallback logic ---------- */
const keys = [];
for (const [slug, card] of Object.entries(POST_CARDS)) {
  for (const locale of ['he', 'en', 'es', 'ru']) {
    if (card[locale]) keys.push(`${slug}:${locale}`);
  }
}
writeFileSync('lib/og-posts.generated.ts',
  `// Generated by scripts/generate-og.mjs — do not edit by hand.\n` +
  `// Post slugs/locales that have a dedicated OG card under public/og/.\n` +
  `export const OG_POST_CARDS: readonly string[] = ${JSON.stringify(keys, null, 1)};\n`);
console.log('wrote lib/og-posts.generated.ts with', keys.length, 'keys');
