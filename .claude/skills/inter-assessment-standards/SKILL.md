---
name: inter-assessment-standards
description: Academic rules, standardization criteria, evaluation constraints and CEFR-alignment requirements for INTER language assessments (Placement Test v1.0 and future INTER tests). Use before changing anything that touches items, routing, scoring, rubrics, cut-offs, timings, audio rules, placement criteria or how results are worded — and when reviewing assessment UI for anything that could influence candidates.
---

# INTER Assessment Standards

## 0. Status of these parameters

The values below are the **operational parameters of INTER Placement Test v1.1.0**. INTER's academic direction **approved them on 2026-11-28** (items A1–A5 and A8–A10 in `docs/PENDING-ACADEMIC-APPROVAL.md`). Cut-offs stay as they are until the standard-setting panel (A3) and empirical calibration (A4) report. A6 (studio audio) and A7 (double human rating) are **awaiting confirmation**. Treat every value as fixed until an approved change says otherwise.

**Change control (mandatory):**
1. Never change an academic parameter unilaterally (items, routing, difficulties, rubrics, weights, cut-offs, placement thresholds, timings, audio-play rules, test conditions).
2. Write the proposal, with its justification, expected impact and evidence, in `docs/PENDING-ACADEMIC-APPROVAL.md` (status *Pendiente*).
3. Implement only after written approval. Bump `ASSESSMENT_VERSION` (`src/lib/ids.ts`) and update the academic-lock tests (`tests/unit/assessment.test.ts`) in the same change.
4. Content fingerprints (`src/lib/versioning.ts`) are stored with every result, so each score stays traceable to the exact bank, cut-offs and rubric that produced it.

Purely technical fixes that leave the rule unchanged are allowed but must be documented. Examples: counting an audio play only when audio actually starts; using a seeded tie-break between equivalent testlets.

## 1. Purpose

Identify the candidate's English proficiency per skill, recommend the INTER entry module, and establish the **T0 baseline** for the Executive Learning Report (ELR).

## 2. Structure & conditions (v1.1.0)

| Section | Format | Time | Rules |
|---|---|---|---|
| Reading | Multistage adaptive: 5 testlets × 3 MCQ (4 options); bank 24 testlets (4 per level), answer positions balanced | 20 min | No return to a submitted testlet |
| Listening | Same design | 15 min | **Max 2 plays per audio**; a play counts only once audio starts; no return |
| Writing | 2 tasks from a **band assigned server-side** by mean(Reading, Listening): foundation ≤ 40 (WF1 35–70 · WF2 60–100 words; capped at B1 = 50) · core 41–60 (W1 60–120 · W2 150–250; max C1) · advanced ≥ 61 (WA1 150–220 · WA2 180–280; max C2) | 25 min | Paste disabled; both tasks editable until the section is submitted; the AI applies the band's criteria |
| Speaking | **Part 1** read-aloud RA1–RA6 (one sentence per level A1→C2; prep 5–7 s, speak 12–16 s, auto-record and cut) · **Part 2** S1 intro (15 s prep / 45 s) · S2 narrative (25 / 75) · S3 argument (30 / 90), hard time cut | ≈ 8 min | Auto-flow; candidate may stop after 8 s; **max 2 attempts per task** (A9). A reload consumes the attempt in progress and is logged as `interrupted` |

**Conditions:** individual; full screen; copy, paste, print and screenshot shortcuts blocked; content hidden on loss of focus; personal watermark; every integrity event is logged, never auto-penalised. Timers continue through reloads. When time expires the section is submitted with whatever has been answered.

**Standardisation:** identical instructions, timings and rules for every candidate. During the test, never show anything that could condition answers: no right/wrong feedback, no praise, no ticks on the selected option, no score previews, no hints. Neutral progress (e.g. "Bloque 2 de 5") and time remaining are allowed.

## 3. Scoring

