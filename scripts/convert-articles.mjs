// Convert isaaac-ai resource articles into content/articles/<slug>.<locale>.md
// Run from repo root: node scripts/convert-articles.mjs
import { promises as fs } from "node:fs";
import path from "node:path";

const SRC = "/Users/isaaacme/Projects/isaaac-ai/app/[locale]/resources";
const SRC_PUBLIC = "/Users/isaaacme/Projects/isaaac-ai/public/resources";
const OUT = path.resolve("content/articles");
const OUT_PUBLIC = path.resolve("public/resources");

// oldSlug -> { slug, md?: {he: file, en: file}, kind: {he, en}, date? }
const ARTICLES = {
  "technical-seo-guide-he": { slug: "technical-seo-guide" },
  "technical-seo-checklist": { slug: "technical-seo-checklist" },
  "free-ai-model-slow-great-result": { slug: "free-ai-model-slow-great-result", drop: ["promptDialog", "scoreboardAria"] },
  "field-guide-v2": { slug: "field-guide-v2" },
  "claude-code-multiplier": { slug: "claude-code-multiplier" },
  "ai-design-field-guide": { slug: "ai-design-field-guide" },
  "pi-coding-agent-ai-agent-harness-local-models": { slug: "pi-coding-agent-ai-agent-harness-local-models", date: "2026-08-31" },
  "pi-ollama-local-llm-m1-pro-real-test": { slug: "pi-ollama-local-llm-m1-pro-real-test", date: "2026-08-31" },
  "vibe-coding-visual-website-builders": { slug: "vibe-coding-visual-website-builders" },
  "10-things-every-vibe-coder-should-know-he": { slug: "10-things-every-vibe-coder-should-know", md: { he: "10-things-every-vibe-coder-should-know-he.md", en: "10-things-every-vibe-coder-should-know-he.en.md" } },
  "vibe-coding-open-source-resource-guide-he": { slug: "vibe-coding-open-source-resource-guide", md: { he: "vibe-coding-open-source-resource-guide-he.md", en: "vibe-coding-open-source-resource-guide-he.en.md" } },
  "your-thoughts-are-the-best-ui-he": { slug: "your-thoughts-are-the-best-ui", md: { he: "your-thoughts-are-the-best-ui-he.md", en: "your-thoughts-are-the-best-ui-he.en.md" } },
  "how-to-choose-a-website-vendor-2026": { slug: "how-to-choose-a-website-vendor-2026", md: { he: "website-2026-vendor-business-goals.md", en: "website-2026-vendor-business-goals.en.md" } },
  "how-much-does-a-token-cost": { slug: "how-much-does-a-token-cost", md: { he: "article.md", en: "article.en.md" } },
  "design-clone-to-system": { slug: "design-clone-to-system", md: { en: "post.en.md" }, date: "2026-09-22" },
};

const SLUG_RENAMES = Object.fromEntries(Object.entries(ARTICLES).map(([old, v]) => [old, v.slug]));

// ---- markdown helpers ----
const esc = (s) => String(s).replace(/\|/g, "\\|");
const para = (s) => String(s).replace(/\n{2,}/g, "\n\n").trim();

function stripMd(str) {
  return String(str).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1").replace(/`/g, "");
}

function rewriteLinks(md, locale) {
  const prefix = locale === "en" ? "/en" : "";
  return md
    .replace(/!\[([^\]]*)\]\(\/?resources\/([a-z0-9-]+)\/([^)]+)\)/gi,
      (m, alt, slug, file) => `![${alt}](/resources/${SLUG_RENAMES[slug] ?? slug}/${file})`)
    .replace(/(?<!!)\[([^\]]*)\]\(\/?resources\/([a-z0-9-]+)[^)]*\)/gi,
      (m, text, slug) => `[${text}](${prefix}/posts/${SLUG_RENAMES[slug] ?? slug})`)
    .replace(/\]\(\/(services\/[^)]*|lets-talk|contact)\)/g, `](${prefix}/contact)`)
    .replace(/\]\(\/(about|work|ai|design|workshops|field-guide|greenhouse|adventure|links|locations)[^)]*\)/g, `](${prefix}/projects)`);
}

