import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { trendHistory } from "@/lib/trend-history";
import { DROP_THRESHOLD, trendAlerts } from "@/lib/trends";

/** ELR trend line for one candidate: T0 (placement) + T1…Tn, plus active alerts. Admin session or Bearer. */
export async function GET(req: Request, { params }: { params: Promise<{ candidateId: string }> }) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { candidateId } = await params;
  if (!/^cand_[0-9a-f]{20}$/.test(candidateId)) return NextResponse.json({ error: "invalid_candidate" }, { status: 400 });
  const history = (await trendHistory(candidateId)).sort((a, b) => a.takenAt.localeCompare(b.takenAt));
  return NextResponse.json({ candidateId, rule: { dropThreshold: DROP_THRESHOLD }, measurements: history, alerts: trendAlerts(history) });
}
