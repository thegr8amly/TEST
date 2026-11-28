/**
 * Integrity policy (approved 2026-11-28, item A8).
 * Incidents never penalise automatically. "high" puts the result under academic review until a
 * coordinator adjudicates it (validate · require retake · invalidate); "low" is recorded for monitoring.
 */
export type IntegrityLevel = "none" | "low" | "high";
export type Decision = "clear" | "pending" | "validated" | "retake" | "invalidated";

export interface IntegrityCounts {
  tabSwitches: number;
  pasteAttempts?: number;
  copyAttempts?: number;
  screenshotAttempts?: number;
  focusLosses?: number;
  fullscreenExits?: number;
  printAttempts?: number;
  devtoolsAttempts?: number;
  sessionResumes?: number;
}

export const INTEGRITY_THRESHOLDS = {
  high: { screenshot: 1, devtools: 1, print: 1, tabSwitches: 5, copyPaste: 5, resumes: 3 },
  low: { tabSwitches: 3, copyPaste: 3, focusLosses: 5, fullscreenExits: 3, resumes: 2 },
} as const;

export function evaluateIntegrity(ig: IntegrityCounts): { level: IntegrityLevel; reasons: string[] } {
  const H = INTEGRITY_THRESHOLDS.high;
  const L = INTEGRITY_THRESHOLDS.low;
  const cp = (ig.copyAttempts ?? 0) + (ig.pasteAttempts ?? 0);
  const high: string[] = [];
  if ((ig.screenshotAttempts ?? 0) >= H.screenshot) high.push(`${ig.screenshotAttempts} intento(s) de captura de pantalla`);
  if ((ig.devtoolsAttempts ?? 0) >= H.devtools) high.push("intento de abrir herramientas de desarrollador");
  if ((ig.printAttempts ?? 0) >= H.print) high.push("intento de imprimir o guardar la página");
  if (ig.tabSwitches >= H.tabSwitches) high.push(`${ig.tabSwitches} cambios de pestaña`);
  if (cp >= H.copyPaste) high.push(`${cp} intentos de copiar/pegar`);
  if ((ig.sessionResumes ?? 0) >= H.resumes) high.push(`${ig.sessionResumes} reanudaciones de sesión`);
  if (high.length) return { level: "high", reasons: high };
  const low: string[] = [];
  if (ig.tabSwitches >= L.tabSwitches) low.push(`${ig.tabSwitches} cambios de pestaña`);
  if (cp >= L.copyPaste) low.push(`${cp} intentos de copiar/pegar`);
  if ((ig.focusLosses ?? 0) >= L.focusLosses) low.push(`${ig.focusLosses} salidas de la ventana`);
  if ((ig.fullscreenExits ?? 0) >= L.fullscreenExits) low.push(`${ig.fullscreenExits} salidas de pantalla completa`);
  if ((ig.sessionResumes ?? 0) >= L.resumes) low.push(`${ig.sessionResumes} reanudaciones de sesión`);
  return { level: low.length ? "low" : "none", reasons: low };
}

export const DECISION_ES: Record<Decision, string> = {
  clear: "Sin incidencias que requieran validación",
  pending: "Pendiente de validación",
  validated: "Validado por la coordinación académica",
  retake: "Requiere repetir la evaluación",
  invalidated: "Anulado por la coordinación académica",
};
