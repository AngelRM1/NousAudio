# NousAudio

Editor de audio y audio a video en el navegador, por NousLogic.
*La razón ordena el cosmos.*

**Versión actual: v1.5.1** · Úsalo en línea: https://utilidades.nouslogic.xyz/nousaudio · Información: https://utilidades.nouslogic.xyz/nousaudio/acerca-de

NousAudio es la contraparte de audio de [NousPixel](https://github.com/AngelRM1/NousPixel):
todo el procesado ocurre en el navegador del usuario con Web Audio API,
Canvas y MediaRecorder. Ningún audio sale de tu dispositivo y no hay
servidor: el proyecto se exporta como sitio 100% estático.

## Funciones (v1)

- **Subir varios audios** arrastrando y soltando o con el selector de
  archivos (MP3, WAV, OGG, M4A y más). También se puede soltar un **video
  MP4** y se extrae su pista de audio.
- **Grabadora de voz** directa en el navegador (micrófono, MediaRecorder).
- **Onda visible por pista**, reproducción con sonido (solo dentro del
  recorte elegido), y recorte exacto de dos formas: escribiendo el tiempo
  (`m:ss`) de inicio y fin, o **arrastrando los dos tiradores sobre la
  onda** (inicio y fin, con el dedo o el ratón, mostrando el tiempo en la
  propia barra mientras se arrastra; también con el teclado: flechas, con
  Mayús de 5 en 5 segundos). Atajos de 30 s, 1, 3 y 5 minutos.
- **Renombrar** un audio o **renombrar por lote** con patrón `{n}` y prefijo.
- **Procesado por lote**: volumen, velocidad, fundido de entrada y salida,
  normalizar, quitar silencios, invertir audio y dividir en partes por
  minutos.
- **Exportar en WAV**, un audio o todos juntos en un ZIP (JSZip).
- **Estudio Audio a Video**: vista previa en vivo con sonido, formatos
  16:9, 1:1 y 9:16, 6 fondos animados predefinidos o **varios fondos
  propios** (varias imágenes y varios videos, que se van añadiendo sin
  borrar los anteriores, con miniaturas y un × para quitar cada uno) en
  tres modos: **Una** (la seleccionada), **Collage** (rejilla de 2
  columnas) y **Presentación** (diapositivas que cambian cada 3, 5 o 10
  segundos). Los videos de fondo van en bucle y sin sonido.
  Visualizadores: Barras, Onda, Círculo, **Espectro** (curva rellena),
  **Partículas** (puntos que reaccionan al sonido) y **Espejo** (barras
  simétricas arriba y abajo). Título, subtítulo y barra de progreso. El
  video se graba en tiempo real con `canvas.captureStream` + MediaRecorder
  y se descarga en WebM o MP4 según lo que soporte el navegador.

## Diseño

En escritorio las tres secciones se ven a la vez en una rejilla de 3
columnas que ocupa solo el espacio necesario para cada una: **Tus audios**
(340 px) a la izquierda, **Estudio Audio a Video** flexible en el centro
y **Configuración** (320 px) a la derecha, cada una con su propio scroll
interno y un botón para colapsarla a una barra estrecha. En móvil sigue el
acordeón apilado (Tus audios → Configuración → Preview) con la barra fija
inferior.

## Rediseño v1.5 (2026-12-08)

Solo visual: no cambia ninguna función, texto de contenido, flujo ni
comportamiento. Referencia: la página "Stitch Loop" de Google Labs.

- **Modo claro:** fondo de página gris muy claro `#E5E6E7` con un degradado
  sutil, tarjetas casi blancas `#F2F2F2`–`#F5F5F5`, texto casi negro
  `#111111` y texto secundario gris oscuro. Sin sombras duras: la
  profundidad viene del contraste tonal entre tarjetas y fondo, más una
  sombra suave en las pastillas blancas.
- **Botones:** pastillas negras totalmente redondeadas (~44 px de alto)
  con texto blanco para las acciones principales (Subir, Grabar video,
  Descargar, Unir seleccionados, Exportar); pastillas blancas con texto
  negro para las secundarias. Sin bordes visibles.
- **Acento cian:** brillo cian-turquesa `#72DDE9` con moderación — estados
  activos (chips y tarjeta seleccionada), tiradores de recorte, barra de
  progreso del estudio y detalles de los visualizadores.
- **Tipografía:** sans geométrica del sistema para títulos y cuerpo
  (títulos en peso medio, sin descargar fuentes externas para no romper
  el export estático offline); monoespaciada en mayúsculas, con tracking
  amplio, a 11–13 px para todas las etiquetas de sección, botones,
  métricas y contadores (p. ej. "TUS AUDIOS", "ESTUDIO", "2/30 · 10,5 MB
  DE 500 MB"). Es el rasgo más distintivo del diseño.
- **Formas:** geometría muy redondeada — tarjetas con radio de 20–28 px,
  pastillas totalmente redondeadas, chips como pastillas blancas.
- **Espaciado:** mucho aire; contenido centrado en columna de 1200 px
  como máximo; secciones separadas por huecos verticales grandes.
- **Estudio oscuro de contraste:** el estudio Audio a Video es un bloque
  oscuro (fondo casi negro azulado, texto blanco, tarjetas claras dentro)
  y el resto de la página queda claro. La onda, los visualizadores y la
  vista previa del video siguen viéndose sobre el bloque oscuro.
- **Cabecera:** minimalista y centrada (nombre, lema y contador de
  audios), sin menú; las donaciones pasaron al pie de página, con los
  mismos enlaces y textos.
- **Contraste verificado:** texto secundario `#55585D` (5,7:1) y texto
  tenue `#43464A` (7,6:1 tras la corrección v1.5.1) sobre el fondo claro;
  blanco sobre el bloque oscuro 19,3:1; negro sobre cian 11,9:1;
  botones deshabilitados (texto `#26292D` sobre `#A9ADB2`) 6,5:1. No
  quedan textos claros sobre fondo claro ni oscuros sobre fondo oscuro.

### Legibilidad v1.5.1 (2026-12-08)

Correcciones de la revisión visual en vivo del rediseño, todas solo
visuales:

- **Botones deshabilitados legibles:** antes usaban `opacity: 0.35` y
  quedaban gris pálido con texto casi invisible (el peor era "DIVIDIR
  SELECCIONADO EN PARTES"). Ahora fondo gris medio `#A9ADB2` con texto
  gris oscuro `#26292D`: se lee con comodidad y sigue viéndose
  deshabilitado. Lo mismo para "UNIR SELECCIONADOS (0)".
- **Nombre completo en la tarjeta:** el campo del nombre era un
  `<input>` con `truncate` y "muestra-corta.mp3" se veía como
  "muestra-cor…". Ahora es un campo de dos líneas que envuelve el nombre
  completo (Enter confirma el cambio); el tooltip con el nombre completo
  se mantiene.
- **Sin partir palabras:** la etiqueta "RECORTE RÁPIDO: MUESTRA-CORTA"
  se partía a mitad de palabra ("MUESTRA- / CORTA"). Ahora el nombre va
  en su propia línea sin partirse; si es más ancho que el panel, se
  recorta con puntos suspensivos.
- **Textos tenues más oscuros:** el gris tenue pasó de `#5F6266` a
  `#43464A`, así que el pie y la nota "Todo se procesa en tu navegador"
  se leen con comodidad sin perder su carácter tenue.
- **Estado vacío visible:** la caja "Todavía no hay audios" era blanca
  sobre tarjeta casi blanca y apenas se distinguía. Ahora tiene fondo
  gris un poco más marcado y borde.

## Correcciones v1.4 (2026-12-04)

- **Unir audios.** Cada tarjeta tiene una casilla para marcarla y un
  botón "Unir seleccionados (n)" en "Tus audios" (deshabilitado con
  menos de 2 marcados). Une los marcados en el orden de la lista, sin
  huecos: cada uno se procesa con su recorte actual y con los ajustes del
  procesado por lote, igual que exportar y dividir. Como cada audio puede
  tener distinto sampleRate y distinto número de canales, todos se
  remuestrean al mayor sampleRate con OfflineAudioContext y el mono se
  sube a estéreo duplicando el canal si hace falta. El resultado es un
  audio nuevo de la lista ("<base>-unido", con -2, -3… si ya existe),
  seleccionable en el estudio, exportable y divisible como cualquier
  otro. Antes de crear respeta los límites de la biblioteca (30 audios y
  500 MB) y avisa con el motivo exacto si no cabe. Al terminar avisa con
  el nombre, cuántos audios se unieron y la duración total, selecciona el
  audio unido en el estudio y limpia las marcas.
- **La grabación de video ya se detiene sola al terminar el audio.**
  Causa: la grabación solo se detenía en el listener "timeupdate" cuando
  `currentTime >= fin del recorte`. Cuando el elemento llega al final del
  archivo dispara "ended" y `currentTime` se congela sin más eventos
  timeupdate; si el último timeupdate cayó antes del fin, la grabación
  seguía para siempre — en una prueba real, un video de 6:12 siguió
  grabando hasta 6:45 con ~35 s de cola en silencio (video final de
  408,3 s). Ahora el listener "ended" también detiene la grabación, y un
  vigilante con `setInterval` (500 ms, activo solo mientras se graba)
  la detiene si el audio terminó o llegó al fin del recorte; el bucle de
  dibujo con `requestAnimationFrame` no vale como único mecanismo porque
  se para con la pestaña en segundo plano. `stopRecording()` es
  idempotente y limpia el intervalo al detener y al desmontar.

## Correcciones v1.3 (2026-12-03)

Encontradas en la prueba de regresión en vivo del 2026-12-02:

- **El progreso ya no muestra un valor viejo al cambiar de audio.** El
  bucle de dibujo leía la posición del elemento de audio anterior (que
  seguía apuntado tras cambiar de pista) y la colaba en el % del audio
  nuevo — por ejemplo 100% en un clip de 5 s con el anterior pausado al
  55%. Ahora la posición solo se lee del elemento si pertenece al audio
  actual; si no, el progreso es el inicio del recorte (0%).
- **"Quitar silencios" ya no infla el audio.** Cada tramo por encima del
  umbral recibía 0,08 s de margen a cada lado y los tramos no se
  fusionaban: un audio que cruza el umbral miles de veces (cada cruce de
  cero) generaba una salida mucho más larga que la entrada — en una
  prueba real con el MP3 de 6:12, 428.145 tramos inflaron la salida a
  ~19 h. Ahora los tramos que se solapan se fusionan antes de construir
  la salida, que nunca supera la duración de entrada (6:12 min dan 7
  partes de 1 min, como debe ser). El mismo error afectaba a la
  exportación WAV con "Quitar silencios" activado, que también queda
  corregida.
- **La división respeta los límites de la biblioteca.** Antes de dividir
  se calcula cuántas partes saldrían y cuántos MB pesarían: si superan el
  máximo de 30 audios o de 500 MB, la división no se hace y se avisa qué
  cambiar (partes más largas). Sin esto, una división llegó a crear 188
  audios y 2030 MB en la prueba.

## Correcciones v1.2 (2026-12-02)

Encontradas en la prueba en vivo del 2026-12-02:

- **La reproducción ya no muere en silencio tras uso prolongado.** Causas
  corregidas: (a) el freno que para el audio al llegar al fin del recorte
  cerraba sobre los límites viejos — ahora inicio/fin viven en un ref que
  se actualiza en cada render y el listener `timeupdate` lo lee de ahí
  (en la lista de audios y en el estudio); (b) cada tarjeta y el estudio
  tenían su propio elemento de audio sin coordinación — ahora solo suena
  un audio a la vez: al empezar uno, los demás se pausan (bus en
  `lib/playback.ts`); (c) `audio.play()` sin manejar el rechazo dejaba el
  botón en pausa aunque el audio estuviera parado — ahora el rechazo
  restaura el estado y avisa; (d) el estado de reproducción sigue a los
  eventos reales `play`/`pause`/`ended` del elemento, no a lo asumido al
  pulsar; (e) en el estudio, el MediaElementSource anterior se desconecta
  antes de crear el nuevo al cambiar de audio.
- **El progreso se reinicia al cambiar de audio**: al seleccionar otro
  clip en el estudio, el audio anterior se pausa y el progreso vuelve a 0,
  empezando desde el inicio del recorte del nuevo audio.
- **Quitar o poner la barra de progreso ya no detiene la vista previa**:
  el porcentaje se calcula siempre (aunque la barra esté oculta, ya no se
  congela en un 0% falso) y el estado solo se actualiza cuando cambia el
  porcentaje entero, en vez de 60 veces por segundo (eso también quita el
  re-renderizado continuo de todo el panel).
- **Nombres únicos al dividir**: si el nombre ya existe, se añade `-2`,
  `-3`… hasta que no se repita. Además el nombre completo de cada audio
  aparece como tooltip al pasar el puntero, y el texto largo se recorta
  con puntos suspensivos sin que el botón × tape el texto.

## Limitación de la v1

La exportación de audio es **solo WAV sin pérdida**. La conversión a MP3
quedó fuera de esta versión y está pendiente para la v2 (ffmpeg.wasm).

La velocidad en la vista previa conserva el tono (playbackRate con
`preservesPitch`). En la exportación WAV el cambio de velocidad se hace por
remuestreo y sí cambia el tono.

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Build y despliegue

```bash
pnpm install
pnpm build
```

El build genera la carpeta `out/` con el sitio estático, listo para
publicar en Cloudflare Pages (o GitHub Pages). No necesita servidor ni
variables de entorno.

## Estructura

- `app/` — página principal (`page.tsx`), layout y estilos (Tailwind 4).
- `components/` — zona de subida con grabadora, lista de audios con onda,
  panel de configuración y renombre, estudio Audio a Video y donaciones.
- `lib/` — tipos, decodificación y procesado de audio (Web Audio API),
  codificador WAV, renombre por lote y bus de reproducción (`playback.ts`:
  solo un audio suena a la vez).

## Donaciones

Voluntarias, sin bloquear funciones: PayPal `paypal.me/engelarm`,
Buy Me a Coffee `engelarm` y `nouslogic.xyz/dona-un-cafe`.