function yamlVal(s) {
  return `"${String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function frontmatter({ title, description, kind, date }) {
  let fm = "---\n";
  fm += `title: ${yamlVal(title)}\n`;
  if (description) fm += `description: ${yamlVal(description)}\n`;
  if (kind) fm += `kind: ${yamlVal(kind)}\n`;
  if (date) fm += `date: ${yamlVal(date)}\n`;
  return fm + "---\n\n";
}

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n*/, "");
}

// ---- generic copy-object walker ----
const SKIP = new Set([
  "pageTitle", "socialTitle", "socialDescription", "socialImageAlt", "ogTitle", "ogDescription",
  "keywords", "focusKeyword", "metaTags", "backLabel", "authorName", "author", "slug", "toc",
  "tocTitle", "tocAria", "byline", "coverAlt", "tableCaption", "tableAria", "title", "description",
  "category", "lang", "dir", "locale", "publishedTime", "updatedLabel", "schema", "navLabels", "ogTags", "schemaName", "heroMeta", "heroH1", "kicker", "next", "back", "backFirst", "createDoc", "progressValue", "savedNote", "more", "ctaTitle",
]);

const isSkip = (k) => SKIP.has(k) || k.endsWith('Keywords') || /^(breadcrumb|crumb|nav|menu)/i.test(k) || /^(error|progress|saved|empty)[A-Z]/.test(k) || k.endsWith('Aria') || k.endsWith('Alt') || /eyebrow$/i.test(k) || k.endsWith('Suffix') || k.endsWith('Caption') || k.endsWith('Labels') || k.endsWith('Hint') || /Sr[A-Z]/.test(k) || /^aria/i.test(k);
const isH2 = (k) => /(H2|Title|Heading)$/.test(k) && !["pageTitle", "socialTitle", "ogTitle", "ctaLabel", "metaTitle"].includes(k);
const isH3 = (k) => /(H3|h3|Subhead|Subheading)$/.test(k);
const isLabel = (k) => /(Label|Cta|Button|Link)$/.test(k);

function isLinkObj(v) { return v && typeof v === "object" && !Array.isArray(v) && typeof v.href === "string"; }
function isTupleArray(v) { return Array.isArray(v) && v.length > 0 && v.every((x) => Array.isArray(x)); }
function isObjArray(v) { return Array.isArray(v) && v.length > 0 && v.every((x) => x && typeof x === "object" && !Array.isArray(x)); }

function renderTable(heads, rows) {
  const cols = heads.length;
  const norm = rows.map((r) => (Array.isArray(r) ? r : Object.values(r)).slice(0, cols).map((c) => esc(stripMd(c))));
  let out = `| ${heads.map((h) => esc(stripMd(h))).join(" | ")} |\n`;
  out += `| ${heads.map(() => "---").join(" | ")} |\n`;
  for (const r of norm) out += `| ${r.join(" | ")} |\n`;
  return out;
}

function walk(copy, ctx) {
  const dropRe = ctx.drop?.length ? new RegExp(`^(${ctx.drop.join("|")})$`) : null;
  const out = [];
  const push = (s) => { if (s && String(s).trim()) out.push(String(s).trimEnd()); };

  // lead
  const consumed = new Set(["deck", "intro", "lead", "leadText"]);
  for (const k of consumed) if (copy[k]) push(para(copy[k]));

  let pendingHeads = null;

  const emitArray = (arr, key) => {
    if (!arr.length) return;
    if (arr.every((x) => typeof x === "string")) {
      for (const s of arr) push(`- ${para(s)}`);
      return;
    }
    if (isLinkObj(arr[0])) {
      for (const o of arr) push(`- [${stripMd(o.label ?? o.text ?? o.href)}](${o.href})`);
      return;
    }
    if (isTupleArray(arr)) {
      const w = arr[0].length;
      if (w === 3 && /(row|Row|check|Check|item|Item|translation|Translation)/.test(key || "") && pendingHeads) {
        push(renderTable(pendingHeads, arr));
        pendingHeads = null;
        return;
      }
      if (w === 2) {
        for (const [a, b] of arr) {
          push(`### ${stripMd(a)}`);
          push(para(b));
        }
        return;
      }
      for (const t of arr) {
        const [n, title, ...rest] = t;
        push(`- **${stripMd(n)} ${stripMd(title ?? "")}** ${rest.map(stripMd).join(" ")}`.trim());
      }
      return;
    }
    if (isObjArray(arr)) {
      const keys = Object.keys(arr[0]);
      if (keys.includes("type") && (keys.includes("text") || keys.includes("items") || keys.includes("lines"))) {
        for (const b of arr) {
          if (b.type === "h2") push(`## ${stripMd(b.text)}`);
          else if (b.type === "h3") push(`### ${stripMd(b.text)}`);
          else if (b.type === "ul" || b.type === "ol") {
            const items = b.items ?? b.lines ?? [];
            for (const it of items) push(`- ${para(it)}`);
            if (typeof b.text === "string") push(para(b.text));
          } else if (b.type === "quote") push(`> ${para(b.text ?? "")}`);
          else if (b.type === "img") push(`![${b.alt ?? ""}](${b.src ?? b.href ?? ""})`);
          else if (typeof b.text === "string") push(para(b.text));
          else if (Array.isArray(b.items)) for (const it of b.items) push(`- ${para(it)}`);
        }
        return;
      }
      if (keys.includes("h3") || keys.includes("heading") || keys.includes("title") || keys.includes("name")) {
        for (const o of arr) {
          let head = o.h3 ?? o.heading ?? o.title ?? o.name ?? o.q;
          if (o.code && o.title) head = `\`${o.code}\` — ${o.title}`;
          if ((o.num ?? o.number) && (o.name || o.title)) head = `${o.num ?? o.number} — ${o.name ?? o.title}`;
          if (head) push(`### ${stripMd(head)}`);
          for (const [k, v] of Object.entries(o)) {
            if (v === head || v == null || v === o.name || v === o.title || v === o.h3 || v === o.heading || v === o.q || v === o.code) continue;
            if (/^(id|num|number|index|order|key|slug|icon|iconName|type|inputType|fieldType|variant|tone|theme|mode)$/.test(k) || isSkip(k)) continue;
            if (k === "better") { push(`**${ctx.betterPrefix ?? "Better"}:** ${para(v)}`); continue; }
            if (k === "href" || k === "label") continue;
            if (typeof v === "string") push(para(v));
            else if (Array.isArray(v)) emitArray(v, k);
          }
          if (o.href) push(`[${stripMd(o.label ?? o.href)}](${o.href})`);
        }
        return;
      }
      if (keys.includes("href")) {
        for (const o of arr) push(`- [${stripMd(o.label ?? o.text ?? o.href)}](${o.href})`);
        return;
      }
      if (keys.includes("value") && keys.includes("label") && !keys.includes("href")) {
        for (const o of arr) push(`- **${stripMd(o.value)}** ${stripMd(o.label)}`);
        return;
      }
      if (keys.includes("strong") && keys.includes("span")) {
        for (const o of arr) push(`- **${stripMd(o.strong)}** ${para(o.span)}`);
        return;
      }
      if (keys.includes("lead") && keys.includes("text")) {
        for (const o of arr) push(`- **${stripMd(o.lead)}** ${para(o.text)}`);
        return;
      }
      if (keys.includes("term") && keys.includes("def")) {
        for (const o of arr) push(`- **${stripMd(o.term)}** ${para(o.def)}`);
        return;
      }
      if (keys.includes("q") && keys.includes("a")) {
        for (const o of arr) { push(`### ${stripMd(o.q)}`); push(para(o.a)); }
        return;
      }
      // rows of objects → table if tableHeads exists
      if (pendingHeads) {
        push(renderTable(pendingHeads, arr));
        pendingHeads = null;
        return;
      }
      for (const o of arr) emitObj(o);
      return;
    }
    for (const v of arr) push(para(v));
  };

  const emitObj = (obj) => {
    for (const [k, v] of Object.entries(obj)) emitField(k, v);
  };

  const emitField = (key, v) => {
    if (v == null || v === "") return;
    if (isSkip(key) || isLabel(key) || consumed.has(key) || (dropRe && dropRe.test(key)) || /^(type|inputType|fieldType|placeholder|required|optional|variant|size|tone|kind|weight|theme|mode|step|steps)$/.test(key)) return;
    if (key.endsWith('Heads') || key === "headers" || key === "cols") { pendingHeads = v; return; }
    if (key === "betterPrefix") { ctx.betterPrefix = stripMd(v); return; }
    if (key === "summaryTitle") { push(`## ${stripMd(v)}`); return; }
    if (isH2(key)) {
      const txt = Array.isArray(v) ? v.join(" ") : v;
      push(`## ${stripMd(txt)}`); return;
    }
    if (isH3(key)) {
      const txt = Array.isArray(v) ? v.join(" ") : v;
      push(`### ${stripMd(txt)}`); return;
    }
    if (typeof v === "string") {
      push(para(v));
      return;
    }
    if (Array.isArray(v)) { emitArray(v, key); return; }
    if (typeof v === "object") {
      if (isLinkObj(v)) { push(`[${stripMd(v.label ?? v.text ?? v.href)}](${v.href})`); return; }
      emitObj(v);
    }
  };

  for (const [k, v] of Object.entries(copy)) emitField(k, v);
  return out.join("\n\n") + "\n";
}

