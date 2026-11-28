import "server-only";
import { listMeasurements, listResults } from "./storage";
import type { MeasurementEvent } from "./trends";

/** T0 from the latest placement result of the candidate + stored measurements. */
export async function trendHistory(candidateId: string): Promise<MeasurementEvent[]> {
  const t0 = (await listResults(1000)).find((r) => r.ids?.candidateId === candidateId);
  const base: MeasurementEvent[] = t0
    ? [{ candidateId, measurementId: t0.id, label: "T0", source: "placement", takenAt: t0.completedAt, assessmentVersion: t0.ids?.assessmentVersion, skills: { ...t0.elr.skills, overall: t0.overall.score } }]
    : [];
  return [...base, ...(await listMeasurements(candidateId))];
}
