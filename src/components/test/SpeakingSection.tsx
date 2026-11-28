"use client";
import { useEffect, useRef, useState } from "react";
import { READ_ALOUD, SPEAKING_MAX_ATTEMPTS, SPEAKING_TASKS } from "@/lib/bank/productive";
import { startRecognizer, type LiveRecognizer } from "./speech";
import { Button, Card, fetchJSON, fmt, Notice, type SpeakingRec } from "./shared";

/**
 * Speaking in two parts (v1.1):
 *  Part 1 — read six sentences aloud (pronunciation). Silent reading time, then recording starts
 *           and stops automatically.
 *  Part 2 — three timed open responses; recording stops automatically when time runs out.
 * Items flow automatically within a part; one click starts each part (microphone permission).
 * Academic rule A9: one retry per item after an interruption; a second interruption closes the item.
 */
type Item = { id: string; part: 1 | 2; title: string; prompt?: string; sentence?: string; bullets?: string[]; prepSeconds: number; speakSeconds: number; minStopSec: number };

const ITEMS: Item[] = [
  ...READ_ALOUD.map((r, i) => ({ id: r.id, part: 1 as const, title: `Frase ${i + 1} de ${READ_ALOUD.length}`, sentence: r.sentence, prepSeconds: r.prepSeconds, speakSeconds: r.speakSeconds, minStopSec: 2 })),
  ...SPEAKING_TASKS.map((t) => ({ id: t.id, part: 2 as const, title: t.title, prompt: t.prompt, bullets: t.bullets, prepSeconds: t.prepSeconds, speakSeconds: t.speakSeconds, minStopSec: 8 })),
];

type Phase = "ready" | "prep" | "record" | "saving";

function pickMime() {
  if (typeof MediaRecorder === "undefined") return undefined;
  return ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((m) => MediaRecorder.isTypeSupported(m));
}

function beep(freq = 880, ms = 160) {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + ms / 1000);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + ms / 1000);
    setTimeout(() => ctx.close(), ms + 100);
  } catch { /* ignore */ }
}

