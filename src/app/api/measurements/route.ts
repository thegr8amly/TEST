import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/admin-auth";
import { candidateId as cidFromEmail } from "@/lib/ids";
import { saveMeasurement } from "@/lib/storage";
import { trendHistory } from "@/lib/trend-history";
import { trendAlerts, type MeasurementEvent } from "@/lib/trends";

/**
 * INTERclassrooms → ELR: store a later measurement (T1…Tn) and return the trend alerts.
 * Auth: Authorization: Bearer <ADMIN_KEY> (server-to-server). Scores on the INTER 0–100 scale.
 */
const Score = z.number().int().min(0).max(100).nullable().optional();
const Body = z
  .object({
    candidateId: z.string().regex(/^cand_[0-9a-f]{20}$/).optional(),
    email: z.string().email().optional(),
    measurementId: z.string().regex(/^[A-Za-z0-9_-]{3,80}$/),
    label: z.string().regex(/^T[0-9]{1,2}$/),
    source: z.string().trim().min(2).max(40),
    takenAt: z.string().datetime(),
    assessmentVersion: z.string().max(20).optional(),
    skills: z.object({ reading: Score, listening: Score, writing: Score, speaking: Score, overall: Score }),
  })
  .refine((b) => b.candidateId || b.email, { message: "candidateId or email required" });

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_body", issues: parsed.error.issues.slice(0, 5) }, { status: 400 });
  const { email, ...rest } = parsed.data;
  const m: MeasurementEvent = { ...rest, candidateId: rest.candidateId ?? cidFromEmail(email!) };
  const stored = await saveMeasurement(m);
  const history = await trendHistory(m.candidateId);
  return NextResponse.json({ stored, candidateId: m.candidateId, alerts: trendAlerts(history) });
}
