/**
 * Guards for the assessment engine AND the approved academic parameters (v1.1.0, approved 2026-11-28).
 * A failing "academic lock" test means an academic parameter changed: that change
 * needs approval (docs/PENDING-ACADEMIC-APPROVAL.md) and a new assessmentVersion.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { nextStep, gradeSection, type AnswerIn } from "../../src/lib/adaptive";
import { BANK, getQuestion, LEVEL_ORDER, START_LEVEL_INDEX, TESTLETS_PER_SECTION } from "../../src/lib/bank";
import { READ_ALOUD, SPEAKING_MAX_ATTEMPTS, SPEAKING_TASKS, WRITING_BAND_RULE, WRITING_SETS, writingBandFor } from "../../src/lib/bank/productive";
import { ASSESSMENT_VERSION } from "../../src/lib/ids";
import { scoreReadAloud, sentenceAccuracy } from "../../src/lib/read-aloud";
import { CEFR_BANDS, LEVEL_DIFFICULTY, scoreToCefr, THETA_SLOPE, thetaToScore } from "../../src/lib/cefr";
import { estimateAbility, pCorrect } from "../../src/lib/irt";
import { MODULES, recommendPlacement } from "../../src/lib/placement";

describe("academic lock (v1.1.0)", () => {
  it("assessment version", () => assert.equal(ASSESSMENT_VERSION, "1.1.0"));
  it("CEFR cut-offs are unchanged", () => {
    assert.deepEqual(CEFR_BANDS.map((b) => [b.level, b.min, b.max]), [["A0", 0, 20], ["A1", 21, 30], ["A2", 31, 40], ["B1", 41, 50], ["B2", 51, 60], ["C1", 61, 70], ["C2", 71, 100]]);
  });
  it("routing and scale parameters are unchanged", () => {
    assert.equal(TESTLETS_PER_SECTION, 5);
    assert.equal(LEVEL_ORDER[START_LEVEL_INDEX], "B1");
    assert.deepEqual(LEVEL_DIFFICULTY, { A1: -3, A2: -1.8, B1: -0.6, B2: 0.6, C1: 1.8, C2: 3 });
    assert.equal(Math.round(THETA_SLOPE * 1000), 8333);
  });
  it("item bank size and productive tasks are unchanged", () => {
    assert.equal(BANK.reading.length, 24);
    assert.equal(BANK.listening.length, 24);
    for (const lvl of LEVEL_ORDER) for (const sk of ["reading", "listening"] as const) assert.equal(BANK[sk].filter((t) => t.level === lvl).length, 4, `${sk} ${lvl}`);
    assert.equal(BANK.reading.flatMap((t) => t.questions).length + BANK.listening.flatMap((t) => t.questions).length, 144);
    assert.deepEqual(WRITING_SETS.core.tasks.map((w) => [w.id, w.minWords, w.maxWords]), [["W1", 60, 120], ["W2", 150, 250]]);
    assert.deepEqual(WRITING_SETS.foundation.tasks.map((w) => [w.id, w.minWords, w.maxWords]), [["WF1", 35, 70], ["WF2", 60, 100]]);
    assert.deepEqual(WRITING_SETS.advanced.tasks.map((w) => [w.id, w.minWords, w.maxWords]), [["WA1", 150, 220], ["WA2", 180, 280]]);
    assert.deepEqual(WRITING_BAND_RULE, { foundationMax: 40, coreMax: 60 });
    assert.deepEqual(SPEAKING_TASKS.map((s) => [s.id, s.prepSeconds, s.speakSeconds]), [["S1", 15, 45], ["S2", 25, 75], ["S3", 30, 90]]);
    assert.deepEqual(READ_ALOUD.map((r) => [r.id, r.level]), [["RA1", "A1"], ["RA2", "A2"], ["RA3", "B1"], ["RA4", "B2"], ["RA5", "C1"], ["RA6", "C2"]]);
    assert.equal(SPEAKING_MAX_ATTEMPTS, 2);
  });
  it("placement thresholds are unchanged", () => {
    assert.deepEqual(MODULES.map((m) => [m.id, m.minIndex]), [["BAS-1", 0], ["BAS-2", 27], ["INT-1", 37], ["INT-2", 47], ["ADV-1", 57], ["ADV-2", 66]]);
    assert.deepEqual(MODULES.slice(4).map((m) => [m.name, m.cefrTarget]), [["Advanced Excellium", "B2 alto"], ["Advanced Pro", "C1 inicial"]]);
  });
});

describe("scale & IRT", () => {
  it("maps scores to bands at the boundaries", () => {
    for (const [s, l] of [[0, "A0"], [20, "A0"], [21, "A1"], [40, "A2"], [41, "B1"], [60, "B2"], [61, "C1"], [70, "C1"], [71, "C2"], [100, "C2"]] as const) assert.equal(scoreToCefr(s), l);
  });
  it("3PL probability is monotonic with a guessing floor", () => {
    assert.ok(pCorrect(-6, { b: 0 }) >= 0.2 && pCorrect(-6, { b: 0 }) < 0.21);
    assert.ok(pCorrect(1, { b: 0 }) > pCorrect(0, { b: 0 }));
  });
  it("EAP is centred on the prior with no data and moves with evidence", () => {
    assert.ok(Math.abs(estimateAbility([]).theta) < 1e-6);
    const up = estimateAbility([{ b: 0, correct: true }, { b: 1, correct: true }]).theta;
    const down = estimateAbility([{ b: 0, correct: false }, { b: -1, correct: false }]).theta;
    assert.ok(up > 0 && down < 0);
    assert.equal(thetaToScore(0), 50);
  });
});

describe("adaptive routing", () => {
  const run = (seed: string, policy: (key: number) => number | null) => {
    const answers: AnswerIn[] = [];
    for (;;) {
      const s = nextStep("reading", answers, seed);
      if (s.done) return s.result;
      for (const q of s.testlet.questions) answers.push({ testletId: s.testlet.id, questionId: q.id, choice: policy(getQuestion(q.id)!.question.answer) });
    }
  };
  it("serves exactly 5 testlets, perfect → C2, blank → A0", () => {
    const top = run("ipt_aaaaaaaa", (k) => k);
    assert.equal(top.route.length, 5);
    assert.equal(top.cefr, "C2");
    const low = run("ipt_bbbbbbbb", () => null);
    assert.equal(low.cefr, "A0");
  });
  it("is reproducible per attempt (reload cannot re-draw a testlet)", () => {
    const a = nextStep("reading", [], "ipt_seedseed");
    const b = nextStep("reading", [], "ipt_seedseed");
    assert.ok(!a.done && !b.done && a.testlet.id === b.testlet.id);
  });
  it("never sends answer keys to the client", () => {
    const s = nextStep("listening", [], "ipt_keycheck");
    assert.ok(!s.done);
    assert.ok(!JSON.stringify(s).includes('"answer"'));
  });
  it("ignores answers for unknown or mismatched items", () => {
    const r = gradeSection("reading", [{ testletId: "R-A1-01", questionId: "R-C2-01-1", choice: 0 }, { testletId: "X", questionId: "Y", choice: 1 }]);
    assert.equal(r.total, 0);
  });
});

describe("placement", () => {
  it("averages only scored skills and flags pending ones", () => {
    const p = recommendPlacement({ reading: 50, listening: 52, writing: 48, speaking: null }, { pendingSkills: ["speaking"], provisionalSkills: [], integrity: { tabSwitches: 0 } });
    assert.equal(p.index, 50);
    assert.equal(p.module.id, "INT-2");
    assert.ok(p.reviewRequired);
    assert.ok(p.alerts.some((a) => a.code === "PENDING_REVIEW"));
  });
});

describe("v1.1 productive rules", () => {
  it("assigns the writing band from the objective mean", () => {
    assert.equal(writingBandFor(null), "core");
    assert.equal(writingBandFor(35), "foundation");
    assert.equal(writingBandFor(40), "foundation");
    assert.equal(writingBandFor(41), "core");
    assert.equal(writingBandFor(60), "core");
    assert.equal(writingBandFor(61), "advanced");
  });
  it("new item answer positions are balanced", () => {
    const ext = [...BANK.reading.slice(12), ...BANK.listening.slice(12)].flatMap((t) => t.questions);
    const counts = [0, 0, 0, 0];
    for (const q of ext) counts[q.answer]++;
    assert.deepEqual(counts, [18, 18, 18, 18]);
  });
  it("read-aloud intelligibility rewards accurate reading", () => {
    assert.equal(sentenceAccuracy("My name is Laura and I work in a bank in the city.", "my name is laura and i work in a bank in the city"), 1);
    assert.ok(sentenceAccuracy("I'd like to change my appointment.", "I like to change my appointment") > 0.6);
    assert.equal(sentenceAccuracy("Hello there", ""), 0);
    const perfect = scoreReadAloud(READ_ALOUD.map((r) => ({ taskId: r.id, transcript: r.sentence })));
    const none = scoreReadAloud([]);
    assert.equal(perfect.accuracy, 1);
    assert.equal(none.accuracy, null);
  });
});
