import { test } from "node:test";
import assert from "node:assert/strict";
import { calibrate, CALIBRATION_RULES } from "../../src/lib/calibration";
import { BANK } from "../../src/lib/bank";

test("A4: every bank item is reported; few observations are flagged insufficient", () => {
  const stats = calibrate([{ skill: "reading", items: BANK.reading[0].questions.map((q) => ({ questionId: q.id, correct: true })) }]);
  assert.equal(stats.length, 144);
  const first = stats.find((s) => s.questionId === BANK.reading[0].questions[0].id)!;
  assert.equal(first.n, 1);
  assert.equal(first.pValue, 1);
  assert.deepEqual(first.flags, ["insufficient_data"]);
  assert.equal(first.bEstimate, null);
});

test("A4: unknown item ids are ignored and min-n rule is 30", () => {
  assert.equal(CALIBRATION_RULES.minN, 30);
  const stats = calibrate([{ skill: "listening", items: [{ questionId: "X-NOPE", correct: true }] }]);
  assert.ok(stats.every((s) => s.n === 0));
});
