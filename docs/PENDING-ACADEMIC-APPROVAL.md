# Decisiones académicas — estado

El 2026-11-28 la dirección aprobó para ejecución los puntos A1, A2, A3, A4, A5, A8, A9 y A10, que se implementan en **v1.1.0**. Los puntos A6 y A7 quedan **pendientes de confirmación**. Los parámetros vigentes están protegidos por `tests/unit/assessment.test.ts`; cualquier cambio exige subir `ASSESSMENT_VERSION`.

| # | Decisión | Implementación en v1.1.0 | Estado |
|---|---|---|---|
| A1 | Se validan los parámetros: tiempos 20/15/25 min, 2 reproducciones, 5 bloques, inicio en B1, enrutamiento 0.66/0.34. Speaking pasa a dos partes: lectura en voz alta y preguntas con tiempo fijo y corte automático | Speaking: Parte 1 (RA1–RA6, una oración por nivel A1→C2; preparación 5–7 s, lectura 12–16 s) y Parte 2 (S1–S3: 15/45, 25/75 y 30/90 s) | Aprobado · implementado |
| A2 | Módulos avanzados: **ADV-1 Advanced Excellium** (B2 alto) → **ADV-2 Advanced Pro** (C1 inicial). La etapa avanzada concluye entre B2 alto y C1 bajo | `src/lib/placement.ts`; los ids no cambian | Aprobado · implementado |
| A3 | Ratificar los cortes mediante un panel (Bookmark y Body of Work) | Protocolo en `docs/standard-setting/PROTOCOL.md` y kit con `npm run standard-setting`. Los cortes vigentes se mantienen hasta el acta del panel | Aprobado · kit listo, falta sesión del panel |
| A4 | Calibración empírica IRT | `npm run calibrate`: p, punto-biserial y b̂ anclada con SE; señala deriva, n ≥ 30. Solo genera informes. Validado con datos sintéticos | Aprobado · listo, acumula datos |
| A5 | Ampliar el banco a 4 bloques por nivel y sección | 24 bloques y 72 ítems por sección, 144 en total, con respuestas balanceadas | Aprobado · implementado |
| A6 | Audio grabado en estudio para Listening | El reproductor ya admite `public/audio/{id}.mp3` | **Pendiente de confirmación** |
| A7 | Doble calificación humana de una muestra de Writing y Speaking | — | **Pendiente de confirmación** |
| A8 | Política de integridad. **Alta** (≥ 1 captura, devtools o impresión; ≥ 5 cambios de pestaña; ≥ 5 copiar/pegar; ≥ 3 reanudaciones): resultado en revisión hasta que la coordinación lo valide, pida repetirlo o lo anule. **Baja**: solo seguimiento. Nunca penaliza de forma automática | `src/lib/integrity.ts`, alerta `INTEGRITY_REVIEW`, formulario de adjudicación en el panel y campo `adjudication` | Aprobado · implementado |
| A9 | Máximo 2 intentos por tarea de Speaking; una recarga consume el intento en curso | `SPEAKING_MAX_ATTEMPTS = 2`; `interrupted` queda registrado | Aprobado · implementado |
| A10 | Alerta del ELR: caída de más de 8 puntos respecto a la medición anterior (`PERFORMANCE_DROP`) o a T0 (`BELOW_BASELINE`) | `src/lib/trends.ts`, `POST /api/measurements`, `GET /api/candidates/{id}/trend` | Aprobado · implementado |

Writing se adapta al nivel: la banda (foundation ≤ 40, core 41–60, advanced ≥ 61) se asigna en el servidor según la media de Reading y Listening. La IA corrige con criterios acordes a esa banda, y foundation tiene un tope de B1.

## Cambios técnicos realizados que preservan las reglas académicas

Se documentan por transparencia. No cambian ninguna regla académica:

1. **Conteo justo de reproducciones**: la regla de 2 reproducciones se mantiene; un fallo técnico de audio ya no consume un intento.
2. **Desempate reproducible**: entre bloques equivalentes del mismo nivel, la elección usa una semilla por intento. Las reglas de enrutamiento no cambian; solo se impide "re-sortear" un bloque recargando la página.
3. **Eliminación de elementos que condicionaban al candidato**: mensajes de elogio, la marca ✓ en la opción elegida y el confeti. Esto refuerza la estandarización.
