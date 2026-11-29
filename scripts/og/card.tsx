/**
 * Source of the link-preview card (WhatsApp, iMessage, LinkedIn, Facebook, X…), 1200×630.
 * Rendered by scripts/og/render.tsx into src/app/opengraph-image.jpg (static JPEG < 150 KB,
 * because WhatsApp drops previews above ~300 KB). Follows .claude/skills/inter-design-system.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "INTER Placement Test — Descubre tu nivel real de inglés en Reading, Listening, Writing y Speaking";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SKILLS = ["Reading", "Listening", "Writing", "Speaking"];
const SDG = ["#d13b45", "#f5a03a", "#4aa352", "#b31b2b", "#51b3d6", "#f8b800", "#0a79b8", "#31d0a1"];

export default async function renderCard() {
  const r = (p: string) => readFile(join(process.cwd(), p));
  const [m800, m700, i400, i600, photo, emblem, wordmark] = await Promise.all([
    r("node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff"),
    r("node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff"),
    r("node_modules/@fontsource/inter/files/inter-latin-400-normal.woff"),
    r("node_modules/@fontsource/inter/files/inter-latin-600-normal.woff"),
    r("scripts/og/og-photo.jpg"),
    r("public/brand/inter-emblem.png"),
    r("public/brand/inter-wordmark-white.png"),
  ]);
  const src = (b: Buffer, t: string) => `data:${t};base64,${b.toString("base64")}`;

  // Center-safe layout: WhatsApp's compose box and many chat apps show a small *square* crop from the
  // centre of the card, so the brand and the title sit inside the central 630×630 area.
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#132544", fontFamily: "Inter" }}>
        <img src={src(photo, "image/jpeg")} width={640} height={630} style={{ position: "absolute", right: -40, top: 0, opacity: 0.55 }} alt="" />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, #132544 0%, #132544 45%, rgba(19,37,68,0.82) 70%, rgba(19,37,68,0.55) 100%)" }} />
        <img src={src(emblem, "image/png")} width={560} height={560} style={{ position: "absolute", left: -250, top: 35, opacity: 0.07 }} alt="" />

        <div style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 58 }}>
          <img src={src(emblem, "image/png")} width={150} height={150} alt="" />
          <img src={src(wordmark, "image/png")} width={270} height={72} style={{ marginTop: 20 }} alt="" />
          <div style={{ display: "flex", marginTop: 14, fontFamily: "Montserrat", fontWeight: 800, fontSize: 64, letterSpacing: -1.5, color: "#ffffff" }}>Placement Test</div>
          <div style={{ display: "flex", marginTop: 6, fontFamily: "Montserrat", fontWeight: 700, fontSize: 32, color: "#faac26" }}>Descubre tu nivel real de inglés</div>
          <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
            {SKILLS.map((s) => (
              <div key={s} style={{ display: "flex", padding: "7px 16px", borderRadius: 10, border: "1.5px solid rgba(255,255,255,0.3)", color: "#ffffff", fontWeight: 600, fontSize: 20 }}>{s}</div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10, display: "flex" }}>
          {SDG.map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Montserrat", data: m800, weight: 800, style: "normal" },
        { name: "Montserrat", data: m700, weight: 700, style: "normal" },
        { name: "Inter", data: i400, weight: 400, style: "normal" },
        { name: "Inter", data: i600, weight: 600, style: "normal" },
      ],
    },
  );
}
