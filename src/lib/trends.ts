/**
 * ELR learning-curve alerts (approved 2026-11-28, item A10).
 * Rule: alert when a skill drops more than 8 points versus the previous measurement
 * (PERFORMANCE_DROP) or versus the T0 baseline (BELOW_BASELINE). Scores on the INTER 0–100 scale.
 */
export const TREND_SKILLS = ["reading", "listening", "writing", "speaking", "overall"] as const;
export type TrendSkill = (typeof TREND_SKILLS)[number];
export const DROP_THRESHOLD = 8;

export interface MeasurementEvent {
  candidateId: string;
  measurementId: string; // e.g. "T1-INT-1-midterm"
  label: string; // "T0", "T1", …
  source: string; // placement | module_oral | midterm | final | retest | …
  takenAt: string; // ISO
  assessmentVersion?: string;
  skills: Partial<Record<TrendSkill, number | null>>;
}

export interface TrendAlert {
  code: "PERFORMANCE_DROP" | "BELOW_BASELINE";
  severity: "warning" | "critical";
  skill: TrendSkill;
  from: number;
  to: number;
  delta: number;
  measurementId: string;
  message: string;
}

const ES: Record<TrendSkill, string> = { reading: "Lectura", listening: "Comprensión auditiva", writing: "Escritura", speaking: "Expresión oral", overall: "Global" };

/** Alerts for the most recent measurement of each skill, given the full ordered history (T0 first). */
export function trendAlerts(events: MeasurementEvent[]): TrendAlert[] {
  const sorted = [...events].sort((a, b) => a.takenAt.localeCompare(b.takenAt));
  const alerts: TrendAlert[] = [];
  for (const skill of TREND_SKILLS) {
    const pts = sorted.filter((e) => typeof e.skills[skill] === "number").map((e) => ({ id: e.measurementId, label: e.label, v: e.skills[skill] as number }));
    if (pts.length < 2) continue;
    const base = pts.find((p) => p.label === "T0") ?? pts[0];
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    if (prev.v - last.v > DROP_THRESHOLD) {
      alerts.push({ code: "PERFORMANCE_DROP", severity: "warning", skill, from: prev.v, to: last.v, delta: last.v - prev.v, measurementId: last.id, message: `${ES[skill]} bajó ${prev.v - last.v} puntos respecto a la medición anterior (${prev.label} → ${last.label}).` });
    }
    if (base !== last && base.v - last.v > DROP_THRESHOLD) {
      alerts.push({ code: "BELOW_BASELINE", severity: "critical", skill, from: base.v, to: last.v, delta: last.v - base.v, measurementId: last.id, message: `${ES[skill]} está ${base.v - last.v} puntos por debajo de su línea base T0.` });
    }
  }
  return alerts;
}
