import { test } from "node:test";
import assert from "node:assert/strict";
import { trendAlerts, DROP_THRESHOLD, type MeasurementEvent } from "../../src/lib/trends";

const ev = (label: string, day: number, skills: MeasurementEvent["skills"]): MeasurementEvent => ({
  candidateId: "cand_00000000000000000000", measurementId: `${label}-x`, label, source: label === "T0" ? "placement" : "midterm",
  takenAt: new Date(Date.UTC(2026, 0, day)).toISOString(), skills,
});

test("A10: threshold is 8 points", () => assert.equal(DROP_THRESHOLD, 8));

test("no alert with a single measurement or drops of exactly 8", () => {
  assert.deepEqual(trendAlerts([ev("T0", 1, { reading: 50 })]), []);
  assert.deepEqual(trendAlerts([ev("T0", 1, { reading: 50 }), ev("T1", 30, { reading: 42 })]), []);
});

test("drop >8 vs previous and vs T0 raises both alerts", () => {
  const a = trendAlerts([ev("T0", 1, { reading: 55, listening: 50 }), ev("T1", 30, { reading: 46, listening: 52 })]);
  assert.deepEqual(a.map((x) => x.code).sort(), ["BELOW_BASELINE", "PERFORMANCE_DROP"]);
  assert.ok(a.every((x) => x.skill === "reading" && x.to === 46));
});

test("gradual decline: no PERFORMANCE_DROP but BELOW_BASELINE", () => {
  const a = trendAlerts([ev("T0", 1, { speaking: 60 }), ev("T1", 30, { speaking: 55 }), ev("T2", 60, { speaking: 50 })]);
  assert.deepEqual(a.map((x) => x.code), ["BELOW_BASELINE"]);
  assert.equal(a[0].severity, "critical");
});

test("order is by takenAt, not input order; null skills are skipped", () => {
  const a = trendAlerts([ev("T1", 30, { writing: 40, overall: null }), ev("T0", 1, { writing: 52, overall: 50 })]);
  assert.equal(a.length, 2);
  assert.ok(a.every((x) => x.skill === "writing"));
});
