import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { evaluateIntegrity } from "../../src/lib/integrity";

describe("integrity policy (A8)", () => {
  it("clean attempts need no review", () => assert.equal(evaluateIntegrity({ tabSwitches: 0 }).level, "none"));
  it("minor incidents are recorded as low", () => {
    const r = evaluateIntegrity({ tabSwitches: 3, focusLosses: 2 });
    assert.equal(r.level, "low");
    assert.equal(r.reasons.length, 1);
  });
  it("screenshots, devtools or print always require review", () => {
    assert.equal(evaluateIntegrity({ tabSwitches: 0, screenshotAttempts: 1 }).level, "high");
    assert.equal(evaluateIntegrity({ tabSwitches: 0, devtoolsAttempts: 1 }).level, "high");
    assert.equal(evaluateIntegrity({ tabSwitches: 0, printAttempts: 1 }).level, "high");
  });
  it("repeated tab switches or copy/paste escalate to high", () => {
    assert.equal(evaluateIntegrity({ tabSwitches: 5 }).level, "high");
    assert.equal(evaluateIntegrity({ tabSwitches: 0, copyAttempts: 3, pasteAttempts: 2 }).level, "high");
    assert.equal(evaluateIntegrity({ tabSwitches: 0, sessionResumes: 3 }).level, "high");
  });
});