- **Reading / Listening:** 3PL IRT (a = 1.1, c = 0.2, D = 1.7). Item difficulty = level centre + item offset; centres A1 −3, A2 −1.8, B1 −0.6, B2 0.6, C1 1.8, C2 3. EAP on a grid of −5.5 to 5.5 with prior N(0, 2). Score = round(50 + 8.333·θ), clamped 0–100. SEM is reported as ±1 SE in score points.
- **Routing:** start at B1. After each testlet, proportion correct ≥ 0.66 → up one level; ≤ 0.34 → down one; otherwise stay. Nearest available level first. The tie-break is seeded per attempt.
- **Writing:** 4 CEFR criteria (Task achievement · Coherence & cohesion · Lexical range & accuracy · Grammatical range & accuracy). **Speaking:** 5 criteria (Fluency · Coherence · Lexical range · Grammatical range & accuracy · Pronunciation & intelligibility, inferred cautiously from ASR). Both use AI-assisted rubric scoring when configured. Low confidence → *provisional*. Without AI, the heuristic fallback is always *provisional* and capped at C1.
- **Read-aloud (Part 1):** intelligibility = LCS word alignment between target sentence and ASR transcript, weighted by level (A1/A2 1 · B1/B2 1.5 · C1/C2 2). Without AI, Speaking = 0.75·Part 2 + 0.25·Part 1. `evidence.readAloudAccuracy` stores the 0–1 value.
- Missing speech transcript → *pending_review* (the audio is kept for the teacher).
- **Overall** = mean of the scored skills (pending skills are excluded and flagged).

## 4. Cut-offs (INTER scale ↔ CEFR)

A0 (Pre-A1) 0–20 · A1 21–30 · A2 31–40 · B1 41–50 · B2 51–60 · C1 61–70 · C2 71–100.

## 5. Placement (entry module by overall index)

| Module | Target | Min index |
|---|---|---|
| Basic Introduction | A1 | 0 |
| Basic Interactive | A2 | 27 |
| Intermediate Productive | B1 | 37 |
| Intermediate Master | B2 | 47 |
| Advanced Excellium (ADV-1) | B2 alto | 57 |
| Advanced Pro (ADV-2) | C1 inicial | 66 |

The advanced stage concludes between high B2 and low C1.

Rule of thumb behind the thresholds: the lower ~60 % of a band consolidates that band's module; the upper ~40 % moves on to the next. The placement is a **recommendation**: academic coordination validates the final assignment. Alerts: SKILL_GAP (skill ≥ 10 points below the mean), PENDING_REVIEW, PROVISIONAL, INTEGRITY_*, INTEGRITY_REVIEW.

**Integrity policy (A8, `src/lib/integrity.ts`):** *high* = ≥ 1 screenshot, devtools or print attempt, ≥ 5 tab switches, ≥ 5 copy/paste attempts or ≥ 3 session resumes. The result goes under review (`adjudication.decision = "pending"`) until a coordinator validates it, requires a retake or invalidates it in `/admin`. *Low* = monitoring only. Incidents never penalise the score automatically, and the candidate sees only the status, never the incident details.

## 6. CEFR alignment: how to talk about it

- Allowed: "alineada al MCER", "alineada conceptualmente a los descriptores del MCER", "evaluación diagnóstica interna".
- Not allowed: "certificación oficial", "certificado MCER", "validada psicométricamente", "precisión de X %", or any equivalence to external exams. Do not attribute accuracy that has not been demonstrated.
- Always show provisional states and margins of error where they exist. Never generate fictitious metrics or sample results.

## 7. Validation roadmap

- **A3 standard-setting:** protocol in `docs/standard-setting/PROTOCOL.md` (Bookmark RP67 for Reading/Listening, Body of Work for productive skills). The kit is generated with `npm run standard-setting` into git-ignored `out/` because it is confidential. A cut that moves by more than 2 points needs signed minutes and a version bump.
- **A4 calibration:** `npm run calibrate -- --blob|--file|--synthetic N`. Uses the anchored 3PL with b̂ and SE. Flags apply from n ≥ 30: point-biserial < 0.15, drift > 0.5 logits and > 2·SE, p > 0.95 or p < 0.25. The script only reports and never edits the bank. Invalidated attempts are excluded.
- Pending confirmation: A6 studio audio, A7 double human rating of Writing/Speaking.

## 8. Code map

`src/lib/bank/*` (items, tasks) · `src/lib/adaptive.ts` (routing) · `src/lib/irt.ts` · `src/lib/cefr.ts` (scale and cut-offs) · `src/lib/ai-scoring.ts` (rubrics) · `src/lib/heuristics.ts` · `src/lib/placement.ts` · `src/lib/read-aloud.ts` · `src/lib/writing-band.ts` · `src/lib/integrity.ts` · `src/lib/calibration.ts` · tests in `tests/unit/assessment.test.ts`.