export function SpeakingSection({ attemptId, done, attempts, onAttempt, onTask, onDone }: {
  attemptId: string;
  done: SpeakingRec[];
  attempts: Record<string, number>;
  onAttempt: (id: string) => void;
  onTask: (r: SpeakingRec) => void;
  onDone: () => void;
}) {
  const doneIds = new Set(done.map((d) => d.taskId));
  const idx = ITEMS.findIndex((it) => !doneIds.has(it.id));
  const item = idx >= 0 ? ITEMS[idx] : null;
  const [phase, setPhase] = useState<Phase>("ready");
  const [remaining, setRemaining] = useState(0);
  const [level, setLevel] = useState<number[]>(Array(28).fill(0.05));
  const [micError, setMicError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const asrRef = useRef<LiveRecognizer | null>(null);
  const startedAt = useRef(0);
  const raf = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopping = useRef(false);
  const autoNext = useRef(false);

  useEffect(() => {
    if (!item) onDone();
  }, [item, onDone]);

  // A9: an item already started twice without finishing is closed as interrupted.
  useEffect(() => {
    if (item && phase === "ready" && (attempts[item.id] ?? 0) >= SPEAKING_MAX_ATTEMPTS) {
      onTask({ taskId: item.id, transcript: "", durationSec: 0, asrConfidence: null, interrupted: true });
    }
  }, [item, phase, attempts, onTask]);

  useEffect(() => () => {
    cancelAnimationFrame(raf.current);
    if (timer.current) clearInterval(timer.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const countdown = (secs: number, then: () => void) => {
    if (timer.current) clearInterval(timer.current);
    const end = Date.now() + secs * 1000;
    setRemaining(secs * 1000);
    timer.current = setInterval(() => {
      const l = Math.max(0, end - Date.now());
      setRemaining(l);
      if (l === 0) { clearInterval(timer.current!); then(); }
    }, 200);
  };

  const startPrep = async () => {
    if (!item) return;
    setMicError(null);
    try {
      streamRef.current ??= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      setMicError("No pudimos acceder al micrófono. Permite el acceso en tu navegador y vuelve a intentarlo.");
      return;
    }
    setPhase("prep");
    countdown(item.prepSeconds, startRecording);
  };

  const startRecording = () => {
    if (!item) return;
    const stream = streamRef.current!;
    onAttempt(item.id);
    beep();
    stopping.current = false;
    chunks.current = [];
    const mime = pickMime();
    try {
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      mr.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      mr.start(1000);
      recRef.current = mr;
    } catch { recRef.current = null; }
    asrRef.current = startRecognizer();
    // eslint-disable-next-line react-hooks/purity -- runs in an event/timer callback, not during render
    startedAt.current = Date.now();
    setPhase("record");
    try {
      const ctx = new AudioContext();
      const an = ctx.createAnalyser();
      an.fftSize = 64;
      ctx.createMediaStreamSource(stream).connect(an);
      const data = new Uint8Array(an.frequencyBinCount);
      const loop = () => {
        an.getByteFrequencyData(data);
        setLevel(Array.from(data).slice(0, 28).map((v) => Math.max(0.05, v / 255)));
        raf.current = requestAnimationFrame(loop);
      };
      loop();
    } catch { /* ignore */ }
    countdown(item.speakSeconds, stopRecording);
  };

  const stopRecording = async () => {
    if (stopping.current || !item) return;
    stopping.current = true;
    if (timer.current) clearInterval(timer.current);
    cancelAnimationFrame(raf.current);
    setPhase("saving");
    beep(660, 120);
    const durationSec = Math.round((Date.now() - startedAt.current) / 1000);
    const mr = recRef.current;
    const blob = await new Promise<Blob | null>((res) => {
      if (!mr || mr.state === "inactive") return res(null);
      mr.onstop = () => res(new Blob(chunks.current, { type: mr.mimeType || "audio/webm" }));
      mr.stop();
    });
    const asr = asrRef.current ? await asrRef.current.stop() : { transcript: "", confidence: null };
    let audioPath: string | undefined;
    let audioUploaded = false;
    if (blob && blob.size > 0) {
      try {
        const fd = new FormData();
        fd.append("file", blob, `${item.id}.webm`);
        fd.append("attemptId", attemptId);
        fd.append("taskId", item.id);
        const j = await fetchJSON<{ stored?: boolean; path?: string }>("/api/audio", { method: "POST", body: fd }, { retries: 3 });
        audioUploaded = !!j.stored;
        if (j.path) audioPath = j.path;
      } catch { /* the transcript is still submitted; the result flags missing audio */ }
    }
    const next = ITEMS[idx + 1];
    autoNext.current = !!next && next.part === item.part;
    onTask({ taskId: item.id, transcript: asr.transcript, durationSec, asrConfidence: asr.confidence, audioPath, audioUploaded });
    setPhase("ready");
    setLevel(Array(28).fill(0.05));
  };

  // Within a part, flow automatically to the next item once the previous one is saved.
  useEffect(() => {
    if (item && phase === "ready" && autoNext.current && streamRef.current) {
      autoNext.current = false;
      startPrep();
    }
  });

  if (!item) return null;
  const partItems = ITEMS.filter((i) => i.part === item.part);
  const posInPart = partItems.findIndex((i) => i.id === item.id);
  const elapsed = phase === "record" ? item.speakSeconds * 1000 - remaining : 0;
  const interruptedOnce = (attempts[item.id] ?? 0) === 1 && phase === "ready";
  const firstOfPart = posInPart === 0 && (attempts[item.id] ?? 0) === 0;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-royal">Speaking · Parte {item.part} de 2</p>
          <div className="mt-2 flex items-center gap-1.5" role="progressbar" aria-label={`Parte ${item.part}, elemento ${posInPart + 1} de ${partItems.length}`} aria-valuemin={1} aria-valuemax={partItems.length} aria-valuenow={posInPart + 1}>
            {partItems.map((t, i) => <span key={t.id} className={`h-1.5 w-7 rounded-full ${i < posInPart ? "bg-navy" : i === posInPart ? "bg-gold" : "bg-line"}`} />)}
            <span className="ml-2 text-sm text-slate-600">{item.part === 1 ? `Frase ${posInPart + 1} de ${partItems.length}` : `Pregunta ${posInPart + 1} de ${partItems.length}`}</span>
          </div>
        </div>
      </div>

      <Card>
        {item.part === 1 ? (
          <>
            <p className="text-sm text-slate-600">Lee la frase en voz alta, con claridad y a un ritmo natural.</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug text-navy sm:text-3xl" lang="en">{item.sentence}</p>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-mist px-2.5 py-1 text-xs font-bold text-navy ring-1 ring-line">{item.title}</span>
              <span className="text-sm text-slate-600">Preparación {item.prepSeconds} s · Respuesta {item.speakSeconds} s (se corta automáticamente)</span>
            </div>
            <p className="mt-5 font-display text-xl font-bold leading-snug text-navy sm:text-2xl" lang="en">{item.prompt}</p>
            {item.bullets && (
              <ul className="mt-4 grid gap-2 sm:grid-cols-3" lang="en">
                {item.bullets.map((b) => <li key={b} className="rounded-xl bg-mist px-4 py-3 text-sm text-slate-700 ring-1 ring-line">{b}</li>)}
              </ul>
            )}
          </>
        )}

        <div className="mt-6 rounded-2xl bg-navy p-6 text-white sm:p-8" aria-live="polite">
          {phase === "ready" && (
            <div className="flex flex-col items-center gap-4 text-center">
              {interruptedOnce && <div className="w-full text-left"><Notice tone="warn">Tu respuesta anterior a este elemento se interrumpió. Tienes un único reintento.</Notice></div>}
              <p className="max-w-lg text-sm text-white/85">
                {firstOfPart && item.part === 1 && `Parte 1: leerás ${partItems.length} frases en voz alta. Cada frase tiene unos segundos de lectura en silencio; luego suena un tono, la grabación empieza sola y se detiene automáticamente.`}
                {firstOfPart && item.part === 2 && `Parte 2: responderás ${partItems.length} preguntas. Tendrás tiempo para prepararte; al sonar el tono la grabación empieza y se corta automáticamente al terminar el tiempo.`}
                {!firstOfPart && "Pulsa continuar cuando estés listo. La grabación empezará automáticamente tras el tiempo de preparación."}
              </p>
              <button onClick={startPrep} className="min-h-11 rounded-xl bg-gold px-6 py-3 font-display font-bold text-navy-950 transition-colors hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {firstOfPart ? `Comenzar Parte ${item.part}` : "Continuar"}
              </button>
              {micError && <p role="alert" className="text-sm text-gold-300">{micError}</p>}
            </div>
          )}
          {phase === "prep" && (
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{item.part === 1 ? "Lee en silencio" : "Prepárate"}</div>
              <div className="font-display text-6xl font-extrabold tabular-nums" aria-label={`${Math.ceil(remaining / 1000)} segundos`}>{Math.ceil(remaining / 1000)}</div>
              <p className="text-sm text-white/80">La grabación empieza sola.</p>
            </div>
          )}
          {(phase === "record" || phase === "saving") && (
            <div className="flex flex-col items-center gap-5">
              <div className="flex items-center gap-3">
                <span className={`h-3.5 w-3.5 rounded-full bg-sdg-red ${phase === "record" ? "motion-safe:animate-pulse-ring" : ""}`} aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">{phase === "record" ? "Grabando" : "Guardando…"}</span>
                <span className="font-display text-lg font-bold tabular-nums" role="timer">{fmt(remaining)}</span>
              </div>
              <div className="flex h-16 w-full max-w-md items-center justify-center gap-1" aria-hidden>
                {level.map((v, i) => <span key={i} className="w-1.5 rounded-full bg-gold transition-[height] duration-75" style={{ height: `${Math.max(6, v * 100)}%` }} />)}
              </div>
              <div className="h-1 w-full max-w-md overflow-hidden rounded-full bg-white/15" aria-hidden><div className="h-full bg-gold" style={{ width: `${(elapsed / (item.speakSeconds * 1000)) * 100}%` }} /></div>
              <Button variant="secondary" disabled={phase !== "record" || elapsed < item.minStopSec * 1000} onClick={stopRecording}>
                <span className="h-3 w-3 rounded-sm bg-sdg-red" aria-hidden /> Terminé
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
