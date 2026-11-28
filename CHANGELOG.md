# Changelog

## [1.1.0] — 2026-11-28 · decisiones académicas A1–A5, A8–A10

`ASSESSMENT_VERSION` = **1.1.0**. Los cambios son aditivos: los registros v1.0 siguen siendo válidos.

- **Módulos avanzados:** ADV-1 *Advanced Excellium* (B2 alto) → ADV-2 *Advanced Pro* (C1 inicial).
- **Banco:** 4 bloques por nivel y sección (144 ítems), con respuestas balanceadas.
- **Speaking en dos partes:** Parte 1, lectura en voz alta de 6 oraciones (A1→C2) con grabación automática; Parte 2, tres preguntas con tiempo fijo y corte automático. La inteligibilidad de la Parte 1 se mide por alineación de palabras. La puntuación combina 0.75 de la Parte 2 y 0.25 de la Parte 1.
- **Writing adaptativo:** la banda de tareas (foundation, core o advanced) se elige en el servidor según Reading y Listening. La IA corrige con criterios de esa banda; foundation tiene un tope de B1.
- **Integridad (A8):** niveles alto y bajo, resultado en revisión y adjudicación en el panel (validar, repetir o anular). El reporte público solo muestra el estado.
- **Reintento de Speaking (A9):** máximo 2 intentos por tarea.
- **Tendencias del ELR (A10):** alertas `PERFORMANCE_DROP` y `BELOW_BASELINE` (caída de más de 8 puntos), `POST /api/measurements` y `GET /api/candidates/{id}/trend`.
- **Standard-setting (A3) y calibración (A4):** protocolo, cuadernillos ordenados (`npm run standard-setting`) e informe de calibración (`npm run calibrate`).
- Pendientes de confirmación: A6 (audio de estudio) y A7 (doble calificación humana).

## [Unreleased] — `claude/inter-institutional-refinement`

Assessment version stays at **1.0.0**: no academic parameter has changed (see `docs/PENDING-ACADEMIC-APPROVAL.md`).

### Seguridad y privacidad
- El navegador ya no recibe las respuestas ítem a ítem, que permitían reconstruir las claves de corrección. El reporte público usa una vista saneada.
- Panel administrativo con sesión firmada en cookie `httpOnly`, `SameSite=Strict`, de 8 horas. La clave ya no viaja en la URL y se compara en tiempo constante.
- Cabeceras `X-Frame-Options: DENY`, HSTS y `noindex`/`no-store` en las rutas privadas.

### Datos e integración (ELR · INTERclassrooms)
- Identificadores aditivos: `candidateId` (seudónimo HMAC), `studentId`, `organizationId`, `cohortId`, `assessmentId`, `assessmentVersion`, `attemptId` y `period`.
- Trazabilidad del scoring: huellas del banco, del enrutamiento, de los cortes, de la ubicación y de la rúbrica guardadas en cada resultado.
- Enlaces institucionales `/test?org=…&cohort=…&sid=…`.
- Envío idempotente por `attemptId`: un reintento devuelve el resultado guardado sin volver a calificar.
- Segmentación en el panel y en el CSV por institución, cohorte, período, nivel y estado.

### Experiencia del candidato
- Flujo de 10 pasos: instrucciones generales, requisitos técnicos, prueba de audio y micrófono, y revisión y confirmación de entrega.
- Modo de concentración durante el examen, con temporizador accesible e indicador de guardado.
- Reintentos de red, aviso de conexión perdida, reenvío automático al volver la red y diálogo explícito de recuperación de sesión.
- Se eliminaron los elementos que condicionaban las respuestas. La selección de opciones es neutra.
- Las reproducciones de Listening solo cuentan si el audio realmente empieza.

### Resultados
- Perfil lingüístico institucional: nivel global, barras sobre las fronteras reales de las bandas MCER, margen de ±1 error estándar, textura para lo provisional, tabla T0 y nota metodológica.
- Evidencias (integridad, identificadores, respuestas, audios) visibles solo para la administración.

### Vista previa al compartir el enlace
- Tarjeta de marca 1200×630 (JPEG de 92 KB, apta para WhatsApp) con titular, habilidades y foto en duotono navy; etiquetas Open Graph y Twitter completas (`es_DO`, título, descripción, texto alternativo). Texto propio para `/test`. Se regenera con `npm run og` (`scripts/og/`).
- Se quitó el brillo animado de los botones de inicio.

### Portada
- Refinamiento institucional premium: se mantienen la foto, el emblema, la órbita de habilidades y la paleta. Se eliminan glassmorphism, degradados, brillos y tarjetas con datos ficticios. Se añaden indicadores de confianza veraces.

### Calidad
- ESLint sin errores; 16 pruebas unitarias, incluido el "candado académico"; E2E del flujo completo; auditoría WCAG 2.2 A/AA (axe) con 0 violaciones en 9 pantallas.
- Skills de proyecto: `inter-design-system`, `inter-assessment-standards` e `inter-learning-analytics`.
