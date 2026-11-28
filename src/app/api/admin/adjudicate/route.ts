import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/admin-auth";
import { getResult, saveResult } from "@/lib/storage";

/** Academic decision on a result under integrity review (A8). Admin session or Bearer only. Additive update. */
const Body = z.object({
  id: z.string().regex(/^ipt_[a-z0-9]{6,20}$/),
  decision: z.enum(["validated", "retake", "invalidated"]),
  note: z.string().trim().max(500).optional(),
});

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const isForm = (req.headers.get("content-type") ?? "").includes("form");
  const raw = isForm ? Object.fromEntries((await req.formData()).entries()) : await req.json().catch(() => null);
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  const rec = await getResult(parsed.data.id);
  if (!rec) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const at = new Date().toISOString();
  const prev = rec.adjudication ?? { level: "none" as const, reasons: [], decision: "clear" as const };
  rec.adjudication = {
    ...prev,
    decision: parsed.data.decision,
    note: parsed.data.note,
    decidedAt: at,
    history: [...(prev.history ?? []), { decision: parsed.data.decision, note: parsed.data.note, at }],
  };
  await saveResult(rec);
  if (isForm) return NextResponse.redirect(new URL(`/report/${rec.id}?saved=1`, req.url), 303);
  return NextResponse.json({ ok: true, adjudication: rec.adjudication });
}
