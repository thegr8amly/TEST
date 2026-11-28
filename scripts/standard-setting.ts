/**
 * A3 — standard-setting kit generator (Bookmark method for Reading/Listening).
 *   npm run standard-setting
 * Writes to out/standard-setting/ (git-ignored — CONFIDENTIAL: contains items and keys):
 *   OIB-reading.md, OIB-listening.md   ordered item booklets (easiest → hardest by current b)
 *   bookmark-form.csv                  one row per panellist × skill × cut (A1/A2 … C1/C2), 3 rounds
 *   productive-form.csv                benchmark-script ratings for Writing/Speaking (modified Angoff / body of work)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { BANK, itemDifficulty } from "../src/lib/bank";
import { ALL_WRITING_TASKS, READ_ALOUD, SPEAKING_TASKS } from "../src/lib/bank/productive";
import { ASSESSMENT_VERSION } from "../src/lib/ids";
import { pCorrect } from "../src/lib/irt";

const RP = 0.67; // response probability for the bookmark (RP67 on the 3PL curve, guessing included)
// θ at which P(correct) = RP under the operational 3PL
const rpTheta = (b: number) => { let lo = -8, hi = 8; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pCorrect(m, { b }) < RP) lo = m; else hi = m; } return (lo + hi) / 2; };
const toScore = (t: number) => Math.round(50 + (t * 25) / 3);

mkdirSync("out/standard-setting", { recursive: true });
for (const skill of ["reading", "listening"] as const) {
  const items = BANK[skill].flatMap((t) => t.questions.map((q) => ({ t, q, b: itemDifficulty(t, q) }))).sort((x, y) => x.b - y.b);
  const md = [`# Ordered Item Booklet — ${skill === "reading" ? "Reading" : "Listening"} · v${ASSESSMENT_VERSION}`, "", "**CONFIDENCIAL — uso exclusivo del panel de standard-setting. No distribuir ni fotografiar.**", "", `Orden: de más fácil a más difícil según la dificultad operativa vigente. Cada página indica la puntuación INTER (0–100) a la que un candidato tiene un ${RP * 100}% de probabilidad de acierto (RP${RP * 100}).`, ""];
  items.forEach(({ t, q, b }, i) => {
    md.push(`---`, "", `### Página ${i + 1} · ${q.id} · nivel de diseño ${t.level} · b = ${b.toFixed(2)} · RP${RP * 100} ≈ ${toScore(rpTheta(b))} pts`, "", `_${t.title}_ — ${t.context}`, "");
    if (t.passage) md.push(...t.passage.split("\n").map((l) => `> ${l}`), "");
    if (t.script) md.push(...t.script.map((l) => `> **${l.speaker}:** ${l.text}`), "");
    md.push(`**${q.prompt}**`, "", ...q.options.map((o, k) => `${k === q.answer ? "✅" : "▫️"} ${String.fromCharCode(65 + k)}. ${o}`), "");
  });
  writeFileSync(`out/standard-setting/OIB-${skill}.md`, md.join("\n"));
}

const cuts = ["A1/A2", "A2/B1", "B1/B2", "B2/C1", "C1/C2"];
const rows = ["panelist_id,skill,cut,round,bookmark_page,comment"];
for (const skill of ["reading", "listening"]) for (const c of cuts) for (const r of [1, 2, 3]) rows.push(`,${skill},${c},${r},,`);
writeFileSync("out/standard-setting/bookmark-form.csv", rows.join("\n") + "\n");

const prod = ["panelist_id,skill,task_id,script_id,round,cefr_judgement,borderline(Y/N),comment"];
for (const t of ALL_WRITING_TASKS) prod.push(`,writing,${t.id},,1,,,`);
for (const t of [...READ_ALOUD, ...SPEAKING_TASKS]) prod.push(`,speaking,${t.id},,1,,,`);
writeFileSync("out/standard-setting/productive-form.csv", prod.join("\n") + "\n");
console.log("Kit generado en out/standard-setting/ (confidencial, ignorado por git).");
