/** Server-side assignment of the Writing task band from Reading + Listening (v1.1). */
import { gradeSection, type AnswerIn } from "./adaptive";
import { writingBandFor } from "./bank/productive";
import { scoreToCefr } from "./cefr";

export function objectiveBand(reading: AnswerIn[], listening: AnswerIn[]) {
  const r = gradeSection("reading", reading);
  const l = gradeSection("listening", listening);
  const scores = [r, l].filter((x) => x.total > 0).map((x) => x.score);
  const mean = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  return { band: writingBandFor(mean), mean, cefr: mean === null ? null : scoreToCefr(mean), reading: r, listening: l };
}
