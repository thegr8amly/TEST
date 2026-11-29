/**
 * End-to-end check of the full candidate journey (10 steps) with a fake microphone.
 * Usage:  BASE=http://localhost:3000 [DEVICE="iPhone 14 Pro"] node tests/e2e/candidate-flow.cjs [screenshotDir]
 * Requires Playwright with Chromium (preinstalled in CI images / `npx playwright install chromium`).
 */
const { chromium } = require("playwright");

const BASE = process.env.BASE || "http://localhost:3000";
const OUT = process.argv[2] || null;
const shot = async (page, name) => { if (OUT) await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false }); };
let page; const fail = async (m) => { console.error("FAIL:", m); if (OUT && page) await page.screenshot({ path: `${OUT}/zz-fail.png` }).catch(() => {}); process.exit(1); };

(async () => {
const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
// DEVICE="iPhone 14 Pro" runs the same journey on an emulated phone.
const { devices } = require("playwright");
const DEVICE = process.env.DEVICE;
const ctx = await browser.newContext({ ...(DEVICE ? { ...devices[DEVICE], deviceScaleFactor: 1 } : { viewport: { width: 1366, height: 900 } }), permissions: ["microphone"] });
page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

// 1 · landing
await page.goto(`${BASE}/`);
await page.getByRole("link", { name: /Comenzar evaluación/ }).first().waitFor();
await shot(page, "01-landing");

// 2 · registration (institutional link)
await page.goto(`${BASE}/test?org=e2e-org&cohort=e2e-2026&sid=E2E-001`);
await page.getByLabel(/Nombre completo/).fill("Candidata de Prueba E2E");
await page.getByLabel(/Correo electrónico/).fill("e2e@example.com");
await page.getByRole("checkbox").check();
await shot(page, "02-register");
await page.getByRole("button", { name: "Continuar" }).click();

// 3 · instructions
await page.getByRole("checkbox").check();
await shot(page, "03-instructions");
await page.getByRole("button", { name: "Continuar" }).click();

// 4 · requirements
await page.getByText("Conexión con el servidor").waitFor();
await page.waitForTimeout(300);
await shot(page, "04-requirements");
await page.getByRole("button", { name: "Continuar" }).click();

// 5 · devices
await page.getByRole("button", { name: "Sí", exact: true }).click();
await page.getByRole("button", { name: "Permitir micrófono" }).click();
await page.waitForTimeout(1200);
await shot(page, "05-devices");
await page.getByRole("button", { name: "Comenzar la evaluación" }).click();

// 6 · Reading + Listening
for (const sec of ["Reading", "Listening"]) {
  await page.getByRole("button", { name: `Iniciar ${sec}` }).click();
  for (let b = 0; b < 5; b++) {
    await page.getByText(new RegExp(`Bloque ${b + 1} de 5`)).first().waitFor();
    await page.getByRole("radiogroup").first().waitFor();
    await page.getByText("Cargando el siguiente bloque").waitFor({ state: "detached" }).catch(() => {});
    if (sec === "Listening") await page.getByRole("button", { name: /Reproducir audio/ }).click().catch(() => {});
    const groups = page.getByRole("radiogroup");
    const n = await groups.count();
    for (let i = 0; i < n; i++) await groups.nth(i).getByRole("radio").nth(1).click();
    if (b === 1) await shot(page, `06-${sec.toLowerCase()}`);
    await page.getByRole("button", { name: /Enviar bloque y continuar|Enviar sección/ }).click();
  }
}
// Writing (tasks assigned by level)
await page.getByRole("button", { name: "Iniciar Writing" }).click({ timeout: 30000 });
const essay = "In my opinion, technology has changed the way we work and study, although not every change is positive. For example, in the Dominican Republic many companies now use online tools to communicate with clients, which saves time. However, people also need training, otherwise they cannot use these tools well. Moreover, working from home can be productive, but it can also make people feel isolated. To sum up, the benefits are real, but organisations must plan carefully and support their employees during the transition.";
await page.locator("textarea").fill(essay);
await page.getByRole("tab").nth(1).click();
await page.locator("textarea").fill(essay + " " + essay);
await shot(page, "07-writing");
await page.getByRole("button", { name: "Enviar sección" }).click();
await page.getByRole("button", { name: "Sí, enviar" }).click();
// Speaking — Part 1 (read aloud ×6) and Part 2 (timed ×3), auto-flow
await page.getByRole("button", { name: "Iniciar Speaking" }).click();
await page.getByRole("button", { name: "Comenzar Parte 1" }).click();
for (let t = 0; t < 6; t++) {
  const stop = page.getByRole("button", { name: /Terminé/ });
  await stop.waitFor({ timeout: 20000 });
  await page.waitForFunction(() => { const b = [...document.querySelectorAll("button")].find((x) => /Terminé/.test(x.textContent || "")); return b && !b.disabled; }, null, { timeout: 30000 });
  if (t === 0) await shot(page, "08a-speaking-part1");
  await stop.click();
  await page.waitForTimeout(400);
}
await page.getByRole("button", { name: "Comenzar Parte 2" }).click({ timeout: 30000 });
for (let t = 0; t < 3; t++) {
  await page.waitForFunction(() => { const b = [...document.querySelectorAll("button")].find((x) => /Terminé/.test(x.textContent || "")); return b && !b.disabled; }, null, { timeout: 60000 });
  if (t === 0) await shot(page, "08b-speaking-part2");
  await page.getByRole("button", { name: /Terminé/ }).click();
  await page.waitForTimeout(400);
}
// 7 · review
await page.getByText("Confirma la entrega de tu evaluación").waitFor();
await shot(page, "09-review");
await page.getByRole("checkbox").check();
await page.getByRole("button", { name: "Entregar evaluación" }).click();
// 8–10 · processing → report
await page.waitForURL(/\/report\//, { timeout: 120000 });
await page.getByText("Perfil por habilidad").waitFor();
await page.waitForTimeout(600);
if (OUT) await page.screenshot({ path: `${OUT}/10-report.png`, fullPage: true });

// privacy: the candidate-facing report must not contain item-level responses or answer keys
const html = await page.content();
if (/"questionId"|"correct":(true|false)|"responses"/.test(html)) fail("report leaks item-level responses");
const stored = await page.evaluate(() => localStorage.getItem("inter-ipt-last-result") || "");
if (/"responses"|"questionId"/.test(stored)) fail("client received item-level responses");
if (errors.length) fail("page errors: " + errors.join(" | "));
console.log("OK", page.url());
await browser.close();
})().catch((e) => fail(e.stack || e));