// ---- main ----
async function loadCopy(dir, locale) {
  try {
    const mod = await import(path.join(dir, "copy", `${locale}.ts`));
    return mod.default ?? mod.copy ?? mod.heCopy ?? mod.enCopy ?? Object.values(mod).find((v) => v && typeof v === "object" && !Array.isArray(v)) ?? null;
  } catch {
    return null;
  }
}

const report = [];
await fs.mkdir(OUT, { recursive: true });
await fs.mkdir(OUT_PUBLIC, { recursive: true });

for (const [oldSlug, cfg] of Object.entries(ARTICLES)) {
  const dir = path.join(SRC, oldSlug);
  for (const locale of ["he", "en"]) {
    const fm = { kind: undefined, date: cfg.date };
    let body = "";
    const copy = await loadCopy(dir, locale);
    if (copy) {
      fm.title = copy.title;
      fm.description = copy.description;
      fm.kind = copy.category ?? copy.metaTags?.[0];
    }
    if (cfg.md?.[locale]) {
      const raw = await fs.readFile(path.join(dir, cfg.md[locale]), "utf8");
      body = stripFrontmatter(raw).trim();
      const existingFm = raw.match(/^---\n([\s\S]*?)\n---/);
      if (existingFm) {
        const m = existingFm[1].match(/^title:\s*"?(.+?)"?\s*$/m);
        if (m && !fm.title) fm.title = m[1];
        const d = existingFm[1].match(/^date:\s*"?(.+?)"?\s*$/m);
        if (d) fm.date = fm.date ?? d[1];
      }
    } else if (copy) {
      body = walk(copy, { drop: cfg.drop });
    } else {
      report.push(`${cfg.slug}.${locale}: MISSING`);
      continue;
    }
    if (!fm.title) {
      const h1 = body.match(/^#\s+(.+)$/m);
      if (h1) { fm.title = stripMd(h1[1]); body = body.replace(/^#\s+.+\n*/, ""); }
    }
    body = body.replace(/^# /gm, "## ");
    body = rewriteLinks(body, locale);
    if (!body.trim()) { report.push(`${cfg.slug}.${locale}: EMPTY-SKIP`); continue; }
    const file = path.join(OUT, `${cfg.slug}.${locale}.md`);
    await fs.writeFile(file, frontmatter(fm) + body.trimStart());
    report.push(`${cfg.slug}.${locale}: ${body.split("\n").length} lines`);
  }
  // copy asset dir if present
  try {
    const assets = await fs.readdir(path.join(SRC_PUBLIC, oldSlug)).catch(() => null);
    const srcAssets = assets ? path.join(SRC_PUBLIC, oldSlug) : null;
    if (srcAssets) {
      await fs.cp(srcAssets, path.join(OUT_PUBLIC, cfg.slug), { recursive: true });
    } else {
      // assets inside the article source dir (images next to page.tsx)
      const files = await fs.readdir(dir);
      const imgs = files.filter((f) => /\.(png|jpe?g|webp|gif|svg|mp4)$/i.test(f));
      if (imgs.length) {
        const dest = path.join(OUT_PUBLIC, cfg.slug);
        await fs.mkdir(dest, { recursive: true });
        for (const f of imgs) await fs.copyFile(path.join(dir, f), path.join(dest, f));
      }
    }
  } catch {}
}

console.log(report.join("\n"));
