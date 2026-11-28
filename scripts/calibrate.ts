/**
 * A4 — item calibration report. Reports only; never edits the bank.
 *   npm run calibrate -- --synthetic 800        validate the pipeline on simulated candidates
 *   npm run calibrate -- --file results.json    JSON array of Baseline Records (e.g. a Blob export)
 *   npm run calibrate -- --blob                 read results/ from Vercel Blob (BLOB_READ_WRITE_TOKEN)
 * Output: out/calibration/items.csv and out/calibration/REPORT.md (git-ignored: it contains item ids by difficulty).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { nextStep, type AnswerIn } from "../src/lib/adaptive";
import { getQuestion, itemDifficulty } from "../src/lib/bank";
import { calibrate, CALIBRATION_RULES, type PersonSection } from "../src/lib/calibration";
import { pCorrect } from "../src/lib/irt";
import type { BaselineRecord } from "../src/lib/record";

const arg = (k: string) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] ?? "" : undefined; };

function fromRecords(recs: BaselineRecord[]): PersonSection[] {
  const out: PersonSection[] = [];
  for (const r of recs) {
    if (r.adjudication?.decision === "invalidated") continue; // never calibrate on invalidated attempts
    for (const skill of ["reading", "listening"] as const) {
      const items = r.responses?.[skill] ?? [];
      if (items.length) out.push({ skill, items: items.map((i) => ({ questionId: i.questionId, correct: i.correct })) });
    }
  }
  return out;
}

/** Simulated candidates whose true item difficulties differ from the bank for 3 seeded items. */
function synthetic(n: number) {
  const truth = new Map<string, number>([["R-B1-01-1", 1.0], ["L-B2-01-2", -0.9], ["R-A2-01-3", 0.8]]);
  const gauss = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());
  const sections: PersonSection[] = [];
  for (let k = 0; k < n; k++) {
    const theta = gauss() * 1.6;
    for (const skill of ["reading", "listening"] as const) {
      const answers: AnswerIn[] = [];
      for (;;) {
        const s = nextStep(skill, answers, `syn-${k}`);
        if (s.done) { sections.push({ skill, items: s.result.items.map((i) => ({ questionId: i.questionId, correct: i.correct })) }); break; }
        for (const q of s.testlet.questions) {
          const hit = getQuestion(q.id)!;
          const b = itemDifficulty(hit.testlet, hit.question) + (truth.get(q.id) ?? 0);
          const ok = Math.random() < pCorrect(theta, { b });
          answers.push({ testletId: s.testlet.id, questionId: q.id, choice: ok ? hit.question.answer : (hit.question.answer + 1) % 4 });
        }
      }
    }
  }
  return { sections, truth };
}

async function main() {
  let sections: PersonSection[];
  let truth: Map<string, number> | undefined;
  let source: string;
  if (arg("--synthetic") !== undefined) {
    const n = Number(arg("--synthetic")) || 800;
    ({ sections, truth } = synthetic(n));
    source = `synthetic (${n} simulated candidates, 3 items with seeded drift)`;
  } else if (arg("--file")) {
    sections = fromRecords(JSON.parse(readFileSync(arg("--file")!, "utf8")));
    source = `file ${arg("--file")}`;
  } else if (process.argv.includes("--blob")) {
    const { listResults } = await import("../src/lib/storage");
    sections = fromRecords(await listResults(5000));
    source = "Vercel Blob results/";
  } else {
    console.error("Use --synthetic N | --file results.json | --blob");
    process.exit(1);
  }

  const stats = calibrate(sections);
  mkdirSync("out/calibration", { recursive: true });
  const cols = ["questionId", "testletId", "skill", "level", "n", "pValue", "pointBiserial", "bCurrent", "bEstimate", "bSe", "drift", "flags"] as const;
  writeFileSync("out/calibration/items.csv", [cols.join(","), ...stats.map((s) => cols.map((c) => (c === "flags" ? s.flags.join("|") : s[c] ?? "")).join(","))].join("\n"));

  const flagged = stats.filter((s) => s.flags.some((f) => f !== "insufficient_data"));
  const enough = stats.filter((s) => !s.flags.includes("insufficient_data")).length;
  const md = [
    "# INTER Placement Test — informe de calibración (A4)",
    "",
    `Fuente: ${source} · ${sections.length} secciones · ${enough}/${stats.length} ítems con n ≥ ${CALIBRATION_RULES.minN}.`,
    "",
    "Modelo: 3PL operativo (a = 1.1, c = 0.2), θ de la persona anclado (EAP sobre sus demás ítems). **Solo informe**: ningún valor se aplica sin aprobación académica y cambio de versión.",
    "",
    `Reglas: discriminación baja < ${CALIBRATION_RULES.lowDiscrimination} · deriva > ${CALIBRATION_RULES.driftLogits} logits y > 2·SE · muy fácil > ${CALIBRATION_RULES.tooEasy} · cerca del azar < ${CALIBRATION_RULES.tooHard}.`,
    "",
    "## Ítems señalados",
    "",
    flagged.length ? "| Ítem | Nivel | n | p | r pb | b actual | b̂ (SE) | Deriva | Señales |\n|---|---|---|---|---|---|---|---|---|" : "Ninguno.",
    ...flagged.map((s) => `| ${s.questionId} | ${s.level} | ${s.n} | ${s.pValue} | ${s.pointBiserial} | ${s.bCurrent.toFixed(2)} | ${s.bEstimate} (${s.bSe}) | ${s.drift} | ${s.flags.join(", ")} |`),
  ];
  if (truth) {
    md.push("", "## Validación con deriva sembrada", "", ...[...truth].map(([id, d]) => {
      const s = stats.find((x) => x.questionId === id)!;
      return `- ${id}: deriva real ${d > 0 ? "+" : ""}${d} → estimada ${s.drift ?? "n/d"} (n=${s.n}) ${s.flags.some((f) => f.endsWith("_assumed")) ? "✔ detectada" : "✘ no detectada"}`;
    }));
  }
  writeFileSync("out/calibration/REPORT.md", md.join("\n") + "\n");
  console.log(md.join("\n"));
}
main();
