/**
 * Speaking Part 1 — read-aloud scoring (approved 2026-11-28).
 * Intelligibility = share of the target words recovered by speech recognition, aligned in order
 * (longest common subsequence). Harder sentences weigh more. ASR-based, so it is evidence for the
 * pronunciation criterion and always reported as provisional when no human/AI review exists.
 */
import { READ_ALOUD } from "./bank/productive";

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

function lcs(a: string[], b: string[]) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}

/** Word-level accuracy (0–1) of a transcript against the target sentence. Extra words are penalised mildly. */
export function sentenceAccuracy(target: string, transcript: string) {
  const t = words(target);
  const h = words(transcript);
  if (!t.length || !h.length) return 0;
  const match = lcs(t, h);
  const insertions = Math.max(0, h.length - match);
  return Math.max(0, Math.min(1, (match - 0.25 * insertions) / t.length));
}

const WEIGHT: Record<string, number> = { A1: 1, A2: 1, B1: 1.5, B2: 1.5, C1: 2, C2: 2 };

export interface ReadAloudResult {
  accuracy: number | null; // weighted 0–1
  perItem: { id: string; level: string; accuracy: number | null }[];
  score: number | null; // indicative 0–75 on the INTER scale (pronunciation evidence only)
}

export function scoreReadAloud(items: { taskId: string; transcript: string }[]): ReadAloudResult {
  const perItem = READ_ALOUD.map((ra) => {
    const r = items.find((x) => x.taskId === ra.id);
    return { id: ra.id, level: ra.level, accuracy: r && r.transcript.trim() ? Math.round(sentenceAccuracy(ra.sentence, r.transcript) * 100) / 100 : null };
  });
  const scored = perItem.filter((p) => p.accuracy !== null);
  if (!scored.length) return { accuracy: null, perItem, score: null };
  // unanswered items count as 0 once at least one transcript exists
  const wsum = perItem.reduce((a, p) => a + WEIGHT[p.level], 0);
  const acc = perItem.reduce((a, p) => a + (p.accuracy ?? 0) * WEIGHT[p.level], 0) / wsum;
  return { accuracy: Math.round(acc * 100) / 100, perItem, score: Math.round(10 + 65 * acc) };
}
