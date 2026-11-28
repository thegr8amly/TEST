/**
 * Item calibration (approved 2026-11-28, item A4). Pure functions — reports only, nothing is applied
 * automatically: any change to item difficulties goes through academic approval and a version bump.
 *
 * Model: the operational 3PL with fixed a = 1.1, c = 0.2 (D = 1.7). Person abilities are anchored
 * (EAP on the candidate's other items in the same section — rest-θ), and each item's b is the
 * maximum-likelihood value on a grid, with a standard error from the Fisher information.
 */
import { BANK, getQuestion, itemDifficulty } from "./bank";
import type { ObjectiveSkill } from "./bank";
import { estimateAbility, pCorrect } from "./irt";

export interface ItemObs {
  questionId: string;
  correct: boolean;
}
export interface PersonSection {
  skill: ObjectiveSkill;
  items: ItemObs[];
}

export interface ItemStats {
  questionId: string;
  testletId: string;
  skill: ObjectiveSkill;
  level: string;
  n: number;
  pValue: number | null;
  pointBiserial: number | null;
  bCurrent: number;
  bEstimate: number | null;
  bSe: number | null;
  drift: number | null;
  flags: string[];
}

export const CALIBRATION_RULES = {
  minN: 30, // below this the item is reported as "insufficient data"
  lowDiscrimination: 0.15, // point-biserial (rest-θ) below this → review wording/key
  driftLogits: 0.5, // |b̂ − b| above this (and > 2·SE) → candidate for re-anchoring
  tooEasy: 0.95,
  tooHard: 0.25, // close to the guessing floor c = 0.2
} as const;

function mleB(obs: { theta: number; x: boolean }[]) {
  let best = 0;
  let bestLl = -Infinity;
  for (let b = -5; b <= 5.0001; b += 0.01) {
    let ll = 0;
    for (const o of obs) {
      const p = pCorrect(o.theta, { b });
      ll += Math.log(o.x ? p : 1 - p);
    }
    if (ll > bestLl) [bestLl, best] = [ll, b];
  }
  // Fisher information of b for the 3PL at the estimate
  const D = 1.7, a = 1.1, c = 0.2;
  let info = 0;
  for (const o of obs) {
    const p = pCorrect(o.theta, { b: best });
    info += (D * a) ** 2 * ((p - c) ** 2 / (1 - c) ** 2) * ((1 - p) / p);
  }
  return { b: Math.round(best * 100) / 100, se: info > 0 ? Math.round((1 / Math.sqrt(info)) * 100) / 100 : null };
}

function pearson(x: number[], y: number[]) {
  const n = x.length;
  if (n < 3) return null;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
    syy += (y[i] - my) ** 2;
  }
  return sxx && syy ? Math.round((sxy / Math.sqrt(sxx * syy)) * 1000) / 1000 : null;
}

export function calibrate(sections: PersonSection[]): ItemStats[] {
  const byItem = new Map<string, { theta: number; x: boolean }[]>();
  for (const s of sections) {
    for (const it of s.items) {
      if (!getQuestion(it.questionId)) continue;
      const rest = s.items.filter((o) => o.questionId !== it.questionId).map((o) => ({ b: bOf(o.questionId), correct: o.correct }));
      const { theta } = estimateAbility(rest);
      const arr = byItem.get(it.questionId) ?? [];
      arr.push({ theta, x: it.correct });
      byItem.set(it.questionId, arr);
    }
  }
  const out: ItemStats[] = [];
  for (const skill of ["reading", "listening"] as const) {
    for (const t of BANK[skill]) {
      for (const q of t.questions) {
        const obs = byItem.get(q.id) ?? [];
        const bCurrent = itemDifficulty(t, q);
        const n = obs.length;
        const flags: string[] = [];
        let pValue: number | null = null, pb: number | null = null, bEst: number | null = null, bSe: number | null = null, drift: number | null = null;
        if (n) {
          pValue = Math.round((obs.filter((o) => o.x).length / n) * 1000) / 1000;
          pb = pearson(obs.map((o) => (o.x ? 1 : 0)), obs.map((o) => o.theta));
        }
        if (n < CALIBRATION_RULES.minN) flags.push("insufficient_data");
        else {
          ({ b: bEst, se: bSe } = mleB(obs));
          drift = Math.round((bEst - bCurrent) * 100) / 100;
          if (pb !== null && pb < CALIBRATION_RULES.lowDiscrimination) flags.push("low_discrimination");
          if (Math.abs(drift) > CALIBRATION_RULES.driftLogits && (bSe === null || Math.abs(drift) > 2 * bSe)) flags.push(drift > 0 ? "harder_than_assumed" : "easier_than_assumed");
          if (pValue !== null && pValue > CALIBRATION_RULES.tooEasy) flags.push("very_easy");
          if (pValue !== null && pValue < CALIBRATION_RULES.tooHard) flags.push("near_guessing");
        }
        out.push({ questionId: q.id, testletId: t.id, skill, level: t.level, n, pValue, pointBiserial: pb, bCurrent, bEstimate: bEst, bSe, drift, flags });
      }
    }
  }
  return out;
}

function bOf(questionId: string) {
  const hit = getQuestion(questionId)!;
  return itemDifficulty(hit.testlet, hit.question);
}
