# Protocolo de standard-setting — INTER Placement Test (A3)

Aprobado para ejecución el 2026-11-28. Su objetivo es **validar empíricamente los puntos de corte MCER** (A1/A2 … C1/C2) y los umbrales de ubicación por módulo. Hasta concluirlo, los resultados se comunican como *alineados con el MCER* y nunca como certificación.

## 1. Panel
- 8–12 docentes INTER con experiencia en al menos dos niveles. Incluir coordinación académica y, si es posible, un experto externo.
- Cada panelista firma un acuerdo de confidencialidad: los cuadernillos contienen ítems y claves.

## 2. Materiales (generados, no versionados)
```bash
npm run standard-setting
```
Se generan en `out/standard-setting/`, una carpeta que git ignora:
- `OIB-reading.md` y `OIB-listening.md`: cuadernillos de ítems ordenados por dificultad, con la puntuación RP67 de cada página.
- `bookmark-form.csv`: un marcador por panelista, destreza, corte y ronda (3 rondas).
- `productive-form.csv`: juicios MCER sobre guiones de referencia de Writing y Speaking.

## 3. Procedimiento — Reading y Listening (método Bookmark)
1. **Formación (60 min):** descriptores MCER de cada nivel; definir el *candidato frontera* de cada corte (p. ej., «el B1 apenas suficiente»).
2. **Familiarización:** cada panelista responde una sección real sin ver claves.
3. **Ronda 1:** de forma individual, cada panelista coloca el marcador en la última página que el candidato frontera acertaría con un 67 % de probabilidad.
4. **Discusión:** se muestran la mediana y el rango del panel. Se discuten las páginas con mayor desacuerdo.
5. **Ronda 2:** se presentan datos de impacto (qué porcentaje de candidatos reales quedaría en cada nivel; usar `npm run calibrate -- --blob`).
6. **Ronda 3:** juicio final. El corte es la **mediana** de los RP67 de las páginas marcadas. Se reporta su error estándar (SD / √n).

## 4. Procedimiento — Writing y Speaking (Body of Work modificado)
1. Seleccionar entre 3 y 5 respuestas reales anonimizadas por tarea, que cubran el rango de bandas (foundation, core y advanced, y lectura en voz alta).
2. Cada panelista asigna un nivel MCER y marca si la respuesta es «frontera».
3. Comparar los juicios con la puntuación de la IA. Una discrepancia de más de una banda en más del 20 % de los guiones obliga a revisar la rúbrica antes de aprobar la puntuación automática.

## 5. Decisión y versionado
- Los cortes propuestos se comparan con los vigentes (`src/lib/cefr.ts`: 20/30/40/50/60/70) y con los umbrales de ubicación (0/27/37/47/57/66).
- Un cambio mayor de 2 puntos en cualquier corte requiere acta firmada por la coordinación académica, una nueva `ASSESSMENT_VERSION` y una entrada en `CHANGELOG.md`.
- Nada se aplica de forma automática. El `contentHash` de cortes y ubicación deja trazado qué versión puntuó cada resultado.

## 6. Calibración continua (A4)
- Mínimo de 30 respuestas por ítem para informar (`CALIBRATION_RULES.minN`). Se recomienda revisar cada 300 candidatos nuevos o cada trimestre.
- Se señalan los ítems con discriminación menor de 0.15, una deriva mayor de 0.5 logits (y mayor de 2·SE), p > 0.95 o p < 0.25.
- Los intentos anulados por integridad se excluyen de la calibración.
- Validación del método: `npm run calibrate -- --synthetic 800` recupera la deriva sembrada en 3 ítems (±0.1 logits).
