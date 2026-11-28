import { NextResponse } from "next/server";
import { z } from "zod";
import { WRITING_SETS } from "@/lib/bank/productive";
import { objectiveBand } from "@/lib/writing-band";

const Answer = z.object({ testletId: z.string().max(40), questionId: z.string().max(40), choice: z.number().int().min(0).max(5).nullable(), ms: z.number().optional() });
const Body = z.object({ reading: z.array(Answer).max(60), listening: z.array(Answer).max(60) });

/** Assigns the Writing task set from the level shown in Reading + Listening (server-side, keys never exposed). */
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  const { band } = objectiveBand(parsed.data.reading, parsed.data.listening);
  const set = WRITING_SETS[band];
  // Only the band and the tasks are returned — never the scores.
  return NextResponse.json({ band, tasks: set.tasks }, { headers: { "cache-control": "no-store" } });
}
